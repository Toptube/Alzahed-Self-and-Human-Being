import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 6 Real Encyclopedic Authorship — Core Human Concepts:
 * Book M01.B03 (ALL 8 immutable existing IDs):
 * - M01.B03.C01.S01.A01 (الروح وحقيقة علم الإنسان بها) — expanded non-destructively from Phase 1 sample
 * - M01.B03.C01.S01.A02 (النفس وماهيتها وصفاتها)
 * - M01.B03.C01.S01.A03 (القلب المعنوي ومكانته)
 * - M01.B03.C01.S01.A04 (العقل والإدراك والتفكير)
 * - M01.B03.C01.S01.A05 (العلاقة بين العقل والقلب)
 * - M01.B03.C01.S01.A06 (الفرق بين المفاهيم الشرعية والمفاهيم النفسية والعصبية الحديثة)
 * - M01.B03.C01.S01.A07 (حدود المقارنة بين هذه المفاهيم)
 * - M01.B03.C02.S01.A01 (خريطة الأخطاء الشائعة في إسقاط المصطلحات الحديثة على التراث)
 * Plus foundational companion concept from M01.B02:
 * - M01.B02.C01.S01.A02 (الفطرة الإنسانية)
 *
 * Strict Governance:
 * - Zero synonym conflation across روح / نفس / قلب / عقل / فطرة.
 * - Distinct epistemic layers (`Q`, `S`, `T`, `P`, `I`) explicitly separated.
 * - Every `citationId` strictly synced inside `refIds` and verified against `REFERENCES_DB`.
 * - Internally published after independent second internal editorial review (`humanSpecialistReviewCompleted: false`).
 */

