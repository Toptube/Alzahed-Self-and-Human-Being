import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 8 Authorship — Volume II, Book M02.B05 (العبادة وأثرها في النفس — ALL 8 immutable IDs: A01–A08)
 * Strict epistemic separation (Q/S/T/P/E/I), zero fabricated citations, zero claim that worship replaces clinical care.
 * Human specialist reviews remain strictly NOT STARTED.
 */

export const AUTHORED_M02_B05: Record<string, FullArticleContent> = {
  'M02.B05.C01.S01.A01': {
    articleId: 'M02.B05.C01.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-012', 'WRK-033'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B05) يتناول الصلاة والخشوع كعبادة غائية لها آثار معرفية وانفعالية مرافقة.',
    editorialNoteEn: 'Phase 8 authoring addressing prayer and khushu as primary worship with accompanying psychological regulation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية حول وسواس الصلاة والطهارة'],
    openVerificationItemsEn: ['Human Sharia and clinical review regarding prayer scrupulosity'],
    sections: [
      {
        key: 'quran_sunnah',
        headingAr: 'الصلاة صلةٌ ووقايةٌ من الانجراف لا تمرينٌ آلي (Q/S)',
        headingEn: 'Prayer as Connection & Moral Anchor (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'شرع الله الصلاة غايةً تعبدية وصلةً دائمةً بالحق: ﴿وَأَقِمِ الصَّلَاةَ لِذِكْرِي﴾ (سورة طه: 14)، وجعل أثرها التربوي ظاهرًا في تهذيب السلوك: ﴿إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ﴾ (سورة العنكبوت: 45). وفي السنة الصحيحة وصف النبي صلى الله عليه وسلم أثرها السلوكي اليومي وتنقيَتَها المتجددة للقلب، كما شدد على الإحسان والحضور القلبي فيها (REF-S-001، REF-S-002).',
        bodyEn:
          'Prayer is instituted foremost for remembrance of God (Surah Ta-Ha, 20:14) and carries a formative moral effect restraining misconduct (Surah al-Ankabut, 29:45). Authentic Sunnah portrays prayer as recurring renewal of the heart anchored in presence and dignity (REF-S-001, REF-S-002).',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'cognitive',
        headingAr: 'الأثر النفسي لحضور القلب وفواصل اليوم (P/I)',
        headingEn: 'Attentional Presence & Daily Rhythms (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'دون اختزال الصلاة في «تقنية استرخاء»، ترصد أبحاث الانتباه وتنظيم الإجهاد والتكامل السريري (REF-P-004، REF-P-008) أن الانقطاع المتكرر عن ضجيج الشاشات والمهام خمس مرات يوميًا لتوجيه الانتباه إلى معنى أسمى وحركة بدنية منظمة يدعم السكينة والتنظيم الانفعالي. وتنبّه الموسوعة برحمة إلى أن شارد الذهن أو المصاب بوسواس الطهارة أو تشتت الانتباه (ADHD) لا يُحكم ببطلان إيمانه، بل يُعان بالرفق وبالمراجعة المتخصصة عند المشقة الشديدة (REF-P-001).',
        bodyEn:
          'Without reducing prayer to a mere relaxation technique, attention and integrative-psychotherapy research (REF-P-004, REF-P-008) observes that pausing daily noise five times to re-anchor meaning supports emotional grounding. Mercifully, Zahed clarifies that distraction or clinical scrupulosity/ADHD (REF-P-001) never invalidates faith.',
        citationIds: ['REF-P-004', 'REF-P-008', 'REF-P-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ماذا يفعل من يسرح ذهنه كثيرًا في الصلاة؟', a: 'التدرج في الفهم الهادئ لألفاظ الصلاة، وتخفيف المشتتات قبلها، واستعادة الحضور بلطف دون جلد ذاتي أو إعادة متكررة تفتح باب الوسواس.' },
    ],
    faqsEn: [
      { q: 'What helps someone whose mind wanders during prayer?', a: 'Gently understanding the meanings recited, reducing distractions beforehand, and returning attention calmly without harsh self-blame.' },
    ],
    misconceptionsAr: [
      'تحويل الصلاة إلى مجرد أداة تقنية لخفض التوتر مع تغييب حقيقتها التعبدية.',
      'الحكم بأن قلة الخشوع العرضي أو وسواس الإعادة دليل على نفاق القلب.',
    ],
    misconceptionsEn: [
      'Reducing prayer strictly to a stress-management hack divorced from worship.',
      'Equating occasional distraction or compulsive repetition with hypocrisy.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-004', 'REF-P-008', 'REF-P-001', 'REF-I-001'],
  },

  'M02.B05.C01.S01.A02': {
    articleId: 'M02.B05.C01.S01.A02',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-012', 'WRK-031'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B05) يتناول الصيام وضبط النفس مع التنبيه الطبي الواجب لمن يعانون حالات صحية.',
    editorialNoteEn: 'Phase 8 authoring on fasting and self-regulation with appropriate medical-safety notes.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والطبية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة طبية وشرعية بخصوص أصحاب الأمراض المزمنة واضطرابات الأكل'],
    openVerificationItemsEn: ['Human medical and Sharia review for chronic illness and eating-disorder contexts'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'مدرسة الصيام: من الامتناع الجسدي إلى ضبط اللسان والأخلاق (Q/S)',
        headingEn: 'Fasting Beyond Abstinence to Ethical Restraint (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'جعل القرآن الغاية الكبرى من الصيام تنميةَ التقوى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ﴾ (سورة البقرة: 183). وأكّدت السنة الصحيحة أن الصيام ليس جوعًا وعطشًا فقط؛ بل تدريب على الكفّ عن الأذى وقول الزور والخصام (REF-S-001). كما أقرّت الشريعة رخصة الإفطار للمريض والمسافر رحمةً وتيسيرًا وحفظًا للنفس.',
        bodyEn:
          'The Quran sets the goal of fasting as taqwa (Surah al-Baqarah, 2:183), and authentic Sunnah stresses that fasting trains restraint of tongue, harm, and falsehood beyond mere hunger (REF-S-001). Importantly, Islamic law grants exemptions to the ill and travelers out of mercy.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'self_reg',
        headingAr: 'تقوية التنظيم الذاتي وتعزيز التعاطف (P/I)',
        headingEn: 'Self-Regulation & Empathy Through Voluntary Restraint (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'يُدرّب الصيام المتوازن الإنسان على مهارة «تأجيل الإشباع» وكسر آلية الاستجابة التلقائية لكل رغبة، وهو ما يتقاطع مع أبحاث التنظيم الذاتي والكفاءة الذاتية (REF-P-017). كما يربّي الشعور بالآخرين والمحتاجين (CMP-01) ويحرر القلب من استبداد العادة (ZUH-02). وتنبّه الموسوعة بوضوح إلى أن أصحاب الأمراض المزمنة أو اضطرابات الأكل أو الأدوية الدقيقة يجب أن يستشيروا الطبيب والمفتي الثقة قبل الصيام.',
        bodyEn:
          'Balanced fasting practices delayed gratification and interrupts automatic impulses—paralleling self-regulation research (REF-P-017)—while nurturing empathy for those experiencing hunger (CMP-01) and inner freedom (ZUH-02). Individuals with chronic illness, strict medications, or eating disorders must consult qualified physicians and scholars.',
        citationIds: ['REF-P-017', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل مبالغة الصائم في الغضب أثناء الصيام مقبولة؟', a: 'لا؛ من أبرز مقاصد الصيام امتلاك الهدوء وقول «إني صائم» عند الاستفزاز، لا تحويل الجوع إلى ذريعة لإيذاء الأسرة أو الزملاء.' },
    ],
    faqsEn: [
      { q: 'Does hunger excuse irritability while fasting?', a: 'No. Restraining anger and replying calmly are core disciplines of fasting.' },
    ],
    misconceptionsAr: [
      'اختزال الصيام في الامتناع عن الطعام ثم الإسراف ليلًا مع إهمال الأخلاق.',
      'إكراه المريض الذي يضره الصيام على تحمله بدافع الحرج أو المزايدة.',
    ],
    misconceptionsEn: [
      'Treating fasting merely as daytime abstinence paired with nighttime excess and bad temper.',
      'Pressuring medically vulnerable individuals to fast despite valid exemptions.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-P-017', 'REF-I-001'],
  },

  'M02.B05.C01.S01.A03': {
    articleId: 'M02.B05.C01.S01.A03',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-015', 'WRK-033'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B05) يتناول الذكر المشروع وآثاره التطمينية مع التمييز الصارم عن البديل الطبي.',
    editorialNoteEn: 'Phase 8 authoring on authentic remembrance (dhikr) and grounding, distinct from clinical treatment.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية للأذكار الثابتة وضبط حدود الاستدلال التربوي'],
    openVerificationItemsEn: ['Human Sharia review of authentic dhikr sourcing'],
    sections: [
      {
        key: 'quran',
        headingAr: 'طمأنينة القلب بالذكر الواعي (Q/T)',
        headingEn: 'Heart Tranquility Through Mindful Remembrance (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'جاء النص القرآني صريحًا في أثر الذكر الحقيقي: ﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾ (سورة الرعد: 28). وأوضح أهل التراث كابن القيم في «مدارج السالكين» (REF-T-008) أن أعمق الذكر ما اجتمع فيه القلب واللسان والعمل؛ فيُعيد تذكير الإنسان بالله وسط تسارع الحياة وتقلباتها، لا مجرد ترديد آلي منفصل عن المعنى والأخلاق.',
        bodyEn:
          'The Quran affirms: "Unquestionably, by the remembrance of God hearts are assured" (Surah al-Ra’d, 13:28). Classical scholars such as Ibn al-Qayyim (REF-T-008) emphasized uniting tongue, heart, and conduct—rather than detached mechanical repetition.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-008'],
      },
      {
        key: 'limits',
        headingAr: 'التقاطع النفسي وحدود عدم الاستخدام كبديل طبي (P/I)',
        headingEn: 'Grounding Value & Clinical Boundaries (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'ينظر البحث التكاملي المعاصر (REF-P-008) إلى الذكر المأثور الواعي باعتباره ممارسة تثبيت معنوي وانتباهي تهدئ الاجترار الفكري وتسند الأمل في أوقات الشدة. لكن موسوعة الزاهد تقرر بوضوح وصدق: لا يعني هذا أن مَن يصاب بالاكتئاب أو نوبات الهلع «مقصّر في الذكر»؛ فالطمأنينة الإيمانية والطب النفسي والعلاج الدوائي أو المعرفي يتكاملان ولا يلغي أحدهما الآخر (REF-P-001، REF-P-003).',
        bodyEn:
          'Integrative literature (REF-P-008) notes that mindful remembrance can anchor attention and reduce rumination. Yet Zahed states unequivocally: persistent depression or panic attacks never prove inadequate dhikr—spiritual grounding and evidence-based clinical care complement rather than replace each other (REF-P-001, REF-P-003).',
        citationIds: ['REF-P-008', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يُعد الذكر بديلًا عن الدواء النفسي أو الجلسات العلاجية؟', a: 'لا؛ كما أن الرقية والذكر لا يغنيان عن دواء السكري أو القلب، فكذلك لا يحلّان محل العلاج النفسي أو الطبي المتخصص عند وجود اضطراب سريري.' },
    ],
    faqsEn: [
      { q: 'Does dhikr replace medication or psychotherapy?', a: 'No. Just as remembrance complements medical care for physical illness, it works alongside—never instead of—clinical mental health care.' },
    ],
    misconceptionsAr: [
      'لوم المريض المكتئب بالقول: «لو كنت تذكر الله أكثر لما شعرت بهذا».',
      'اختراع صيغ وأعداد غير موثقة ونسبتها إلى السنة النبوية دون إثبات.',
    ],
    misconceptionsEn: [
      'Shaming clinically depressed people by claiming insufficient dhikr caused their illness.',
      'Attributing unverified formulas or fixed counts to the Prophet without authentication.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-008', 'REF-P-008', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B05.C01.S01.A04': {
    articleId: 'M02.B05.C01.S01.A04',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B05) يتناول الدعاء كمساحة صدق وبوح وأمل دون تواكل.',
    editorialNoteEn: 'Phase 8 authoring on supplication (dua) as honest vulnerability, hope, and active effort.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Human Sharia review'],
    sections: [
      {
        key: 'quran',
        headingAr: 'قرب الاستجابة وصدق الافتقار (Q/S)',
        headingEn: 'Divine Nearness & Honest Vulnerability (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'يُبرز القرآن قرب الله من الداعي بلا وسطاء معقدين: ﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ﴾ (سورة البقرة: 186). وفي هذا القرب مساحة أمان نادر أن يعترف الإنسان فيها بحزنه وخوفه وحيرته وضعفه كما فعل الأنبياء، دون خجل من الصدق أمام الخالق.',
        bodyEn:
          'Surah al-Baqarah (2:186) affirms direct divine nearness: "Indeed I am near; I respond to the invocation of the supplicant." Dua creates a safe spiritual space to articulate grief, fear, and longing candidly, as prophets themselves modeled.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'psychology',
        headingAr: 'البوح المنظم وتصحيح سوء الفهم حول تأخر الإجابة (T/I)',
        headingEn: 'Structured Expression & Understanding Delayed Answers (T/I)',
        epistemicTag: 'I',
        bodyAr:
          'تُتيح صياغة الدعاء للإنسان ترتيب مشاعره المبعثرة وتسمية حاجاته الحقيقية بوضوح، مما يخفف الشعور بالوحدة والعجز، مع اقترانه دائمًا بالسعي العملي لا بالتواكل. وتقرأ موسوعة الزاهد (CMP-03) تأخر الإجابة الظاهر بحكمة ورحمة بعيدًا عن تحميل المتألم شعورًا بأنه «مرفوض عند الله».',
        bodyEn:
          'Putting worries into words during dua helps organize diffuse emotion and reduces isolation, always paired with responsible effort. Zahed cautions against cruelly telling grieving people that unanswered wishes mean divine rejection (CMP-03).',
        citationIds: ['REF-T-008', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل الدعاء يعني الاستغناء عن السعي البشري والحلول العملية؟', a: 'لا؛ السنة والقرآن يجمعان بين الدعاء الصادق والأخذ بأقصى ما يتاح من أسباب مشروعة وطلب العون المتخصص.' },
    ],
    faqsEn: [
      { q: 'Does supplication replace practical action?', a: 'No. Sincere dua walks hand-in-hand with lawful effort and seeking competent help.' },
    ],
    misconceptionsAr: [
      'الشعور بالذنب القاسي عند تأخر الإجابة واتهام النفس بالخذلان الدائم.',
      'توقع تحقق نتائج سحرية مع تعطيل الدراسة أو العلاج أو العمل.',
    ],
    misconceptionsEn: [
      'Assuming delayed answers prove divine rejection.',
      'Expecting miraculous outcomes while refusing practical study, work, or care.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-I-001'],
  },

  'M02.B05.C01.S01.A05': {
    articleId: 'M02.B05.C01.S01.A05',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-011', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B05) يتناول التدبر الواعي للقرآن وآثاره في المعنى وبناء الوعي.',
    editorialNoteEn: 'Phase 8 authoring on reflective reading (tadabbur) of the Quran and meaning-making.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية لضوابط التدبر المنضبط بالتفسير المعتمد'],
    openVerificationItemsEn: ['Human Sharia review of sound tadabbur guardrails'],
    sections: [
      {
        key: 'quran',
        headingAr: 'التدبر غاية التلاوة وبوابة الإبصار (Q/T)',
        headingEn: 'Reflection as the Purpose of Recitation (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'يحث القرآن الكريم قارئه على إعمال العقل والقلب معًا: ﴿كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ وَلِيَتَذَكَّرَ أُولُو الْأَلْبَابِ﴾ (سورة ص: 29). ويفرّق التراث التفسيري واللغوي (REF-Q-002، REF-T-010) بين «التفسير الموثق» الذي يحتاج علمًا باللغة وأسباب النزول، وبين «التدبر والاعتبار الشخصي» المفتوح لكل قارئ في حدود المعنى الصحيح دون ليِّ الآيات لغير مرادها.',
        bodyEn:
          'The Quran explicitly invites reflection: "A blessed Book We revealed that they might reflect upon its verses" (Surah Sad, 38:29). Classical tafsir and lexicons (REF-Q-002, REF-T-010) carefully separate authoritative exegesis from personal reflection, ensuring sincere insight never distorts textual meaning.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'application',
        headingAr: 'أثر التدبر في توسيع الأفق وتثبيت القيم (I)',
        headingEn: 'Broadening Perspective & Anchoring Values (I)',
        epistemicTag: 'I',
        bodyAr:
          'قراءة قدرٍ يسير بانتظام وفهم وتأمل أعمق أثرًا من سردٍ سريع بلا استيعاب. ففي قصص القرآن وحواره ومواسياته يجد الإنسان مرآةً لضعف البشر وأمل التوبة وميزان العدل والرحمة، مما يقوّي «الإطار المعنوي» للحياة ويساعد على قراءة الشدائد بوعي أوسع وأكثر ثباتًا (ZUH-01، CMP-01).',
        bodyEn:
          'Consistent, thoughtful engagement with a small passage outlasts hurried reading without comprehension. Quranic narratives and consolation offer an enduring moral compass of justice, hope, and mercy amid hardship (ZUH-01, CMP-01).',
        citationIds: ['REF-T-008', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يحق لغير المختص أن يتدبر القرآن؟', a: 'نعم؛ للتأمل والانتفاع القيمي ضمن معاني التفسير المعتمد، مع الحذر من إصدار أحكام فقهية أو ادعاء تفسير جديد بلا علم.' },
    ],
    faqsEn: [
      { q: 'Can non-specialists practice Quranic reflection?', a: 'Yes—for personal ethical growth grounded in reliable tafsir, without issuing legal rulings or inventing unsupported interpretations.' },
    ],
    misconceptionsAr: [
      'قياس العلاقة بالقرآن بعدد الصفحات السريعة فقط دون فهم أو أثر سلوكي.',
      'إسقاط آراء شخصية أو تشخيصات نفسية قسرًا على الآيات باسم «التدبر».',
    ],
    misconceptionsEn: [
      'Measuring engagement solely by speed-reading volume rather than reflection and conduct.',
      'Projecting unverified personal or clinical claims onto verses as "reflection."',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010', 'REF-T-008', 'REF-I-001'],
  },

  'M02.B05.C01.S01.A06': {
    articleId: 'M02.B05.C01.S01.A06',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-012', 'WRK-036'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B05) يتناول الصدقة والعطاء وآثارهما في التزكية والتماسك الاجتماعي.',
    editorialNoteEn: 'Phase 8 authoring on charity (sadaqah), generosity, and social cohesion.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والاجتماعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية واجتماعية بشرية'],
    openVerificationItemsEn: ['Human Sharia and social review'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'الصدقة تطهيرٌ للنفس وصونٌ لكرامة الآخذ (Q/S)',
        headingEn: 'Charity as Purification & Preserving Recipient Dignity (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'جاء النص القرآني رابطًا بين الإنفاق وبين التزكية النفسية والاجتماعية معًا: ﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾ (سورة التوبة: 103)، كما حذّر من المنّ والأذى: ﴿لَا تُبْطِلُوا صَدَقَاتِكُم بِالْمَنِّ وَالْأَذَىٰ﴾ (سورة البقرة: 264). وتوسّع السنة الصحيحة معنى الصدقة ليشمل الكلمة الطيبة وإزالة الأذى ومساعدة الضعيف والرفق بالحيوان (REF-S-001، REF-S-002).',
        bodyEn:
          'Surah al-Tawbah (9:103) links giving directly to purification of the soul, while Surah al-Baqarah (2:264) forbids ruining charity through condescension or harm. Authentic Sunnah widens charity to include kind words, removing hazards, and mercy to animals (REF-S-001, REF-S-002).',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'compassion',
        headingAr: 'الانتقال من تمركز الأنا إلى نفع المجتمع (P/I)',
        headingEn: 'Shifting From Self-Focus to Social Contribution (P/I)',
        epistemicTag: 'I',
        bodyAr:
          'يساعد العطاء المستمر — المادي أو المعنوي — على كسر وهم الشح والانغلاق على الذات (ZUH-05، CMP-01، DIG-01)، ويعزز الإحساس بالمعنى والانتماء الإيجابي. كما تتصدى رؤية الزاهد للتصوير الاستعراضي للمحتاجين، وتؤكد أن إخفاء الصدقة وصون ماء وجه المتلقي هما عنوان الفروسية والرحمة.',
        bodyEn:
          'Consistent generosity loosens scarcity thinking and self-absorption (ZUH-05, CMP-01, DIG-01), fostering meaning and belonging. Zahed firmly rejects exploitative publicity of people in need, upholding discreet dignity as true chivalry.',
        citationIds: ['REF-P-006', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل تشترط الصدقة وفرة مالية كبيرة؟', a: 'لا؛ القليل المستمر، وبذل الوقت والمهارة والكلمة الطيبة ومواساة المكروب كلها أبواب صدقة عظيمة.' },
    ],
    faqsEn: [
      { q: 'Does charity require great wealth?', a: 'No. Small consistent gifts, time, expertise, and gentle words are all meaningful forms of charity.' },
    ],
    misconceptionsAr: [
      'استخدام صور الفقراء والمحتاجين لكسب الشهرة أو الدعاية.',
      'توقع انصياع الآخذ للمُعطي كأن الصدقة تشتري كرامته.',
    ],
    misconceptionsEn: [
      'Publicizing vulnerable recipients for personal prestige or engagement.',
      'Treating charity as leverage over a recipient’s dignity or autonomy.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-006', 'REF-I-001'],
  },

  'M02.B05.C01.S01.A07': {
    articleId: 'M02.B05.C01.S01.A07',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-012', 'WRK-017'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B05) يتناول الحج وتجربة المساواة والتجرد الإنساني.',
    editorialNoteEn: 'Phase 8 authoring exploring Hajj as a lived experience of humility, equality, and renewal.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والتاريخية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Human Sharia review'],
    sections: [
      {
        key: 'meaning',
        headingAr: 'رمزية التجرد والمساواة وضبط الانفعالات (Q/S/T)',
        headingEn: 'Humility, Equality & Emotional Restraint (Q/S/T)',
        epistemicTag: 'Q',
        bodyAr:
          'شرع الله الحج لمن استطاع إليه سبيلًا، ووضع له أدبًا سلوكيًا صارمًا في الزحام والمشقة: ﴿فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ﴾ (سورة البقرة: 197). فتتلاشى في الإحرام مظاهر الطبقية والألقاب، ويلتقي الناس من لغات وأعراق متعددة على صعيد واحد. وقد بيّن الغزالي في «الإحياء» (REF-T-005 — مع وجوب التحقق من أي حديث يورده) أن الحج رحلة مراجعة شاملة لحقيقة الدنيا والزهد في المظاهر الزائلة.',
        bodyEn:
          'Hajj establishes rigorous behavioral restraint amid crowds and effort: no obscenity, transgression, or quarreling (Surah al-Baqarah, 2:197). Ihram strips away visible markers of wealth and status, uniting diverse peoples on equal ground as an immersive school of humility and perspective (REF-T-005, independent Hadith grading required).',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-005'],
      },
      {
        key: 'application',
        headingAr: 'اختبار ما بعد الرحلة: بقاء الأخلاق في الحياة اليومية (I)',
        headingEn: 'After the Pilgrimage: Enduring Character (I)',
        epistemicTag: 'I',
        bodyAr:
          'تُقاس ثمرة الحج في رؤية الزاهد بما بعد العودة: هل ازداد الصبر والرحمة والتواضع والكفّ عن أذى الناس؟ كما تحترم الموسوعة شرط «الاستطاعة» المالية والبدنية (ZUH-02، DIG-01)، فلا يُشجَّع المرء على إغراق أسرته في الديون أو إهمال علاجه لأداء الحج غير الواجب عليه عند العجز.',
        bodyEn:
          'Zahed measures Hajj’s fruit in daily life afterward: greater patience, humility, fairness, and kindness. Equally, respecting the Islamic condition of financial and physical capacity protects families from undue debt or medical harm.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ماذا يفعل غير القادر ماديًا أو صحيًا على الحج؟', a: 'الحج مشروط بالاستطاعة؛ ولا يُكلِّف الله نفسًا إلا وسعها، وأبواب الخير والرحمة والتزكية مفتوحة في كل مكان.' },
    ],
    faqsEn: [
      { q: 'What about those unable to afford or endure Hajj?', a: 'Hajj is strictly conditional on capacity; countless paths of mercy, worship, and moral growth remain open everywhere.' },
    ],
    misconceptionsAr: [
      'التعامل مع الحج كرحلة تفاخر أو تظاهر اجتماعي باللقب.',
      'الإخلال بحقوق الناس والانفعال الشديد في الزحام رغم التحذير القرآني الصريح من الجدال.',
    ],
    misconceptionsEn: [
      'Treating Hajj as a prestige marker or boastful title.',
      'Justifying harshness or quarreling in crowds despite explicit Quranic limits.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-005', 'REF-T-014', 'REF-I-001'],
  },

  'M02.B05.C01.S01.A08': {
    articleId: 'M02.B05.C01.S01.A08',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-015', 'WRK-033'],
    editorialNoteAr: 'خاتمة المجلد الثاني (M02): تركيب جامع يربط العبادة بالأخلاق والاتزان النفسي والركائز الثلاث للموسوعة.',
    editorialNoteEn: 'Concluding synthesis of Volume II uniting worship, ethics, emotional equilibrium, and Zahed’s three pillars.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لخاتمة المجلد الثاني'],
    openVerificationItemsEn: ['Human Sharia and psychology review of Volume II synthesis'],
    sections: [
      {
        key: 'synthesis',
        headingAr: 'المعيار الصادق للعبادة: كيف تغيّر المعاملة والاتزان؟ (Q/S/T)',
        headingEn: 'The Honest Measure of Worship: Character & Balance (Q/S/T)',
        epistemicTag: 'T',
        bodyAr:
          'تُختَتم موضوعات المجلد الثاني (النفس والتزكية وأمراض القلوب) بقاعدة محورية أقرّتها نصوص القرآن والسنة (REF-Q-001، REF-S-001، REF-S-002) وقرّرها المحاسبي وابن القيم (REF-T-001، REF-T-008): إن العبادة الصادقة ليست فصلًا بين المحراب والشارع، بل تترك أثرًا تدريجيًا في صدق اللسان، وضبط الغضب، وحفظ الأمانة، ورحمة الضعفاء، وتقليل التعلق المرضي بالدنيا.',
        bodyEn:
          'Volume II concludes with a central principle rooted in Quran, Sunnah (REF-Q-001, REF-S-001, REF-S-002), and classical masters (REF-T-001, REF-T-008): authentic worship never splits sacred ritual from daily life; it steadily refines truthfulness, restraint, trustworthiness, mercy, and inner detachment from excess.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'compass',
        headingAr: 'خلاصة المجلد الثاني عبر البوصلة الأخلاقية وحدود العلم (I)',
        headingEn: 'Volume II Through the Ethical Compass & Scientific Humility (I)',
        epistemicTag: 'I',
        bodyAr:
          'تلتقي أركان موسوعة الزاهد الثلاثة في ثمرة هذا المجلد: «الزهد» يحرر القلب من أسر الشهوات والمال والمكانة، و«الفروسية» تحوّل التزكية إلى شجاعة وصدق وإنصاف في المعاملة، و«الرحمة والكرامة» هي الميزان الذي نختبر به كل قول أو ممارسة دينية أو نفسية. ومع كل ذلك تبقى الموسوعة أمينة على حدودها: التزكية والعبادة نورٌ وسندٌ عظيمان، لكنهما لا يغنيان عن الطب والعلاج النفسي المرخص حين يتعرض الإنسان لاضطراب سريري أو أذى يحتاج حمايةً متخصصة (REF-P-001، REF-P-008).',
        bodyEn:
          'All three Zahed pillars converge here: zuhd liberates the heart from enslavement to appetite and status; chivalry turns inner work into courage, honesty, and fairness; and mercy/dignity tests every claim. Yet humility remains vital: worship and spiritual growth illuminate life while standing alongside—never replacing—licensed clinical care and protection when illness or harm occurs (REF-P-001, REF-P-008).',
        citationIds: ['REF-P-001', 'REF-P-008', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ما الخطوة العملية لمن يشعر أن عبادته لا تظهر آثارها في أخلاقه؟', a: 'البدء بتقليل التناقض خطوة واحدة صغيرة: مراقبة اللسان، أو الاعتذار عن أذى محدد، أو استشارة مختص إذا كان هناك إجهاد أو اضطراب يعوق التوازن.' },
    ],
    faqsEn: [
      { q: 'What helps if ritual practice feels disconnected from character?', a: 'Start with one small concrete alignment—gentler speech, honest apology, or professional support if chronic distress blocks equilibrium.' },
    ],
    misconceptionsAr: [
      'قياس صلاح الإنسان بكثرة الشعائر الظاهرة دون نظر إلى أمانته ورحمته في بيته وعمله.',
      'تأويل استمرار الألم النفسي رغم الصلاة والعبادة بأنه دليل على فساد القلب.',
    ],
    misconceptionsEn: [
      'Measuring righteousness solely by visible ritual quantity while ignoring honesty and kindness.',
      'Interpreting persistent psychological pain despite worship as proof of spiritual failure.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-008', 'REF-I-001'],
  },
};
