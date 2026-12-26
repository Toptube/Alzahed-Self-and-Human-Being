import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 17 — Volume IV, Book 5 (M04.B05): التربية وبناء الإنسان
 * (Character Education) — CLOSING BOOK OF VOLUME IV
 *
 * All 11 immutable topics across 2 chapters / 2 sections:
 *   - M04.B05.C01.S01.A01–A09 (9 topics)
 *   - M04.B05.C02.S01.A01–A02 (2 topics)
 *
 * Depth distribution:
 *   - 3 Encyclopedic Research entries: C01.S01.A01, C01.S01.A04, C02.S01.A01
 *   - 8 Analytical Study entries: C01.S01.A02, A03, A05, A06, A07, A08, A09, C02.S01.A02
 *
 * Strict standards:
 *   - Uses approved bulletsAr / bulletsEn field names.
 *   - Pure Arabic prose (RTL, Arabic-Indic numerals, zero Latin tokens, zero raw IDs/tags).
 *   - Independent idiomatic English prose (LTR, zero Arabic leaks).
 *   - Zero justification of beating, humiliation, fear, blind obedience, or conditional love.
 *   - Multi-causal realism respecting diverse family resources and social stressors.
 *   - Zero fabricated verses, hadith numbers, studies, statistics, or print pages.
 *   - Internal editorial publication only; human specialist review remains NOT STARTED.
 */