export const AUTHORED_M01_B03_AND_FITRAH: Record<string, FullArticleContent> = {
  'M01.B03.C01.S01.A01': {
    articleId: 'M01.B03.C01.S01.A01',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-011', 'WRK-012', 'WRK-013', 'WRK-022'],
    editorialNoteAr:
      'توسعة غير هدامة للمسودة التأسيسية الأولى (Phase 6): أُضيفت الطبقات اللغوية والمعجمية (الراغب وابن منظور)، والتفسيرية (ابن كثير — T)، والتراثية (الغزالي وابن القيم)، وحدود علوم الأعصاب (Gazzaniga)، مع توحيد citationIds داخل refIds.',
    editorialNoteEn:
      'Non-destructive Phase 6 expansion of the initial sample draft: added lexical layers (al-Raghib, Ibn Manzur), classical exegesis (Ibn Kathir — T), heritage analyses (al-Ghazali, Ibn al-Qayyim), and neuroscience boundaries (Gazzaniga), with strictly synced citationIds.',
    reviewNoteAr:
      'منشور داخليًا بعد اجتياز المراجعة الداخلية الثانية؛ تبقى المراجعة الشرعية واللغوية والعلمية البشرية ومطابقة صفحات المعاجم قيد التنفيذ.',
    reviewNoteEn:
      'Internally published after independent second internal review; human Sharia, linguistic, and neuroscience specialist reviews and exact lexicon pagination remain pending.',
    secondReviewSummaryAr:
      'تم التحقق من دقة الآيات (17:85، 32:9، 22:46)، وتفريق الدلالة القرآنية عن الاجتهاد الفلسفي، وعدم نسبة تفسير طاقي أو مادي قسري لمفهوم الروح.',
    secondReviewSummaryEn:
      'Verified Quranic texts (17:85, 32:9, 22:46), separated revealed boundaries from speculative philosophy, and ruled out pseudo-scientific energy or reductive brain mappings.',
    secondReviewFixesAr: [
      'إضافة المعجمين (REF-T-010 وREF-T-011) وكتاب الروح لابن القيم (REF-T-019) ومرجع علوم الأعصاب (REF-P-005).',
      'التصريح بأن الخلاف التراثي حول علاقة الروح بالنفس (أهما شيء واحد أم متمايزان) مسألة اجتهادية لا نصية قاطعة.',
    ],
    secondReviewFixesEn: [
      'Added classical lexicons (REF-T-010, REF-T-011), Ibn al-Qayyim’s Kitab al-Ruh (REF-T-019), and Gazzaniga (REF-P-005).',
      'Explicitly framed the classical debate over whether ruh and nafs are identical or distinct as scholarly inquiry, not dogma.',
    ],
    openVerificationItemsAr: [
      'مطابقة أرقام صفحات «المفردات» و«لسان العرب» و«كتاب الروح» ورقيًا.',
      'مراجعة شرعية بشرية لمسائل الروح والبرزخ.',
    ],
    openVerificationItemsEn: [
      'Verify print pagination for al-Mufradat, Lisan al-Arab, and Kitab al-Ruh.',
      'Human Sharia specialist review of metaphysical ruh discussions.',
    ],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: لماذا يبدأ فهم الإنسان بمعرفة ما نعلم وما لا نعلم؟',
        headingEn: 'Introduction: Beginning with What We Know—and Do Not Know',
        epistemicTag: 'I',
        bodyAr:
          'يُكثر القراء والباحثون من استعمال كلمات الروح والنفس والقلب والعقل وكأنها مترادفات كاملة، أو وكأن كل كلمة تقابل عضوًا ماديًا منفصلًا داخل الجسد. تحرير الفروق بين هذه المصطلحات يمنع كثيرًا من الاضطراب الفكري عند قراءة القرآن الكريم أو كتب التراث أو دراسات الأعصاب الحديثة. ويبدأ هذا المدخل بـ«الروح» تحديدًا لأنها تضع قاعدة التواضع العلمي منذ السطر الأول.',
        bodyEn:
          'Readers often treat ruh, nafs, qalb, and aql as interchangeable synonyms or physical organs. Distinguishing their functions prevents deep confusion across scripture, classical heritage, and neuroscience. Starting with ruh anchors epistemic humility from the very first entry.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'lexical',
        headingAr: 'الدلالة اللغوية والمعجمية للروح (T)',
        headingEn: 'Lexical & Semantic Meaning of Ruh (T)',
        epistemicTag: 'T',
        bodyAr:
          'يبيّن المعجميون كالراغب الأصفهاني في «المفردات» وابن منظور في «لسان العرب» أن أصل جذر (ر و ح) يدور حول السَّعة واللطافة والتنفُّس والانبعاث بالحياة. ويستعمل القرآن لفظ «الروح» في سياقات متعددة منها: مبدأ الحياة التي نفخها الله في الإنسان، ومنها جبريل عليه السلام (الروح الأمين)، ومنها الوحي والسكينة والتأييد الإلهي؛ فلا يجوز حمل اللفظ في كل آية على معنى واحد ميكانيكي دون مراعاة السياق.',
        bodyEn:
          'Classical lexicographers—al-Raghib al-Asfahani (al-Mufradat) and Ibn Manzur (Lisan al-Arab)—trace the root (r-w-h) to breadth, subtlety, breath, and life. In Quranic usage, ruh shifts according to context: the animating divine principle, the angel Gabriel, revelation, or divine support. Reading every occurrence as one flat technical meaning violates Arabic semantics.',
        citationIds: ['REF-T-010', 'REF-T-011'],
      },
      {
        key: 'quran',
        headingAr: 'التأصيل القرآني (Q): سرّ الحياة وحدود العلم البشري',
        headingEn: 'Quranic Foundation (Q): Mystery of Life & Limits of Knowledge',
        epistemicTag: 'Q',
        bodyAr:
          'بيّن القرآن الكريم بوضوح حدود المعرفة البشرية بماهية الروح في قوله تعالى: ﴿وَيَسْأَلُونَكَ عَنِ الرُّوحِ ۖ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا﴾ (سورة الإسراء: 85). وذكر تكريم الإنسان بنفخ الروح فيه ومنحه أدوات الإدراك في قوله تعالى: ﴿ثُمَّ سَوَّاهُ وَنَفَخَ فِيهِ مِن رُّوحِهِ ۖ وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ ۚ قَلِيلًا مَّا تَشْكُرُونَ﴾ (سورة السجدة: 9). كما ربط بين القلب والفهم الأخلاقي في قوله تعالى: ﴿أَفَلَمْ يَسِيرُوا فِي الْأَرْضِ فَتَكُونَ لَهُمْ قُلُوبٌ يَعْقِلُونَ بِهَا﴾ (سورة الحج: 46).',
        bodyEn:
          'The Quran explicitly bounds human certainty regarding the spirit: "They ask you about the spirit. Say: the spirit is of the affair of my Lord, and you have been given of knowledge only a little" (Surah al-Isra, 17:85). It also links the gift of life with sensory and reflective faculties (Surah al-Sajdah, 32:9) and speaks of "hearts with which they reason" (Surah al-Hajj, 22:46).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'القراءة التفسيرية والتراثية: هل الروح والنفس واحد؟ (T)',
        headingEn: 'Exegetical & Heritage Debate: Are Ruh and Nafs Distinct? (T)',
        epistemicTag: 'T',
        bodyAr:
          'تناول المفسرون كابن كثير (تفسير القرآن العظيم، REF-Q-002 — تصنيف فعلي T) وأبو حامد الغزالي في «إحياء علوم الدين» (مبحث عجائب القلب وبيان معاني الروح والنفس والقلب والعقل) وابن قيم الجوزية في «كتاب الروح» العلاقة بين الروح والنفس. ومن أبرز خلاصاتهم — مع اختلافهم في العبارة والتأصيل — أن إطلاق «الروح» يغلب عند الإشارة إلى مبدأ الحياة واللطيفة الربانية، بينما يغلب إطلاق «النفس» عند الإشارة إلى الذات المتصفة بالدوافع والصفات والأخلاق. وتؤكد موسوعة الزاهد أن تفاصيل هذه المباحث الفلسفية والبرزخية تُعرض بصفتها اجتهادات تراثية محترمة، لا باعتبارها نصوصًا قطعية معصومة.',
        bodyEn:
          'Classical thinkers—Ibn Kathir (REF-Q-002, effectively heritage class T), al-Ghazali (Ihya Ulum al-Din), and Ibn al-Qayyim (Kitab al-Ruh)—extensively debated whether ruh and nafs denote one reality viewed from different angles or two distinct entities. Generally, ruh emphasizes the animating principle, while nafs highlights the self bearing drives and moral states. Zahed presents these nuanced discussions honestly as heritage scholarship, not infallible scripture.',
        citationIds: ['REF-Q-002', 'REF-T-005', 'REF-T-019'],
      },
      {
        key: 'neuro_limits',
        headingAr: 'التمييز عن العلوم العصبية الحديثة (P) والادعاءات الطاقية (I)',
        headingEn: 'Boundary Against Neuroscience Reduction & Pop Energy Myths (P / I)',
        epistemicTag: 'P',
        bodyAr:
          'تدرس علوم الأعصاب المعرفية (مثل Gazzaniga et al., REF-P-005) البنية البيولوجية والأنشطة الكهربائية والكيميائية للدماغ المرتبطة بالوعي والإدراك والانفعال. هذه المعرفة بالغة الأهمية في فهم الدماغ وأمراضه، لكنها لا تستطيع — بحكم أدواتها المادية التجريبية — أن تقيس «الروح» بالمعنى الغيبي القرآني أو تنفيها. وفي المقابل ترفض موسوعة الزاهد الزجّ بكلمة «الروح» في خطابات «الطاقة الكونية» أو القياسات الوهمية غير المسندة بدليل شرعي ولا علمي.',
        bodyEn:
          'Cognitive neuroscience (e.g., Gazzaniga et al., REF-P-005) maps vital biological, electrical, and chemical correlates of consciousness and emotion. Because its instruments are empirical and material, it neither measures nor refutes the metaphysical ruh. Equally, Zahed firmly rejects pseudo-scientific "energy healing" rhetoric invoking ruh without scriptural or empirical grounding.',
        citationIds: ['REF-P-005', 'REF-I-001'],
      },
      {
        key: 'functional_summary',
        headingAr: 'خلاصة الفروق الوظيفية مع المداخل الأربعة التالية (I)',
        headingEn: 'Summary Bridge to Companion Concepts (I)',
        epistemicTag: 'I',
        bodyAr: 'تتكامل المداخل التالية في رسم خريطة واحدة متزنة للإنسان دون ترادف مخل:',
        bodyEn: 'This entry pairs with four dedicated companion entries—each non-synonymous:',
        bulletsAr: [
          'الروح (M01.B03.C01.S01.A01): مبدأ الحياة وسرها الغيبي وحدود علم الإنسان بها.',
          'النفس (M01.B03.C01.S01.A02): الذات الحية ودوافعها ومراتبها الأخلاقية القابلة للتزكية.',
          'القلب المعنوي (M01.B03.C01.S01.A03): مركز القصد والإرادة والبصيرة والوجدان الأخلاقي.',
          'العقل (M01.B03.C01.S01.A04): ملكة التمييز والتبصر والنظر في العواقب.',
          'الفطرة (M01.B02.C01.S01.A02): الاستعداد الخَلْقي الأصلي الذي يتفاعل مع التربية والبيئة.',
        ],
        bulletsEn: [
          'Ruh (M01.B03.C01.S01.A01): Life-giving divine mystery and limits of human knowledge.',
          'Nafs (M01.B03.C01.S01.A02): Experiencing self, drives, and modifiable moral states.',
          'Qalb (M01.B03.C01.S01.A03): Seat of intention, conscience, and moral insight.',
          'Aql (M01.B03.C01.S01.A04): Capacity for discernment, reasoning, and foresight.',
          'Fitra (M01.B02.C01.S01.A02): Innate human disposition interacting with upbringing and context.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الروح والقلب العضوي أو بين الروح وموجات الدماغ الكهربائية.',
      'التفسير الحرفي غير المنضبط لمصطلح «الروح» بمفاهيم طاقية أو خرافية لا أصل لها.',
      'عدّ جميع أقوال الفلاسفة أو المتكلمين في ماهية الروح عقائد قطعية ثابتة بالنص.',
    ],
    misconceptionsEn: [
      'Equating ruh with brain waves, electrical impulses, or an anatomical organ.',
      'Invoking ungrounded pseudo-scientific "energy" concepts to define ruh.',
      'Treating debated philosophical theories about ruh as infallible scriptural dogma.',
    ],
    faqsAr: [
      {
        q: 'هل يُحرّم النص القرآني دراسة الوعي والدماغ؟',
        a: 'لا مطلقًا؛ بل يحث القرآن على التفكر والنظر في الآفاق والأنفس. ما يضعه النص هو التواضع العلمي فيما يخص حقيقة «الروح» الغيبية، لا منع دراسة الدماغ أو الوعي أو العلاج النفسي.',
      },
      {
        q: 'هل يوجد فرق متفق عليه بالكامل بين الروح والنفس؟',
        a: 'الاستخدام السياقي يميّز بينهما غالبًا: الروح أصل الحياة والسر الغيبي، والنفس الذات المتصفة بالدوافع والتقلب الأخلاقي. أما هل هما عين واحدة بصفتين أم كيانان متغايران ففيه خلاف علمي وتراثي معروف يُعرض بأمانة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does Surah al-Isra 17:85 discourage neuroscience or consciousness studies?',
        a: 'Not at all. The Quran encourages reflecting on nature and human life; it sets humility regarding the metaphysical essence of ruh, not a prohibition on empirical brain research.',
      },
      {
        q: 'Is there a single unanimous classical formula separating ruh and nafs?',
        a: 'Contextually, ruh points toward the animating principle while nafs highlights the self with drives and moral states. Whether they represent two aspects of one essence or distinct entities remains a documented classical debate.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-005', 'REF-T-010', 'REF-T-011', 'REF-T-019', 'REF-P-005', 'REF-I-001'],
  },

  'M01.B03.C01.S01.A02': {
    articleId: 'M01.B03.C01.S01.A02',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-011', 'WRK-013', 'WRK-014', 'WRK-015', 'WRK-022'],
    editorialNoteAr:
      'مدخل تأسيسي مؤلَّف في المرحلة السادسة ومراجَع داخليًا مرة ثانية. يحرر دلالة «النفس» دون دمجها بالروح أو بالأنا التحليلية الفرويدية (Ego/Id) على نحو تعسفي.',
    editorialNoteEn:
      'Phase 6 foundational entry passing second independent internal review. Clarifies nafs without forcing equivalence with ruh or Freudian constructs (Id/Ego).',
    reviewNoteAr: 'منشور داخليًا؛ لم تبدأ المراجعة الشرعية واللغوية والنفسية البشرية المتخصصة بعد.',
    reviewNoteEn: 'Internally published; human Sharia, linguistic, and psychology specialist reviews not started yet.',
    secondReviewSummaryAr:
      'تم التحقق من رسم الآيات (39:42، 91:7–9، 12:53، 75:2، 89:27)، واستبعاد الإحالة المظلية REF-T-006 لصالح REF-T-007 وREF-T-008 وREF-T-019، وفصل مفهوم النفس القرآنية عن التقسيم الفرويدي.',
    secondReviewSummaryEn:
      'Verified Quranic wording (39:42, 91:7–9, 12:53, 75:2, 89:27), used standalone REF-T-007/008/019, and separated Quranic nafs from Freudian Id/Ego/Superego.',
    secondReviewFixesAr: ['إزالة أي ادعاء بأن مراتب النفس الثلاث تطابق حرفيًا الهو والأنا والأنا الأعلى.'],
    secondReviewFixesEn: ['Explicitly rejected literal equation of the three Quranic states with Id, Ego, and Superego.'],
    openVerificationItemsAr: ['مطابقة صفحات لسان العرب والمفردات ومدارج السالكين عند الاقتباس الحرفي.'],
    openVerificationItemsEn: ['Print pagination checks for Lisan al-Arab, al-Mufradat, and Madarij al-Salikin.'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: تعدد استعمال «النفس» وتجنّب الفهم الجامد',
        headingEn: 'Introduction: Avoiding Rigid, Single-Slot Definitions',
        epistemicTag: 'I',
        bodyAr:
          'من أكثر الأخطاء انتشارًا حصر كلمة «النفس» في معناها السلبي وكأنها مجرد عدو داخلي للإنسان، مع أن القرآن الكريم يستعملها للدلالة على الذات الإنسانية كلها بما فيها من مسؤولية وكرامة واستعداد للخير أو الشر. يبني هذا المدخل خريطة دلالية متوازنة لمفهوم النفس وعلاقتها بالدوافع والتزكية.',
        bodyEn:
          'A widespread misconception reduces nafs solely to a negative inner enemy. In reality, the Quran uses nafs for the whole human self—capable of dignity, accountability, transgression, or serenity. This entry maps its balanced semantic range.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'lexical',
        headingAr: 'الدلالة اللغوية والمعجمية (T)',
        headingEn: 'Lexical & Semantic Usage (T)',
        epistemicTag: 'T',
        bodyAr:
          'في «لسان العرب» لابن منظور و«المفردات» للراغب الأصفهاني، يُستعمل لفظ «النفس» على معانٍ متقاربة أبرزها: عين الشيء وذاته، والروح التي تحيا بها الجوارح، والدم في بعض الاستعمالات اللغوية، والقوة المائلة للشهوة والغضب والأفعال الإرادية في السياق الأخلاقي. ومن ثم فإن ترجمة الكلمة إلى «ego» أو «mind» وحدهما تُضيّق دلالتها العربية والقرآنية.',
        bodyEn:
          'In Lisan al-Arab and al-Mufradat, nafs denotes the self/essence of a person, the living principle, and in moral discourse the seat of desires, emotion, and volition. Translating nafs rigidly as only "ego" or "mind" distorts its Arabic semantic breadth.',
        citationIds: ['REF-T-010', 'REF-T-011'],
      },
      {
        key: 'quran',
        headingAr: 'الدلالة القرآنية (Q): الذات المتغيّرة وقابليتها للتزكية',
        headingEn: 'Quranic Usage (Q): Dynamic Selfhood & Purification',
        epistemicTag: 'Q',
        bodyAr:
          'يرد لفظ «النفس» في القرآن الكريم بمساحة دلالية رحبة: فمنها الدلالة على النفس عند النوم والموت في قوله تعالى: ﴿اللَّهُ يَتَوَفَّى الْأَنفُسَ حِينَ مَوْتِهَا وَالَّتِي لَمْ تَمُتْ فِي مَنَامِهَا ۖ فَيُمْسِكُ الَّتِي قَضَىٰ عَلَيْهَا الْمَوْتَ وَيُرْسِلُ الْأُخْرَىٰ إِلَىٰ أَجَلٍ مُّسَمًّى﴾ (سورة الزمر: 42). ومنها الدلالة على قابليتها الفطرية للخير والشر ومسؤولية تزكيتها: ﴿وَنَفْسٍ وَمَا سَوَّاهَا ۝ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ۝ قَدْ أَفْلَحَ مَن زَكَّاهَا﴾ (سورة الشمس: 7–9). ثم وصف أوضاعها المتحولة: الأمارة بالسوء (يوسف: 53)، واللوامة (القيامة: 2)، والمطمئنة (الفجر: 27).',
        bodyEn:
          'The Quran employs nafs across rich registers: selfhood taken during death and sleep (Surah al-Zumar, 39:42); the moral canvas capable of both harm and virtue with flourishing tied to purification (Surah al-Shams, 91:7–9); and shifting experiential states—commanding (12:53), self-reproaching (75:2), and tranquil (89:27).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'النفس في التراث الإسلامي (T) (مع رابط لمدخل مراتب النفس)',
        headingEn: 'Nafs in Classical Islamic Thought (T)',
        epistemicTag: 'T',
        bodyAr:
          'يركز ابن كثير (REF-Q-002 — T) في تفسيره لآيات النفس على وحدة المسؤولية البشرية، ويدرس ابن قيم الجوزية في «إغاثة اللهفان» (REF-T-007) و«مدارج السالكين» (REF-T-008) و«كتاب الروح» (REF-T-019) تقلبات النفس بين الهوى والمجاهدة واليقظة. وقد استقر لدى جمهور المربين المسلمين أن الأوصاف الثلاثة (الأمارة، اللوامة، المطمئنة) أحوالٌ تتعاقب على الإنسان الواحد بحسب وعيه وعاداته، لا «طبقات تشريحية» ولا تصنيفات أبدية ثابتة للأفراد. (انظر التفصيل التطبيقي لمراتب النفس في مدخل M02.B01.C01.S01.A04 منعًا للتكرار).',
        bodyEn:
          'Exegetes such as Ibn Kathir (REF-Q-002 — T) and scholars such as Ibn al-Qayyim across Ighathat al-Lahfan (REF-T-007), Madarij al-Salikin (REF-T-008), and Kitab al-Ruh (REF-T-019) treat ammara, lawwama, and mutmainna largely as dynamic moral states within one person rather than permanent personality types. (See M02.B01.C01.S01.A04 for the detailed states synthesis.)',
        citationIds: ['REF-Q-002', 'REF-T-007', 'REF-T-008', 'REF-T-019'],
      },
      {
        key: 'scientific_boundary',
        headingAr: 'الفرق عن «الذات» و«الأنا» في علم النفس الحديث (P)',
        headingEn: 'Distinction from "Self" & Freudian "Ego/Id" (P)',
        epistemicTag: 'P',
        bodyAr:
          'في تاريخ علم النفس الحديث (Schultz & Schultz, REF-P-007; Freud, REF-P-012) طرح سيغموند فرويد نموذجًا بنيويًا (الهو/الأنا/الأنا الأعلى) ينطلق من افتراضات صراع غريزي لاشعوري محددة بسياق القرن العشرين في فيينا. وقد تقترب بعض الملاحظات السريرية حول الاندفاع والضمير من تجربة النفس الإنسانية وصفًا، غير أن المطابقة الحرفية بين «النفس الأمارة» و«الهو» أو بين «النفس اللوامة» و«الأنا الأعلى» خطأ منهجي؛ لأن المفاهيم القرآنية أخلاقية ووجودية متصلة بالمسؤولية أمام الله، لا ميكانيكيات طاقة نفسية مغلقة.',
        bodyEn:
          'In modern psychological history (REF-P-007; Freud, REF-P-012), Freud’s structural model (Id/Ego/Superego) arose from specific early 20th-century psychoanalytic assumptions. While descriptive parallels regarding impulse and conscience exist, equating nafs al-ammara literally with Id or lawwama with Superego commits a category error—ignoring the moral, intentional, and transcendent context of Quranic usage.',
        citationIds: ['REF-P-007', 'REF-P-012'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن «النفس» شر محض ينبغي قمعه أو إهانته، لا كيان مكرّم قابل للتهذيب.',
      'المطابقة الحرفية بين مراتب النفس القرآنية وبين تقسيم فرويد (Id / Ego / Superego).',
      'وصم الأشخاص بأسماء مراتب النفس كصفات أبدية جامدة.',
    ],
    misconceptionsEn: [
      'Viewing the nafs as purely evil rather than a dignified self capable of growth.',
      'Equating Quranic soul states directly with Freud’s Id, Ego, and Superego.',
      'Using ammara or lawwama as permanent judgmental labels for individuals.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق الجوهري بين الروح والنفس في الاستخدام العملي للموسوعة؟',
        a: 'الروح تشير غالبًا إلى مبدأ الحياة وسرها الغيبي وحدود علم الإنسان بها، بينما تشير النفس إلى الذات الفاعلة ذات الدوافع والعادات والقابلة للتزكية والمحاسبة.',
      },
    ],
    faqsEn: [
      {
        q: 'How does the encyclopedia practically distinguish ruh from nafs?',
        a: 'Ruh points primarily to the life-giving divine mystery and limits of knowledge; nafs highlights the experiencing, acting self with drives and ethical malleability.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-007', 'REF-T-008', 'REF-T-010', 'REF-T-011', 'REF-T-019', 'REF-P-007', 'REF-P-012', 'REF-I-001'],
  },

  'M01.B03.C01.S01.A03': {
    articleId: 'M01.B03.C01.S01.A03',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-011', 'WRK-012', 'WRK-013', 'WRK-018'],
    editorialNoteAr:
      'مدخل تأسيسي مؤلَّف في المرحلة السادسة ومراجَع داخليًا مرة ثانية. يميز بوضوح بين القلب العضوي (المضخة الدموية) وبين القلب المعنوي بوصفه مركز القصد والبصيرة والوجدان الأخلاقي.',
    editorialNoteEn:
      'Phase 6 foundational entry passing second internal editorial review. Clearly separates the anatomical cardiac muscle from the spiritual/moral qalb.',
    reviewNoteAr: 'منشور داخليًا؛ لم تبدأ المراجعة الشرعية واللغوية والعلمية البشرية المتخصصة بعد.',
    reviewNoteEn: 'Internally published; human Sharia, linguistic, and scientific reviews not started yet.',
    secondReviewSummaryAr:
      'تم التحقق من نصوص القرآن (26:89، 50:37، 22:46)، وتخريج حديث النعمان بن بشير (البخاري #52 / مسلم #1599) وحديث مسلم #2564، وعدم المبالغة في أبحاث الجهاز العصبي القلبي.',
    secondReviewSummaryEn:
      'Verified Quranic citations (26:89, 50:37, 22:46), authentic Hadith wording (Bukhari #52 / Muslim #1599; Muslim #2564), and cautious treatment of physiological cardiac findings.',
    secondReviewFixesAr: ['حذف أي استشهاد بدراسات «ذاكرة القلب» غير المحكمة، والاقتصار على التمييز البيولوجي السليم.'],
    secondReviewFixesEn: ['Excluded speculative "heart memory" pop claims; maintained strict biological-spiritual separation.'],
    openVerificationItemsAr: ['مطابقة صفحات الإحياء (مع تخريج مستقل لأي حديث فيه) وصفحات أمراض القلوب لابن تيمية.'],
    openVerificationItemsEn: ['Print pagination for Ihya (plus independent Hadith grading) and Ibn Taymiyya’s Amrad al-Qulub.'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: القلب المعنوي في قلب التجربة الأخلاقية',
        headingEn: 'Introduction: The Spiritual Heart at the Core of Moral Life',
        epistemicTag: 'I',
        bodyAr:
          'يتصدر مفهوم «القلب» خطاب التزكية والأخلاق في الإسلام لأنه يمثل نقطة التقاء القصد والإيمان والمحبة والخوف والرحمة. ومع ذلك يقع بعض القراء في خلط مادي مخلّ حين يظن أن المقصود بالقلب القاسي أو السليم أو الغافل هو عضلة القلب البيولوجية وحدها، أو حين يستسلم لقصص شعبية غير موثقة عن «ذاكرة قلبية» تنسف دور الدماغ.',
        bodyEn:
          'Qalb stands at the center of Islamic moral discourse as the meeting place of intention, empathy, devotion, and courage. Yet misunderstanding arises whenever readers reduce a "sound" or "heedless" heart to cardiac muscle tissue or adopt unverified popular tales about literal cellular memories replacing brain function.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'lexical',
        headingAr: 'الدلالة اللغوية للجذر (ق ل ب) (T)',
        headingEn: 'Lexical Meaning of Root (q-l-b) (T)',
        epistemicTag: 'T',
        bodyAr:
          'يُشير الراغب الأصفهاني وابن منظور إلى أن جذر (ق ل ب) يحمل معنى التحول والتقلب والانصراف من حال إلى حال، وقد سُمّي القلبُ قلبًا لكثرة تقلبه، كما يُعبَّر به عن خالص كل شيء ولبّه. ويُطلق في العربية تارةً على العضو الجسدي المعروف في الصدر، وتارةً — وهو الأوسع في الخطاب الأخلاقي والروحي — على اللطيفة الإنسانية المدركة والمريدة.',
        bodyEn:
          'Al-Raghib and Ibn Manzur connect the root (q-l-b) to turning, shifting, and transformation—as well as the core or essence of a thing. Arabic uses qalb both for the physical organ in the chest and, far more frequently in ethical texts, for the moral-perceptive center of human intention.',
        citationIds: ['REF-T-010', 'REF-T-011'],
      },
      {
        key: 'quran',
        headingAr: 'التأصيل القرآني (Q)',
        headingEn: 'Quranic Foundation (Q)',
        epistemicTag: 'Q',
        bodyAr:
          'ينسب القرآن الكريم إلى القلب أوصافًا أخلاقية ووجدانية وإدراكية عالية: كالسلامة في قوله تعالى: ﴿إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ﴾ (سورة الشعراء: 89)، واليقظة والحضور في قوله تعالى: ﴿إِنَّ فِي ذَٰلِكَ لَذِكْرَىٰ لِمَن كَانَ لَهُ قَلْبٌ أَوْ أَلْقَى السَّمْعَ وَهُوَ شَهِيدٌ﴾ (سورة ق: 37)، والتفكر والبصيرة في قوله تعالى: ﴿فَإِنَّهَا لَا تَعْمَى الْأَبْصَارُ وَلَٰكِن تَعْمَى الْقُلُوبُ الَّتِي فِي الصُّدُورِ﴾ (سورة الحج: 46).',
        bodyEn:
          'The Quran attributes profound moral and perceptive qualities to the heart: soundness (Surah al-Shuara, 26:89), receptive presence (Surah Qaf, 50:37), and inner insight versus moral blindness (Surah al-Hajj, 22:46).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'sunnah',
        headingAr: 'التأصيل من السنة النبوية الصحيحة (S)',
        headingEn: 'Prophetic Sunnah Foundation (S)',
        epistemicTag: 'S',
        bodyAr:
          'تؤكد السنة النبوية الصحيحة مركزية القلب في صلاح الإنسان الظاهر والباطن: ففي حديث النعمان بن بشير رضي الله عنهما المتفق عليه: «أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً، إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلَا وَهِيَ الْقَلْبُ» (صحيح البخاري، كتاب الإيمان، رقم 52؛ وصحيح مسلم، كتاب المساقاة، رقم 1599). وفي حديث أبي هريرة رضي الله عنه: «إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَٰكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ» (صحيح مسلم، كتاب البر والصلة والآداب، رقم 2564).',
        bodyEn:
          'Authenticated Prophetic tradition underscores the heart’s centrality to moral integrity: the agreed-upon narration of al-Nu’man ibn Bashir states that within the body is a piece of flesh whose soundness or corruption governs the whole body—the heart (Sahih al-Bukhari, Book of Faith, #52; Sahih Muslim #1599). Another authentic narration affirms that God looks not at outward forms or wealth, but at hearts and deeds (Sahih Muslim #2564).',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_neuro',
        headingAr: 'التراث الإسلامي (T) مقابل الفسيولوجيا العصبية (P)',
        headingEn: 'Classical Heritage (T) vs. Neuro-Cardiology (P)',
        epistemicTag: 'T',
        bodyAr:
          'حلّل الغزالي في «إحياء علوم الدين» (مبحث عجائب القلب — مع وجوب تخريج أي حديث منه مستقلًا) وابن تيمية في «أمراض القلوب وشفاؤها» آفات القلب المعنوي كالشح والكبر والحسد والشهوة والشبهة. وفي المقابل تدرس علوم الأعصاب والطب الحديث (REF-P-005) الدماغ والجهاز العصبي الذاتي وتفاعلهما الفسيولوجي مع القلب العضوي في حالات التوتر والقلق والهدوء. التفاعل البيولوجي بين الدماغ والقلب حقيقة ثابتة طبيًا، لكنها لا تعني اختزال «سلامة القلب» الأخلاقية والشرعية في معدل نبض أو تخطيط كهربائي.',
        bodyEn:
          'Al-Ghazali (Ihya, with mandatory independent Hadith grading) and Ibn Taymiyya (Amrad al-Qulub) analyzed moral ailments of the spiritual heart such as envy, arrogance, unchecked desire, and corrosive doubt. Modern neuroscience (REF-P-005) accurately maps autonomic brain-heart interaction during stress and calm—yet physiological regulation does not equate to moral soundness of the qalb.',
        citationIds: ['REF-T-005', 'REF-T-018', 'REF-P-005'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن «مرض القلب» القرآني يعني اضطرابًا عضويًا في الشرايين أو الصمامات.',
      'توظيف أمراض القلب الحقيقية أو الاكتئاب السريري كدليل على «فساد القلب الإيماني».',
    ],
    misconceptionsEn: [
      'Confusing spiritual ailments of the heart with coronary or valvular heart disease.',
      'Treating clinical depression or cardiovascular illness as proof of a corrupt spiritual heart.',
    ],
    faqsAr: [
      {
        q: 'هل يُقصد بحديث «مضغة... ألا وهي القلب» علاقة روحية أم طبية؟',
        a: 'الحديث جاء في سياق الحلال والحرام واتقاء الشبهات، فمقصده الأول صلاح القصد والتقوى والأخلاق الذي ينعكس على سلوك الجوارح كلها، ولا يُنافي في الوقت ذاته أهمية سلامة العضو الحيوي طبيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Is the "piece of flesh... the heart" Hadith primarily anatomical or moral?',
        a: 'Its immediate context is integrity regarding the lawful, unlawful, and doubtful—highlighting how inner intention and moral conscience steer outward conduct.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-010', 'REF-T-011', 'REF-T-018', 'REF-P-005', 'REF-I-001'],
  },

  'M01.B03.C01.S01.A04': {
    articleId: 'M01.B03.C01.S01.A04',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-011', 'WRK-013', 'WRK-017'],
    editorialNoteAr:
      'مدخل تأسيسي مؤلَّف في المرحلة السادسة ومراجَع داخليًا مرة ثانية. يميز بين «العقل» كوظيفة تمييز وضبط أخلاقي في العربية والقرآن وبين «العمليات المعرفية العصبية» في علم النفس الحديث.',
    editorialNoteEn:
      'Phase 6 foundational entry passing second internal review. Distinguishes Quranic/classical aql (discernment and moral restraint) from cognitive processes in modern psychology.',
    reviewNoteAr: 'منشور داخليًا؛ لم تبدأ المراجعة الشرعية واللغوية وعلم النفس المعرفي البشرية بعد.',
    reviewNoteEn: 'Internally published; human Sharia, linguistic, and cognitive psychology reviews pending.',
    secondReviewSummaryAr: 'تم التحقق من النص القرآني (67:10، 22:46)، وعدم استخدام حديث «أول ما خلق الله العقل» الضعيف/الموضوع، وربط مراجع علم النفس المعرفي (REF-P-004/005) بدقة.',
    secondReviewSummaryEn: 'Verified Quranic citations (67:10, 22:46), strictly excluded weak/fabricated "first thing created was intellect" narrations, and linked Eysenck & Keane / Gazzaniga accurately.',
    secondReviewFixesAr: ['الامتناع التام عن الاستشهاد بالأحاديث الضعيفة أو الموضوعة الشائعة في فضل العقل.'],
    secondReviewFixesEn: ['Strictly avoided widely circulated weak or fabricated narrations praising intellect.'],
    openVerificationItemsAr: ['مطابقة صفحات المعاجم وتهذيب الأخلاق وفصول REF-P-004.'],
    openVerificationItemsEn: ['Print pagination for lexicons, Tahdhib al-Akhlaq, and specific REF-P-004 chapters.'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: العقل ليس برودة عاطفية ولا جدلًا مجردًا',
        headingEn: 'Introduction: Intellect Is Neither Cold Detachment Nor Mere Trivia',
        epistemicTag: 'I',
        bodyAr:
          'في كثير من الاستعمالات الحديثة يُصوَّر «العقل» كآلة حسابية باردة تقف في مقابل المشاعر والقيم. غير أن التراث اللغوي والقرآني يقدّم صورة أعمق بكثير: العقل هو الملكة التي تضبط الاندفاع، وتميّز الحق من الباطل، وتقرأ عواقب الأفعال قبل الإقدام عليها.',
        bodyEn:
          'Modern stereotypes often reduce intellect to cold, emotionless calculation. Classical Arabic and Quranic usage present a fuller picture: aql is the faculty that restrains destructive impulse, weighs evidence, and foresees moral consequences.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'lexical',
        headingAr: 'الدلالة اللغوية للجذر (ع ق ل) (T)',
        headingEn: 'Lexical Meaning of Root (a-q-l) (T)',
        epistemicTag: 'T',
        bodyAr:
          'يفيد الجذر (ع ق ل) في «لسان العرب» و«المفردات» معنى المنع والربط والشدّ (كعقال الناقة الذي يمنعها من الشرود). ولهذا سُمّي العقل عقلًا لأنه يعقل صاحبه — أي يمنعه — عن اتباع الهوى المهلك والتصرف الأهوج. وهذه الإشارة اللغوية تُبرز الصلة الوثيقة بين التفكير الرصين وبين ضبط الذات السلوكي.',
        bodyEn:
          'The root (a-q-l) signifies binding, restraining, and holding back from harm (like hobbling a camel so it does not bolt). Classical lexicography thus links intelligence intrinsically with ethical self-restraint and behavioral responsibility.',
        citationIds: ['REF-T-010', 'REF-T-011'],
      },
      {
        key: 'quran',
        headingAr: 'التأصيل القرآني (Q): فعلٌ مسؤول لا مجرد صفة',
        headingEn: 'Quranic Usage (Q): Active, Responsible Reasoning',
        epistemicTag: 'Q',
        bodyAr:
          'يأتي لفظ العقل في القرآن الكريم بصيغة الفعل غالبًا (يعقلون، تعقلون، نعقل) للدلالة على ممارسة ذهنية نشطة متصلة بالسمع والنظر وتحمل المسؤولية: ﴿وَقَالُوا لَوْ كُنَّا نَسْمَعُ أَوْ نَعْقِلُ مَا كُنَّا فِي أَصْحَابِ السَّعِيرِ﴾ (سورة الملك: 10). ومن ثم لا يتحقق «التعقل» بوفرة المعلومات وحدها، بل بترجمة الفهم إلى رشد وعدل وكفّ للأذى.',
        bodyEn:
          'Notably, the Quran uses aql predominantly as a verb ("they reason," "you reflect"), portraying sound reasoning as active engagement combining attentive listening with moral accountability (Surah al-Mulk, 67:10). Information alone never equals wisdom.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage_cognitive',
        headingAr: 'التراث الأخلاقي (T) وعلم النفس المعرفي الحديث (P)',
        headingEn: 'Virtue Ethics (T) & Modern Cognitive Psychology (P)',
        epistemicTag: 'P',
        bodyAr:
          'وضع ابن مسكويه في «تهذيب الأخلاق» (REF-T-003) وظيفة التمييز العقلي في قيادة القوى الغضبية والشهوانية نحو الاعتدال، وربط ابن خلدون في «المقدمة» (REF-T-014) نمو الملكات الفكرية بالتجربة والعمران. وفي علم النفس المعرفي المعاصر (Eysenck & Keane, REF-P-004) وعلوم الأعصاب (Gazzaniga et al., REF-P-005)، تُدرس العمليات التنفيذية في القشرة الجبهية (كالانتباه، والذاكرة العاملة، والتخطيط، وكبح الاستجابة الاندفاعية). وتفيد هذه الأبحاث في توضيح الآليات العصبية الداعمة للتروّي واتخاذ القرار، لكنها لا تستنفد معنى «الرشد الأخلاقي» الذي يُوجّه تلك القدرات نحو الخير أو الشر.',
        bodyEn:
          'Ibn Miskawayh (REF-T-003) framed rational discernment as steering anger and appetite toward moderation; Ibn Khaldun (REF-T-014) analyzed how social environments cultivate cognitive habits. Modern cognitive psychology (Eysenck & Keane, REF-P-004) and neuroscience (Gazzaniga et al., REF-P-005) illuminate executive functions—working memory, attention, planning, and impulse inhibition. These vital biological mechanisms enable self-control, yet cannot by themselves supply moral direction.',
        citationIds: ['REF-T-003', 'REF-T-014', 'REF-P-004', 'REF-P-005'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الذكاء المرتفع (IQ) أو التحصيل الدراسي وبين «العقل الرشيد» الأخلاقي.',
      'الاستشهاد بروايات ضعيفة أو موضوعة حول خلق العقل دون مراجعة حديثية متخصصة.',
      'افتراض أن العقل ينفي الإيمان بالضرورة أو أن الإيمان يعطل التفكير النقدي.',
    ],
    misconceptionsEn: [
      'Equating high IQ or academic credentials with moral wisdom (aql).',
      'Quoting unverified or fabricated narrations about the creation of intellect.',
      'Treating reason and faith as inherent enemies.',
    ],
    faqsAr: [
      {
        q: 'هل يُقصد بالعقل في القرآن الدماغ البشري؟',
        a: 'لا يُطابق المصطلحان تطابقًا حرفيًا؛ فالدماغ عضو بيولوجي تشريحي يدرس وظائفه الطب والأعصاب، بينما «العقل» في القرآن واللغة العربية وظيفة تمييز ورشد وتدبر وضبط للنفس قد يتعطل أثرها الأخلاقي حتى مع سلامة الدماغ طبيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does Quranic "aql" simply mean the anatomical brain?',
        a: 'No. The brain is a biological organ studied by neuroscience; Quranic aql designates functional discernment, foresight, and moral restraint that can fail ethically even in a neurologically healthy person.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-003', 'REF-T-010', 'REF-T-011', 'REF-T-014', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M01.B03.C01.S01.A05': {
    articleId: 'M01.B03.C01.S01.A05',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-013', 'WRK-018'],
    editorialNoteAr: 'مدخل مؤلف ومراجَع داخليًا مرة ثانية (Phase 6). يفكك الثنائية الحادة المصطنعة بين العقلانية والوجدان الأخلاقي.',
    editorialNoteEn: 'Phase 6 entry passing independent second internal review, dismantling false dualisms between cognition and moral feeling.',
    reviewNoteAr: 'منشور داخليًا؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internally published; human specialist reviews not started yet.',
    secondReviewSummaryAr: 'تطابقت الاستشهادات القرآنية واللغوية والعصبية دون مطابقة قسرية بين الوظيفة الوجدانية والغدة أو المنطقة الدماغية الواحدة.',
    secondReviewSummaryEn: 'Citations verified; avoided mapping moral insight onto a single isolated brain structure.',
    secondReviewFixesAr: ['إضافة التوازن بين التفكير التحليلي والتعاطف الأخلاقي في اتخاذ القرار.'],
    secondReviewFixesEn: ['Balanced analytical reflection and moral empathy in decision-making.'],
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية.'],
    openVerificationItemsEn: ['Human Sharia and psychology review.'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: سقوط الثنائية المصطنعة بين «عقل بارد» و«قلب مندفع»',
        headingEn: 'Introduction: Moving Beyond "Cold Logic vs. Blind Emotion"',
        epistemicTag: 'I',
        bodyAr:
          'تتكرر في الثقافة الشعبية نصيحة «اتبع قلبك لا عقلك» أو نقيضها «ألغِ مشاعرك واحكم بعقلك فقط». وكلا القولين يُمزّق وحدة الإنسان؛ فالعقل بلا قلب رحيم قد ينتج قسوة منظّمة أو استغلالًا ذكيًا، والقلب بلا عقل متثبّت قد ينجرف وراء العاطفة المؤقتة أو الانحياز أو التلاعب.',
        bodyEn:
          'Popular culture splits humans between "follow your heart" and "suppress your feelings." Both distort human wholeness: intellect without a compassionate heart risks cold manipulation; feeling without disciplined reasoning risks impulsive bias.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'التكامل القرآني (Q): قلوبٌ تعقل بها',
        headingEn: 'Quranic Integration (Q): Hearts That Reason',
        epistemicTag: 'Q',
        bodyAr:
          'لم يضع القرآن العقل والقلب في جبهتين متصارعتين، بل جمعهما في تعبير واحد بليغ: ﴿فَتَكُونَ لَهُمْ قُلُوبٌ يَعْقِلُونَ بِهَا﴾ (سورة الحج: 46)، وبذلك يصبح التفكير الأسمى في المنظور الإسلامي تفكيرًا يستنير ببصيرة القلب وقيم العدل والرحمة، ويصبح وجدان القلب وجدانًا منضبطًا بالبرهان والتبيّن.',
        bodyEn:
          'The Quran unites heart and reason in a single phrase: "hearts with which they reason" (Surah al-Hajj, 22:46). Sound thought is illuminated by moral perception, and sincere emotion is guided by evidence.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'scientific',
        headingAr: 'منظور علم النفس والأعصاب المعرفية (P)',
        headingEn: 'Cognitive & Affective Neuroscience Perspective (P)',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث علم النفس المعرفي واتخاذ القرار وعلوم الأعصاب (Eysenck & Keane, REF-P-004; Gazzaniga et al., REF-P-005) أن المشاعر ليست مجرد ضجيج يعطل التفكير؛ بل تشارك التقييمات الانفعالية والقيمية في تحديد الأولويات وتوجيه الانتباه وصناعة القرار الواقعي عبر شبكات دماغية مترابطة، لا عبر مركز واحد معزول.',
        bodyEn:
          'Cognitive science and neuroscience (REF-P-004; REF-P-005) show that emotion is not mere noise undermining logic; affective valuation works continuously with analytical networks across distributed brain systems to prioritize choices and anchor real-world judgment.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
    ],
    misconceptionsAr: [
      'اعتبار القسوة وبرود المشاعر علامة على رجاحة العقل.',
      'تبرير القرارات غير المسؤولة بعبارة «قلبي ارتاح له» دون تثبّت أو مشورة.',
    ],
    misconceptionsEn: [
      'Mistaking emotional coldness for rational maturity.',
      'Justifying reckless choices purely through vague intuition without evidence.',
    ],
    faqsAr: [
      {
        q: 'كيف يتوازن العقل والقلب عند اتخاذ قرار مصيري؟',
        a: 'يجمع الإنسان بين التثبت العقلي والمعلومات والمشورة (وظيفة العقل)، وبين فحص النية والعدل والرحمة بأطراف القرار (وظيفة القلب المعنوي).',
      },
    ],
    faqsEn: [
      {
        q: 'How should intellect and heart collaborate in major decisions?',
        a: 'Combine verified evidence, consequence analysis, and counsel with honest reflection on intention, fairness, and mercy toward everyone affected.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M01.B03.C01.S01.A06': {
    articleId: 'M01.B03.C01.S01.A06',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-012', 'WRK-013'],
    editorialNoteAr: 'مدخل منهجي حاسم يفصل بين ثلاث مستويات تفسيرية: الشرعي-القيمي، والنفسي-السريري، والبيولوجي-العصبي.',
    editorialNoteEn: 'Core methodological entry separating scriptural-ethical, clinical-psychological, and neurobiological levels of explanation.',
    reviewNoteAr: 'منشور داخليًا؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internally published; human specialist reviews not started yet.',
    secondReviewSummaryAr: 'تأكد التمييز الدقيق بين مستويات اللغة ومنع الإحالات الخاطئة إلى تصنيفات DSM/ICD كبديل عن المفاهيم التزكوية أو العكس.',
    secondReviewSummaryEn: 'Confirmed clear separation of conceptual registers preventing cross-conflation between clinical labels and spiritual states.',
    secondReviewFixesAr: ['إضافة جدول نقطي مقارن بين المستويات الثلاثة بلغة ميسرة.'],
    secondReviewFixesEn: ['Added clear comparative bullets distinguishing the three explanatory levels.'],
    openVerificationItemsAr: ['مراجعة متخصصة في علم النفس السريري والأعصاب والفقه اللغوي.'],
    openVerificationItemsEn: ['Review by clinical psychology, neuroscience, and Arabic semantics specialists.'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: لكل حقل لغته وأدواته وسؤاله',
        headingEn: 'Introduction: Each Field Has Its Own Language and Question',
        epistemicTag: 'I',
        bodyAr:
          'يتعطل التفاهم بين المهتمين بالدراسات الإسلامية وعلماء النفس والأعصاب حين يظن أحد الطرفين أن مصطلح الآخر «يُلغي» مصطلحه، أو حين يترجم مصطلحًا سريريًا ترجمة وعظية مباشرة. الحقيقة أن هذه المصطلحات تنتمي إلى مستويات تفسيرية متكاملة، لكل منها غرض وحدود.',
        bodyEn:
          'Dialogue breaks down when scholars assume one discipline’s vocabulary cancels another’s, or when clinical terms are translated directly into moral sermons. They belong to distinct, complementary levels of description.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'three_levels',
        headingAr: 'المستويات التفسيرية الثلاثة (T / P / I)',
        headingEn: 'The Three Explanatory Levels (T / P / I)',
        epistemicTag: 'P',
        bodyAr: 'يُفرّق مشروع الزاهد بين ثلاثة حقول لا يُختزل أحدها في الآخر:',
        bodyEn: 'Zahed consistently distinguishes three non-reducible registers:',
        bulletsAr: [
          'المستوى الشرعي والتزكوي (Q/S/T): مفاهيم مثل الروح، القلب السليم، التقوى، الهوى، التوبة، الوسوسة الإيمانية — غرضها الهداية والمسؤولية الأخلاقية والمعنى.',
          'المستوى النفسي والسريري (P): مفاهيم مثل القلق المعمّم، الاكتئاب الجسيم، اضطراب الوسواس القهري (OCD)، التحيز المعرفي — غرضها الوصف السريري المنضبط ووضع خطة علاجية قابلة للقياس (DSM-5-TR / ICD-11).',
          'المستوى العصبي والبيولوجي (P): مفاهيم مثل اللوزة الدماغية، القشرة الجبهية، النواقل العصبية، المرونة العصبية — غرضها فهم الركيزة المادية المرافقة للسلوك والانفعال (Gazzaniga).',
        ],
        bulletsEn: [
          'Scriptural/Ethical (Q/S/T): ruh, sound heart, taqwa, hawa, repentance — oriented toward meaning, ethics, and accountability.',
          'Clinical/Psychological (P): generalized anxiety, major depression, OCD, cognitive bias — oriented toward validated assessment and evidence-based care (DSM-5-TR / ICD-11).',
          'Neurobiological (P): amygdala, prefrontal cortex, neurotransmitters, neuroplasticity — oriented toward biological mechanisms accompanying experience (Gazzaniga).',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-T-010'],
      },
    ],
    misconceptionsAr: [
      'معاملة اضطراب الوسواس القهري (OCD) بوصفه مجرد «ضعف إيمان» أو «وسوسة تُعالج بالزجر».',
      'معاملة الذنب الأخلاقي الحقيقي أو الظلم بوصفه مجرد «خلل كيميائي» يُلغي المسؤولية.',
    ],
    misconceptionsEn: [
      'Treating clinical OCD purely as weak faith cured by reprimand.',
      'Reducing deliberate moral injustice solely to brain chemistry without accountability.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن يجتمع التفسير البيولوجي والنفسي مع البُعد الروحي في حالة واحدة؟',
        a: 'نعم؛ فقد يعاني شخص من اكتئاب سريري له أبعاد بيولوجية ومعرفية تستدعي علاجًا طبيًا ونفسيًا، ويبقى له في الوقت نفسه احتياجه الإنساني والروحي للدعم والرحمة والسكينة دون تناقض.',
      },
    ],
    faqsEn: [
      {
        q: 'Can biological, psychological, and spiritual perspectives coexist for one person?',
        a: 'Yes. Clinical depression can require medical and psychotherapeutic care while the person also benefits from compassionate spiritual support and community.',
      },
    ],
    refIds: ['REF-T-005', 'REF-T-010', 'REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M01.B03.C01.S01.A07': {
    articleId: 'M01.B03.C01.S01.A07',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016'],
    editorialNoteAr: 'مدخل منهجي يضع ضوابط الاستفادة من أبحاث الدماغ وعلم النفس عند شرح النصوص دون إسقاط أو ليّ للمعاني.',
    editorialNoteEn: 'Methodological guardrail defining rules for referencing neuroscience alongside scriptural texts without forced harmonization.',
    reviewNoteAr: 'منشور داخليًا؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internally published; human specialist reviews not started yet.',
    secondReviewSummaryAr: 'ارْتُبطت القواعد بمقاصد الشاطبي (REF-T-009) وفلسفة العلم (REF-P-009) وحدود الأعصاب (REF-P-005) بدقة.',
    secondReviewSummaryEn: 'Anchored rules cleanly in al-Shatibi’s epistemology (REF-T-009), philosophy of science (REF-P-009), and neuroscience limits (REF-P-005).',
    secondReviewFixesAr: ['إزالة أي صياغة قطعية تتوقع ثبات النظريات العصبية الناشئة إلى الأبد.'],
    secondReviewFixesEn: ['Ensured emerging neuroscience findings are framed as revisable models, not permanent dogma.'],
    openVerificationItemsAr: ['مراجعة أصولية ومنهجية بشرية.'],
    openVerificationItemsEn: ['Human Usul and philosophy-of-science review.'],
    sections: [
      {
        key: 'rules',
        headingAr: 'أربع قواعد ضابطة عند المقارنة بين الحقول (T / P / I)',
        headingEn: 'Four Rules for Disciplined Cross-Disciplinary Mapping (T / P / I)',
        epistemicTag: 'I',
        bodyAr:
          'تلتزم موسوعة الزاهد بأربع قواعد صارمة عند استحضار أبحاث الدماغ وعلم النفس بجوار النصوص الشرعية أو التراثية، استنادًا إلى ضبط مراتب الأدلة عند الشاطبي (REF-T-009) ومراجعة حدود النماذج العلمية عند غودفري-سميث (REF-P-009):',
        bodyEn:
          'Informed by al-Shatibi’s hierarchy of evidence (REF-T-009) and Godfrey-Smith’s philosophy of science (REF-P-009), Zahed enforces four rules:',
        bulletsAr: [
          '1. قاعدة الدلالة السياقية: لا يُفسَّر لفظ قرآني بنظرية علمية عابرة لم تتحقق أو تخالف دلالته اللغوية الأصلية.',
          '2. قاعدة التمييز بين «القرينة البيولوجية» و«الماهية»: نشاط منطقة في الدماغ أثناء الخشوع أو الحزن يُعدّ قرينة مادية مصاحبة، لا ماهية الخشوع ولا جوهر الحزن.',
          '3. قاعدة قابلية المراجعة: النظريات التجريبية والنماذج العصبية تتطور وتُنقَّح، فلا نرهن فهمنا الثابت للوحي بفرضية علمية قيد الاختبار.',
          '4. قاعدة الصدق عند غياب الدليل: إذا لم يتوفر رابط موثق، نُصرّح بأننا أمام تشابه مجازي أو سؤال مفتوح «يحتاج إلى بحث وتحقق».',
        ],
        bulletsEn: [
          '1. Context first: Never force a Quranic term into an unverified or shifting hypothesis violating its Arabic semantics.',
          '2. Correlate ≠ essence: Brain activation during reflection or grief is a biological correlate, not the essence of spiritual meaning.',
          '3. Revisability: Empirical models evolve; revealed principles are not staked upon tentative hypotheses.',
          '4. Honesty in silence: When evidence lacks a confirmed link, label parallels explicitly as analogy or open inquiry.',
        ],
        citationIds: ['REF-T-009', 'REF-P-005', 'REF-P-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: ['الاحتفاء بكل دراسة تصوير دماغي جديدة باعتبارها «إثباتًا علميًا قاطعًا» لنص شرعي.'],
    misconceptionsEn: ['Celebrating every preliminary neuroimaging study as definitive "scientific proof" of a scriptural text.'],
    faqsAr: [
      {
        q: 'هل يُضعف الاعتراف بحدود المقارنة قوة الخطاب الإسلامي العلمي؟',
        a: 'العكس تمامًا؛ الصرامة العلمية ورفض المبالغات يمنحان الموسوعة مصداقية حقيقية لدى العلماء والقراء العقلاء.',
      },
    ],
    faqsEn: [
      {
        q: 'Does acknowledging limits weaken scholarly integration?',
        a: 'The opposite: epistemic rigor and refusing sensationalized claims earn lasting trust among both researchers and readers.',
      },
    ],
    refIds: ['REF-T-009', 'REF-P-005', 'REF-P-009', 'REF-I-001'],
  },

  'M01.B03.C02.S01.A01': {
    articleId: 'M01.B03.C02.S01.A01',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-013'],
    editorialNoteAr: 'خريطة تطبيقية مانعة للخلط (Anti-Conflation Error Map) — مؤلَّفة ومراجَعة داخليًا في المرحلة السادسة.',
    editorialNoteEn: 'Applied anti-conflation error map authored and internally reviewed in Phase 6.',
    reviewNoteAr: 'منشور داخليًا؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internally published; human specialist reviews not started yet.',
    secondReviewSummaryAr: 'راجعت الخريطة الأخطاء الستة الأكثر شيوعًا في إسقاط المصطلحات الحديثة على التراث أو العكس، ووُثقت حدود كل مثال.',
    secondReviewSummaryEn: 'Reviewed six recurring anachronistic errors across heritage and modern psychology terminology.',
    secondReviewFixesAr: ['ربط كل خطأ بتصحيحه المنهجي والمدخل المرجعي داخل الموسوعة.'],
    secondReviewFixesEn: ['Paired every error directly with its methodological correction and linked entry.'],
    openVerificationItemsAr: ['مراجعة لغوية وتاريخية بشرية.'],
    openVerificationItemsEn: ['Human linguistic and historical specialist review.'],
    sections: [
      {
        key: 'map',
        headingAr: 'أشهر ستة أخطاء في الإسقاط الاصطلاحي وتصحيحها (T / P / I)',
        headingEn: 'Six Common Anachronisms & Their Corrections (T / P / I)',
        epistemicTag: 'I',
        bodyAr: 'تعمل هذه الخريطة كمرجع سريع لكتّاب الموسوعة وقرّائها لتجنب الخلط بين التراث والعلم المعاصر:',
        bodyEn: 'This checklist serves both authors and readers in avoiding frequent category errors:',
        bulletsAr: [
          'الخطأ 1: مساواة «النفس الأمارة» بـ«الهو» الفرويدي — التصحيح: سياق الأول أخلاقي-روحي قابل للتزكية، وسياق الثاني نموذج غريزي لاشعوري خاص بفيينا القرن العشرين.',
          'الخطأ 2: وصف أوصاف «البلخي» للحزن والفزع بأنها «نسخة DSM-5» مبكرة — التصحيح: نُقدّر سبقه الوقائي دون إسقاط معايير تشخيصية حديثة على نص القرن الرابع الهجري.',
          'الخطأ 3: مساواة «القلب المعنوي» بعضلة القلب وحدها — التصحيح: التفريق بين العضو الفسيولوجي وبين موضع القصد والبصيرة الأخلاقية.',
          'الخطأ 4: مساواة «العقل القرآني» بمعدل الذكاء (IQ) — التصحيح: الذكاء قياس لقدرات معرفية محددة، أما العقل القرآني فرشد وضبط للنفس ومسؤولية أخلاقية.',
          'الخطأ 5: مساواة «الوسواس القهري» (OCD) بالوسوسة الإيمانية العابرة — التصحيح: الأول اضطراب سريري يتطلب علاجًا معرفيًا سلوكيًا أو طبيًا، ولا يُلام المبتلى به أخلاقيًا.',
          'الخطأ 6: استخدام «التزكية» كبديل كامل عن الطبيب النفسي أو الدواء — التصحيح: التزكية رعاية روحية وأخلاقية تُكمّل الرعاية الطبية المتخصصة ولا تنفيها.',
        ],
        bulletsEn: [
          'Error 1: Equating nafs al-ammara with Freud’s Id — Correction: distinct moral-spiritual vs. psychoanalytic frameworks.',
          'Error 2: Calling al-Balkhi’s treatise an ancient DSM-5 — Correction: honor his preventive insight without anachronistic labels.',
          'Error 3: Reducing spiritual qalb to cardiac muscle — Correction: separate physiology from moral intention.',
          'Error 4: Equating Quranic aql with IQ scores — Correction: cognitive ability differs from moral discernment and restraint.',
          'Error 5: Treating clinical OCD as ordinary spiritual whispers — Correction: OCD is a treatable medical condition, not weak faith.',
          'Error 6: Offering spiritual discipline as a substitute for psychiatric care — Correction: complementary support, never replacement.',
        ],
        citationIds: ['REF-T-010', 'REF-T-011', 'REF-P-005', 'REF-P-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: ['الظن بأن النقد التاريخي للمطابقات المتعجلة يُقلل من قيمة التراث الإسلامي.'],
    misconceptionsEn: ['Assuming rejection of anachronistic claims diminishes Islamic heritage.'],
    faqsAr: [
      {
        q: 'هل يُمنع استخدام المقارنة بين التراث وعلم النفس الحديث؟',
        a: 'بل هي مطلوبة ومثمرة، بشرط أن تذكر أوجه التشابه «وأوجه الاختلاف والحدود» معًا بأمانة علمية.',
      },
    ],
    faqsEn: [
      {
        q: 'Are comparisons between classical heritage and modern psychology discouraged?',
        a: 'Not at all—they are encouraged, provided both similarities and key differences/limits are stated honestly.',
      },
    ],
    refIds: ['REF-T-010', 'REF-T-011', 'REF-P-005', 'REF-P-009', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A02': {
    articleId: 'M01.B02.C01.S01.A02',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-003', 'WRK-004', 'WRK-011', 'WRK-013'],
    editorialNoteAr:
      'مدخل «الفطرة الإنسانية» (مكمل للمفاهيم الخمسة الأساسية في المرحلة السادسة: الروح، النفس، القلب، العقل، الفطرة) — أُلّف وخضع لمراجعة داخلية ثانية.',
    editorialNoteEn:
      'Companion foundational entry on Fitra (completing the five core Phase 6 concepts: ruh, nafs, qalb, aql, fitra) — authored and passed second internal review.',
    reviewNoteAr: 'منشور داخليًا؛ لم تبدأ المراجعة الشرعية والتربوية والنفسية البشرية المتخصصة بعد.',
    reviewNoteEn: 'Internally published; human Sharia, educational, and developmental psychology reviews not started yet.',
    secondReviewSummaryAr: 'تم تدقيق نص سورة الروم (30:30) وحديث الفطرة (البخاري #1358 / مسلم #2658)، وفصل دلالة الفطرة عن «نظرية الصفحة البيضاء» أو الجينية الحتمية.',
    secondReviewSummaryEn: 'Verified Surah al-Rum (30:30) and Hadith numbering (Bukhari #1358 / Muslim #2658); distinguished fitra from both pure tabula rasa and genetic determinism.',
    secondReviewFixesAr: ['إضافة التفاعل الواقعي بين الفطرة والتربية والبيئة (Bowlby, REF-E-001).'],
    secondReviewFixesEn: ['Integrated realistic interaction between innate disposition and caregiving environment (Bowlby, REF-E-001).'],
    openVerificationItemsAr: ['مطابقة صفحات فتح الباري وتفسير ابن كثير، ومراجعة شرعية ونفسية بشرية.'],
    openVerificationItemsEn: ['Print pagination for Fath al-Bari and Ibn Kathir, plus human specialist reviews.'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: الفطرة بين الوهم بالصفحة البيضاء والغلو في الحتمية',
        headingEn: 'Introduction: Fitra Between Blank Slate & Hard Determinism',
        epistemicTag: 'I',
        bodyAr:
          'يتأرجح النقاش التربوي والنفسي بين صورتين متطرفتين: تصوير المولود كـ«صفحة بيضاء» مطلقة بلا أي استعدادات، أو تصويره كمبرمَج حتمي لا تغيره تربية ولا بيئة. يقدّم مفهوم «الفطرة» في الإسلام رؤية أكثر عمقًا وواقعية: استعداد أصلي مكرّم للخير والحق والرحمة والتعرف على الخالق، لكنه يلتقي منذ اليوم الأول ببيئة أسرية وتربوية واجتماعية إما أن ترعاه أو تشوّهه.',
        bodyEn:
          'Educational debates often oscillate between imagining the newborn as a completely blank slate or as rigidly predetermined. Islamic fitra offers a balanced middle vision: an innate, dignified orientation toward truth, mercy, and moral goodness that interacts dynamically with caregiving and environment from day one.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'lexical',
        headingAr: 'الدلالة اللغوية للجذر (ف ط ر) (T)',
        headingEn: 'Lexical Meaning of Root (f-t-r) (T)',
        epistemicTag: 'T',
        bodyAr:
          'يوضح الراغب الأصفهاني في «المفردات» وابن منظور في «لسان العرب» أن «الفَطْر» هو الشق والابتداء والاختراع على هيئة أصلية لم يسبق لها مثال. فـ«فطرة الله» تعني الجبلة والاستعداد الأصلي الذي ابتدأ الله به خلق الإنسان.',
        bodyEn:
          'Al-Raghib and Ibn Manzur define the root (f-t-r) as splitting open, originating, and creating anew in an original pattern. Fitrat Allah denotes the primary disposition upon which humanity is originally fashioned.',
        citationIds: ['REF-T-010', 'REF-T-011'],
      },
      {
        key: 'quran_sunnah',
        headingAr: 'التأصيل القرآني (Q) والنبوي الصحيح (S)',
        headingEn: 'Quranic (Q) & Authentic Prophetic (S) Foundations',
        epistemicTag: 'Q',
        bodyAr:
          'قال تعالى: ﴿فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا ۚ فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا ۚ لَا تَبْدِيلَ لِخَلْقِ اللَّهِ﴾ (سورة الروم: 30). وفي السنة النبوية الصحيحة عن أبي هريرة رضي الله عنه قال: قال النبي صلى الله عليه وسلم: «مَا مِنْ مَوْلُودٍ إِلَّا يُولَدُ عَلَى الْفِطْرَةِ، فَأَبَوَاهُ يُهَوِّدَانِهِ أَوْ يُنَصِّرَانِهِ أَوْ يُمَجِّسَانِهِ، كَمَا تُنْتَجُ الْبَهِيمَةُ بَهِيمَةً جَمْعَاءَ، هَلْ تُحِسُّونَ فِيهَا مِنْ جَدْعَاءَ» (صحيح البخاري، كتاب الجنائز، رقم 1358؛ وصحيح مسلم، كتاب القدر، رقم 2658، وفي روايته «وَيُنَصِّرَانِهِ وَيُمَجِّسَانِهِ»). ويستفاد من الحديث — كما يبيّن ابن حجر في «فتح الباري» وابن كثير في التفسير (T) — اجتماع الاستعداد الخَلْقي السليم مع أثر التنشئة والبيئة الأسرية.',
        bodyEn:
          'The Quran anchors fitra in Surah al-Rum (30:30). Authentic Sunnah explicitly pairs innate orientation with upbringing: "No child is born except upon the fitra; then his parents make him Jewish, Christian, or Magian..." (Sahih al-Bukhari, Book of Funerals, #1358; Sahih Muslim, Book of Destiny, #2658). Classical commentary (Ibn Hajar, Fath al-Bari; Ibn Kathir, REF-Q-002 — T) highlights this dynamic interplay of nature and nurture.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-Q-002'],
      },
      {
        key: 'developmental',
        headingAr: 'الحوار مع علم نفس النمو والتعلق (E / P)',
        headingEn: 'Dialogue with Developmental & Attachment Research (E / P)',
        epistemicTag: 'E',
        bodyAr:
          'دون المطابقة القسرية بين المفهوم الشرعي والنماذج التجريبية، توضح أبحاث علم نفس النمو والتعلق — مثل أعمال جون بولبي (Attachment and Loss, REF-E-001) — أن الطفل يولد بميول واستعدادات تواصلية فطرية للبحث عن الأمان والقرب، ثم تؤثر جودة الرعاية المبكرة بقوة في تشكيل أنماط تعلقه وثقته بنفسه وبالآخرين. وهكذا يلتقي الهدي الإسلامي والعلم التنموي في تأكيد مسؤولية الأسرة والبيئة عن رعاية الفطرة وحماية الطفولة.',
        bodyEn:
          'Without conflating theological fitra with empirical constructs, developmental and attachment research—exemplified by John Bowlby’s Attachment and Loss (REF-E-001)—demonstrates that infants arrive biologically prepared to seek security and connection, while caregiving quality powerfully shapes lifelong trust and regulation.',
        citationIds: ['REF-E-001'],
      },
    ],
    misconceptionsAr: [
      'استعمال «الفطرة» لتبرير عادات ثقافية عابرة أو طبائع مكتسبة أو أخطاء سلوكية.',
      'تجاهل أثر البيئة والتربية والصدمات المبكرة بدعوى أن الفطرة وحدها تكفي.',
    ],
    misconceptionsEn: [
      'Invoking "fitra" casually to justify temporary cultural habits or harmful biases.',
      'Ignoring upbringing, trauma, and environment by claiming innate goodness alone guarantees thriving.',
    ],
    faqsAr: [
      {
        q: 'هل تزول الفطرة تمامًا عند انحراف السلوك؟',
        a: 'لا تنمحي كليًا غالبًا، لكنها قد تُحجب أو تُضعف بعوامل البيئة والعادة والغفلة؛ ولذلك يرتكز مفهوم التوبة والتزكية والتربية على إحياء هذا الأصل السليم لا على استبدال طبيعة الإنسان.',
      },
    ],
    faqsEn: [
      {
        q: 'Can fitra be permanently erased by harmful environments or habits?',
        a: 'It can be obscured or distorted, yet Islamic ethics anchors renewal and healing in awakening and nourishing that intact moral core rather than declaring a person irredeemable.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-010', 'REF-T-011', 'REF-E-001', 'REF-I-001'],
  },
};
