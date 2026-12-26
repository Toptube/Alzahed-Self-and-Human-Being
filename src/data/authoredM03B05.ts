import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 12 — Volume III, Book 5 (M03.B05): الثقة بالنفس والهوية
 * (Self-Confidence & Identity)
 *
 * All 10 immutable topics (C01: A01–A10).
 * Strict epistemic and stylistic standards:
 *   - No raw IDs, epistemic letter tags, Latin tokens, or ASCII digits in Arabic prose/headings.
 *   - Grounded, realistic psychology (not motivational slogans).
 *   - Clear distinctions: confidence vs. inflation, self-esteem vs. arrogance, humility vs. self-contempt,
 *     owning mistakes vs. worthlessness, healthy autonomy vs. isolation, personal identity vs. belonging.
 *   - Internal editorial publication only; human specialist review remains NOT STARTED.
 */
export const AUTHORED_M03_B05: Record<string, FullArticleContent> = {
  'M03.B05.C01.S01.A01': {
    articleId: 'M03.B05.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-029', 'WRK-031', 'WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (بحث موسوعي): يؤصل تقدير الذات على كرامة الإنسان الثابتة والخبرة الواقعية، بعيدًا عن الشعارات التحفيزية وتضخيم الأنا.',
    editorialNoteEn:
      'Phase 12 authoring (encyclopedic entry): grounding self-esteem in innate human dignity and real competence rather than slogans or inflated ego.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وتربوية وشرعية بشرية مستقلة حول تقدير الذات'],
    openVerificationItemsEn: ['Independent human psychological, developmental, and Sharia reviews on self-esteem'],
    sections: [
      {
        key: 'two_anchors',
        headingAr: 'القيمة الثابتة والكفاءة النامية: ركيزتان لا تُخلطان',
        headingEn: 'Innate Worth and Growing Competence: Two Separate Anchors',
        epistemicTag: 'Q',
        bodyAr:
          'يتأرجح تقدير الذات لدى كثير من الناس صعودًا وهبوطًا كل يوم لأنهم يضعون «كرامتهم الإنسانية» داخل سلة واحدة مع «درجة الاختبار أو ثناء الآخرين أو حجم الدخل». فإذا نجحوا شعروا بأنهم يستحقون الحياة، وإذا تعثّروا انهار تقديرهم كله.\n\nالتصور المتزن الذي تقترحه موسوعة الزاهد يفصل بين مستويين واضحين: الأول كرامة إنسانية أصيلة ثابتة قررها القرآن في قوله تعالى: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ (سورة الإسراء: ٧٠) — وهي لا تسقط بخطأ عابر ولا تزداد بتصفيق جمهور. والثاني شعور عملي بالكفاءة والقدرة يتشكّل بالجهد والتعلّم والخبرة والتعامل مع الإخفاقات. حين يستقر المستوى الأول يصبح الفشل درسًا لا إعدامًا للذات، ويصبح النجاح نعمة لا مبررًا للتعالي.',
        bodyEn:
          'Many people watch their self-worth swing wildly every week because they pack innate human dignity into the same box as grades, applause, or income. One win feels like total value; one stumble feels like erasure.\n\nA steadier view separates two anchors: innate dignity honored by God (Surah al-Isra, 17:70)—which neither collapses after a mistake nor inflates with praise—and practical competence earned slowly through honest effort and learning. When dignity stays steady, failure turns into instruction rather than condemnation.',
        citationIds: ['REF-Q-001', 'REF-P-015', 'REF-P-016'],
      },
      {
        key: 'sources_of_self_image',
        headingAr: 'من أين تتشكّل صورة الإنسان عن نفسه؟',
        headingEn: 'How a Person’s Inner Self-Image Takes Shape',
        epistemicTag: 'P',
        bodyAr:
          'لا يولد تقدير الذات من تكرار عبارات تشجيعية أمام المرآة، بل يُنسَج ببطء عبر أربعة روافد متفاعلة: الأمان والقبول غير المشروط في سنوات التربية الأولى؛ وشعور الطفل والشاب بأن جهده يثمر فعلًا في مهمات حقيقية مناسبة لسنه؛ ونوعية الصحبة والعلاقات التي تحترم صدقه ولا تسخر من هفواته؛ والقيم الأخلاقية التي يحترم بها نفسه حتى حين لا يراه أحد. وقد أوضح ألبرت باندورا في أبحاث «الكفاءة الذاتية» أن الثقة الحقيقية بالقدرة تنمو أولًا من «الإنجازات الصغيرة المتحققة بالفعل» لا من الأماني الكلامية.',
        bodyEn:
          'Self-worth never grows from repeating empty cheers in a mirror. It builds gradually from four roots: steady emotional safety early in life, real mastery over manageable tasks, relationships that respect honesty without mocking slips, and private values a person keeps even when unobserved. Albert Bandura’s research on self-efficacy highlights that genuine confidence grows chiefly through real earned steps—not wishful slogans.',
        citationIds: ['REF-P-017', 'REF-E-001'],
      },
      {
        key: 'esteem_vs_arrogance',
        headingAr: 'الفارق الحاسم بين تقدير الذات والتكبر',
        headingEn: 'Why Healthy Self-Esteem Differs From Arrogance',
        epistemicTag: 'I',
        bodyAr:
          'يخشى بعض المتدينين أو المربين من لفظ «تقدير الذات» ظنًا أنه باب للأنانيّة والتكبّر. غير أن الواقع النفسي والأخلاقي يكشف العكس تمامًا: الإنسان المطمئن إلى قيمته لا يحتاج إلى تحقير غيره ليشعر بالعلوّ، ولا يخاف من الاعتراف بخطئه أو الثناء على زميل يتفوّق عليه. أما التكبر وتضخيم الذات فكثيرًا ما يخفيان هشاشة داخلية تخشى النقد وتبحث عن تثبيت نفسها عبر إخضاع الآخرين.',
        bodyEn:
          'Some careful parents and believers distrust the phrase "self-esteem," fearing it invites selfishness. In lived reality, steady self-worth works the opposite way: someone secure in their dignity feels no need to belittle others, welcomes fair feedback, and celebrates a peer’s success. Loud superiority often hides fragile fear of criticism.',
        citationIds: ['REF-I-001', 'REF-T-008'],
      },
    ],
    misconceptionsAr: [
      'اعتبار ترديد جمل مديح عامة للذات بديلًا عن بناء المهارة والانضباط اليومي.',
      'مساواة تقدير الذات بالكِبر أو برفض النقد البنّاء.',
      'ربط قيمة الإنسان كاملةً بالثروة أو الشهرة أو تقييمات الآخرين على الشاشات.',
    ],
    misconceptionsEn: [
      'Expecting generic positive affirmations to substitute for real skill and daily follow-through.',
      'Equating calm self-worth with pride or refusal to accept fair critique.',
      'Tying total human worth to wealth, status, or online approval.',
    ],
    faqsAr: [
      {
        q: 'هل يُقاس تقدير الذات بما أشعر به لحظة النجاح فقط؟',
        a: 'لا؛ الاختبار الحقيقي لتقدير الذات يظهر وقت التعثر أو سماع نقد عادل: هل تحافظ على احترامك لنفسك وقدرتك على الإصلاح دون انهيار أو عدوانية؟',
      },
    ],
    faqsEn: [
      {
        q: 'Where is healthy self-esteem actually tested?',
        a: 'Not during applause, but after a setback or fair critique: can you keep dignity intact, repair what needs fixing, and avoid both collapse and aggression?',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-008', 'REF-E-001', 'REF-P-015', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A02': {
    articleId: 'M03.B05.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-010', 'WRK-028'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (مقال معرفي): يربط احترام النفس بالأمانة الشخصية والوفاء بالعهد مع الذات وحماية الحدود دون تحوّل إلى عزلة باردة.',
    editorialNoteEn:
      'Phase 12 authoring (knowledge article): linking self-respect to keeping promises to oneself, clear boundaries, and distinguishing autonomy from cold isolation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وأخلاقية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological and ethical reviews'],
    sections: [
      {
        key: 'respect_in_conduct',
        headingAr: 'احترام النفس يُكتسَب بالممارسة اليومية لا بالشعارات',
        headingEn: 'Self-Respect Is Earned Through Daily Integrity',
        epistemicTag: 'I',
        bodyAr:
          'يتجلّى احترام النفس عندما يطابق الإنسان قوله فعله حتى مع نفسه في الخفاء: يعتني بصحته ونومه ولا يستنزف بدنه لإرضاء مجاملات فارغة، ويعتذر بوضوح حين يخطئ لأن كذبة صغيرة تهين ضميره أكثر مما تحفظ صورته، ويغادر مجالس الغيبة والإهانة بهدوء لأن وقته ومروءته أغلى من البقاء فيها.\n\nوقد لاحظ ابن حزم في «الأخلاق والسير» أن حفظ المرء نفسه من الدنايا والصغائر هو أصل صون كرامته أمام الناس؛ فمن لا يضع لنفسه معيارًا صادقًا يسهل أن يستباح وقته وقراره ومبادئه.',
        bodyEn:
          'Self-respect shows most clearly when private actions match spoken values: guarding sleep and health instead of burning out for applause, apologizing cleanly because small lies corrode conscience, and stepping politely out of insulting company. As Ibn Hazm observed, refusing petty conduct safeguards dignity from within long before anyone else weighs in.',
        citationIds: ['REF-T-004', 'REF-T-001', 'REF-I-001'],
      },
      {
        key: 'autonomy_vs_isolation',
        headingAr: 'الاستقلال النفسي لا يعني القطيعة ولا العزلة',
        headingEn: 'Healthy Autonomy Never Equals Cold Isolation',
        epistemicTag: 'P',
        bodyAr:
          'يخطئ بعض من ينشدون احترام النفس حين يظنون أن القوة تقتضي ألا تحتاج إلى أحد أبدًا؛ فيقطعون علاقاتهم لأدنى خلاف ويرفعون شعار «لا يهمني أحد». غير أن الاستقلال النفسي السوي يجمع بين ركنين متكاملين: قدرة الإنسان على اتخاذ قراره الأخلاقي وحفظ حدوده من الاستغلال، وانفتاحه الدافئ على الأخوة والتعاون وطلب النصيحة والدعم وقت الضعف. فالشخص المتوازن لا يذوب في الآخرين ولا يتقوقع وحده خلف جدار صامت.',
        bodyEn:
          'Mistaking self-respect for stony independence traps people inside loneliness—cutting ties at the first friction and insisting they need nobody. Mature autonomy holds two gifts together: steady personal limits protecting you from exploitation, and humble openness to friendship, counsel, and help when life grows heavy.',
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'مساواة احترام النفس بالجمود العاطفي أو رفض طلب المساعدة من المختصين أو الأحبة.',
      'تفسير التسامح أو الكرم على أنهما قبول دائم بالإهانة أو باستباحة الحدود.',
    ],
    misconceptionsEn: [
      'Equating self-respect with emotional walls or refusing wise help.',
      'Confusing kindness with enduring repeated disrespect without limits.',
    ],
    faqsAr: [
      {
        q: 'كيف أبدأ استعادة احترامي لنفسي بعد فترة من التهاون أو التنازلات المؤلمة؟',
        a: 'ابدأ بوعد واحد صغير قابل للتنفيذ يوميًا مع نفسك — موعد نوم أو التزام صادق أو رفض واضح لطلب يؤذيك — فالوفاء المتكرر بالعهود الصغيرة يعيد بناء الثقة الداخلية تدريجيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'How can someone rebuild self-respect after a stretch of painful compromises?',
        a: 'Start with one small promise kept daily—rest, honesty, or one polite refusal against harm. Kept promises quietly restore trust in yourself.',
      },
    ],
    refIds: ['REF-T-001', 'REF-T-004', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A03': {
    articleId: 'M03.B05.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-010', 'WRK-028', 'WRK-030'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (مقال معرفي): يرسم المسار الوسطي بين السلبية الخاضعة والعدوانية المتسلطة، ويربط الحزم بوضوح العبارة وحفظ الكرامة المتبادلة.',
    editorialNoteEn:
      'Phase 12 authoring (knowledge article): mapping assertiveness between passive erasure and aggressive control, uniting plain speech with mutual dignity.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية واجتماعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological and social reviews'],
    sections: [
      {
        key: 'middle_path',
        headingAr: 'المسافة الهادئة بين الصمت المقهور والصوت المرتفع',
        headingEn: 'The Calm Middle Ground Between Silence and Shouting',
        epistemicTag: 'P',
        bodyAr:
          'يتوزع تعبير البشر عن حقوقهم ورغباتهم في ثلاثة مسارات واضحة: مسار السلبية التي تبتلع اعتراضها وتبتسم مجاملة ثم تغلي من الداخل غضبًا ومرارة؛ ومسار العدوانية التي تنتزع حقها بالصراخ والإهانة وفرض الرأي وكأن الآخر لا كرامة له؛ ومسار «الحزم الصحي» الذي يجمع وضوح الكلمة وهدوء النبرة مع احترام الطرف المقابل.\n\nالمفارقة الواقعية أن الشخص الحازم لا يربح حقه وحده، بل يكسب احترام العقلاء حوله ويقلل من تراكم الانفجارات المؤجلة التي تصنعها المجاملات القسرية.',
        bodyEn:
          'People voice needs across three familiar paths: passivity swallows objections until resentment boils over; aggression grabs space by shouting or shaming; assertiveness states facts and limits calmly while keeping the other person’s dignity intact. Quiet clarity protects both rights and long-term respect.',
        citationIds: ['REF-P-003', 'REF-P-016'],
      },
      {
        key: 'chivalrous_clarity',
        headingAr: 'كلمة «لا» المؤدّبة: فن الفروسية في الحدود اليومية',
        headingEn: 'A Courteous "No": Everyday Chivalry in Clear Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'يظن كثيرون أن الأدب يقتضي الموافقة على كل طلب ولو تجاوز الطاقة أو أضرّ بالأسرة. لكن المروءة الصادقة تشمل الوضوح والصدق: أن تشرح موقفك بجملة مباشرة دون اعتذارات مهينة أو أعذار مختلقة («شكرًا لثقتك، غير أن جدولي هذا الأسبوع لا يسمح بإنجاز هذا العمل بالجودة المطلوبة»). هذه اللغة الصادقة تمنح الآخر وضوحًا يحترم وقته وتحميك من وعود تعجز عن الوفاء بها. ويُستثنى دائمًا الموقف الذي يتضمن تهديدًا أو عنفًا؛ فالأمان الشخصي والاستعانة بالجهات الحامية يسبقان أي مهارة حوارية.',
        bodyEn:
          'Politeness never obliges anyone to say yes beyond real capacity. Clear, kind phrasing honors everyone’s time: "Thank you for asking, though my week will not let me handle this well." Remember too that where physical threat or abuse enters, safety and protective help always come before negotiation skills.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الحزم وبين القسوة أو العناد أو رفع الصوت.',
      'تبرير الخوف من قول «لا» بأنه من حسن الخلق، رغم ما يورثه من إخلاف للوعود وتراكم للغيظ.',
    ],
    misconceptionsEn: [
      'Confusing assertiveness with blunt rudeness or loud stubbornness.',
      'Calling fear of saying no "good manners" even when it breeds broken promises and resentment.',
    ],
    faqsAr: [
      {
        q: 'هل يتطلب الحزم أن أدخل في جدال طويل لإقناع الطرف الآخر بوجهة نظري؟',
        a: 'لا؛ يكفي توضيح موقفك مرة أو مرتين بلطف وحزم. فإثبات الحدّ لا يشترط موافقة الجميع عليه ما دمت لم تظلم أحدًا ولم تعتدِ على حقه.',
      },
    ],
    faqsEn: [
      {
        q: 'Does assertiveness require winning a long debate over my boundary?',
        a: 'No. State your position plainly and respectfully; keeping an honest boundary does not require unanimous applause.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-004', 'REF-P-003', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A04': {
    articleId: 'M03.B05.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-015', 'WRK-028'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (مقال معرفي): يوضح حقيقة التواضع كوقوف عادل مع الحق، ويفصله بدقة عن احتقار الذات أو التظاهر بالضعف المصطنع.',
    editorialNoteEn:
      'Phase 12 authoring (knowledge article): presenting humility as truthful standing alongside fairness—never self-contempt or theatrical weakness.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية مستقلة حول التواضع مقابل احتقار الذات'],
    openVerificationItemsEn: ['Independent Sharia and psychological reviews distinguishing humility from self-contempt'],
    sections: [
      {
        key: 'truth_not_erasure',
        headingAr: 'التواضع لا يعني أن تمحو نفسك، بل أن ترى حجمك بصدق',
        headingEn: 'Humility Means Honest Proportion, Never Self-Erasure',
        epistemicTag: 'S',
        bodyAr:
          'يتسلّل أحيانًا لبسٌ تربوي شائع يجعل الإنسان يخلط بين التواضع وبين احتقار الذات؛ فيظن أنه كلما أذلّ نفسه أو أنكر مواهبه أو استكثر على قلبه شكرًا صادقًا صار أكثر صلاحًا. غير أن السنة النبوية الصحيحة والتراث المحكم يرسمان صورة مضيئة ومشرقة للتواضع: قبول الحق ممن جاء به ولو كان أصغر منك سنًا، واحترام الناس دون استعلاء، وإسناد الفضل إلى الله وإلى من أعانك، مع حفظ كرامتك ومعرفة نعمتك وقدرتك.\n\nالتواضع إذن ليس «التقليل من شأنك»، بل «الانشغال الأقل بذاتك» لصالح الحق والعمل والرحمة.',
        bodyEn:
          'A common educational mix-up treats self-loathing as virtue—assuming people look holier when they deny real gifts or shrug off gratitude. Authentic Prophetic guidance paints humility differently: welcoming truth regardless of who speaks it, honoring others without condescension, and thanking God and helpers while keeping dignity intact. Humility is not thinking less of yourself; it is thinking about your ego less so truth and mercy have room.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-008'],
      },
      {
        key: 'humility_vs_contempt',
        headingAr: 'مقارنة عملية بين التواضع السليم واحتقار الذات',
        headingEn: 'Practical Contrast: Grounded Humility vs. Self-Contempt',
        epistemicTag: 'I',
        bodyAr:
          'يكشف الاختبار العملي اليومي الفرق بين الحالين بوضوح لا لبس فيه:',
        bodyEn:
          'Everyday conduct separates the two states clearly:',
        bulletsAr: [
          'المتواضع يقبل الثناء بامتنان هادئ ويردّ الفضل لأهله؛ ومحتقر الذات يكذّب الثناء بمرارة أو يتعذب به.',
          'المتواضع يعترف بالخطأ بشجاعة ثم يصلحه؛ ومحتقر الذات يحكم على نفسه بالفناء والفساد التام.',
          'المتواضع يتقدم للمسؤولية حين يكون أهلًا لها نفعًا للناس؛ ومحتقر الذات ينسحب خوفًا رغم كفاءته.',
        ],
        bulletsEn: [
          'Humility receives appreciation calmly and credits helpers; self-contempt fights off praise with pain.',
          'Humility admits error firmly and repairs it; self-contempt pronounces total personal worthlessness.',
          'Humility steps into fitting responsibility to serve; self-contempt shrinks back despite real competence.',
        ],
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
    ],
    misconceptionsAr: [
      'عدّ إنكار النعم أو إهانة النفس علنًا علامة على التواضع الديني.',
      'تفسير التواضع بأنه الصمت عن الكفاءة حين يكون المجتمع بحاجة ماسة إلى من يتولى الأمانة.',
    ],
    misconceptionsEn: [
      'Treating public self-insults or denial of real strengths as spiritual humility.',
      'Thinking humility demands hiding competence when communities need responsible leadership.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز للإنسان أن يتحدث بواقعية عن خبراته عند التقدم لعمل أو مشروع؟',
        a: 'نعم؛ بيان القدرة الحقيقية بأمانة ودون مبالغة أو انتقاص من الآخرين من الصدق المهني وحسن الأداء لا من الكِبر.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it arrogant to describe your real skills plainly in a job interview?',
        a: 'No. Honest, unexaggerated statements of real competence without putting peers down are professional integrity, not pride.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-008', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A05': {
    articleId: 'M03.B05.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-014', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يدرس الغرور بوصفه وهم كفاية وتضخيم صورة للذات من منظور إدراكي وسلوكي، محيلًا لمدخلَي الكبر والعجب في المجلد الثاني دون تكرار.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): examining hubris as an illusion of self-sufficiency and inflated self-image from a cognitive-behavioral angle, distinct from Vol II heart-disease entries.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological and Sharia reviews'],
    sections: [
      {
        key: 'illusion_of_control',
        headingAr: 'الغرور وهم في قراءة الواقع قبل أن يكون خطأً أخلاقيًا',
        headingEn: 'Hubris Is a Misreading of Reality Before It Is Pride',
        epistemicTag: 'P',
        bodyAr:
          'تناول المجلد الثاني «الكِبر» و«العُجب» بوصفهما آفتين قلبيتين وأخلاقيتين؛ أما هنا فننظر إلى «الغرور» من زاوية تكوين الصورة الذاتية والقرار. فالمغرور يعيش داخل مرآة مكبّرة تزيّف تقديره لثلاث حقائق أساسية: يبالغ في حجم قدرته ومعرفته (غالبًا حين لا يعلم حجم ما يجهله)، ويقلّل من شأن الصدفة والدعم البشري وتوفيق الله في نجاحاته، ويتجاهل التحذيرات المبكرة والمؤشرات المضادة حتى يقع الاصطدام القاسي بالواقع.\n\nالمشهد الأكثر إيلامًا هو أن الغرور يضع صاحبه في عزلة معرفية؛ فكلما تزايدت حساسية الأنا تجاه النصح، ابتعد عنه العقلاء والصادقون ولم يبق حوله سوى المجاملين.',
        bodyEn:
          'While Volume II examined arrogance and self-admiration as ailments of the heart, this entry looks at hubris as a distortion of self-knowledge and judgment. Hubris looks through a magnifying mirror across three blind spots: overrating personal skill, shrinking the role of chance, teamwork, and grace behind past wins, and tuning out early warnings until reality hits hard.\n\nIts quietest cost is isolation: as ego turns prickly toward counsel, candid friends step back and flatterers take their place.',
        citationIds: ['REF-P-004', 'REF-T-001', 'REF-T-007'],
      },
      {
        key: 'staying_grounded',
        headingAr: 'كيف نحمي الثقة الحقيقية من الانزلاق إلى الغرور؟',
        headingEn: 'Keeping Real Confidence Grounded Against Hubris',
        epistemicTag: 'I',
        bodyAr:
          'أصدق حارس للنجاح هو ثلاثة أسئلة بسيطة تُطرح بهدوء عند كل إنجاز: «من ساهم معي ولو بنصيحة أو دعاء أو عمل خفي؟»، و«ما الذي لا أزال أجهله أو أحتاج تطويره في هذا المجال؟»، و«هل تغيّرت نبرتي مع من هو أقل مني منصبًا أو خبرة؟». هنا يلتقي الزهد بالذكاء العملي: النعمة والمكانة أمانة تُخدَم بها الحياة لا تاجٌ يُتفاخر به فوق رؤوس الناس.',
        bodyEn:
          'Three quiet questions shield success from turning hollow: Who helped make this possible? What do I still not know here? Has my tone shifted toward people with less power or experience? Inner restraint keeps achievement useful rather than intoxicating.',
        citationIds: ['REF-I-001', 'REF-T-007'],
      },
    ],
    misconceptionsAr: [
      'ظن أن الثقة العالية التي ترفض الاستشارة دليل على نضج القيادة.',
      'حصر الغرور في الغني أو المشهور ونسيان غرور المعرفة أو العبادة أو الذكاء.',
    ],
    misconceptionsEn: [
      'Viewing unbending refusal to hear advice as strong leadership.',
      'Thinking hubris visits only the wealthy while forgetting pride of intellect or piety.',
    ],
    faqsAr: [
      {
        q: 'ما أبكر إنذار يخبرني أن ثقتي بنفسي بدأت تنزلق نحو الغرور؟',
        a: 'الضيق الفوري من أي ملاحظة صادقة، وتوقفك عن قراءة آراء المخالفين بحجة أنك «تعرف القصة كاملة»، والبدء في تصنيف الآخرين بسطحية.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the earliest signal that healthy confidence is drifting into hubris?',
        a: 'Instant irritation at honest feedback, skipping opposing views because you "already know enough," and casual labeling of other people.',
      },
    ],
    refIds: ['REF-T-001', 'REF-T-007', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A06': {
    articleId: 'M03.B05.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-030', 'WRK-032', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يميز برحمة بين نقص مهارة قابل للتعلّم وبين شعور شامل بانعدام القيمة، مع إرشاد مهني عند الاكتئاب أو الصدمات.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): separating trainable skill gaps from global feelings of worthlessness, honoring clinical care when rooted in trauma or depression.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية سريرية بشرية حول الشعور المزمن بالنقص والاكتئاب'],
    openVerificationItemsEn: ['Independent clinical review on chronic inadequacy and depressive self-appraisal'],
    sections: [
      {
        key: 'gap_vs_worthlessness',
        headingAr: 'فرق شاسع بين «تنقصني مهارة» وبين «أنا ناقص القيمة»',
        headingEn: 'A Vast Gap Between "I Lack a Skill" and "I Lack Worth"',
        epistemicTag: 'P',
        bodyAr:
          'يتولد الشعور بالنقص عادةً من بيئة قاسية أكثرت المقارنة والنقد وأخفت التشجيع، أو من تجربة تنمّر أو إخفاق مبكر تركت في الذاكرة جملة ظالمة: «لست جيدًا بما يكفي». وأحيانًا يتنكّر هذا الشعور في قناع غريب من الكمالية المرهقة أو التفاخر الصاخب لإخفاء الخوف من انكشاف الضعف.\n\nالخطوة العلاجية والتربوية الأولى هي فكّ الارتباط بين المهارة والهوية: وجود عجز مؤقت في لغة أو حساب أو مهارة حديث لا يعني نقصًا في إنسانيتك أو كرامتك؛ المهارة نقصٌ قابل للإصلاح بالتدريب، أما حكم «أنا بلا قيمة» فهو استنتاج قاسٍ وغير عادل.',
        bodyEn:
          'Deep feelings of inferiority commonly grow inside harsh environments heavy on comparison and light on warmth, or after bullying and early failure whisper: "You are never enough." Sometimes that ache hides behind exhausting perfectionism or loud bragging.\n\nHealing begins by uncoupling skill from soul: lacking fluency in a language or habit is a trainable gap, never a verdict on your humanity.',
        citationIds: ['REF-P-003', 'REF-E-001'],
      },
      {
        key: 'compassion_and_care',
        headingAr: 'طريق الخروج الهادئ ومتى يحتاج إلى مساندة متخصصة',
        headingEn: 'A Gentle Way Forward and When Clinical Support Helps',
        epistemicTag: 'I',
        bodyAr:
          'لا ينفع مع الشعور المزمن بالنقص التوبيخ بعبارة «ثق بنفسك وانتهِ». بل تنفع خطوات عملية رفيقة: استبدال المقارنات القاسية بسجل تقدمك الشخصي مقارنة بالعام الماضي، واختيار تحدٍ صغير واقعي يثبت للذهن قدرته على التعلّم، والابتعاد عن الصحبة التي تستهزئ بمحاولاتك. وإذا امتد الشعور بانعدام القيمة لشهور مصحوبًا بفقدان النوم والشغف أو يأس ثقيل، فقد يكون جزءًا من اكتئاب أو أثر صدمة سابقة؛ وعندها يصبح العلاج النفسي المتخصص خطوة رحمة وشفاء مشروعة تمامًا.',
        bodyEn:
          'Scolding someone to "just feel confident" backfires. Steady steps work far better: track your own growth over last year rather than chasing strangers, pick one modest challenge you can genuinely finish, and step back from mocking company. When crushing worthlessness lingers for months alongside sleeplessness or despair, licensed therapy offers real, dignified care.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار السخرية من الذات أو إهمال النجاحات دليلًا على الواقعية.',
      'تفسير الشعور المزمن بانعدام القيمة على أنه مجرد كسل أو قلة إيمان.',
    ],
    misconceptionsEn: [
      'Mistaking steady self-mockery for realism.',
      'Dismissing persistent worthlessness as laziness or weak faith.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد اعتراف الشخص بضعفه أو حاجته للتعلم استسلامًا للشعور بالنقص؟',
        a: 'بالعكس تمامًا؛ الاعتراف الهادئ بنقطة ضعف محددة مع خطة للتعلم هو شجاعة وثقة حقيقية، أما الشعور بالنقص فيحوّل الضعف إلى خزي صامت يمنع السؤال والمحاولة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does admitting a weakness feed inferiority feelings?',
        a: 'The opposite: naming a specific limit calmly alongside a plan to learn shows real strength, whereas inferiority freezes people inside silent shame.',
      },
    ],
    refIds: ['REF-E-001', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A07': {
    articleId: 'M03.B05.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-029', 'WRK-031'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (مقال معرفي): يحلل المقارنة الاجتماعية في عصر الشاشات، ويحولها من استنزاف وحسد إلى تعلم واعٍ وامتنان واقعي.',
    editorialNoteEn:
      'Phase 12 authoring (knowledge article): examining social comparison inside the digital age, steering away from curated illusions toward calm learning.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية واجتماعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological and social reviews'],
    sections: [
      {
        key: 'unfair_stage',
        headingAr: 'المقارنة التي تخسر فيها دائمًا: كواليسك مقابل واجهتهم',
        headingEn: 'The Rigged Comparison: Your Backstage vs. Their Highlight Reel',
        epistemicTag: 'P',
        bodyAr:
          'المقارنة ميل بشري قديم يساعد أحيانًا على قياس المستوى واستلهام الجهد؛ غير أن المشكلة المعاصرة تضاعفت لأن المنصات الرقمية تجمع في شاشة واحدة أجمل لحظة من حياة آلاف الأشخاص بعد التنقيح والإضاءة والانتقاء. فيقع الذهن في مقارنة غير عادلة أصلًا: يقارن تعبه اليومي وكواليس بيته وأخطاءه العادية بأرقى لقطة معروضة لحياة آخرين لا يرى من همومهم وصحتهم وديونهم شيئًا.',
        bodyEn:
          'Comparing ourselves to learn is natural; modern feeds warp that habit into an unwinnable match. One glowing screen places thousands of polished peak moments against your ordinary morning—pitting someone else’s edited stage against your unedited backstage.',
        citationIds: ['REF-P-017', 'REF-P-015'],
      },
      {
        key: 'healthy_shift',
        headingAr: 'ثلاث خطوات تحوّل المقارنة المؤذية إلى تعلّم متزن',
        headingEn: 'Three Shifts Turning Draining Comparison Into Steady Learning',
        epistemicTag: 'I',
        bodyAr:
          'تتآكل عافية الإنسان حين يبني قراراته على سباق الآخرين لا على أولوياته الحقيقية. ويمكن استعادة التوازن عبر ثلاث ممارسات واقعية: تذكّر أن لكل إنسان نقطة انطلاق ووقتًا وظروفًا مختلفة تمامًا فلا يُقاس منتصف طريقك بختام طريق غيرك؛ وسؤال «ما المهارة المحددة التي أتعلمها من هذا النموذج الناجح؟» بدل «لماذا لا أملك ما يملك؟»؛ وتفعيل الزهد التحرري في تقليل متابعة الحسابات التي تثير السخط المقارن دون فائدة علمية أو عملية. ومن هنا يتصل هذا الباب بمدخلَي «الامتنان» في الكتاب الثالث و«الحسد» في المجلد الثاني دون تكرار.',
        bodyEn:
          'Peace returns through three small habits: refusing to measure your middle chapter against someone else’s tenth, asking what concrete skill a role model teaches rather than coveting their whole life, and quietly muting feeds built solely to stoke envy and restlessness.',
        citationIds: ['REF-I-001', 'REF-T-014'],
      },
    ],
    misconceptionsAr: [
      'افتراض أن من يعرض نجاحًا لامعًا يعيش حياة خالية من القلق والألم والفقد.',
      'الظن بأن التوقف عن المقارنة القاسية يعني قتل الطموح والتكاسل.',
    ],
    misconceptionsEn: [
      'Assuming polished success displays guarantee lives free of worry or loss.',
      'Believing quitting harsh comparison kills real ambition.',
    ],
    faqsAr: [
      {
        q: 'هل المقارنة بأشخاص أكثر خبرة مني خاطئة دائمًا؟',
        a: 'ليست خاطئة إذا ظلّت في نطاق الاستلهام وتعلّم الطريقة دون جلد الذات أو تمني زوال نعمتهم، ومع احترام ظروفك وإمكانياتك الحالية.',
      },
    ],
    faqsEn: [
      {
        q: 'Is every comparison with someone more experienced unhealthy?',
        a: 'No. Studying a craftsperson’s method with respect and patience inspires growth—so long as it avoids self-hatred and envy.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-015', 'REF-P-017', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A08': {
    articleId: 'M03.B05.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-027', 'WRK-028', 'WRK-031'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (بحث موسوعي): يستكمل مدخل «الهوية الشخصية» في الكتاب الأول بزاوية البناء العملي والالتزام بالقيم والانتماء الاجتماعي والتوازن عبر مراحل العمر.',
    editorialNoteEn:
      'Phase 12 authoring (encyclopedic entry): extending Personal Identity from Book 1 toward active construction through values, belonging, and balanced life choices.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية واجتماعية وشرعية بشرية مستقلة حول بناء الهوية والانتماء'],
    openVerificationItemsEn: ['Independent human psychological, sociological, and Sharia reviews on identity construction'],
    sections: [
      {
        key: 'beyond_inheritance',
        headingAr: 'الهوية تُبنى بالاختيار الواعي فوق ما ورثناه من جذور',
        headingEn: 'Identity Is Built Through Conscious Choices Upon Inherited Roots',
        epistemicTag: 'P',
        bodyAr:
          'في الكتاب الأول («تكوين الشخصية») ناقشنا مفهوم الهوية الشخصية بوصفها انسجامًا بين الباطن والظاهر؛ وهنا ننتقل إلى سؤال الحركة: كيف يُبنى هذا المعنى عمليًا عبر سنوات الشباب والرشد؟ يولد كل إنسان داخل لغة وأسرة وثقافة وتاريخ — وهي جذور تمنحه الأمان والانتماء ولا ينبغي استئصالها بجفاء — لكنه يصل في مرحلة النضج إلى لحظة «المراجعة المسؤولة»: ماذا أتبنّى من هذا الإرث بقناعة وصدق، وما العادات التي تحتاج تصحيحًا؟',
        bodyEn:
          'Where Book 1 explored personal identity as harmony between inner conviction and outer role, this entry asks how identity is actively forged across youth and adulthood. We inherit language, family, culture, and faith as grounding roots; maturity arrives when we consciously examine what we embrace with honest conviction and which old habits deserve thoughtful repair.',
        citationIds: ['REF-P-014', 'REF-P-016'],
      },
      {
        key: 'belonging_without_erasing_self',
        headingAr: 'الهوية الشخصية والانتماء الاجتماعي: تكامل لا إلغاء',
        headingEn: 'Personal Identity and Social Belonging: Harmony Without Erasure',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر بناء الهوية في أحد خطأين متقابلين: ذوبان تام داخل الجماعة حتى لا يبقى للفرد ضمير مستقل أو كلمة حق أمام الخطأ الشائع؛ أو تمرّد فرداني جاف يقطع الإنسان من أسرته ومجتمعه بدعوى «البحث عن نفسي». والهوية الناضجة في رؤية الزاهد تحتضن الانتماء الحيّ — لدينك وأهلك وأمتك والإنسانية كلها — دون تعصب يظلم المخالف ودون انصهار يُسكت الضمير. فالقيم الكبرى (الصدق، والعدل، والوفاء، والرحمة) هي العمود الفقري الذي يمنح تعدد أدوارك كابن وصديق ومهني وحدةً واطمئنانًا.',
        bodyEn:
          'Two extremes derail identity: dissolving completely into group pressure until private conscience falls silent, or tearing away from every root in brittle individualism. Mature identity holds warm belonging—faith, family, community, shared humanity—alongside moral independence and fairness toward those who differ.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
      {
        key: 'revision_across_seasons',
        headingAr: 'مرونة الهوية عبر فصول الحياة دون ضياع البوصلة',
        headingEn: 'Identity Adapts Across Seasons Without Losing Its Compass',
        epistemicTag: 'P',
        bodyAr:
          'ليست الهوية تمثالًا حجريًا يتوقف نموه عند سن العشرين. ففقدان وظيفة، أو انتقال إلى بلد جديد، أو مسؤولية أبوة وأمومة، أو تجربة مرض — كلها أحداث قد تدفع الإنسان لإعادة تعريف أولوياته. والمرونة هنا لا تعني التلوّن الانتهازي، بل تعني ثبات القيم الجوهرية مع قابلية الأدوار والخطط للتطوّر والنضج.',
        bodyEn:
          'Identity is never frozen stone at twenty. Career shifts, migration, parenthood, or illness naturally rearrange daily roles. Real steadiness keeps core values anchored while letting plans and expressions mature gracefully.',
        citationIds: ['REF-P-017', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اختزال هوية الإنسان كلها في مهنته أو لقبه أو حسابه الرقمي.',
      'افتراض أن الانتماء لقيم الأسرة والدين يمنع التفكير المستقل أو الإبداع.',
    ],
    misconceptionsEn: [
      'Shrinking a person’s whole identity into a job title or follower count.',
      'Assuming rooted belonging eliminates independent thought or creativity.',
    ],
    faqsAr: [
      {
        q: 'لماذا يشعر كثير من الناس بضياع الهوية عند التقاعد أو تغيّر الوظيفة؟',
        a: 'لأنهم علّقوا سؤال «من أنا؟» كاملًا على دور وظيفي واحد مؤقت؛ وعندما ينوع الإنسان مصادر المعنى (قيم، علاقات، علم، خدمة، عطاء) يبقى متماسكًا مهما تبدّلت الأدوار.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do retirement or job loss trigger deep identity shakes?',
        a: 'Because attaching "who am I?" solely to one temporary role leaves a void when it ends. Grounding meaning in values, relationships, learning, and service keeps identity resilient.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-014', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A09': {
    articleId: 'M03.B05.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-019', 'WRK-028', 'WRK-030'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يقدّم تقبل الذات بوصفه اعترافًا أمينًا بالواقع الراهن منطلقًا للتغيير، مع فصل الاعتراف بالخطأ عن انعدام القيمة.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): framing self-acceptance as honest acknowledgment of present reality enabling real change, separating error from worthlessness.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological and Sharia reviews'],
    sections: [
      {
        key: 'acceptance_not_resignation',
        headingAr: 'تقبل الذات لا يعني الاستسلام للعيوب، بل بدء الإصلاح من أرض صلبة',
        headingEn: 'Self-Acceptance Is Ground Zero for Change, Not Surrender',
        epistemicTag: 'P',
        bodyAr:
          'يتحفظ البعض على فكرة «تقبّل الذات» خوفًا من أن تصبح ذريعة لإبقاء العادات السيئة على حالها. غير أن الفهم النفسي السليم الذي أبرزته مدرسة العلاج الإنساني والعلاج المعرفي يضع الحقيقة في موضعها الدقيق: أنت لا تستطيع إصلاح بيت ترفض الاعتراف بوجود تشقق في جداره. التقبل الصادق يقول: «هذه هي نقاط قوتي وحدودي وأخطائي الآن — أراها بوضوح دون تجميل ودون كراهية لنفسي، ومن هنا أبدأ التطور خطوة بعد خطوة».',
        bodyEn:
          'Some worry that accepting yourself excuses bad habits. Sound psychological practice reveals the opposite: you cannot repair a house while refusing to look at its cracks. Honest acceptance says, "Here are my strengths, my limits, and my real errors—seen plainly without makeup and without hatred—and from here I begin to grow."',
        citationIds: ['REF-P-016', 'REF-P-003'],
      },
      {
        key: 'mistake_vs_worthlessness',
        headingAr: 'الاعتراف بالخطأ شجاعة، لا إعلان بانعدام القيمة',
        headingEn: 'Admitting a Mistake Shows Courage, Never Worthlessness',
        epistemicTag: 'I',
        bodyAr:
          'الفرق الجوهري بين من يتقدم في حياته ومن يراوح مكانه هو قدرته على حمل خطئه دون أن ينهار تحت وطأته: «أخطأتُ في هذا الموقف وأنا مسؤول عن إصلاحه» جملة صحية تحفظ الكرامة وتفتح باب التوبة والتعلّم؛ أما «أنا إنسان سيئ لا أمل فيّ» فقسوة خانقة تدفع أحيانًا إلى الإنكار والهروب لأن الذات لا تحتمل هذا الحكم الجائر. وقد عبّر ابن الجوزي في «صيد الخاطر» وابن القيم في «مدارج السالكين» بواقعية رحيمة عن أن العثرات البشرية ليست نهاية الطريق لمن يصدُق في المراجعة والعودة.',
        bodyEn:
          '"I got this wrong and I will repair it" guards dignity and opens real repentance and growth. "I am hopeless and rotten" crushes the soul so badly that denial often takes over as self-defense. Classical mentors like Ibn al-Jawzi and Ibn al-Qayyim repeatedly reminded readers that ordinary human stumbles never close the door to honest return.',
        citationIds: ['REF-T-008', 'REF-T-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن قسوة جلد الذات هي الدافع الوحيد الفعّال للتغيّر.',
      'تفسير تقبل الخِلقة أو العمر أو الحدود الصحية بأنه ضعف في الطموح.',
    ],
    misconceptionsEn: [
      'Assuming harsh self-punishment is the only fuel strong enough for change.',
      'Viewing acceptance of age, appearance, or health limits as low ambition.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين الرضا عن الذات في التراث وتقبّل الذات في علم النفس؟',
        a: 'تقبّل الذات النفسي يركز على إنهاء الحرب العدوانية مع واقعك الحالي حتى تتعافى وتتطور، بينما يشير المعنى التزكوي الإيجابي للرضا إلى طمأنينة القلب لقضاء الله في المقادير الخارجة عن الإرادة مع الاستمرار في المحاسبة العادلة والعمل.',
      },
    ],
    faqsEn: [
      {
        q: 'How does psychological self-acceptance relate to spiritual contentment?',
        a: 'Psychological acceptance stops destructive inner war against reality so healing can proceed, while spiritual contentment anchors peace with what lies beyond human control alongside fair effort.',
      },
    ],
    refIds: ['REF-T-008', 'REF-T-016', 'REF-P-003', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B05.C01.S01.A10': {
    articleId: 'M03.B05.C01.S01.A10',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-005', 'WRK-016', 'WRK-031', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (بحث موسوعي ختامي للمجلد الثالث): يجمع خيوط الشخصية والتفكير والانفعالات وقراءة السلوك والهوية في معنى المسؤولية الواقعية دون تحميل الضحايا ذنب غيرهم.',
    editorialNoteEn:
      'Phase 12 authoring (Volume III capstone encyclopedic entry): uniting personality, thinking, emotion, fair reading of behavior, and identity into balanced agency without blaming victims.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية مستقلة حول حدود المسؤولية الفردية والظروف القهرية'],
    openVerificationItemsEn: ['Independent Sharia and psychological reviews on agency and coercive circumstances'],
    sections: [
      {
        key: 'two_halves_of_agency',
        headingAr: 'المسؤولية الواقعية: ما تملكه اليوم، وما لا يُطلب منك حمله',
        headingEn: 'Realistic Responsibility: What Belongs to You, and What Does Not',
        epistemicTag: 'Q',
        bodyAr:
          'يتخذ ختام المجلد الثالث مكانه الطبيعي عند مفهوم «تحمّل المسؤولية»؛ لأنه الثمرة الجامعة لكل ما سبق: أن تعرف تكوين شخصيتك وحدودها، وأن تراجع أنماط تفكيرك، وأن تقود انفعالاتك برفق، وأن تقرأ سلوك الناس بعدل، وأن تبني هوية متماسكة.\n\nويضع القرآن الكريم معادلة العدل الكاملة في سورة البقرة (الآية ٢٨٦): ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾. هذه القاعدة تحميك من انحرافين متقابلين: الهروب من اختياراتك بإلقاء اللوم الدائم على الأهل والظروف والمجتمع، والقسوة الظالمة التي تحمّلك أوزار ما لم تختره أبدًا — كمرض أصابك، أو اعتداء وقع عليك، أو فقر وُلدت فيه، أو اختيار خاطئ ارتكبه شخص بالغ آخر.',
        bodyEn:
          'Volume III closes naturally at personal responsibility—the harvest of understanding personality, checking thought patterns, guiding emotions, reading behavior fairly, and shaping honest identity.\n\nSurah al-Baqarah (2:286) anchors the exact balance: God burdens no soul beyond its real capacity. That rule guards against two traps: fleeing your own choices by blaming parents or circumstance forever, and crushing yourself under burdens you never chose—illness, abuse, poverty of birth, or another adult’s wrongdoing.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-P-017'],
      },
      {
        key: 'owning_response',
        headingAr: 'مسؤولية الردّ ومسؤولية الإصلاح',
        headingEn: 'Owning the Next Step Without Endless Blame',
        epistemicTag: 'I',
        bodyAr:
          'المسؤولية الناضجة لا تعني البقاء في دائرة تأنيب الماضي، بل الانتقال إلى سؤال المستقبل الهادئ: «ما الخطوة الصغيرة الواقعية التي أستطيع فعلها اليوم لأحمي كرامتي أو أصلح ما أفسدته أو أستعيد عافيتي؟». وقد يشمل ذلك الاعتذار عن كلمة جارحة، أو الوفاء بمهمة مؤجلة، أو وضع حدٍّ لعلاقة مؤذية، أو طلب يد العون من طبيب أو مستشار عند ضيق يتجاوز الجهد الفردي.\n\nهنا تكتمل ثلاثية الزاهد التي حكمت هذا المجلد كله: الزهد الذي يحررك من استعباد الهوى والصورة والمقارنة، والفروسية التي تمنحك الشجاعة على الاعتراف والعدل وحماية الضعيف، والرحمة التي تبقي ميزانك إنسانيًا دافئًا مع نفسك ومع الناس مهما تعثرت الطريق.',
        bodyEn:
          'Mature responsibility leaves endless brooding behind for one honest forward question: "What realistic step can I take today to protect dignity, repair what I broke, or seek needed recovery?" Sometimes that step is an apology, a kept task, a firm boundary, or reaching out to a licensed doctor or counselor.\n\nHere Zahed’s founding triad stands complete: inner restraint freeing the heart from ego and endless comparison, chivalry giving courage for truth and justice, and mercy keeping the scale humane through every stumble.',
        citationIds: ['REF-I-001', 'REF-T-001', 'REF-S-001'],
      },
    ],
    misconceptionsAr: [
      'تحميل ضحايا العنف أو المرض النفسي «مسؤولية التسبب فيما حدث لهم».',
      'المطالبة بتحمل المسؤولية المطلقة عن مشاعر وردود أفعال جميع الآخرين حولنا.',
      'تأجيل المبادرة العملية بدعوى أن الظروف أو التربية الماضية لا تترك أي مجال للاختيار.',
    ],
    misconceptionsEn: [
      'Blaming survivors of abuse or people living with illness for what happened to them.',
      'Feeling solely responsible for every reaction and mood of the people around you.',
      'Postponing every workable step by insisting past wounds leave zero agency.',
    ],
    faqsAr: [
      {
        q: 'كيف أفرّق بين المسؤولية الصحية وبين جلد الذات والقلق الزائد؟',
        a: 'المسؤولية الصحية محددة النطاق وتنتهي بخطة إصلاح أو اعتذار أو طلب مساعدة ثم يستريح القلب؛ أما جلد الذات فيجعلك مسؤولًا عن أخطاء الجميع ويظل يدور في اللوم دون حركة نافعة.',
      },
      {
        q: 'ماذا لو حاولت تحمّل مسؤوليتي وتعديل حياتي لكنني ما زلت أشعر بالعجز؟',
        a: 'طلب الدعم من أسرة واعية أو صديق أمين أو مختص نفسي أو طبيب هو عين المسؤولية وحكمة التصرف، لا نقيضها.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I tell healthy responsibility apart from anxious self-blame?',
        a: 'Healthy responsibility stays proportionate, leads to one concrete repair or step, and lets you rest; anxious self-blame claims fault for everyone and loops endlessly without relief.',
      },
      {
        q: 'What if I try taking ownership and still feel overwhelmed?',
        a: 'Asking for help from trusted loved ones or a licensed clinician is responsibility in action—never failure.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-009', 'REF-P-017', 'REF-I-001'],
  },
};