export const AUTHORED_M04_B05: Record<string, FullArticleContent> = {
  'M04.B05.C01.S01.A01': {
    articleId: 'M04.B05.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-008', 'WRK-001', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (بحث موسوعي): يعرض التربية بالقدوة بوصفها أعمق آليات التشكيل الأخلاقي عبر اتساق القول والفعل، مع التفريق بين القدوة الصادقة التي تعتذر وتصلح خطأها وصورة الكمال المزيّفة.',
    editorialNoteEn:
      'Phase 17 authoring (encyclopedic research): examines leading by example as a foundational mechanism of character formation—highlighting behavioral consistency, observational learning, and honest repair over impossible perfection.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وشرعية بشرية مستقلة حول تطبيقات النمذجة السلوكية وحدود التوقعات الموجهة للوالدين والمربين',
      'مطابقة طبعات وصفحات المراجع المصنّفة قيد التحقق الجزئي (باندورا وابن مسكويه وصحيح البخاري وابن خلدون)',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and ethical reviews of behavioral modeling expectations for parents and educators',
      'Manual print-edition and page verification for partially verified sources (Bandura, Ibn Miskawayh, Sahih al-Bukhari, Ibn Khaldun)',
    ],
    sections: [
      {
        key: 'consistency_as_language',
        headingAr: 'كيف يقرأ الناشئ أفعال المربي قبل كلماته؟',
        headingEn: 'How Learners Read Adult Conduct Long Before Lectures',
        epistemicTag: 'P',
        bodyAr:
          'يتصور بعض المربين أن التربية تُبنى في لحظات النصح العلنية: محاضرة عن الصدق، أو خطبة عن الهدوء، أو وصية باحترام الآخرين. غير أن الملاحظة اليومية وأبحاث التعلم الاجتماعي المعرفي التي رسّخها ألبرت باندورا تشير إلى حقيقة أعمق: أن العقل البشري يلتقط النماذج السلوكية المتكررة بصمت، فيراقب كيف يتعامل الكبار مع الغضب، وكيف يتحدثون عن الغائبين، وكيف يعترفون بخطئهم أو يتملصون منه، وكيف يدفعون حق الضعيف حين لا يراهم أحد.\n\nوحين تتسع الفجوة بين الكلمة والفعل لا يضيع الأثر التربوي فحسب، بل يتسلّل إلى نفس الناشئ شعورٌ عميق بالسخرية والارتياب؛ فيتعلم أن القيم مجرد عبارات جميلة تُقال في العلن ولا تُطبَّق عند الضغط.',
        bodyEn:
          'Adults often imagine that character is built during formal talks—a lecture on honesty, a speech about staying calm, a reminder to respect others. Yet everyday observation and Albert Bandura’s social-cognitive research point to a quieter truth: young people absorb repeated conduct closely. They watch how adults handle anger, speak about absent people, own mistakes or deflect blame, and treat someone who holds no power over them.\n\nWhen a wide gulf opens between speech and conduct, advice does more than lose its force; it breeds cynicism, teaching learners that noble values are merely polished words reserved for calm moments.',
        citationIds: ['REF-P-017', 'REF-P-004'],
      },
      {
        key: 'honest_example_vs_perfection',
        headingAr: 'القدوة الصادقة غير ادّعاء الكمال المعصوم',
        headingEn: 'Honest Modeling Versus Impossible Perfection',
        epistemicTag: 'I',
        bodyAr:
          'تثقل بعض الأسر والمعلمين أنفسهم بوهم خطر: «إذا لم أكن كاملًا بلا خطأ فلن أصلح قدوةً». والحقيقة أن الكمال المطلق ليس شرطًا للقدوة، بل إن إخفاء الأخطاء أمام الأبناء أو تبريرها بالسلطة يُعلّمهم الكذب والعناد. أما القدوة البالغة الأثر فهي التي يرى فيها الناشئ إنسانًا يجتهد بصدق، وإذا تعثّر أو غضب فوق حده عاد فاعتذر بأدب وأصلح الأذى؛ فهذه الشجاعة تمنح الجيل القادم درسًا لا تُغني عنه مئة خطبة.',
        bodyEn:
          'Many parents and teachers shoulder a crushing myth: "Unless I am flawless, I cannot be an example." Perfection is never a requirement for worthy modeling. Hiding flaws behind authority teaches evasiveness and pride. The most transformative example is an honest human being who strives sincerely—and when temper slips or judgment falters, returns calmly to apologize and repair the harm. That single act teaches more than a hundred speeches.',
        bulletsAr: [
          'الموقف اليومي الصغير: الوفاء بوعد عابر أو إعادة مال زائد لصاحبه يرسّخ الأمانة أعمق من الشعارات.',
          'السلوك تحت الضغط: هدوء المربي حين يقع حادث مزعج يعلّم تنظيم الانفعال عمليًا.',
          'الاعتذار الصادق من القوي: اعتراف الأب أو المعلم بخطئه يفتح باب الفروسية الفكرية والأمان العاطفي.',
          'التنوّع في القدوات: لا يُحتكر النموذج في شخص واحد، بل يغتني الناشئ برؤية وجوه متعددة من الإتقان والرحمة في الأسرة والمدرسة والمجتمع.',
        ],
        bulletsEn: [
          'Small ordinary acts: keeping a casual promise or returning extra change roots honesty deeper than posters.',
          'Conduct under pressure: staying steady during an irritating mishap teaches emotional regulation by demonstration.',
          'Apology from the stronger side: a parent or teacher owning a slip opens the door to courage and trust.',
          'A circle of models: healthy growth benefits from seeing varied forms of craft, honesty, and kindness across home, school, and community.',
        ],
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
      {
        key: 'heritage_and_real_constraints',
        headingAr: 'التأصيل التراثي ومراعاة ضغوط الحياة الواقعية',
        headingEn: 'Heritage Wisdom and Compassion Toward Real-Life Pressure',
        epistemicTag: 'T',
        bodyAr:
          'يُبرز ابن مسكويه في «تهذيب الأخلاق» وابن خلدون في «المقدمة» أن الأخلاق والمَلَكات تتكون بالمخالطة والمحاكاة والتدرّج العملي قبل أن تتثبّت بالنظر المجرّد، كما حفظت السنة الصحيحة صورًا حيّةً من رفق النبي ﷺ بأسرته وخدمه والناشئين حوله، حتى كان سلوكه اليومي نفسه بيانًا ملموسًا للرحمة والصدق والإنصاف.\n\nغير أن الأمانة تقتضي التنبيه ضد جلد الآباء أو المعلمين الذين يعملون تحت ضغوط اقتصادية أو إرهاق مزمن؛ فالقدوة لا تقتضي بيتًا مثاليًا خاليًا من التعب، بل اتجاهًا واضحًا يتكاتف فيه الوالدان والمدرسة والمجتمع، وتُطلب فيه المساندة النفسية أو الأسرية عند الحاجة.',
        bodyEn:
          'Both Ibn Miskawayh in Tahdhib al-Akhlaq and Ibn Khaldun in his Muqaddimah recognized that virtues and habits take root through lived association and patient imitation long before abstract arguments settle in. Authentic Prophetic biography likewise shows everyday gentleness, fairness, and steadiness toward family, servants, and youths—living clarity rather than lofty slogans.\n\nStill, compassion refuses to crush exhausted parents or teachers carrying heavy economic or work strain. Worthy modeling never demands a spotless household free of fatigue; it calls for honest direction shared across family, school, and community—and asking for support whenever strain grows heavy.',
        citationIds: ['REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تكرار الأمر والنهي باللسان يكفي لغرس الخُلق رغم مخالفة السلوك اليومي.',
      'الاعتقاد بأن اعتراف المربي بخطئه أمام الأبناء أو الطلاب يُضعف هيبته.',
      'تحميل شخص واحد في البيت أو المدرسة كامل مسؤولية بناء شخصية الناشئ مع تجاهل أثر البيئة والمجتمع.',
      'اختزال القدوة في صورة خارجية لامعة خالية من الضعف البشري الصادق.',
    ],
    misconceptionsEn: [
      'Assuming repeated verbal rules plant character even when daily conduct contradicts them.',
      'Believing an adult’s apology erodes authority before children or students.',
      'Placing total responsibility for a child’s character on one parent or teacher while ignoring broader environment.',
      'Reducing role models to polished perfection untouched by honest human struggle.',
    ],
    faqsAr: [
      {
        q: 'هل يكفي أن يكون الوالد قدوة حسنة حتى يخرج الابن نسخةً مطابقةً له؟',
        a: 'لا؛ فالناشئ كيان مستقل يمتلك طباعه واختياراته ويتأثر بالأقران والمدرسة والإعلام وتجارب الحياة. القدوة تمنحه معيارًا صادقًا ومرجعًا كريمًا، لكنها لا تُلغي حريته ولا تضمن نتيجة آلية واحدة.',
      },
      {
        q: 'ماذا أفعل حين أكتشف أنني أُقدّم نصيحة ما زلتُ أُجاهد نفسي لتطبيقها؟',
        a: 'شارك بصدق وتواضع: «أنا أيضًا أتعلم ضبط هذا السلوك، وأخطئ أحيانًا ثم أحاول مجددًا؛ تعال نحاول معًا». الصدق يُقرّب القلب أكثر بكثير من التظاهر.',
      },
    ],
    faqsEn: [
      {
        q: 'If a parent lives admirably, will a child automatically become a carbon copy?',
        a: 'No. Every learner brings distinct temperament, choices, peer worlds, media exposure, and life events. Worthy modeling gives an honest compass, not a mechanical guarantee.',
      },
      {
        q: 'What if I am urging a habit that I still struggle to practice consistently myself?',
        a: 'Be candid and humble: "I am still working on this too; sometimes I slip and start again. Let us practice it together." Transparency builds far deeper respect than pretending.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-P-004', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A02': {
    articleId: 'M04.B05.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-027', 'WRK-028', 'WRK-010', 'WRK-001'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية): يدرس الحوار كمنهج تربوي يبني القناعة الداخلية والعقل الناقد عبر الأعمار، دون تكرار خصوصية التوجيه للشباب في الكتاب الثالث.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study): examines dialogue as a character-forming pedagogy across ages—building inner conviction, moral reasoning, and respectful disagreement—distinct from Book 3’s youth mentorship chapter.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وشرعية بشرية مستقلة حول حدود الحوار الأسري والمدرسي وقواعد الأمان عند الخلاف الشديد',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and ethical reviews of dialogue practices and safety limits during severe conflict',
    ],
    sections: [
      {
        key: 'conviction_not_compliance',
        headingAr: 'الحوار يبني قناعةً داخلية، والأمر المجرّد يبني امتثالًا مؤقتًا',
        headingEn: 'Dialogue Builds Inner Conviction; Bare Orders Build Brief Compliance',
        epistemicTag: 'P',
        bodyAr:
          'يسهل أن يُسكت الكبار صوت الاعتراض بنبرة حادة أو بجملة قاطعة مثل «لأنني قلت ذلك». قد يُنهي هذا الأسلوب الجدال خلال ثوانٍ، لكنه نادرًا ما يبني عقلًا مميّزًا أو ضميرًا يقظًا؛ بل يفرّق بين خضوع ظاهر يختفي فور غياب الرقيب وبين فهم داخلي راسخ يصمد عند الفتنة أو الاختيار الصعب.\n\nوتشير أطر علم النفس التربوي والإنساني (ومنها دراسات فيغوتسكي حول دور اللغة في تشكيل التفكير، وكارل روجرز في أثر الإصغاء المتقبّل) إلى أن الإنسان يُنضج أفكاره ومبادئه حين تُتاح له فرصة طرح السؤال الحقيقي، وسماع السبب بوضوح، ومراجعة رأيه دون أن يخشى السخرية أو الإهانة.',
        bodyEn:
          'A sharp tone or flat line like "Because I said so" can silence pushback in seconds. Yet quick silence rarely builds discerning judgment or steady conscience; it breeds outward compliance that evaporates the moment supervision leaves.\n\nEducational and humanistic perspectives—from Vygotsky’s insight into language shaping thought to Carl Rogers’s work on attentive listening—show that people mature when they can voice genuine questions, hear honest reasons, and test ideas without fearing mockery.',
        citationIds: ['REF-P-014', 'REF-P-016'],
      },
      {
        key: 'elements_of_educative_dialogue',
        headingAr: 'معالم الحوار الباني للشخصية وأدب الاختلاف',
        headingEn: 'Elements of Character-Forming Dialogue and Fair Disagreement',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني الحوار التربوي جدالًا لا ينتهي ولا تنازلًا عن المبادئ الثابتة أو غيابًا للحدود. الحوار الناضج يجمع بين وضوح الموقف واحترام عقل المحاوِر، ويُدرّب الناشئ على أن الاختلاف في الرأي ليس خيانةً ولا فسادًا في الأخلاق.',
        bodyEn:
          'Educative dialogue is neither endless negotiation nor abandoning sound boundaries. Mature dialogue combines clear convictions with respect for the other mind, teaching learners that differing views are not moral betrayal.',
        bulletsAr: [
          'شرح السبب بقدر العمر: كلما فهم الناشئ «لماذا» نضع هذا الحد، صار أقرب إلى احترامه عن قناعة.',
          'الفصل بين الاعتراض وقلة الأدب: يُسمح للرأي المختلف أن يُقال بهدوء، بينما تبقى لغة الإهانة والصراخ مرفوضة من الطرفين.',
          'أسئلة تبني الفهم لا التحقيق: استبدال «لماذا فعلت هذا؟» الهجومية بـ «ما الذي دفعك إلى اختيار هذه الطريقة؟».',
          'الاستعداد لمراجعة الرأي: حين يعرض الناشئ حجة منطقية عادلة، يكون قبولها شجاعةً تربويةً ترفع الاحترام ولا تسقطه.',
        ],
        bulletsEn: [
          'Age-appropriate reasons: understanding the purpose behind a boundary nurtures genuine buy-in.',
          'Separating dissent from disrespect: opposing ideas are welcome calmly, while insults and shouting stay off limits for everyone.',
          'Curiosity over interrogation: trading sharp accusations for "What led you to see it that way?" opens honest thought.',
          'Willingness to adjust: acknowledging a sound point from a child or student displays strength rather than weakness.',
        ],
        citationIds: ['REF-T-004', 'REF-I-001'],
      },
      {
        key: 'dialogue_and_safety_boundaries',
        headingAr: 'متى يُحسم الأمر دون جدال طويل؟',
        headingEn: 'When Clear Safety Boundaries Come Before Debate',
        epistemicTag: 'I',
        bodyAr:
          'يُحسن المربّي التمييز بين مساحات التفكير والتفاوض (كاختيار نشاط أو تنظيم وقت أو مناقشة فكرة)، وبين حدود السلامة والأذى (مثل خطر جسدي أو عنف أو اعتداء أو انتهاك لكرامة إنسان). ففي حالات الخطر لا يُنتظر إقناع طويل قبل حماية النفس أو الآخرين؛ بل يُنفَّذ إجراء الأمان بهدوء وحزم، ثم يأتي الحوار الهادئ بعد استقرار الحال.',
        bodyEn:
          'Sound educators distinguish open spaces for discussion (choosing projects, organizing routines, weighing ideas) from non-negotiable safety lines (physical harm, violence, or violating another person’s dignity). In genuine danger, protection comes immediately without prolonged debate—and calm reflection follows once safety is restored.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الحوار مع الأبناء أو الطلاب إلغاءً لهيبة الكبار أو مساواة تامة في كل صلاحيات القرار.',
      'تفسير كل سؤال فلسفي أو ديني جريء بأنه علامة ضلال أو قلة أدب تستوجب الزجر.',
      'حصر الحوار في أوقات وقوع الأزمات والمشكلات فقط دون مساحة هادئة في الأيام العادية.',
    ],
    misconceptionsEn: [
      'Equating respectful dialogue with surrendering adult guidance or handing over every decision prematurely.',
      'Treating bold philosophical or faith questions as rebellion rather than natural curiosity.',
      'Reserving conversation solely for crises while leaving ordinary days silent.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الجدل الهادئ مع الوالدين عقوقًا؟',
        a: 'لا؛ البر يقوم على الإحسان والاحترام وحفظ الكرامة، ولا يمنع طرح الرأي المختلف بأدب ولطف. العقوق يرتبط بالأذى والإهانة والتنكر للحقوق، لا باستعمال العقل والسؤال المحترم.',
      },
      {
        q: 'ماذا أفعل حين يحتد الحوار ويتحول إلى صراخ؟',
        a: 'علّق النقاش مؤقتًا بجملة واضحة هادئة: «أحترم رأيك وأريد سماعه، لكننا لن نكمل الآن بهذا الصوت؛ نأخذ استراحة ونعود بعد أن نهدأ».',
      },
    ],
    faqsEn: [
      {
        q: 'Does calmly disagreeing with parents count as disrespect?',
        a: 'No. Honoring parents centers on kindness, gratitude, and courtesy—never erasing honest thought. Disrespect lies in cruelty, contempt, or neglecting obligations, not in thoughtful disagreement.',
      },
      {
        q: 'What helps when a dialogue heats into shouting?',
        a: 'Pause cleanly: "I want to hear you, and we cannot do that while yelling. Let us cool off and return to this later."',
      },
    ],
    refIds: ['REF-T-004', 'REF-P-014', 'REF-P-016', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A03': {
    articleId: 'M04.B05.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-024', 'WRK-008', 'WRK-031', 'WRK-012'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية): يوضح آليات تحويل القيم من شعارات لفظية إلى اختيارات وعادات يومية معاشة، دون تكرار مدخل بنية القيم والمعتقدات في المجلد الثالث.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study): examines how values move from slogans into practiced daily habits and choices, distinct from Volume 3’s general values-and-beliefs chapter.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية وأخلاقية ونفسية بشرية مستقلة حول انتقال القيم من الوعي اللفظي إلى الممارسة اليومية',
    ],
    openVerificationItemsEn: [
      'Independent human educational, ethical, and psychological reviews of value internalization from speech to habit',
    ],
    sections: [
      {
        key: 'slogan_to_choice',
        headingAr: 'المسافة بين الشعار الجميل والموقف اليومي',
        headingEn: 'Bridging the Gap Between Slogans and Everyday Choices',
        epistemicTag: 'P',
        bodyAr:
          'يتفق معظم الناس على محبة الصدق والعدل والأمانة والرحمة حين تُذكر على سبيل الشعار؛ لكن القيمة لا تصبح جزءًا حقيقيًا من الشخصية إلا عندما تُختبر في موقف له كلفة: لحظة قول الحقيقة رغم الخسارة المادية، أو إنصاف زميل لا تميل إليه النفس، أو احترام وقت الآخرين في غياب المراقب.\n\nوقد أوضح ويليام جيمس في تحليله لقوة العادة أن السلوك الأخلاقي يُبنى بالمسارات العملية المتكررة؛ كل اختيار صغير متّسق يجعل الاختيار الأهم أسهل مستقبلًا، بينما يُضعف التساهل المتكرر حساسية القلب تجاه التناقض بين ما نؤمن به وما نفعله.',
        bodyEn:
          'Almost everyone applauds honesty, fairness, and mercy as slogans. Yet a value only enters real character when tested at a cost—telling the truth despite minor loss, defending someone you personally dislike, or honoring another person’s time when nobody checks.\n\nWilliam James highlighted the quiet gravity of habit: consistent small choices carve paths that make larger moral decisions far steadier, whereas routine compromise dulls our sensitivity to the gap between belief and behavior.',
        citationIds: ['REF-P-011', 'REF-P-017'],
      },
      {
        key: 'mechanisms_of_value_growth',
        headingAr: 'آليات عملية لغرس القيم دون وعظ ممل',
        headingEn: 'Practical Channels That Root Values Without Preaching',
        epistemicTag: 'I',
        bodyAr:
          'تتشكّل القيم عبر تفاعل العقل والوجدان والعادة والبيئة معًا، ولذلك تفشل المحاولات التي تقتصر على لصق العبارات في الممرات أو التسميع الشفهي في الامتحانات الأخلاقية.',
        bodyEn:
          'Values take shape where reason, emotion, habit, and environment meet—which is why wall slogans and moral quizzes alone rarely reshape behavior.',
        bulletsAr: [
          'القصة والموقف الواقعي: حكاية إنسانية أمينة تكشف ثمن الصدق أو ألم الظلم تُبقي أثرًا أعمق من التعريفات الجافة.',
          'التسمية الأخلاقية للسلوك: الإشارة الهادئة بعد موقف معاش («ما فعلتَه اليوم من ردّ الأمانة أمانة حقيقية») تربط المعنى بالخبرة.',
          'اتساق المعايير في البيت والمدرسة: تناقض القاعدة بين الكبار أنفسهم (مثل السماح بالغش الصغير باسم «المساعدة») يُفقد القيمة مصداقيتها.',
          'الزهد في الاستعراض: حين يُحتفى بالقيمة لتُعرض أمام الناس في التصوير والتباهي تتآكل روحها وتتحول إلى مظهر فارغ.',
        ],
        bulletsEn: [
          'Grounded stories and real moments: honest narratives showing the real cost of truth or harm of injustice linger far longer than dry definitions.',
          'Naming virtue in lived context: noting quietly after an act ("Returning that extra money showed real integrity") links concept to experience.',
          'Adult consistency: double standards—such as winking at small cheating as "helping out"—empty values of credibility.',
          'Detachment from display: performing kindness primarily for applause or cameras hollows out its moral core.',
        ],
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
      {
        key: 'competing_values_and_wisdom',
        headingAr: 'حين تتزاحم القيم في موقف واحد',
        headingEn: 'Navigating Moments When Two Good Values Collide',
        epistemicTag: 'T',
        bodyAr:
          'لا تبدو الحياة دائمًا كخيار واضح بين خير محض وشر محض؛ كثيرًا ما يصطدم الولاء لصديق بقول الصدق، أو الرغبة في الستر بحماية مظلوم، أو الطموح الشخصي بواجب الأسرة. وهنا ترتفع التربية القيمية من مجرد تلقين قائمة جامدة إلى تنمية «البصيرة الموازِنة» التي تدرّب المتعلم على وزن الأثر والعدل والرحمة في كل حالة، مستأنسةً بضوابط الأخلاق الإسلامية عند ابن مسكويه والغزالي مع الحذر المنهجي عند نقل الأحاديث والقصص من الكتب التراثية.',
        bodyEn:
          'Real life seldom offers neat cartoons of pure good against pure evil. Loyalty to a friend may collide with telling the truth; privacy may collide with protecting someone in danger; personal ambition may tug against family duty. Mature character education moves beyond memorizing a checklist toward weighing fairness, harm, and mercy with calm judgment—drawing thoughtfully on heritage ethics while checking historical narrations with rigor.',
        citationIds: ['REF-T-003', 'REF-T-005', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تكرار شعار القيمة في الإذاعة المدرسية أو جدران البيت يكفي لتشكيل السلوك.',
      'قياس صدق القيمة بدرجة التشدّد اللفظي والانفعال عند نقد أخطاء الآخرين.',
      'ربط القيم الدينية والأخلاقية بالتباهي والمنافسة على لقب «الأفضل» أمام الناس.',
    ],
    misconceptionsEn: [
      'Assuming slogans on classroom walls or morning broadcasts reliably shape daily choices.',
      'Measuring moral sincerity by how loudly someone condemns other people’s flaws.',
      'Turning virtue into a contest for praise or visible superiority.',
    ],
    faqsAr: [
      {
        q: 'ما الذي أفعله حين يتعارض الجو المحيط خارج البيت مع القيم التي نربي عليها؟',
        a: 'لا تراهن على عزل الناشئ تمامًا عن المجتمع، بل سلّحه بوعي هادئ وحوار مفتوح يجعله يرى أثر السلوكيات المختلفة، ويختبر معنى الثبات بمرونة وكرامة لا بعزلة خائفة.',
      },
      {
        q: 'هل يصح أن نغرس قيمة الطموح والنجاح مع الزهد؟',
        a: 'نعم تمامًا؛ فالزهد الحقيقي لا يدعو إلى الكسل أو ترك التميز، بل يحمي الطموح من أن يتحوّل إلى عبودية للمال أو المكانة أو استخفاف بكرامة الآخرين.',
      },
    ],
    faqsEn: [
      {
        q: 'What if the environment outside home contradicts the values a family holds dear?',
        a: 'Rather than hoping to seal a young person away from society forever, equip them through honest conversation to observe real consequences and stay grounded with dignity instead of fear.',
      },
      {
        q: 'Can ambition and detachment coexist in healthy character education?',
        a: 'Yes. Healthy detachment never promotes laziness or mediocrity; it simply frees excellence from slavery to status, money, or contempt for others.',
      },
    ],
    refIds: ['REF-T-003', 'REF-T-005', 'REF-P-011', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A04': {
    articleId: 'M04.B05.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-026', 'WRK-032', 'WRK-039'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (بحث موسوعي): يعرض البناء التربوي والنمائي للضمير الحي (من الخوف الخارجي إلى الرقابة الداخلية القائمة على التعاطف والمعنى والمراقبة الحكيمة) مع فصله الصريح عن جلد الذات والوسواس القهري، دون تكرار مدخل الوعي الأخلاقي العام في المجلد الأول.',
    editorialNoteEn:
      'Phase 17 authoring (encyclopedic research): examines how conscience develops educationally—moving from fear of punishment toward empathy-rooted inner accountability—clearly separating healthy conscience from crushing guilt or scrupulosity, distinct from Volume 1’s general moral-awareness entry.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وسريرية وتربوية وشرعية بشرية مستقلة حول نمو الضمير والفصل الدقيق بينه وبين تأنيب الذات المرضي أو الوسواس الديني',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, clinical, educational, and ethical reviews distinguishing healthy conscience from toxic shame or clinical scrupulosity',
    ],
    sections: [
      {
        key: 'fear_vs_inner_compass',
        headingAr: 'من رقيب الخوف إلى البوصلة الداخلية الحية',
        headingEn: 'From Fear of Punishment to a Living Inner Compass',
        epistemicTag: 'P',
        bodyAr:
          'يتصرّف بعض الناس باستقامة فقط ما دام هناك قانون ظاهر أو عين تراقبهم؛ فإن غابت الرقابة انهار الضبط فورًا. أما الضمير الحي فهو صوت داخلي ناضج يتكوّن تدريجيًا حين تتلاقى ثلاث خبرات: فهم أثر الفعل على الآخرين (لا حفظ قائمة ممنوعات صمّاء)، والإحساس بالأمان والمحبة داخل العلاقات الأولى، وتدرّج الإنسان في تحمّل عواقب خياراته دون إهانة.\n\nوتشير الملاحظات النمائية التربوية (ومنها جذور التمييز الأخلاقي التي ناقشها بياجيه، وأهمية الأمان العاطفي التي أوضحها بولبي) إلى أن التربية القائمة على الرعب تُنتج خوفًا متوترًا وإخفاءً للأخطاء لا ضميرًا متزنًا؛ بينما تُنتج التربية الدافئة المنضبطة رقابةً ذاتية صادقة تستحي من الظلم حتى في الخلوة.',
        bodyEn:
          'Some people act rightly only while a camera runs or an authority watches; the moment oversight vanishes, restraint dissolves. A healthy conscience matures gradually when three threads intertwine: grasping how actions affect real people, experiencing steady warmth and fairness in close relationships, and practicing proportionate accountability without humiliation.\n\nDevelopmental insights—echoing Piaget’s work on evolving moral judgment and Bowlby’s grounding in secure attachment—show that terror-driven discipline breeds anxiety and secrecy, whereas steady warmth paired with honest boundaries cultivates inner integrity that holds even in solitude.',
        citationIds: ['REF-P-013', 'REF-E-001', 'REF-P-004'],
      },
      {
        key: 'empathy_and_muraqabah',
        headingAr: 'الربط بين الضمير والرحمة والمراقبة الصادقة',
        headingEn: 'Rooting Accountability in Mercy and Honest Self-Watchfulness',
        epistemicTag: 'T',
        bodyAr:
          'في التراث التزكوي الرصين، يُعالج الحارث المحاسبي مفهوم «المحاسبة» باعتباره يقظةً قلبيةً تُصلح القصد وتحمي من الغفلة، وليس محكمة تعذيب دائمة لا ترحم. وعندما يُقدَّم مفهوم المراقبة الإيمانية للناشئ بوصفه معيةً رحيمةً عادلةً تحفظ حق الضعيف وتربّي الأمانة (لا عينًا متصيّدةً للزلّات تنتظر العقوبة)، يتحوّل الضمير من سوط يخيف الإنسان إلى حارس أمين يحميه من إيذاء نفسه أو غيره.',
        bodyEn:
          'In classical moral reflection, al-Muhasibi framed self-examination as gentle alertness that guards sincerity and repairs drift—not a cruel courtroom that never grants rest. When accountability before God is presented to young minds as mercy, justice, and honest stewardship rather than a trap awaiting every slip, conscience becomes a protective ally rather than a whip.',
        bulletsAr: [
          'سؤال التعاطف: «كيف تظن أن زميلك شعر حين قيل ذلك عنه؟» يُوقظ الإحساس بالآخر بدل مجرد إصدار العقوبة.',
          'تمييز النية والأثر: مساعدة الناشئ على رؤية الفرق بين الخطأ غير المقصود والتعدي المتعمّد.',
          'تعليم الإصلاح بعد الخطأ: جبر الضرر وإعادة الحق أبلغ في بناء الضمير من البكاء أو العتاب الطويل.',
          'صون التوازن: الضمير الصحي يرشد إلى التصحيح ثم يعود إلى السكينة، ولا يُبقي الإنسان محبوسًا في خجل دائم.',
        ],
        bulletsEn: [
          'Empathy prompts: asking "How do you think they felt when that happened?" awakens moral perception beyond bare rules.',
          'Separating intent from harm: helping learners notice the difference between an accident and deliberate hurt.',
          'Repair over rumination: making amends teaches conscience far more effectively than long lectures or shame.',
          'Healthy closure: mature conscience points toward repair and then lets peace return rather than trapping the person in endless guilt.',
        ],
        citationIds: ['REF-T-001', 'REF-I-001'],
      },
      {
        key: 'healthy_conscience_vs_guilt_spiral',
        headingAr: 'حدود الفهم: الضمير الحي ليس وسواسًا ولا جلد ذات مرضيًا',
        headingEn: 'A Critical Boundary: Healthy Conscience Is Not Toxic Guilt or Scrupulosity',
        epistemicTag: 'P',
        bodyAr:
          'من أخطر الالتباسات التربوية الخلط بين الضمير اليقظ وبين تأنيب الذات المَرَضي أو الوسواس الديني القهري. الضمير الصحي واضح ومتّزن ومرتبط بسلوك محدد قابل للإصلاح، ويزول بعد التوبة وجبر الضرر. أما الشعور المزمن بالذنب غير المبرّر، أو الرعب الدائم من النيات والمحاسبات القهرية التي تشلّ العبادة والحياة، فليس علامة «ورع عالٍ»، بل معاناة نفسية تستوجب الرفق والتوجيه العلمي واللجوء إلى اختصاصي نفسي أو طبي مرخّص عند الحاجة.',
        bodyEn:
          'A vital educational safeguard separates awake conscience from toxic shame or clinical scrupulosity. Healthy conscience is proportionate, tied to concrete repairable conduct, and settles after sincere amendment. Persistent, paralyzing guilt over harmless thoughts or compulsive rituals that hijack peace and worship is never a sign of superior piety; it reflects genuine distress deserving compassion and licensed mental-health evaluation.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تشديد المراقبة والتهديد بالعقاب يبني ضميرًا حيًا يصمد بعد خروج الأبناء للاستقلال.',
      'تفسير القسوة القاسية على النفس وتكرار جلد الذات على أنه دليل على رقة الضمير وعلوّ التقوى.',
      'استعمال أساليب التخويف بالمصير الديني لإرغام الطفل الصغير على الالتزام السطحي.',
    ],
    misconceptionsEn: [
      'Believing strict surveillance and threats forge a conscience that lasts once young people leave home.',
      'Praising relentless self-punishment and chronic guilt as proof of deep piety.',
      'Using religious terror tactics to force surface obedience from children.',
    ],
    faqsAr: [
      {
        q: 'كيف أميّز بين الندم الصحي وتأنيب الذات المؤذي؟',
        a: 'الندم الصحي يركّز على الفعل («أخطأتُ هنا وسأصلحه») ويدفع إلى خطوة عملية ثم يترك مساحة للأمل والهدوء؛ أما التأنيب المؤذي فيضرب الهوية كلها («أنا شخص سيئ بلا فائدة») ويشلّ الحركة.',
      },
      {
        q: 'هل يُعد خوف الصغير من الفضيحة دليلًا على نمو الضمير؟',
        a: 'لا؛ الخوف من الفضيحة يرتبط بصورة الإنسان أمام الناس فقط. الضمير الحقيقي يبدأ عندما يتراجع الإنسان عن الأذى أو الكذب احترامًا للحق والرحمة حتى لو ضمن ألا يكتشفه أحد.',
      },
    ],
    faqsEn: [
      {
        q: 'How can someone tell healthy remorse apart from harmful guilt?',
        a: 'Healthy remorse targets the deed ("I messed up here and I will fix it") and restores peace once amends are made. Toxic guilt attacks whole identity ("I am worthless") and keeps the person stuck.',
      },
      {
        q: 'Does fear of getting caught mean a child has developed a strong conscience?',
        a: 'No. Fear of exposure tracks reputation alone. Genuine conscience begins when someone steps back from harm or dishonesty out of respect for truth and mercy even when nobody would ever know.',
      },
    ],
    refIds: ['REF-T-001', 'REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-013', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A05': {
    articleId: 'M04.B05.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-024', 'WRK-008', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية): يركّز على تنمية المسؤولية والمشاركة الفعلية في الأسرة والمدرسة والمجتمع، دون تكرار مدخل مسؤولية الشباب في الكتاب الثالث أو البالغين في المجلد الثالث.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study): focuses on cultivating lived contribution and stewardship within family, school, and community—distinct from Book 3’s youth responsibility entry and Volume 3’s adult accountability chapter.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية وأسرية ونفسية بشرية مستقلة حول التوازن بين إشراك الناشئين في المسؤولية ومنع تحميلهم أعباء الكبار',
    ],
    openVerificationItemsEn: [
      'Independent human educational, family, and psychological reviews balancing meaningful youth contribution against adultification',
    ],
    sections: [
      {
        key: 'belonging_through_contribution',
        headingAr: 'الإنسان يشعر بالانتماء حين يُسهم لا حين يُخدَم بلا دور',
        headingEn: 'Belonging Grows Through Contribution, Not Endless Pampering',
        epistemicTag: 'P',
        bodyAr:
          'من المفارقات الشائعة أن يعتقد بعض الآباء أن المحبة تعني إبعاد الأبناء عن كل جهد أو مسؤولية منزلية حتى «يتفرغوا للدراسة أو يرتاحوا». لكن النتيجة كثيرًا ما تكون عكسية: حين لا يُكلَّف الناشئ بدور حقيقي ينفع أسرته أو مدرسته، يشعر ضمنيًا أنه ضيف مستهلك لا شريك أصيل، فتضعف كفاءته الذاتية ويتردّد عند مواجهة المهام العملية في الحياة.\n\nوبالمقابل، فإن إشراكه في واجبات حقيقية متدرّجة يناسب سنه يبني إحساسه بأنه ذو قيمة ونفع حقيقي للناس.',
        bodyEn:
          'A quiet paradox surfaces in many caring homes: parents shield children from every chore or obligation so they can "just study and relax." Often the unintended result is the reverse. Without any real role that helps the household, young people start feeling like permanent guests rather than valued partners—weakening self-efficacy and leaving them hesitant before ordinary adult duties.\n\nGraduated, genuine contributions foster a far sturdier truth: my hands matter to the people around me.',
        citationIds: ['REF-P-011', 'REF-P-017'],
      },
      {
        key: 'shared_stewardship',
        headingAr: 'من مهام البيت الصغيرة إلى خدمة المجتمع',
        headingEn: 'From Household Tasks to Wider Community Stewardship',
        epistemicTag: 'I',
        bodyAr:
          'تتّسع دائرة المسؤولية كما تتّسع دوائر الماء: تبدأ بالعناية بالنفس والأغراض الشخصية، ثم المشاركة في شؤون البيت (ترتيب، إعداد، رعاية بسيطة)، ثم احترام الممتلكات العامة في المدرسة والشارع، ثم التطوّع الهادئ لخدمة محتاج أو حماية بيئة.',
        bodyEn:
          'Responsibility widens gently like ripples in water: caring for one’s own belongings, pitching in with shared household upkeep, respecting public spaces at school and in the neighborhood, and offering modest service to others.',
        bulletsAr: [
          'مهمة حقيقية ذات أثر: ليست «اختبار طاعة» مفتعلًا، بل مساهمة ملموسة يحتاجها البيت فعلًا.',
          'حماية التوازن الدراسي والطفولة: عدم تحميل الصغار مسؤولية إعالة البيت أو حل نزاعات الوالدين أو تربية إخوتهم كبديل كامل عن الكبار.',
          'ثقافة العون المتبادل: المسؤولية تُدرَّب بالشراكة والقدوة لا بالتحويل إلى سخرية أو لوم عند النقص.',
          'تقدير العطاء الصامت: الثناء الهادئ على إتقان العمل حتى حين لا يصفق له أحد.',
        ],
        bulletsEn: [
          'Real tasks with visible value: meaningful contributions the household genuinely relies on rather than artificial obedience drills.',
          'Protecting childhood limits: never shifting adult financial burdens, marital conflict, or full-time sibling parenting onto young shoulders.',
          'Shared teamwork: modeling cooperative duty instead of offloading tasks with mockery or sharp blame.',
          'Honoring quiet service: appreciating reliable work even when no crowd applauds.',
        ],
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
      {
        key: 'justice_and_capacity',
        headingAr: 'حدود التكليف واحترام الظروف الاجتماعية',
        headingEn: 'Proportionate Duty and Realistic Social Context',
        epistemicTag: 'Q',
        bodyAr:
          'يجمع الميزان الإسلامي في سورة البقرة بين شرف التكليف ورحمة الوسع. والمسؤولية التربوية لا تفرض معيارًا واحدًا جامدًا على كل بيت؛ فقد تعيش أسرة ضغط عمل طويل أو مرض مزمن يجعل تقاسم الأعباء فيها أوسع بحكم الحاجة، وقد يتطلب الأمر حينئذٍ دعمًا من الأقارب أو المدرسة أو المجتمع كي لا يُستنزف الصغار ولا يُحرموا حقهم في التعليم والراحة.',
        bodyEn:
          'The Quran unites the dignity of accountability with the mercy of capacity in Surah Al-Baqarah. Real families also live under uneven pressures—illness, long shifts, tight income—where sharing tasks looks different than in affluent settings. That diversity calls for compassion and community solidarity rather than rigid blame, ensuring young people keep room to study, rest, and grow.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار إبعاد الأبناء عن كل مهام البيت دليلًا على الرفاهية وحسن الرعاية.',
      'مساواة تدريب الطفل على المسؤولية بتحميله هموم الكبار ونزاعات الأسرة.',
      'الربط الدائم للمشاركة المنزلية بأجر مالي لكل عمل صغير مما يضعف روح الانتماء المجاني.',
    ],
    misconceptionsEn: [
      'Assuming sparing young people from every household duty equals better care.',
      'Confusing healthy responsibility with burdening children with adult anxieties or marital disputes.',
      'Paying cash for every small family favor, eroding unpaid belonging and mutual care.',
    ],
    faqsAr: [
      {
        q: 'هل يُدفع للابن مال مقابل كل مهمة داخل البيت؟',
        a: 'لا يُستحسن ربط الواجبات المشتركة (كترتيب المكان أو المساعدة على المائدة) بمقابل مالي، لأن ذلك يرسّخ الانتماء والشراكة. أما الأعمال الإضافية الاستثنائية خارج الدور اليومي فقد يُتَّفق عليها أحيانًا لتعليم قيمة العمل والادخار.',
      },
      {
        q: 'كيف أتصرف عندما يترك الناشئ مهمته دون إنجاز؟',
        a: 'بالتذكير الهادئ الواضح وتحمّل النتيجة الطبيعية المنطقية دون إهانة، ثم مناقشة العائق الواقعي إن كان الوقت ضيقًا أو المهارة ما زالت تحتاج تدريبًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Should families pay children for every ordinary chore?',
        a: 'Shared baseline contributions—tidying common spaces, clearing a table—work best unpaid because they cultivate family belonging. Optional extra projects beyond regular duty can occasionally teach earning and saving.',
      },
      {
        q: 'How should adults respond when a task is left undone?',
        a: 'Give a calm, clear reminder and follow through with proportionate natural consequences rather than insults—while checking whether the step still needs training or fairer timing.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-003', 'REF-P-011', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A06': {
    articleId: 'M04.B05.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-026', 'WRK-027', 'WRK-031', 'WRK-028'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية): يوضح التدرج في المهارات الحياتية واتخاذ القرار لبناء استقلال سوي مسؤول، ويفصل الاستقلال الصحي عن العصيان أو العزلة.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study): charts graduated mastery of life skills, judgment, and healthy autonomy—clearly separating constructive independence from defiance or cold detachment.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية واجتماعية بشرية مستقلة حول التدرج في منح الاستقلالية ومراعاة الفروق الفردية والثقافية',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and cultural reviews of graduated autonomy milestones',
    ],
    sections: [
      {
        key: 'goal_of_upbringing',
        headingAr: 'غاية التربية أن يستطيع الإنسان أن يمشي على قدميه بوعي',
        headingEn: 'The Quiet Goal of Upbringing: Standing Steadily on One’s Own Feet',
        epistemicTag: 'P',
        bodyAr:
          'يتجلّى نجاح المربّي حين تتضاءل الحاجة اليومية إلى تدخّله المباشر خطوةً بعد خطوة. أما الحماية المفرطة التي تنوب عن الأبناء في كل قرار صغير، وتُصلح كل خطأ قبل أن يُرى، وتمنع كل مشقة معقولة، فقد تبدو في ظاهرها رحمةً، لكنها تترك الشاب قليل الثقة أمام أول اختبار مستقل في الدراسة أو العمل أو العلاقات.\n\nوفي المقابل، لا يعني الاستقلال ترك الإنسان وحيدًا بلا توجيه قبل نضجه؛ بل يشبه ما أوضحه فيغوتسكي في التدرج بالدعم: نُمكِّن المهارة، نرافق المحاولة، ثم نُخفف القبضة برفق حتى يتقن صاحبها المسير.',
        bodyEn:
          'True educational success shows as the need for constant hands-on steering gradually shrinks. Overprotection—answering every question for a child, smoothing out every wrinkle before it is felt, solving every minor friction—looks tender on the surface yet leaves young adults anxious before their first real choice at work, school, or in relationships.\n\nHealthy independence is equally far from throwing someone into deep water without preparation. It follows a patient rhythm of guided scaffolding: teach the skill, stay nearby during early tries, and gently loosen the grip as judgment matures.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-017'],
      },
      {
        key: 'practical_independence_ladder',
        headingAr: 'سلّم الاستقلال العملي في الحياة اليومية',
        headingEn: 'A Graduated Ladder of Everyday Life Skills',
        epistemicTag: 'I',
        bodyAr:
          'يُبنى الاستقلال عبر مهارات مترابطة تتكامل فيها الإرادة مع العقل والعلاقات، لا عبر إعلان مفاجئ في سن محددة:',
        bodyEn:
          'Independence grows across interwoven practical skills uniting will, reasoning, and healthy connection—never by a sudden announcement at a birthday:',
        bulletsAr: [
          'المهارة العملية: إدارة الوقت البسيط، ترتيب الأولويات، أساسيات الصحة والعناية الشخصية، والإنفاق المتزن.',
          'التمييز والاختيار: الموازنة بين خيارات آمنة مناسبة للعمر وقبول نتيجة الاختيار دون صراخ أو تراجع قاسٍ.',
          'طلب المشورة بحرية: إدراك أن المستقل الناضج يستشير أهل الخبرة دون أن يلغي قراره أو يخاف من الاختلاف.',
          'التمييز عن التسلط والقطيعة: الاستقلال السوي يحترم الآخرين ويحفظ الود؛ فليس خضوعًا أعمى ولا قطيعةً غاضبةً مع الأسرة.',
        ],
        bulletsEn: [
          'Everyday competence: managing basic schedules, personal care, priorities, and modest budgeting.',
          'Weighing options: choosing among safe, age-appropriate alternatives and living calmly with ordinary consequences.',
          'Wise counsel: knowing that mature independence seeks trustworthy advice without surrendering personal judgment.',
          'Neither compliance nor isolation: healthy autonomy stays warm and respectful—rejecting both blind obedience and angry estrangement.',
        ],
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
      {
        key: 'individual_pacing_note',
        headingAr: 'مراعاة التفاوت الطبيعي واحترام ذوي الإعاقة',
        headingEn: 'Respecting Varied Timelines and Disability Dignity',
        epistemicTag: 'I',
        bodyAr:
          'لا يتقدّم جميع البشر على سلّم الاستقلال بالسرعة الواحدة؛ فبعضهم يبدع عمليًا باكرًا ويتأخر عاطفيًا قليلًا، وبعض ذوي الإعاقة أو الاحتياجات الخاصة يبنون استقلالًا كريمًا بصور مختلفة تعتمد أحيانًا على أدوات مساندة أو شراكة ممتدة. والعبرة التربوية بالإنصاف: توسيع أقصى مساحة ممكنة من الكرامة والقرار والاعتماد على النفس دون قياس الإنسان بمسطرة واحدة.',
        bodyEn:
          'People never climb toward autonomy at a single uniform pace. Some grow practically capable early while needing longer emotional support; others living with disabilities build rich, dignified independence alongside assistive tools or ongoing partnerships. Fairness widens each person’s fullest realistic share of voice, dignity, and agency instead of forcing one narrow yardstick.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين رغبة الشاب في الاستقلال واتخاذ قراراته وبين العصيان أو العقوق.',
      'الظن بأن قضاء كل حاجات الأبناء بالنيابة عنهم دليل على التفاني الأبوي الناجح.',
      'تعريف الاستقلال بالانفصال العاطفي التام ورفض طلب أي مساعدة أو استشارة.',
    ],
    misconceptionsEn: [
      'Mistaking a young person’s desire for healthy autonomy as rebellion or ingratitude.',
      'Treating doing everything for children as the highest form of parental devotion.',
      'Defining independence as cutting off emotional ties and refusing all help or counsel.',
    ],
    faqsAr: [
      {
        q: 'متى نترك الناشئ يخطئ في قرار صغير كي يتعلّم؟',
        a: 'عندما يكون الخطأ قابلًا للإصلاح ولا يترتب عليه خطر جسدي أو نفسي جسيم أو ظلم للغير؛ فالتجربة الآمنة المحدودة تعلّم الحكمة أسرع من ألف تحذير.',
      },
      {
        q: 'كيف يتصرف الأهل إذا خافوا من ترك مساحة استقلال؟',
        a: 'ابدؤوا بخطوات صغيرة محددة ومُراجَعة بودّ؛ كل نجاح هادئ يبني ثقة الوالد وثقة الابن معًا دون قفزات مفاجئة مقلقة.',
      },
    ],
    faqsEn: [
      {
        q: 'When is it wise to let a learner make a small mistake on their own?',
        a: 'Whenever the cost is reversible and involves no serious safety risk, trauma, or harm to others. Safe, modest learning experiences build sharper judgment than endless warnings.',
      },
      {
        q: 'What helps anxious parents begin loosening control?',
        a: 'Start with small, mutually agreed decisions followed by warm check-ins; each steady success strengthens trust on both sides without jarring leaps.',
      },
    ],
    refIds: ['REF-P-013', 'REF-P-014', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A07': {
    articleId: 'M04.B05.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-014', 'WRK-008'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية): يؤصّل التربية الإيمانية بالرحمة والمحبة والعدل والجمال والمعنى، مع تحذير صريح من التخويف الديني أو استبدال الرعاية النفسية والطبية بالوعظ.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study): explores presenting faith through mercy, love, justice, beauty, and reflective meaning—firmly rejecting fear-based coercion and avoiding religious substitutes for medical or psychological care.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وتربوية ونفسية بشرية مستقلة حول أساليب التربية الإيمانية المتدرجة ومعالجة الشكوك والأسئلة بوقار ولطف',
    ],
    openVerificationItemsEn: [
      'Independent human theological, educational, and psychological reviews of gentle faith-based character formation and handling doubts safely',
    ],
    sections: [
      {
        key: 'mercy_beauty_first',
        headingAr: 'باب الإيمان الأول: الرحمة والجمال والعدل لا الرعب',
        headingEn: 'The First Doorway to Faith: Mercy, Beauty, and Justice',
        epistemicTag: 'S',
        bodyAr:
          'يتغيّر أثر التربية الإيمانية جذريًا بحسب الصورة الأولى التي ينطبع عليها قلب الناشئ. فحين يتعرف الصغير واليافع على خالقه بوصفه رحمنًا رحيمًا، عادلًا، قريبًا، يقبل التوبة، ويدعو إلى الإحسان والصدق والعلم، ينشأ الإيمان مصدرًا للسكينة والثبات الأخلاقي والمحبة للخير. أما حين يُقدَّم الدين أولًا عبر لائحة عقوبات مرعبة أو مراقبة خانقة للأنفاس، فكثيرًا ما يولد التظاهر في العلن أو النفور الصامت مع التقدم في العمر.\n\nوقد رسّخ الهدي النبوي الصحيح التدرّج والرفق وتبشير الناس دون تنفيرهم، وجمع بين محبة الله ورجائه ومهابته المتزنة دون غلوّ في جانب يطمس الآخر.',
        bodyEn:
          'The lifelong impact of faith education hinges heavily on the first portrait placed in a young heart. When learners encounter God first through mercy, justice, closeness, forgiveness, and respect for truth and beauty, faith matures as a steady home of calm integrity and care for others. When religion arrives mainly through terror, threats, and suffocating policing, it tends to produce outward performance or quiet estrangement later on.\n\nAuthentic Prophetic guidance championed gentleness, gradualism, and drawing hearts with gladness rather than driving them away—holding awe, hope, and love in living harmony.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-Q-001'],
      },
      {
        key: 'questions_and_lived_faith',
        headingAr: 'التعامل الهادئ مع الأسئلة والتكليف المتدرّج',
        headingEn: 'Welcoming Honest Questions and Gradual Practice',
        epistemicTag: 'T',
        bodyAr:
          'تُعدّ الأسئلة الوجودية والفكرية في الطفولة والمراهقة بابًا طبيعيًا للنضج الإيماني لا خطرًا يستحق القمع. وكما يؤكّد ابن القيم في حديثه عن إصلاح القلوب وابن مسكويه في بناء الخُلُق، فإن القناعة التي تولد بعد تأمّل صادق وسماع إجابة متواضعة أعمق أثرًا من إكراه ظاهري.',
        bodyEn:
          'Reflective questions in childhood and youth are natural milestones of maturing faith, not threats to suppress. Echoing Ibn al-Qayyim’s emphasis on awakening the heart and Ibn Miskawayh’s concern for lived virtue, conviction reached through honest reflection runs far deeper than surface coercion.',
        bulletsAr: [
          'التدرّج الكريم في العبادات: ربط الصلاة والصدقة والبر بالمحبة والمعنى قبل المحاسبة القاسية.',
          'الاستماع للأسئلة الصعبة بأمانة: جملة «سؤال عميق يحتاج بحثًا وتأمّلًا» تحفظ الثقة أكثر من الغضب أو الإجابة المرتجلة.',
          'إظهار الثمرة الأخلاقية: ربط الإيمان بصدق الحديث، وأمانة العمل، ولطف اللسان، ونصرة المظلوم لا بالمظهر الخارجي وحده.',
          'تحرير التدين من الاستعلاء: تواضع المؤمن ورحمته بالجميع، واحترام كرامة الإنسان أيًا كانت خلفيته أو درجة التزامه.',
        ],
        bulletsEn: [
          'Gentle progression in practice: anchoring prayer, charity, and gratitude in warmth and meaning ahead of strict pressure.',
          'Honest openness to tough questions: "That deserves careful thought and honest study" preserves trust far better than anger or improvised claims.',
          'Visible ethical fruit: linking devotion to truthfulness, reliable work, kind speech, and fairness—never outer appearance alone.',
          'Humility without superiority: mercy toward everyone and abiding respect for human dignity regardless of background.',
        ],
        citationIds: ['REF-T-008', 'REF-T-003', 'REF-I-001'],
      },
      {
        key: 'faith_and_care_boundary',
        headingAr: 'الإيمان سندٌ للروح لا بديلٌ عن الرعاية المتخصصة',
        headingEn: 'Faith as Steady Support, Never a Substitute for Clinical Care',
        epistemicTag: 'I',
        bodyAr:
          'يحفظ الفهم الصحيح للتربية الإيمانية كرامة المريض والمتألم: فالاكتئاب، أو اضطراب القلق، أو الصدمة، أو صعوبات النمو العصبي ليست أدلةً على «ضعف الإيمان» ولا عقابًا يُصلحه التأنيب الديني وحده. الإيمان الصادق يشجّع على طلب العلم والتداوي، ويجمع بين الطمأنينة الروحية والرعاية الطبية والنفسية والتربوية المختصة بصدق وتوازن.',
        bodyEn:
          'Wise faith education safeguards the dignity of anyone in pain. Depression, anxiety disorders, trauma, and neurodevelopmental differences are never proof of weak faith, nor should suffering be answered with spiritual shaming alone. Honest faith honors medicine, counsel, and specialized care—walking beside spiritual serenity rather than replacing professional help.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الإكراه والتخويف المستمر يحميان الناشئ من الفتن ويبنيان إيمانًا راسخًا.',
      'تفسير كل تساؤل عقلي أو قلق نفسي بأنه ضعف دين أو سوء طوية.',
      'اختزال التدين في الطقوس والمظهر الخارجي مع غياب الأمانة والرحمة في التعامل اليومي.',
    ],
    misconceptionsEn: [
      'Assuming fear and heavy coercion protect young hearts and anchor lasting faith.',
      'Labeling honest intellectual questions or mental distress as weak faith.',
      'Reducing devotion to outward rituals detached from honesty, fairness, and everyday kindness.',
    ],
    faqsAr: [
      {
        q: 'كيف نُجيب حين يظهر فتور مؤقت لدى الشاب في أداء العبادات؟',
        a: 'بالبقاء قريبًا بودّ دون توبيخ جارح، واستكشاف السبب بهدوء (إرهاق، ضغط نفسي، رفقاء، تساؤلات غير مجابة)، وتذكيره بباب الرحمة والبدء بخطوة صغيرة ثابتة.',
      },
      {
        q: 'هل يُضرّ الصغير أن نقول له «الله لا يحب هذا الفعل السيئ»؟',
        a: 'من الأدق والأرحم فصل الذات عن الفعل: نُعبّر بأن الفعل نفسه لا يرضي الله لأنه مؤذٍ أو غير عادل، مع تأكيد أن باب الرحمة والإصلاح مفتوح دائمًا للطفل.',
      },
    ],
    faqsEn: [
      {
        q: 'How should adults respond if a young person grows temporarily distant from worship?',
        a: 'Stay warmly connected without harsh lecturing, explore quietly what weighs on them (exhaustion, stress, unresolved questions), and keep the doorway of mercy open through small, manageable steps.',
      },
      {
        q: 'Is it helpful to tell children that God dislikes bad behavior?',
        a: 'Keep the deed separate from the child’s identity: clarify that a specific hurtful action is wrong while reassuring the child that God’s mercy and the path to repair remain wide open.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-008', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A08': {
    articleId: 'M04.B05.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-001', 'WRK-019', 'WRK-028'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية): يبني ثقافة الستر والتصحيح الهادئ وتعليم الاعتذار وجبر الضرر عبر الأسرة والمدرسة والمؤسسات، دون تكرار مدخل طفولة الأخطاء في الكتاب الثاني.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study): builds an educational culture of privacy, calm correction, sincere apology, and restitution across home and school—distinct from Book 2’s young-child correction entry.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية وأسرية وشرعية بشرية مستقلة حول أساليب التصحيح البناء وحدود الستر عند الأذى الجسيم أو المتكرر',
    ],
    openVerificationItemsEn: [
      'Independent human educational, family, and ethical reviews of constructive correction and privacy limits when serious harm occurs',
    ],
    sections: [
      {
        key: 'correction_vs_shaming',
        headingAr: 'التصحيح يُصلح الفعل، والتشهير يجرح الإنسان',
        headingEn: 'Correction Repairs the Action; Shaming Wounds the Person',
        epistemicTag: 'T',
        bodyAr:
          'يتحوّل التعامل مع الخطأ إلى اختبار حقيقي لمستوى النضج الأخلاقي داخل البيت والمدرسة. فإذا استُخدمت لحظة الزلة للتعريض العلني، أو السخرية أمام الإخوة والزملاء، أو تذكير المخطئ بماضيه لسنوات، فإن النتيجة المتوقعة هي الانكماش أو الكذب أو العناد الدفاعي؛ لأن القلب المشغول بحماية كرامته من الإهانة لا يتّسع لتعلّم الصواب.\n\nأما ثقافة الستر والتصحيح الخاص، كما عُرفت في الهدي النبوي والتراث الأخلاقي عند ابن حزم وابن الجوزي، فتحفظ ماء الوجه وتوجّه الطاقة كلها نحو فهم سبب الخطأ وإصلاح أثره.',
        bodyEn:
          'How a home or school handles mistakes reveals its real ethical maturity. Turning a slip into public embarrassment, sarcasm before peers, or a lifetime grudge breeds hiding, lying, or defensive defiance—because a heart scrambling to protect its dignity has no room left to learn.\n\nA culture of quiet privacy and respectful correction, deeply honored in Prophetic guidance and classical ethics, preserves dignity and pours energy straight into understanding what slipped and repairing it.',
        citationIds: ['REF-S-001', 'REF-T-004', 'REF-T-016'],
      },
      {
        key: 'art_of_apology_and_repair',
        headingAr: 'مهارة الاعتذار وجبر الضرر',
        headingEn: 'Teaching Honest Apology and Real Restitution',
        epistemicTag: 'I',
        bodyAr:
          'كثير من البالغين لا يعرفون كيف يعتذرون بصدق لأنهم في طفولتهم أُجبروا على ترديد كلمة «آسف» تحت الضغط، أو عوقبوا بقسوة كلما اعترفوا بخطئهم. والتدريب التربوي الأصيل يقدّم الاعتذار بوصفه شجاعةً ومروءةً لا ذلةً وانكسارًا.',
        bodyEn:
          'Many adults struggle to apologize genuinely because childhood taught them either to mutter "sorry" under duress or expect harsh punishment for telling the truth. Healthy education reframes apology as strength and fairness rather than humiliation.',
        bulletsAr: [
          'تسمية الفعل بوضوح: «أخطأتُ حين رفعتُ صوتي» دون إلحاقها بتبرير مثل «لأنك استفززتني».',
          'الاعتراف بأثره على الآخر: إظهار فهم هادئ لما سبّبه الخطأ من ألم أو خسارة.',
          'خطوة الإصلاح العملية: إعادة الشيء، أو جبر الكسر، أو تغيير السلوك المسبب لتكرار الخطأ.',
          'الستر لا يعني التغطية على الأذى: في حالات العنف أو التنمر أو التعدي المتكرر، تكون حماية المظلوم والمحاسبة الواضحة مقدَّمةً على إخفاء الجريمة.',
        ],
        bulletsEn: [
          'Naming the action plainly: "I was wrong to raise my voice," without sneaking in "because you pushed me."',
          'Acknowledging impact: showing honest awareness of how the slip hurt or inconvenienced someone else.',
          'Concrete repair: returning what was broken, compensating loss, or changing the habit behind the error.',
          'Privacy is never cover-up: when abuse, bullying, or repeated harm occurs, protecting the harmed person and fair accountability come first.',
        ],
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
      {
        key: 'honest_error_vs_deliberate_harm',
        headingAr: 'الفصل العادل بين الزلّة العارضة والتعدّي المقصود',
        headingEn: 'Distinguishing Honest Mistakes from Deliberate Harm',
        epistemicTag: 'I',
        bodyAr:
          'لا يصحّ أن يُعامَل كسر كوب بالخطأ، أو خطأ حسابي أثناء التعلّم، بالمستوى نفسه الذي يُعامَل به الكذب المتعمّد أو إيذاء زميل. وحين يشعر الناشئ أن العدالة تميّز بين السهو والعمد، وتقدّر صدقه عندما يخبر بالخطأ من تلقاء نفسه، تنمو الثقة ويقلّ دافع الإخفاء.',
        bodyEn:
          'A spilled cup or honest math error never merits the same weight as deliberate deceit or harming a classmate. When learners trust that fairness distinguishes accident from intent—and rewards coming forward honestly—fear drops and integrity climbs.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن إحراج المخطئ أمام زملائه أو أقاربه يردعه عن تكرار الخطأ.',
      'إجبار الطفل على نطق «آسف» بسرعة دون فهم الأثر أو إتاحة لحظة هدوء أولًا.',
      'استعمال شعار «الستر» لإخفاء إيذاء مستمر أو عنف يحتاج إلى تدخل وحماية.',
    ],
    misconceptionsEn: [
      'Believing public embarrassment deters future mistakes.',
      'Forcing an instant, hollow "sorry" before a child understands the harm or calms down.',
      'Misusing privacy to hide ongoing abuse or bullying that requires protection and accountability.',
    ],
    faqsAr: [
      {
        q: 'هل يُلغي الرفق عند التصحيح وجود عاقبة عادلة للخطأ؟',
        a: 'لا؛ فالرفق يحفظ الكرامة ويمنع الإهانة، بينما تظل العاقبة المنطقية الهادئة (كإصلاح ما أتلفه أو تحمّل تكلفة تصرف غير مسؤول) جزءًا أساسيًا من بناء المسؤولية.',
      },
      {
        q: 'كيف نشجع المخطئ على قول الحقيقة بدل الكذب خوفًا؟',
        a: 'بتقدير شجاعته في الصدق أولًا وفصل مكافأة الأمانة عن التعامل الهادئ مع الخطأ نفسه، فلا يُعاقب الصادق بأشد مما يستحق الفعل.',
      },
    ],
    faqsEn: [
      {
        q: 'Does gentle correction mean skipping real consequences?',
        a: 'No. Gentleness preserves dignity and refuses humiliation, while proportionate natural consequences—repairing damage, making amends—remain central to building accountability.',
      },
      {
        q: 'How can adults encourage truth-telling instead of fear-driven cover-ups?',
        a: 'Acknowledge the courage of telling the truth first, keeping calm repair separate from harsh punishment so honesty is never penalized more severely than the slip itself.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-004', 'REF-T-016', 'REF-P-016', 'REF-I-001'],
  },

  'M04.B05.C01.S01.A09': {
    articleId: 'M04.B05.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032', 'WRK-028', 'WRK-001', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية): يوضح معادلة الحدود الواضحة والدفء المستمر، ويفصل الحزم عن الغضب أو القهر والرحمة عن التسيّب، تمهيدًا لمبحث الرحمة كأصل في الفصل الثاني.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study): maps the living balance of clear boundaries and steady warmth—separating firmness from anger and compassion from permissiveness—preparing the foundation for Chapter 2’s capstone on mercy.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وأسرية بشرية مستقلة حول أنماط ضبط الحدود المتزنة وتنوعها عبر البيئات الثقافية',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and family reviews of balanced boundary-setting across cultural settings',
    ],
    sections: [
      {
        key: 'two_unbalanced_extremes',
        headingAr: 'بين قسوة التسلّط وتسيّب غياب الحدود',
        headingEn: 'Between Harsh Control and Boundaryless Drift',
        epistemicTag: 'P',
        bodyAr:
          'يتأرجح بعض المربين بين نقيضَين مؤذيَين: تسلّط قاسٍ يرفع الصوت ويُهين الشخصية ويُعامل الاختلاف كجريمة، ثم شعور بالذنب يدفعه أحيانًا إلى تسيّب يرفع كل الحدود ويترك الناشئ بلا اتجاه واضح. وتشير أبحاث المناخ الأسري والتعلق والعلاقات الآمنة (ومن جذورها دراسات بولبي وروجرز) إلى أن النمو السوي يحتاج إلى العنصرين معًا في توازن دقيق: دفء عاطفي يخبر الإنسان أنه محبوب ومقبول دائمًا، وحدود واضحة ثابتة تمنحه الإحساس بالأمان والقدرة على التنبّؤ بما يُسمح وما يُمنع.',
        bodyEn:
          'Adults frequently swing between two exhausting extremes: rigid control fueled by shouting and humiliation, followed by guilt that drops every boundary altogether. Research on secure attachment and healthy family climates shows that sound growth needs both wings together: steady warmth assuring learners they are loved unconditionally, and clear, consistent boundaries giving them structure and safety.',
        citationIds: ['REF-E-001', 'REF-P-016'],
      },
      {
        key: 'redefining_firmness',
        headingAr: 'الحزم صفاء موقف، وليس علوَّ صوت',
        headingEn: 'Firmness Is Clarity of Stance, Not Volume of Voice',
        epistemicTag: 'I',
        bodyAr:
          'يُخلَط كثيرًا بين الحزم وبين الغضب والعبوس والتهديد. والحقيقة أن المربّي الواثق الحازم يتكلم بنبرة هادئة ثابتة، لا يساوم على سلامة الجسد أو احترام الحقوق، ولا يُكثر من الإنذارات الفارغة التي يعلم الناشئ أنها لن تُنفَّذ. فالقوة الهادئة تطمئن القلب أكثر من الصراخ الذي يكشف فقدان السيطرة.',
        bodyEn:
          'Firmness is often confused with scowling, threats, or loud anger. Genuine firmness speaks steadily without bargaining over safety or mutual respect, and avoids repeating empty warnings that teach learners rules bend under noise. Calm strength reassures far more deeply than yelling.',
        bulletsAr: [
          'قاعدة قليلة وواضحة ومُعلَنة: وضوح الحد قبل وقوع الخطأ يمنع المفاجآت الظالمة.',
          'الثبات الهادئ بلا شماتة: تنفيذ العاقبة المتفق عليها بلطف وجدية دون إهانة أو تشفٍّ.',
          'إبقاء الحب غير مشروط: يمكن رفض سلوك غير مقبول مع بقاء قول «أنا أحبك وأقف بجانبك دائمًا».',
          'المرونة الحكيمة في غير الأساسيات: التمييز بين حدود الأمان والأخلاق وبين التفاصيل التفضيلية التي يمكن التنازل فيها بودّ.',
        ],
        bulletsEn: [
          'Few, clear, known limits: agreeing on expectations beforehand prevents unfair ambushes.',
          'Steady follow-through without spite: applying agreed consequences respectfully rather than sarcastically.',
          'Unconditional care: rejecting harmful behavior firmly while keeping love steady and unthreatened.',
          'Flexible grace on non-essentials: saving ironclad firmness for safety and ethics while staying adaptable on minor preferences.',
        ],
        citationIds: ['REF-S-001', 'REF-T-014', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'مساواة الحزم بالشدة الجسدية أو الصوت العالي أو تقطيب الوجه الدائم.',
      'تقديم الحب والتقبل كمكافأة تُسحب كلما قصّر الناشئ أو خالف التوقعات.',
      'الظن بأن الرحمة تعني غض الطرف عن الأذى أو الاستهتار بحقوق الآخرين.',
    ],
    misconceptionsEn: [
      'Equating firmness with physical force, yelling, or perpetual sternness.',
      'Using affection as leverage withdrawn whenever a child disappoints expectations.',
      'Assuming compassion requires ignoring cruelty or violations of others’ rights.',
    ],
    faqsAr: [
      {
        q: 'هل يستطيع المربّي أن يكون حازمًا دون أن يخسر قرب الناشئ؟',
        a: 'نعم؛ فالقرب الحقيقي ينهار أمام التذمر الدائم والإهانة، لا أمام الحدود العادلة الواضحة التي تُنفَّذ بعدل ودفء واستماع.',
      },
      {
        q: 'كيف أتعامل مع تناقض الحزم والرحمة بين الوالدين؟',
        a: 'بالاتفاق الهادئ بينهما بعيدًا عن مسمع الأبناء على القواعد الأساسية المشتركة، وتقبّل التفاوت البسيط في الأسلوب الشخصي دون تقويض أحدهما لاحترام الآخر أمام الأبناء.',
      },
    ],
    faqsEn: [
      {
        q: 'Can adults stay firm without losing closeness?',
        a: 'Yes. Closeness erodes under contempt, nagging, and unpredictability—not under fair, steady boundaries delivered with respect and warmth.',
      },
      {
        q: 'What helps when two parents differ in strictness?',
        a: 'Align privately away from the children on core non-negotiable standards, while respecting minor style differences without undermining each other publicly.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-014', 'REF-E-001', 'REF-P-016', 'REF-I-001'],
  },

  'M04.B05.C02.S01.A01': {
    articleId: 'M04.B05.C02.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-017', 'WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (بحث موسوعي — محور الرحمة في التربية): يرسّخ الرحمة كأصل حاكم يسبق التأديب والحزم في البيت والمدرسة، ويمنع القسوة أو الإذلال أو استغلال الحب للسيطرة، مع تكامل مباشر مع مبحث الحزم والرحمة.',
    editorialNoteEn:
      'Phase 17 authoring (encyclopedic research — mercy axis): establishes mercy as the governing foundation preceding every discipline and boundary in home and school, rejecting humiliation, beating, and love-as-leverage.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وفقهية وتربوية ونفسية وحقوقية بشرية مستقلة حول أصل الرحمة قبل التأديب وتطبيقاته في البيت والمدرسة',
      'التنسيق المستقبلي مع مبحث المجلد الثامن المرتبط عند بدء تأليفه',
    ],
    openVerificationItemsEn: [
      'Independent human theological, legal, educational, psychological, and rights reviews of mercy-first discipline in home and school',
      'Future alignment check with the linked Volume 8 entry when authoring begins there',
    ],
    sections: [
      {
        key: 'mercy_as_operating_rule',
        headingAr: 'الرحمة ليست ترفًا عاطفيًا بل ميزان التربية كلّها',
        headingEn: 'Mercy Is Not Soft Sentiment—It Is the Governing Measure',
        epistemicTag: 'S',
        bodyAr:
          'يتغيّر بناء الإنسان كليًا حين تُوضع الرحمة في موضعها الصحيح: ليس كزينة تُضاف بعد العقاب القاسي، ولا كضعف يتنازل عن الحقوق، بل كأصلٍ حاكم يسبق كل قاعدة وكل تقويم. فالرحيم يفهم حاجات الإنسان وضعفه ومراحل نموه قبل أن يحاسبه، ويصون كرامته حتى لحظة التصحيح، فلا يحوّل خطأه إلى عار ولا ضعفه إلى مادة للسخرية.\n\nوفي السنة النبوية الصحيحة يبرز الرفق والرحمة كقاعدة عامة في التعامل مع الأطفال والخدم والمتعلمين، بل ويُقرّر التراث التربوي الرصين (كما نبّه ابن خلدون في مقدمته) أن الشدة والقهر تُفسدان النفس وتُعلّمان المكر والكذب والانكسار، وتُطفئان الشجاعة والمبادرة والصدق.',
        bodyEn:
          'Everything in upbringing shifts when mercy sits in its rightful chair—not as an afterthought following harshness, nor as passive indulgence, but as the foundation preceding every rule and correction. A merciful educator seeks to understand human need, fatigue, and stage before judging, keeping dignity intact even when addressing failure.\n\nAuthentic Prophetic practice placed gentleness and compassion at the center of dealing with children, learners, and the vulnerable. Classical educational thought echoed the same realism—Ibn Khaldun warning plainly that harsh dominance corrodes courage, breeds evasiveness and lying, and crushes genuine initiative.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-014'],
      },
      {
        key: 'mercy_before_discipline',
        headingAr: 'ماذا تعني «الرحمة قبل التأديب» عمليًا؟',
        headingEn: 'What Mercy Before Discipline Looks Like in Practice',
        epistemicTag: 'I',
        bodyAr:
          'حين يضع البيت أو المدرسة الرحمة أصلًا أولًا، تتغيّر تسلسلات القرار اليومية دون أن تضيع الهيبة أو تسقط الحدود:',
        bodyEn:
          'When mercy leads inside homes and classrooms, the practical sequence of daily decisions transforms without abandoning order or accountability:',
        bulletsAr: [
          'الفهم قبل الحكم: سؤال «هل هذا تعب أو خوف أو قلة مهارة أو خطأ متعمّد؟» يسبق كل قرار تصحيحي.',
          'حظر العنف والإذلال: رفض الضرب والسخرية والتخويف والتجريح اللفظي باعتبارها وسائل تُضر بالكرامة ولا تبني خُلُقًا سليمًا.',
          'منع استخدام الحب كأداة سيطرة: ألا يُقال للطفل أو الشاب «لن أحبك إلا إذا أطعتني أو تفوّقت»، لأن المحبة الآمنة أرض النمو لا ورقة ابتزاز.',
          'حماية حقوق الضعيف والمتعثر: عدم تحويل المدرسة إلى حلبة إقصاء، بل بيئة توازن بين العدل مع الجميع والرفق بالمتعثر.',
        ],
        bulletsEn: [
          'Understanding ahead of verdict: asking whether behavior stems from fatigue, fear, skill gaps, or deliberate defiance before reacting.',
          'Zero violence or humiliation: rejecting hitting, ridicule, intimidation, and verbal degradation as tools that damage dignity rather than building virtue.',
          'Never weaponizing love: refusing lines that tie affection to grades or compliance, keeping belonging safe rather than transactional.',
          'Protecting the vulnerable: shaping classrooms as communities balancing fairness for all with tenderness toward those who struggle.',
        ],
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
      {
        key: 'mercy_toward_the_caregiver',
        headingAr: 'الرحمة تشمل المربي أيضًا',
        headingEn: 'Extending Honest Mercy Toward Caregivers Too',
        epistemicTag: 'I',
        bodyAr:
          'لا تنمو الرحمة في قلوب مستنزَفة تعيش تحت ضغط دائم دون عون. حين ينفد صبر والدٍ مثقل بالعمل أو معلمٍ يدرّس عشرات الطلاب بلا موارد كافية، لا يكفي توجيه اللوم إليه؛ بل تقتضي الرحمة الاعتراف بالظرف، وتشجيع الاستراحة والتوازن، وتوفير شبكات دعم أسرية وتربوية ونفسية متخصصة تقطع دائرة القسوة وتعيد للمربي هدوءه وصدقه.',
        bodyEn:
          'Mercy struggles to bloom inside exhausted, unsupported hearts. When an overworked parent or a teacher facing overcrowded rooms runs low on patience, scolding them fixes nothing. Real mercy recognizes real strain, protects rest and realistic expectations, and opens doors to family, educational, and psychological support that interrupts harshness before it hardens.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'mercy_vs_permissiveness',
        headingAr: 'الفرق الدقيق بين الرحمة الحية والتهاون الضار',
        headingEn: 'Distinguishing Living Mercy from Harmful Neglect',
        epistemicTag: 'I',
        bodyAr:
          'الرحمة لا تعني ترك الطفل يؤذي نفسه أو يتنمّر على زملائه أو يُهمل واجباته بلا توجيه؛ فترك الإنسان ينجرف دون حدود عونٌ غير مقصود على الأذى. الرحمة الحقيقية تقف بحزم أمام الظلم والتعدّي، وتمنع الخطر فورًا، لكنها تفعل ذلك بقلب هادئ يحترم الكرامة ويبحث عن الإصلاح لا الانتقام.',
        bodyEn:
          'Mercy never means shrugging while a child harms themselves, bullies peers, or drifts without guidance. Leaving someone without boundaries is neglect, not kindness. Authentic mercy stops cruelty and protects safety firmly—while keeping the heart steady, dignity intact, and eyes fixed on repair rather than vengeance.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الرحمة في التربية تساوي الدلال الزائد ورفع كل القواعد والحدود.',
      'تبرير القسوة والضرب والإذلال بدعوى «مصلحة الطفل» أو «تكوين رجل قوي».',
      'اعتبار القوة الأخلاقية انفصالًا عن اللطف والتعاطف مع الضعيف.',
      'لوم الآباء أو المعلمين المنهكين دون النظر إلى الضغوط الاجتماعية ونقص الدعم.',
    ],
    misconceptionsEn: [
      'Confusing mercy with endless indulgence and dissolving all boundaries.',
      'Justifying beating, harshness, or humiliation as "for their own good" or building toughness.',
      'Treating moral strength as incompatible with gentleness toward the vulnerable.',
      'Condemning overwhelmed caregivers without accounting for social pressure and missing support.',
    ],
    faqsAr: [
      {
        q: 'هل يُفسد الرفق الطفل ويجعله ضعيف الشخصية أمام تحديات الحياة؟',
        a: 'على العكس؛ الأطفال واليافعون الذين ينشؤون في دفء رحيم مع حدود واضحة وتدريب متدرج على المسؤولية يكتسبون ثقةً وأمانًا يمكّنانهم من مواجهة الشدائد بثبات أكبر بكثير ممن أُخيفوا وأُذلّوا.',
      },
      {
        q: 'ماذا أفعل حين أغضب وأندم على نبرة قاسية صدرت مني؟',
        a: 'انسحب لحظة لتهدأ، ثم عد واعتذر بوضوح وهدوء عن النبرة القاسية مع إبقاء المبدأ أو الحد واضحًا، وابحث عن مصدر إجهادك أو اطلب دعمًا إذا تكررت نوبات الغضب.',
      },
    ],
    faqsEn: [
      {
        q: 'Does gentle mercy make children fragile before life’s hardships?',
        a: 'The opposite: learners raised with steady warmth, clear boundaries, and graduated responsibility build inner safety and resilience far stronger than those shaped by fear and humiliation.',
      },
      {
        q: 'What should a caregiver do after snapping harshly in anger?',
        a: 'Step back to cool down, return to apologize cleanly for the harsh tone while keeping any legitimate boundary intact, and address the underlying fatigue—seeking support if anger spirals recur.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-014', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B05.C02.S01.A02': {
    articleId: 'M04.B05.C02.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-027', 'WRK-017', 'WRK-031', 'WRK-039'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة عشرة (دراسة تحليلية — خاتمة الكتاب الخامس والمجلد الرابع كاملًا): تجمع الرؤية التربوية الكلية عبر الشراكة بين الأسرة والمدرسة والمجتمع، وتكامل العقل والوجدان والضمير والسلوك والعلاقات والإرادة دون لوم طرف واحد.',
    editorialNoteEn:
      'Phase 17 authoring (analytical study — closing synthesis of Book 5 and Volume IV): weaves family, school, and community partnership together around whole-person growth (intellect, emotion, conscience, behavior, relationships, and will) without single-actor blame.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية واجتماعية وأسرية وشرعية بشرية مستقلة حول نماذج الشراكة بين الأسرة والمدرسة والمجتمع وتباين الموارد',
    ],
    openVerificationItemsEn: [
      'Independent human educational, sociological, family, and ethical reviews of home-school-community partnerships across diverse resource levels',
    ],
    sections: [
      {
        key: 'no_single_actor',
        headingAr: 'بناء الإنسان شراكة مجتمعية لا عبء فردي واحد',
        headingEn: 'Forming a Whole Human Is a Shared Effort, Never a Solo Burden',
        epistemicTag: 'P',
        bodyAr:
          'يتبادل البيت والمدرسة والمجتمع الاتهامات حين يتعثر ناشئ ما: فالمدرسة تُرجع المشكلة إلى البيت، والبيت يشكو من تقصير المدرسة، وكلاهما يشكو من الشاشة والشارع. والواقع العلمي والإنساني أكثر عدلًا وتعقيدًا: فالناشئ يتكوّن داخل شبكة متداخلة من العلاقات والمؤسسات، تتكامل فيها الأسرة، والمدرسة، والأقران، والمسجد والنادي والمجتمع، والظروف الاقتصادية والإعلامية. ولهذا يظلم الواقع أي خطاب يحمّل طرفًا واحدًا كامل النجاح أو كامل الإخفاق.',
        bodyEn:
          'When a young person struggles, blame often bounces in circles: school blames home, home blames school, and both blame screens and streets. Real human development is fairer and more complex. Every learner grows inside a living web—family, classroom, peers, neighborhood institutions, media, and economic reality. No single actor owns every outcome, good or bad.',
        citationIds: ['REF-P-014', 'REF-P-017'],
      },
      {
        key: 'preventing_value_whiplash',
        headingAr: 'حماية الناشئ من تضارب الرسائل وبناء جسر الثقة',
        headingEn: 'Shielding Learners from Conflicting Values and Building Trust',
        epistemicTag: 'I',
        bodyAr:
          'يتشتّت الطفل والمراهق حين يُقال له في البيت قيمة ويُعاقب عليها أو يُسخر منها في المدرسة، أو حين يُطالَب بالتفوق في المدرسة دون علم بما يعانيه من قلق أو فقر أو صعوبة تعلم. وتقوم الشراكة الحقيقية على قنوات تواصل متكررة قائمة على الاحترام والخصوصية لا على استدعاء ولي الأمر عند الأزمات فقط.',
        bodyEn:
          'Learners lose footing when one message is honored at home and mocked at school, or when schools demand top performance blind to stress, poverty, or learning hurdles. Healthy partnership rests on steady, respectful, confidential bridges—not calling families solely when trouble erupts.',
        bulletsAr: [
          'تواصل وقائي دافئ: مشاركة ملاحظات التقدّم والقوة قبل الأزمات تبني ثقةً متبادلةً بين البيت والمعلم.',
          'حماية الفروق الفردية والخصوصية: تبادل ما يفيد دعم المتعلم فقط دون فضح أسرار الأسرة أو وصم الطالب.',
          'إنصاف الظروف غير المتساوية: تقدير الأسر التي تعمل بساعات طويلة أو تفتقر للموارد، وتقديم دعم مدرسي ومجتمعي يسندها.',
          'التعاون مع المختصين: إحالة التحديات التعليمية أو النفسية أو النمائية المستمرة إلى مختص مرخص يعمل ضمن الفريق نفسه.',
        ],
        bulletsEn: [
          'Warm preventive communication: sharing strengths and progress before crises builds mutual trust.',
          'Respecting privacy and differences: exchanging only what helps support the learner without exposing family vulnerability or labeling.',
          'Honoring unequal resources: recognizing families working long hours or under tight means and adding practical school and community backup.',
          'Looping in specialists: bringing licensed educational, medical, or mental-health professionals into the circle when persistent needs arise.',
        ],
        citationIds: ['REF-T-014', 'REF-P-001', 'REF-I-001'],
      },
      {
        key: 'whole_person_synthesis',
        headingAr: 'خاتمة المجلد الرابع: الإنسان المتكامل لا البُعد الواحد',
        headingEn: 'Volume IV Synthesis: Raising a Whole, Balanced Human Being',
        epistemicTag: 'I',
        bodyAr:
          'منذ اللحظة الأولى للنمو الإنساني وحتى اكتمال التكوين التربوي، يكشف هذا المسار كله عن حقيقة بسيطة وعميقة: لا يُبنى الإنسان بعقل منفصل عن وجدانه، ولا بضمير منفصل عن سلوكه، ولا باستقلال معزول عن علاقاته، ولا بحرية بلا إرادة ومسؤولية. فالغاية ليست تخريج كائن مطيع بلا تفكير، ولا متمرد بلا ضابط، ولا ناجح مهنيًا بلا ضمير، ولا متدين في المظهر مع غياب الرحمة في التعامل؛ بل إنسان ناضج رحيم، يجمع بين العلم والأخلاق، وبين الطموح والزهد التحرري، وبين القوة والفروسية، وبين الحرية وتحمل المسؤولية.\n\nوتبقى هذه الصفحات، كالمجلد الرابع كلّه، إطارًا معرفيًا وتربويًا منضبطًا لا يُغني عن التقييم المتخصص عند الحاجة ولا يدّعي الكمال النهائي قبل المراجعة البشرية المستقلة.',
        bodyEn:
          'From life’s earliest beginnings through mature character formation, this entire arc reveals one steady truth: no human being is built from intellect detached from emotion, conscience split from daily action, independence severed from belonging, or freedom divorced from responsibility. The aim is never a timid follower without thought, a rebel without restraint, a high earner without conscience, or outward piety emptied of mercy—but a grounded, compassionate person uniting knowledge with ethics, ambition with detachment, strength with fairness, and freedom with accountability.\n\nLike the whole of Volume IV, these pages offer an honest educational framework—never a substitute for licensed specialist care and always open to independent human scholarly review.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إلقاء كامل مسؤولية السلوك والتحصيل على الأسرة وحدها أو المدرسة وحدها.',
      'حصر علاقة المدرسة بالأهل في استدعاءات الشكوى والعقوبة فقط.',
      'افتراض أن جميع البيوت تمتلك الوقت والقدرة الاقتصادية والثقافية نفسها لدعم الدراسة المنزلية.',
    ],
    misconceptionsEn: [
      'Placing total blame for behavior or achievement on home alone or school alone.',
      'Limiting school-family contact strictly to complaints and disciplinary calls.',
      'Assuming every household holds equal time, income, and academic comfort for homework support.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط خطوة تبني الثقة بين الأسرة والمعلم في بداية العام؟',
        a: 'رسالة أو لقاء قصير يتعرّف فيه المعلم على اهتمامات الطالب وما يريحه وما يتعبه، ويؤكد فيه الأهل دعمهم للعلم واحترامهم لدور المدرسة دون توقع الكمال من أي طرف.',
      },
      {
        q: 'كيف يسند المجتمع الأسرة محدودة الموارد دون جرح كرامتها؟',
        a: 'عبر برامج مكتبات عامة، ومساحات دراسة هادئة، وإرشاد تعليمي مجاني متاح للجميع باحترام، بحيث يصبح الدعم حقًا مشتركًا لا منّة مُذلّة.',
      },
    ],
    faqsEn: [
      {
        q: 'What simple step starts trust between a family and a teacher each year?',
        a: 'A brief, warm check-in where the teacher learns a student’s strengths and stressors while the family voices shared respect for learning—without expecting perfection from either side.',
      },
      {
        q: 'How can communities support under-resourced families with dignity?',
        a: 'Through welcoming public libraries, quiet study spaces, and accessible tutoring open to everyone as a shared civic strength rather than humiliating charity.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-014', 'REF-P-001', 'REF-P-014', 'REF-P-017', 'REF-I-001'],
  },
};
