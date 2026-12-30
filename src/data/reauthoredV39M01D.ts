import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Batch 2B Re-authoring: M01.B03 (4: A01..A04) + M01.B05.A09 (1)
 * Flexible encyclopedic quality standard: sized by epistemic role and depth.
 * Independent AR reference prose & EN authored counterpart; zero filler, zero HTML,
 * zero raw IDs in prose, strict script purity, synced refIds <-> citationIds.
 */

const PHASE39_DATE = '2026-12-28';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ب من المرحلة التاسعة والثلاثين وفق معيار الجودة الموسوعي المرن (بنية مكيّفة مع طبيعة الموضوع، وربط مباشر للمراجع داخل المتن، دون حشو أو تكرار).';
const NOTE_EN =
  'Re-authored in Phase 39 Batch 2B (v39.0.0) under the flexible encyclopedic quality standard (topic-adapted structure, direct in-text citation binding, zero filler).';
const REV_AR =
  'اجتاز الفحص الآلي لمعيار الجودة المرن؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated v39.0.0 flexible quality checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V39_M01_D: Record<string, FullArticleContent> = {
  'M01.B03.C01.S01.A01': {
    articleId: 'M01.B03.C01.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'foundational',
      importanceAr: 'أحد أهم المداخل التأسيسية لضبط لفظ الروح وحدود المعرفة البشرية وعدم إقحامه في تجارب حسية لا تتناوله.',
      importanceEn: 'Foundational lexical and epistemic anchor defining the spirit (ruh) and strict limits on empirical speculation.',
      scopeAr: 'الدلالة اللغوية والقرآنية للروح، آراء علماء التراث، التمييز عن النفس والقلب، والحدود المنهجية للعلوم العصبية.',
      scopeEn: 'Quranic and lexical senses of ruh, classical diversity, distinction from nafs and qalb, and limits of neuroscience.',
      targetMinWords: 900,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل محوري تأسيسي يضع حدود الغيب والمشاهد ويمنع الدجل العلاجي والاختزال المادي.',
      sizeRationaleEn: 'Foundational boundary-setting entry guarding against both materialistic reductionism and spiritual pseudoscience.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'ضبط مصطلح الروح بين الصمت العلمي والفوضى الاصطلاحية',
        headingEn: 'Framing the Spirit Between Epistemic Humility and Speculative Excess',
        epistemicTag: 'I',
        bodyAr:
          'يتداول الناس لفظ «الروح» اليوم في سياقات شديدة التباين؛ فيُستعمل أحيانًا وصفًا للمعنى والقيم، وأحيانًا دلالة على الحيوية النفسية والحماس، بينما يُروَّج في خطاب «الطاقة والعلاج الروحي» الزائف بادعاءات تزعم قياس الروح بأجهزة أو وزنها أو تنظيفها بطقوس غير موثقة. وفي المقابل، يتجه الخطاب المادي الصارم إلى إنكار كل بُعد يتجاوز النشاط الكيميائي والكهربائي للدماغ. ويحقق هذا المدخل التوازن المنهجي المطلوب داخل الموسوعة ببيان الدلالات الدقيقة للفظ الروح في الوحي واللغة والتراث، ورسم خط فاصل واضح بين ما ينتمي إلى دائرة الغيب المستأثر بعلمه، وبين ما يدخل فعلًا في نطاق البحث النفسي والعصبي القابل للملاحظة والقياس. وبذلك تُصان قدسية النص الشرعي، وتُصان أمانة العلم التجريبي معًا من الإسقاطات المتكلفة.',
        bodyEn:
          'Contemporary speech deploys the word "spirit" across wildly different registers—pointing variously to moral meaning, emotional vitality, or unproven "energy healing" claims promising to weigh, scan, or cleanse the spirit with gadgets. Meanwhile, strict reductive materialism dismisses every human dimension beyond chemical and electrical brain activity. This entry establishes scholarly equilibrium by mapping exact Quranic, lexical, and classical senses of ruh, drawing a clear boundary between unseen realities known solely to God and observable psychological or neural processes open to empirical testing. Maintaining that line protects both scriptural integrity and scientific honesty from careless projection.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الروح في القرآن الكريم والتنوع التفسيري والتراثي',
        headingEn: 'Ruh in the Quran and Classical Scholarly Distinctions',
        epistemicTag: 'Q',
        bodyAr:
          'ترد كلمة الروح في القرآن الكريم بدلالات متعددة يحددها السياق لا بلفظ واحد جامد؛ فتطلق على الوحي والقرآن كما في سورة الشورى، وعلى جبريل عليه السلام كما في سورة النحل والشعراء، وعلى سر الحياة والمعنى الإلهي المودَع في الإنسان في سورة الحجر وسورة ص وسورة السجدة. وتحسم آية سورة الإسراء سقف الفضول البشري حول كنهها وماهيتها ببيان أنها من أمر الله وأن ما أوتيه البشر من العلم قليل. وقد التفت أئمة التراث إلى هذا الدقيق المعنوي؛ ففصّل الراغب الأصفهاني والزبيدي وجوه اللفظ اللغوية والسياقية، وأشار ابن كثير إلى اختلاف المفسرين حول المقصود بالسؤال في آية الإسراء بين حقيقة روح الإنسان وبين جبريل والوحي، وتناول الغزالي وابن القيم الفارق الوظيفي بين الروح والنفس والقلب من حيث الدلالة الإيمانية والأخلاقية، دون أن يجزم أحدهم بتصور مادي تفصيلي لحقيقتها الغيبية. ومن ثم فإن الأمانة تقتضي عرض هذا التراث بروح نقدية منضبطة تحفظ حدود الغيب ولا تنسب للإسلام خرافات متأخرة.',
        bodyEn:
          'The Quran employs the term ruh in multiple context-dependent senses: referring to divine revelation in Surah al-Shura, to the angel Gabriel in Surahs al-Nahl and al-Shuara, and to the God-breathed animating dimension of humanity in Surahs al-Hijr, Sad, and al-Sajdah. Crucially, Surah al-Isra sets an unmistakable epistemic ceiling around its hidden essence, stating that the spirit belongs to God’s command and humanity has received only a small portion of knowledge. Classical lexicons and exegetes honored this restraint: al-Raghib al-Isfahani and al-Zabidi mapped distinct semantic layers, Ibn Kathir noted exegetical nuance around the question posed in al-Isra, and al-Ghazali alongside Ibn al-Qayyim distinguished ruh, nafs, and qalb functionally without claiming physical diagrams of unseen essence. Scholarly honesty preserves this classical caution rather than inventing unverified esoteric claims.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-005', 'REF-T-010', 'REF-T-011', 'REF-T-019'],
      },
      {
        key: 'psychology',
        headingAr: 'حدود علم الأعصاب المعرفي أمام سؤال الوعي والروح',
        headingEn: 'Limits of Cognitive Neuroscience Before Consciousness and Spirit',
        epistemicTag: 'P',
        bodyAr:
          'يميز علم النفس الحديث وعلم الأعصاب المعرفي بوضوح بين «ما يمكن قياسه مخبريًا» وبين «المسائل الميتافيزيقية الغيبية». فكما توضح مراجعات غاتزانيغا وزملائه في علم الأعصاب المعرفي، وإيسنك وكين في علم النفس المعرفي، ينجح العلم التجريبي في رصد الارتباطات العصبية للانتباه والذاكرة واللغة والانفعال وحالات اليقظة والنوم وتلف المناطق الدماغية، لكنه لا يملك أداة لقياس «الروح» بالمعنى العقدي ولا لتأكيد وجودها أو نفيها مخبريًا؛ كما لا يزال التفسير النهائي للخبرة الذاتية الواعية محل نقاش فلسفي وعلمي عميق. وفي فلسفة العلوم يؤكد غودفري سميث أن تجاوز الأداة التجريبية حدود نطاقها يحول البحث العلمي إلى دعوى أيديولوجية غير مبرهنة. ولذلك يجب رفض نوعين من التدليس المعاصر: زعم بعض الماديين أن تصوير الدماغ قد «نفى الروح»، وزعم بعض تجار الروحانيات الزائفة أن أجهزة الطاقة أو التجارب المشكوك فيها قد «أثبتت الروح» أو «صورتها بالألوان».',
        bodyEn:
          'Contemporary psychology and cognitive neuroscience draw a strict boundary between empirically testable mechanisms and metaphysical claims. As documented in Gazzaniga and colleagues’ synthesis of cognitive neuroscience and Eysenck and Keane’s cognitive psychology, laboratory tools successfully map neural correlates of attention, memory, language, sleep, arousal, and brain injury. Yet empirical instruments possess zero capacity to verify or falsify the theological spirit, and explaining subjective conscious experience in full remains an open philosophical and scientific challenge. Godfrey-Smith’s philosophy of science stresses that stretching empirical methods outside their proper domain converts science into unproven ideology. Two widespread distortions therefore require firm rejection: claiming brain scans have "disproven" the spirit, and claiming dubious energy devices or trendy rituals have "photographed" or "measured" it.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-009'],
      },
      {
        key: 'practice',
        headingAr: 'أثر الإقرار بالبعد الروحي في حفظ الكرامة والأمانة العلمية',
        headingEn: 'Practical Meaning of Honoring the Spiritual Horizon Safely',
        epistemicTag: 'I',
        bodyAr:
          'رغم امتناع العلم عن الإحاطة بكنه الروح، فإن الإيمان بقيمتها الأخلاقية يترك آثارًا عملية شديدة الوضوح في حياتنا: فهو يمنح الإنسان كرامة تتجاوز وزنه المادي أو إنتاجه الاقتصادي، ويجعل الاحترام والرحمة والعدل معايير ثابتة في معاملة الطفل والمريض وكبير السن، ويغذي البحث الصادق عن المعنى والغاية. أما في التطبيق العملي الصحي، فيجب التمييز الحاسم بين التزكية المشروعة بالعبادة الهادئة والذكر والأخلاق الحسنة وبين «التداوي الموهوم» بالاستغلال المالي أو بتخويف المرضى من المس والسحر دون فحص طبي ونفسي أمين. وتُعد القدرة على الجمع بين الإيمان المتزن بالمعنى الغيبي وبين التداوي العلمي الواقعي علامة النضج المعرفي والأخلاقي الذي تدعو إليه الموسوعة.',
        bodyEn:
          'Although humanity cannot chart the spirit’s hidden essence, honoring its ethical horizon yields unmistakable real-world benefits: grounding unconditional human dignity beyond economic productivity, anchoring compassion toward children, patients, and elders, and sustaining purposeful meaning. Practically, health literacy demands separating lawful spiritual nourishment—quiet devotion, remembrance, and ethical living—from exploitative "spiritual cures" that drain money or frighten distressed people away from licensed medical and psychological evaluation. Mature integration embraces transcendent meaning peacefully alongside rigorous clinical care.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الزعم بأن العلم الحديث نجح في وزن الروح أو تصويرها بأجهزة الطاقة والهالة.',
      'الخلط الكامل بين الروح بالمعنى القرآني وبين النفس أو الدماغ أو الحالة المزاجية.',
      'الادعاء بأن غياب قياس الروح في المختبر يثبت عدم وجودها.',
    ],
    misconceptionsEn: [
      'Claiming modern gadgets or aura cameras can measure, weigh, or photograph the spirit.',
      'Collapsing Quranic ruh completely into the brain, mood, or personality.',
      'Asserting that inability to detect the spirit in a laboratory proves its non-existence.',
    ],
    faqsAr: [
      {
        q: 'هل الروح والنفس شيء واحد دائمًا؟',
        a: 'يستعمل اللفظان أحيانًا بالتبادل في بعض السياقات اللغوية، لكن القرآن والتراث يميزان بينهما كثيرًا بحسب السياق؛ فتغلب النفس على معاني الذات والميول والمحاسبة والتزكية، بينما تتصل الروح بسر الحياة والأمر الإلهي والوحي.',
      },
    ],
    faqsEn: [
      {
        q: 'Are ruh (spirit) and nafs (soul/self) always identical?',
        a: 'They overlap in some classical idioms, yet scriptural and scholarly usage frequently distinguishes them: nafs emphasizes lived agency, appetites, accountability, and moral refinement, whereas ruh highlights God-breathed life, command, and revelation.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-005', 'REF-P-009', 'REF-Q-001', 'REF-Q-002', 'REF-T-005', 'REF-T-010', 'REF-T-011', 'REF-T-019'],
  },

  'M01.B03.C01.S01.A02': {
    articleId: 'M01.B03.C01.S01.A02',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'foundational',
      importanceAr: 'يرسم المفهوم المركزي للموسوعة: النفس الإنسانية وقابليتها للتغير والتزكية ومراتبها الثلاث دون تصنيف جامد.',
      importanceEn: 'Defines the encyclopedia’s central construct—the nafs—its plasticity, ethical states, and careful contrast with modern psychology.',
      scopeAr: 'الدلالات القرآنية للنفس، الأحوال الثلاثة (الأمارة، اللوامة، المطمئنة) كحالات متحركة، التراث السلوكي، والفرق عن الأنا والهو.',
      scopeEn: 'Quranic meanings of nafs, three dynamic states rather than rigid personality types, classical insights, and distinctions from ego/id.',
      targetMinWords: 900,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل محوري تأسيسي في صلب اسم الموسوعة ويحتاج تحليلًا متوازنًا يمنع الخلط بالنظريات الفرويدية.',
      sizeRationaleEn: 'Foundational core entry anchoring the encyclopedia title while preventing hasty Freudian equations.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'النفس الإنسانية: كيان ديناميكي قابل للارتقاء والهبوط',
        headingEn: 'The Human Nafs: A Dynamic Reality Open to Growth or Decline',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ مفهوم «النفس» موقع القلب النابض في مشروع هذه الموسوعة، ومع ذلك كثيرًا ما يُساء فهمه حين يُقدَّم في صورة عدو داخلي شرير تجب محاربته حتى الفناء، أو حين يُصوَّر البشر كأنهم مقسَّمون إلى أنماط ثابتة لا تتغير. والصواب المنهجي الذي يحرره هذا المدخل أن النفس تشير إلى الذات الإنسانية الواعية الحية وما تحمله من إدراك وميول ورغبات وقدرة على المحاسبة والاختيار، وأنها تتقلب في أحوالها بحسب التربية والبيئة والعادات والنية ومجاهدة الذات. فقد تعلو بالصدق والرحمة والعدل وقد تنحدر بالهوى والظلم والغفلة، ثم تبقى قابلة للتزكية والإصلاح ما دامت الحياة قائمة والعقل سليمًا.',
        bodyEn:
          'The concept of nafs stands at the heart of this encyclopedia, yet it is frequently distorted either as an inherently evil internal enemy to be crushed or as a static label sorting people permanently into rigid types. Carefully defined, nafs refers to the living, conscious human self carrying awareness, desires, tendencies, moral accountability, and capacity for change. Rather than remaining frozen, the nafs shifts across states depending on upbringing, surroundings, habits, intention, and discipline—capable of rising through honesty, mercy, and justice or sliding through unexamined appetite and heedlessness, yet remaining open to renewal throughout healthy life.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الأوصاف القرآنية الثلاثة للنفس بوصفها أحوالًا متحركة',
        headingEn: 'Three Quranic Descriptions of the Nafs as Dynamic States',
        epistemicTag: 'Q',
        bodyAr:
          'يستعمل القرآن الكريم لفظ النفس بمعانٍ متعددة تشمل الذات الكلية والشخص البشري، لكنه يبرز ثلاثة أوصاف سلوكية وأخلاقية كبرى صارت ركيزة في التراث التزكوي: «النفس الأمارة بالسوء» في سورة يوسف حين تنجرف الميول خلف الهوى وتبرر الخطأ ما لم تُضبَط بالرحمة والوعي، و«النفس اللوامة» في سورة القيامة التي تنبّه صاحبها وتعاتبه عند التقصير فتكون جرس ضمير حيًّا لا سوط تعذيب، و«النفس المطمئنة» في سورة الفجر التي تبلغ السكينة والاتزان بصدق الصلة بالله والعدل في المعاملة. وقد أوضح ابن كثير في تفسيره والراغب الأصفهاني والزبيدي وجوه هذه الدلالات، كما حذّر ابن قيم الجوزية في «إغاثة اللهفان» و«مدارج السالكين» من فهم هذه الأوصاف الثلاثة على أنها ثلاث ذوات منفصلة تتشاجر داخل الصدر؛ بل هي صفات وحالات قد تتعاقب على الشخص الواحد في اليوم نفسه تبعًا لقوة بصيرته أو غفلته.',
        bodyEn:
          'Quranic usage employs nafs broadly for the whole person and highlights three renowned ethical descriptions: the soul inclined toward harmful impulse (al-nafs al-ammara bi-l-su) in Surah Yusuf when desire runs unchecked; the self-reproaching conscience (al-nafs al-lawwama) in Surah al-Qiyamah awakening reflection after error; and the tranquil, steadied soul (al-nafs al-mutmainna) in Surah al-Fajr resting in coherent trust and uprightness. Ibn Kathir’s exegesis alongside the lexical analyses of al-Raghib and al-Zabidi illuminate these shifting senses, while Ibn al-Qayyim firmly emphasized in both Ighathat al-Lahfan and Madarij al-Salikin that these three phrases describe dynamic moral states rather than three separate creatures warring inside the chest—the same person may shift among them within a single day.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-007', 'REF-T-008', 'REF-T-010', 'REF-T-011', 'REF-T-019'],
      },
      {
        key: 'psychology',
        headingAr: 'تمييز النفس عن بنية التحليل النفسي وعلم النفس المعاصر',
        headingEn: 'Distinguishing Nafs From Modern Psychological Constructs',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر الأخطاء شيوعًا في الكتابات السريعة مطابقة «النفس الأمارة واللوامة والمطمئنة» بنموذج فرويد عن «الهو والأنا والأنا الأعلى» باعتبارهما نظرية واحدة مترجمة. وتكشف المراجع الأكاديمية في تاريخ علم النفس الحديث، ككتاب شولتز وشولتز، وكذلك مراجعات الشخصية المعاصرة مثل نموذج ماكراي وكوستا، أن هذا التطابق غير دقيق علميًا؛ فمفهوم «الأنا الأعلى» الفرويدي ناتج عن استبطان سلطوي قد يصبح قاسيًا ومرضيًا، بينما النفس اللوامة أو المطمئنة ذات أفق قيمي متزن يهدف إلى الرحمة والتزكية لا إلى القهر الداخلي، كما لا يختزل مفهوم النفس الإنسانية في صراعات غريزية لاواعية فحسب. وفي المقابل، تقدم أبحاث الانفعالات الأخلاقية لتانغني وزملائه وتكوين العادات لوود ونيل وأبحاث التنظيم الذاتي أدوات وصفية نافعة تساعد في فهم كيف تتدرج النفس في التغيير العملي، وكيف يُدار الضمير الحي دون انزلاق إلى جلد الذات المرضي.',
        bodyEn:
          'A persistent error in casual essays equates the three Quranic states of nafs directly with Freud’s id, ego, and superego as though they were identical theories in different languages. Standard histories of psychology—such as Schultz and Schultz—alongside empirical trait models such as McCrae and Costa’s Five-Factor framework show why that equation fails: the Freudian superego reflects internalized social pressure that frequently turns punitive and neurotic, whereas a healthy self-reproaching conscience aims at compassionate repair and integrity, and nafs encompasses far more than unconscious instinctual conflict. Conversely, contemporary research on moral emotions (Tangney and colleagues) and habit formation (Wood and Neal) offers rigorous descriptive tools illuminating how self-regulation matures steadily without sliding into destructive self-condemnation.',
        citationIds: ['REF-P-007', 'REF-P-070', 'REF-P-085', 'REF-P-086'],
      },
      {
        key: 'practice',
        headingAr: 'رعاية النفس وتهذيبها برفق ووعي دون تطرف',
        headingEn: 'Caring for and Refining the Self With Gentle Discipline',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ تزكية النفس بإنصافها لا باضطهادها؛ فلا تُقمع حاجاتها المشروعة للراحة والأمان والود، ولا تُترك ميولها الجامحة بلا لجام عند حدود حقوق الناس أو أمان النفس. ويمكن للإنسان أن يتعرف على حال نفسه اليومية عبر ثلاث إشارات بسيطة: عندما يتزايد التبرير والاندفاع وإلقاء اللوم على الآخرين فثمة ميل لتغلب الأمارة يحتاج وقفة صدق ومراجعة؛ وعندما يستيقظ الندم الموجَّه إلى الفعل وتعديل المسار فذاك صوت اللوامة الصحية؛ وعندما يسود الهدوء المتزن والوفاء بالحق والرحمة فذاك أثر الطمأنينة النسبية. وفي الحالات التي تتراكم فيها الأفكار القهرية أو الكآبة الثقيلة أو الاضطراب الشديد في المزاج، لا تُعد هذه الأعراض دليلًا على فساد النفس الأخلاقي بل إشارة واضحة لاستشارة مختص طبي أو نفسي مرخّص.',
        bodyEn:
          'Healthy cultivation begins with fairness toward oneself rather than hostility: neither starving legitimate needs for rest, safety, and warmth nor giving destructive impulses free rein over others’ rights. Three practical cues help monitor daily equilibrium: rising defensiveness, impulsive justification, and blame-shifting signal unchecked impulse calling for honest pause; specific remorse prompting apology and repair reflects healthy conscience; and steady calm paired with kindness mirrors growing tranquility. Whenever persistent obsessions, heavy despair, or severe mood swings overwhelm daily life, they point toward clinical vulnerability calling for licensed care—never moral condemnation of the soul.',
        citationIds: ['REF-I-001', 'REF-P-070'],
      },
    ],
    misconceptionsAr: [
      'القول إن النفس الأمارة واللوامة والمطمئنة مطابقة تمامًا للهو والأنا والأنا الأعلى عند فرويد.',
      'تفسير النفس اللوامة بوصفها تشجيعًا على كراهية الذات وجلدها المستمر.',
      'تصنيف الأشخاص نهائيًا بأن فلانًا «ذو نفس أمارة لا يتغير».',
    ],
    misconceptionsEn: [
      'Equating the three Quranic states of nafs directly with Freud’s id, ego, and superego.',
      'Reading self-reproaching conscience as permission for harsh, endless self-hatred.',
      'Permanently labeling individuals as trapped inside one immutable state of soul.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن تبلغ النفس الطمأنينة التامة التي لا تعرف حزنًا؟',
        a: 'لا؛ الطمأنينة حالة اتزان ورسوخ إيماني وأخلاقي متكررة نسبيًا، لكنها لا تمنع الإنسان من الشعور الطبيعي بالحزن عند الفقد أو التعب عند الضغط، بل تعينه على عبورها بسلام دون انهيار أو ظلم.',
      },
    ],
    faqsEn: [
      {
        q: 'Does tranquility of soul mean never experiencing sadness or strain?',
        a: 'No. Tranquility represents durable ethical and spiritual steadiness, helping people pass through natural grief or fatigue safely without collapsing into despair or injustice.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-007', 'REF-P-070', 'REF-P-085', 'REF-P-086', 'REF-Q-001', 'REF-Q-002', 'REF-T-007', 'REF-T-008', 'REF-T-010', 'REF-T-011', 'REF-T-019'],
  },

  'M01.B03.C01.S01.A03': {
    articleId: 'M01.B03.C01.S01.A03',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'foundational',
      importanceAr: 'يوضح مكانة القلب المعنوي بوصفه مركز النية والقيمة والبصيرة مع الفصل الصريح عن العضو التشريحي.',
      importanceEn: 'Clarifies the spiritual heart (qalb) as seat of intention and discernment, separated cleanly from cardiac anatomy.',
      scopeAr: 'القلب السليم والمريض والقاسي، تقلّب القلوب، التمييز عن المضغة الجسدية، وصلة الوجدان بالانتباه واتخاذ القرار.',
      scopeEn: 'Sound, hardened, and wavering heart states; scriptural nuance vs physical organ; affective valuation and conscience.',
      targetMinWords: 900,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل محوري تأسيسي في خريطة الإنسان الداخلية ويكمل مدخلي الروح والنفس.',
      sizeRationaleEn: 'Foundational inner-map entry completing the core triad of spirit, soul, and spiritual heart.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'القلب المعنوي بوصفه بوصلة القصد والرحمة لا مضغةً تشريحيةً فقط',
        headingEn: 'The Spiritual Heart as Moral Compass Beyond Narrow Anatomy',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب الحديث الرصين عن «القلب» في موسوعة نفسية وإسلامية فصلًا واضحًا منذ السطر الأول بين العضو الجسدي الذي يضخ الدم وتختص به علوم الطب القلبي، وبين المعنى المعنوي والرمزي للقلب في الوحي والتراث بوصفه مركز الإرادة والقصد والبصيرة والوجدان الأخلاقي. فكثيرًا ما يخلط الخطاب الشعبي بين المستويين فيوهم القارئ بأن كل مرض نفسي «قسوة في القلب»، أو ينجر إلى مزاعم غير موثقة حول «دماغ في القلب يختزن الذكريات» لإثبات معانٍ قرآنية لا تحتاج أصلًا إلى تكلف تجريبي غير مستقر. ويسعى هذا المدخل إلى تحرير مفهوم القلب المعنوي بدقة تجمع بين عمق التأصيل الشرعي والتراثي وبين وضوح الأدبيات المعاصرة حول العاطفة والتقييم الأخلاقي وتنظيم الانفعال.',
        bodyEn:
          'Careful writing on the "heart" inside an Islamic psychology encyclopedia must separate two registers from the very first sentence: the physical muscular organ pumping blood—governed by cardiology—and the moral, experiential heart described in revelation and heritage as the seat of intention, conscience, discernment, and affection. Popular discourse often blurs both, mistakenly branding clinical illness as "spiritual hardness" or leaning on exaggerated claims about a "memory-storing brain in the chest" to prop up revealed wisdom that requires no fragile scientific stunts. This entry honors scriptural clarity alongside rigorous contemporary research on affective valuation and emotion regulation.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'أحوال القلب ومكانته المحورية في القرآن والسنة',
        headingEn: 'States of the Heart in the Quran and Agreed Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يتكرر ذكر القلب في القرآن الكريم للدلالة على البعد الأعمق من الوعي والإيمان؛ إذ يجعل الله النجاة الكبرى لمن أتى الله بقلب سليم في سورة الشعراء، وينسب الفهم والتعقل والخشوع والإخبات إلى القلوب الحيّة، كما يصف حالات الانقباض والتزيغ والغفلة والقسوة بوصفها انحرافات أخلاقية ناتجة عن العناد والكبر واتباع الهوى. وفي السنة النبوية الصحيحة يبرز حديث النعمان بن بشير المتفق عليه حول صلاح المضغة لصلاح الجسد كله وفسادها لفساده، ويؤكد النبي صلى الله عليه وسلم أن القلوب بين أصبعين من أصابع الرحمن يقلبها كيف يشاء مما يورث التواضع والدعاء الدائم بالثبات، وينبّه إلى أن الله ينظر إلى القلوب والأعمال لا إلى الصور والأموال. وقد فصّل الغزالي في الإحياء وابن تيمية في «أمراض القلوب وشفاؤها» صور أمراض القلوب المعنوية من شبهات مشوشة وشهوات غالبة، وهو تحليل أخلاقي ومعرفي متماسك يجب فصله بدقة عن التشخيصات العضوية أو الطب النفسي السريري.',
        bodyEn:
          'The Quran places the heart at the core of consciousness and ethical accountability: Surah al-Shuara ties ultimate deliverance to bringing a sound heart (qalb salim), attributes deep reflection and humility to living hearts, and describes wandering, heedlessness, and hardness as moral conditions emerging from pride and persistent denial. Authentic agreed Hadith narrated by al-Numan ibn Bashir notes that when the heart is sound the entire conduct follows harmoniously, while other Sahih narrations teach humility through prayer for steadiness and remind believers that God looks to hearts and deeds rather than outward appearances. Classical scholars—including al-Ghazali in the Revival and Ibn Taymiyyah in Diseases of the Hearts and Their Cure—mapped two broad moral challenges: confusing doubts and dominating desires, framed strictly within spiritual ethics distinct from organic cardiology or psychiatric diagnosis.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-010', 'REF-T-011', 'REF-T-018'],
      },
      {
        key: 'psychology',
        headingAr: 'التقييم الوجداني والتعاطف في علم الأعصاب وعلم النفس',
        headingEn: 'Affective Valuation, Empathy, and Emotion Regulation Research',
        epistemicTag: 'P',
        bodyAr:
          'في المقابل العلمي الحديث، لا تُدرَس «سلامة القلب» كمتغير مخبري واحد، بل تُبحث وظائف متقاربة على مستوى المعنى الوظيفي كالتعاطف، وتقدير القيم، وتنظيم الانفعال، والربط بين العاطفة والحكم الأخلاقي. فتوضح أبحاث علم الأعصاب المعرفي لغاتزانيغا وزملائه أن الدوائر العصبية الجبهية واللوزية والحزامية تعمل كنظام تقييم مستمر يُعطي الخبرات وزنها الانفعالي ويؤثر في الانتباه والقرار والذاكرة. كما تميز تانيا سينغر وأولغا كليميكي بين «التعاطف الوجداني المرهق» الذي يبتلع الإنسان في ألم الآخر حتى الاحتراق، وبين «الرحمة الفاعلة» التي تجمع بين الإحساس الواعي بوجع الآخر وبين الثبات النفسي والرغبة البنّاءة في عونه. وتضيف أبحاث جيمس غروس حول تنظيم الانفعال أن إعادة التقييم المعرفي الواعي أجدى لصحة العلاقات والقلب من الكبت السطحي الذي يراكم التوتر الداخلي ويبقي الانفجار قريبًا.',
        bodyEn:
          'Empirical science does not treat "soundness of heart" as a single laboratory variable, yet it illuminates closely related functional capacities: moral appraisal, empathy, value integration, and emotion regulation. Cognitive neuroscience synthesized by Gazzaniga and colleagues demonstrates that interconnected prefrontal, insular, cingulate, and limbic networks continually assign emotional salience to experience, guiding attention, memory, and decisions. Singer and Klimecki draw an essential clinical distinction between empathic distress—which floods the caregiver into burnout and withdrawal—and active compassion, pairing clear recognition of suffering with steady emotional balance and constructive help. James Gross’s process model of emotion regulation similarly shows that reflective cognitive reappraisal protects relational health far better than outward suppression, which traps physiological tension beneath a calm mask.',
        citationIds: ['REF-P-005', 'REF-P-078', 'REF-P-083'],
      },
      {
        key: 'practice',
        headingAr: 'علامات صحة القلب المعنوي وممارسات صيانته اليومية',
        headingEn: 'Everyday Care for Moral Clarity and Heart Steadiness',
        epistemicTag: 'I',
        bodyAr:
          'تُقاس رعاية القلب المعنوي يوميًا بالتحولات الهادئة لا بالانفعالات الاستعراضية المؤقتة: صفاء القصد وتقليل التمثيل لإرضاء الناس، وصدق الإحساس بألم المظلوم والمحتاج دون شماتة أو تبلد، والمبادرة إلى رد الحقوق وترك الحقد والغش، والمحافظة على لحظات سكون ومراجعة صادقة بعيدًا عن ضجيج الشاشات والمقارنات. وعندما يعاني الشخص من قسوة أو ضيق مزمن مصحوب بأعراض جسدية كخفقان أو ألم صدر يجب الفحص القلبي الطبي فورًا، وعندما يصاحب الضيق فقدان تام للأمل أو خدر عاطفي طويل الأمد فمن الأمانة والرحمة طلب التقييم النفسي المختص بدل تفسير الأعراض الطبية بتقصير ديني.',
        bodyEn:
          'Care for the spiritual heart shows through quiet shifts rather than dramatic displays: simplifying motives away from constant performance, staying moved by injustice and suffering without becoming paralyzed or cynical, relinquishing grudges while honoring fairness, and protecting brief daily stillness away from screens and social rivalry. Any persistent chest tightness or palpitations warrant immediate medical evaluation, just as prolonged emotional numbness or hopelessness invites qualified psychological care rather than harsh self-blame over presumed weak faith.',
        citationIds: ['REF-I-001', 'REF-P-078'],
      },
    ],
    misconceptionsAr: [
      'اعتبار أن كل ضيق أو قلق أو انعدام شعور عاطفي دليل قاطع على «قسوة القلب» دينيًا.',
      'ترويج ادعاءات علمية غير مستقرة لتطابق تشريحي حرفي بين القلب العضوي ومفاهيم الإيمان.',
    ],
    misconceptionsEn: [
      'Interpreting every heavy mood, anxiety, or emotional numbness as definitive spiritual hardness.',
      'Promoting unstable anatomical claims trying to prove spiritual concepts mechanically inside cardiac tissue.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين رقة القلب الصحية وبين فرط الحساسية المرهق؟',
        a: 'رقة القلب الصحية تجمع بين الرحمة الصادقة وبين التوازن والقدرة على المساعدة وحفظ الحدود، أما الاستغراق المرهق فيُدخل صاحبه في ضيق وعجز وانهيار أمام كل ألم يراه.',
      },
    ],
    faqsEn: [
      {
        q: 'How does healthy softness of heart differ from exhausting empathic overwhelm?',
        a: 'Healthy compassion combines genuine tenderness with emotional steadiness, clear boundaries, and helpful action; empathic overwhelm pulls a person into distress and exhaustion without sustainable help.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-005', 'REF-P-078', 'REF-P-083', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-010', 'REF-T-011', 'REF-T-018'],
  },

  'M01.B03.C01.S01.A04': {
    articleId: 'M01.B03.C01.S01.A04',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يكمل خريطة القوى الداخلية بضبط مفهوم العقل والتفكير المنضبط مقابل الذكاء الأداتي البارد.',
      importanceEn: 'Completes the core inner map by clarifying intellect (aql) and disciplined reasoning beyond cold instrumental smartness.',
      scopeAr: 'الدلالة الوظيفية للعقل في القرآن واللغة، التمييز عن العقلانية المغرورة، التفكير السريع والبطيء، وحدود الاستدلال البشري.',
      scopeEn: 'Active functional sense of aql in Quran and lexicons, contrast with arrogant rationalism, cognitive architecture, and bias limits.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يربط الفهم الإسلامي للعقل بأبحاث الاستدلال والتحيزات المعرفية المعاصرة.',
      sizeRationaleEn: 'Major entry uniting classical functional intellect with modern cognitive science and reasoning biases.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'العقل فعل انضباط وتمييز لا مجرد سرعة حفظ أو جدل',
        headingEn: 'Intellect as Disciplined Discernment Rather Than Mere Cleverness',
        epistemicTag: 'I',
        bodyAr:
          'يتصور كثيرون أن «العقل» مرادف لمعدل الذكاء الحسابي أو القدرة على إتقان الجدل وتحصيل الشهادات. غير أن الواقع الإنساني يعرض أمثلة لا حصر لها لأشخاص بارعين جدًا في التحليل النظري لكنهم عاجزون عن ضبط غضبهم أو الاعتراف بخطئهم أو بناء علاقة عادلة مع أقرب الناس إليهم. ويستعيد هذا المدخل المعنى العميق للعقل بوصفه ملكةً فاعلةً تضبط الهوى، وتُميّز الدليل من الوهم، وتزن العواقب البعيدة، وتجمع بين دقة التفكير وحسن الخلق. وبذلك يغدو العقل شريكًا أمينًا للوحي والضمير والبحث التجريبي، لا أداة باردة لتبرير المصالح والأنانية أو لممارسة التعالي على الناس.',
        bodyEn:
          'People often equate intellect with high test scores, rapid calculation, or rhetorical flair. Everyday life quickly disproves that equation: brilliantly sharp analysts can still fail to govern anger, refuse to own mistakes, or treat loved ones unfairly. This entry restores the richer functional meaning of intellect (aql): an active discipline that restrains impulse, separates evidence from rumor, weighs long-term consequences, and harmonizes rigorous reasoning with ethical fairness. Properly oriented, intellect partners honestly with revelation, conscience, and empirical evidence rather than serving as a clever lawyer defending selfish desires.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'وظيفة التعقّل في القرآن ومعاجم التراث الإسلامي',
        headingEn: 'Active Reasoning in the Quran and Classical Lexicons',
        epistemicTag: 'Q',
        bodyAr:
          'تُظهر ملاحظة لغوية لافتة في القرآن الكريم أن لفظ العقل لا يرد اسمًا جامدًا مجردًا بل يأتي في قرابة خمسين موضعًا بصيغ فعلية نابضة بالحركة والمسؤولية مثل «يعقلون» و«تعقلون»، مما يؤكد أنه وظيفة سلوكية ومعرفية تُمارَس لا وسامًا فخريًا يملكه المرء ويهمله. وتشرح معاجم الراغب الأصفهاني والزبيدي أن أصل المادة اللغوي يدور حول الربط والضبط والإمساك، أي ضبط النفس عن الهوى وضبط المعاني في أطرها الصحيحة. وقد ربط ابن مسكويه العقل العملي بإتقان الاختيار الأخلاقي، وحذّر ابن خلدون من انحراف العقل النظري حين ينفصل عن الخبرة التاريخية والواقع المعيش ويغرق في تجريدات منفصلة عن طبائع البشر. وبذلك يظل العقل في الإطار الإسلامي مُكرّمًا ومطالبًا بالتدبر دون أن يُعطى سلطة إطلاقية فوق الوحي أو فوق حدود التجربة والمشاهدة.',
        bodyEn:
          'A striking lexical feature of the Quran is that aql never appears as a static abstract noun; it occurs repeatedly as active verbs challenging listeners to think, discern, and connect cause with consequence—emphasizing exercised responsibility rather than an unused trophy. Classical lexicons by al-Raghib al-Isfahani and al-Zabidi trace the root to binding and restraining: holding impulse in check while anchoring ideas accurately. Ibn Miskawayh linked practical intellect directly to ethical discernment, while Ibn Khaldun cautioned that abstract intellect detaches from reality whenever it ignores lived social history and human limitations. Islamic thought thus honors reasoning richly while guarding against arrogant rationalism claiming omniscience beyond revelation or evidence.',
        citationIds: ['REF-Q-001', 'REF-T-003', 'REF-T-010', 'REF-T-011', 'REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'معمارية التفكير المعاصر والفرق بين النظام السريع والتحليلي',
        headingEn: 'Contemporary Reasoning Architecture and Cognitive Bias Limits',
        epistemicTag: 'P',
        bodyAr:
          'تبيّن المراجع المعيارية في علم النفس المعرفي وعلم الأعصاب، مثل أعمال إيسنك وكين وغاتزانيغا، أن التفكير البشري يعتمد على تآزر شبكة من العمليات التنفيذية تشمل الانتباه الانتقائي، والذاكرة العاملة، والتثبيط المعرفي، والتخطيط المسبق المرتبط بالشبكات الجبهية. وتبرز أبحاث تفيرسكي وكانيمان في الاستدلال تحت عدم اليقين حقيقة شديدة الأهمية للتواضع الفكري: يعمل الذهن اليومي باختصارات تلقائية سريعة مفيدة في الظروف العادية لكنها تولّد أخطاءً منهجية كالتحيز للتأكيد والمبالغة في التقدير والانسياق خلف الصور النمطية، ما لم يتدخل التفكير التحليلي المتأني لفحص الفرضيات والأدلة. والأمر اللافت أن الذكاء العالي لا يحصّن صاحبه آليًا ضد التحيزات؛ بل قد يمكّنه أحيانًا من صياغة حجج أذكى لتبرير قناعاته المسبقة متى غابت الأمانة والقدرة على مراجعة الذات.',
        bodyEn:
          'Core references in cognitive psychology and neuroscience—including Eysenck and Keane as well as Gazzaniga and colleagues—show human reasoning depends on cooperating executive functions: selective attention, working memory, inhibitory control, and prospective planning anchored largely in prefrontal networks. Tversky and Kahneman’s landmark findings on judgment under uncertainty supply a sobering lesson in humility: everyday thinking leans on fast, useful shortcuts that predictably spawn systematic errors—confirmation bias, availability illusions, and premature generalization—unless slower analytical reflection steps in to examine evidence. Notably, higher raw intelligence does not automatically immunize anyone against bias; without honesty and willingness to be corrected, clever minds simply invent more persuasive arguments defending prior beliefs.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-075'],
      },
      {
        key: 'practice',
        headingAr: 'تدريب التفكير المنضبط في القرارات اليومية',
        headingEn: 'Practicing Disciplined Reasoning in Daily Decisions',
        epistemicTag: 'I',
        bodyAr:
          'يتعزز التفكير العاقل بخطوات عملية ملموسة يمكن ممارستها كل يوم: التوقف دقيقة واحدة قبل الرد على خبر مثير أو رسالة غاضبة لكبح الاستجابة الآلية، وكتابة أقوى حجة لدى الطرف المخالف بإنصاف قبل تقييم رأينا الشخصي، والفصل بين «الشخص الذي قال الفكرة» وبين «قوة الدليل الذي قدمه»، والاستشارة المتخصصة في الأمور الطبية والمالية والقانونية التي لا نملك فيها خبرة كافية. كما يتضمن نضج العقل احترام حدود التعب والنوم؛ إذ تتراجع جودة القرارات التنفيذية بصورة حادة عند السهر والجوع والإنهاك، فيُستحسن تأجيل القرارات المصيرية إلى وقت هدوء وصفاء.',
        bodyEn:
          'Disciplined thinking strengthens through accessible daily habits: pausing briefly before answering provocative messages to interrupt automatic reaction, stating the strongest fair version of an opposing view before defending one’s own, separating the speaker from the evidence offered, and consulting genuine experts in medicine, law, or finance outside personal mastery. Mature reasoning also respects biological limits: executive judgment erodes sharply under sleep loss, hunger, and exhaustion, making calm deferral of major decisions a sign of wisdom rather than hesitation.',
        citationIds: ['REF-I-001', 'REF-P-075'],
      },
    ],
    misconceptionsAr: [
      'الربط التام بين التفكير العقلاني السليم وبين ارتفاع معدل الذكاء النظري فقط.',
      'الظن بأن الإنسان الأذكى محصن تلقائيًا ضد التحيزات المعرفية والمغالطات.',
    ],
    misconceptionsEn: [
      'Equating wise reasoning solely with high abstract test scores or verbal speed.',
      'Assuming smarter individuals are automatically immune to cognitive biases.',
    ],
    faqsAr: [
      {
        q: 'هل يتعارض استخدام العقل والتساؤل المنهجي مع الإيمان؟',
        a: 'لا؛ القرآن ذاته يستنهض التفكير والتدبر والنظر في الآفاق والأنفس، وإنما يتعارض مع الإيمان والاستقرار العلمي الغرور الذي يدّعي الإحاطة بكل شيء بغير دليل.',
      },
    ],
    faqsEn: [
      {
        q: 'Does disciplined questioning conflict with genuine faith?',
        a: 'No. Scripture repeatedly invites reflection, inquiry, and careful observation; what conflicts with both faith and science is arrogant certainty claiming mastery without evidence.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-005', 'REF-P-075', 'REF-Q-001', 'REF-T-003', 'REF-T-010', 'REF-T-011', 'REF-T-014'],
  },

  'M01.B05.C01.S01.A09': {
    articleId: 'M01.B05.C01.S01.A09',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يختتم المجلد الأول كله بقاعدة منهجية عملية لكيفية قراءة التراث ومقارنته بالمعرفة النفسية الحديثة بأمانة.',
      importanceEn: 'Closes Volume I with the explicit operational methodology for studying classical heritage alongside modern psychology.',
      scopeAr: 'قراءة النص التراثي في سياقه الزمني واللغوي، التمييز بين الوحي والاجتهاد، توثيق الطبعات والروايات، وضوابط المقارنة العلمية.',
      scopeEn: 'Contextual reading of heritage texts, separating scripture from scholarship, edition documentation, and rigorous comparative rules.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل منهجي ختامي للمجلد الأول يقود عمل الباحثين والمحررين في المجلدات التالية.',
      sizeRationaleEn: 'Major Volume I capstone guiding researchers and editors across comparative chapters throughout the encyclopedia.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'كيف ندرس التراث بإنصاف دون تقديس أعمى أو قطيعة؟',
        headingEn: 'Studying Heritage Fairly: Neither Blind Idolization Nor Dismissal',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب استثمار التراث الإسلامي الغني في دراسة النفس والإنسان منهجًا بحثيًا رصينًا يتجنب ثلاثة انحرافات شائعة: أولها القراءة الانتقائية التبريرية التي تلصق مصطلحات علم الأعصاب أو العلاج المعرفي بأقوال القدماء لإثبات سبق لفظي غير دقيق؛ وثانيها القراءة الاستشراقية أو الحداثية المتعالية التي ترى التراث كله مرحلة بدائية انتهت صلاحيتها تمامًا؛ وثالثها التعامل مع اجتهادات العلماء والمؤلفات الوعظية بوصفها نصوصًا معصومة فوق النقد والتحقيق. ويضع هذا المدخل الختامي للمجلد الأول خارطة عملية واضحة لقراءة المصادر التراثية داخل سياقها التاريخي، وفصلها عن طبقة الوحي القطعي، ومحاورتها بإنصاف مع المعرفة النفسية والطبية المحكّمة اليوم.',
        bodyEn:
          'Engaging classical Islamic heritage productively inside psychology requires disciplined method steering clear of three common traps: apologetic retrofitting that pastes neuroscience or cognitive-therapy labels onto medieval phrasing to claim premature priority; dismissive historicism treating the entire heritage as obsolete relic; and uncritical deference elevating human scholarship or exhortation to infallible status. Closing Volume I, this entry sets out a workable protocol for reading heritage texts in historical context, separating them cleanly from revealed scripture, and bringing them into candid dialogue with peer-reviewed contemporary science.',
        citationIds: ['REF-I-001', 'REF-P-009'],
      },
      {
        key: 'heritage_method',
        headingAr: 'التوثيق النصي وفصل طبقات الوحي والتراث والطبعة',
        headingEn: 'Textual Verification and Separating Revelation, Heritage, and Edition',
        epistemicTag: 'T',
        bodyAr:
          'تبدأ الدراسة الأمينة لأي نص تراثي بالتحقق من أربعة عناصر أساسية: نسبة الكتاب إلى مؤلفه، وصحة الطبعة المحققة المستخدمة، وبيان موضع الاقتباس بدقة دون تزييف أرقام صفحات لم تُراجَع ورقيًا، وتخريج كل حديث يرد في كتب السلوك والأخلاق تخريجًا مستقلًا بدل الاعتماد على مجرد وجوده داخل كتاب مشهور كإحياء علوم الدين. ويوجه الإمام الشاطبي في «الموافقات» إلى مراعاة مقاصد اللغة والسياق الشرعي والاجتماعي عند فهم الأقوال العلمية والتفسيرية القديمة. كما تبرز أمانة المنهج المقارن ضرورة التمييز الصريح بين دلالة النص القرآني أو الحديثي الثابت، وبين اجتهاد العالم الذي يصيب ويخطئ ويتأثر بثقافة عصره الطبية والفلسفية كنظريات الأخلاط أو التقسيمات الفلسفية اليونانية.',
        bodyEn:
          'Responsible engagement with any heritage source verifies four pillars first: secure authorship attribution, identification of the critical edition consulted, honest pagination reporting without fabricating unchecked page numbers, and independent Hadith grading for narrations cited inside spiritual or ethical treatises rather than relying on inclusion inside famous books alone. Classical jurist al-Shatibi urged reading arguments inside their linguistic, legal, and social context. Equally essential is preserving sharp epistemic separation between revealed text and human scholarly reasoning, recognizing that medieval thinkers offered extraordinary insight while also absorbing historical assumptions such as humoral medicine or Hellenistic philosophical categories.',
        citationIds: ['REF-T-009', 'REF-P-050', 'REF-P-051'],
      },
      {
        key: 'comparative_science',
        headingAr: 'مناهج المقارنة الرصينة مع علم النفس المعاصر',
        headingEn: 'Rigorous Comparative Methods With Contemporary Psychology',
        epistemicTag: 'P',
        bodyAr:
          'توضح الدراسات الأكاديمية الجادة التي تناولت التراث النفسي الإسلامي، مثل قراءات رانيا عواد وسارة علي لكتاب أبي زيد البلخي حول الوسواس والرهاب في مجلات الطب النفسي والاضطرابات القلقية المحكّمة، ومقالة روثمان وكويل لبناء إطار إسلامي معاصر في علم النفس، كيف تُنجَز المقارنة النقدية بأمانة. فهذه الدراسات تبرز الدقة الملاحظاتية المدهشة عند البلخي في تفريق الأعراض وتنظيم التدرج وتخفيف الوصم، وفي الوقت ذاته تسجل الفروق الواضحة في أدوات القياس والإحصاء ومعايير التشخيص المعاصرة. وتؤكد المراجع المنهجية لغرافتير وفورزانو وفلسفة العلوم لغودفري سميث أن المقارنة لا تعني المماثلة الحرفية ولا الاستغناء بالوصف القديم عن التجارب المضبوطة الحديثة، بل تعني اختبار ما يقدمه التراث من فرضيات أخلاقية وسلوكية ومقارنتها بالأدلة المتاحة مع احترام اختلاف الأسئلة المعرفية بين المجالين.',
        bodyEn:
          'High-caliber academic studies of Islamic psychological heritage—exemplified by Awaad and Ali’s peer-reviewed analyses of Abu Zayd al-Balkhi’s ninth-century accounts of obsessional and phobic distress, alongside Rothman and Coyle’s conceptual framework for Islamic psychology—illustrate how honest comparison actually works. They highlight al-Balkhi’s sharp clinical observations on symptom differentiation, gradual coping, and destigmatization while openly acknowledging differences from modern psychometric validation, epidemiological sampling, and neurobiological testing. Research-design standards (Gravetter and Forzano) and philosophy of science (Godfrey-Smith) affirm that rigorous comparison neither forces literal equivalence nor lets historical description replace controlled contemporary trials; instead, it tests enduring insights transparently while honoring distinct questions.',
        citationIds: ['REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-P-050', 'REF-P-051', 'REF-P-052'],
      },
      {
        key: 'practice',
        headingAr: 'قائمة تحقق عملية لأي باحث يجمع بين التراث والعلم',
        headingEn: 'Operational Checklist for Researchers Bridging Heritage and Science',
        epistemicTag: 'I',
        bodyAr:
          'قبل نشر أي مقارنة بين مفهوم تراثي ومفهوم نفسي حديث، يساعد المرور بخمس خطوات على حفظ الأمانة العلمية: أولًا، عرّف المصطلحين من مصادرهما الأصلية بلغتيهما وسياقهما. ثانيًا، اذكر أوجه التشابه الوظيفي بوضوح ثم اذكر أوجه الاختلاف الفلسفي والمنهجي بنفس الصراحة. ثالثًا، لا تستخدم لفظ «أثبت» أو «سبق إلى» ما لم توجد أدلة نصية وزمنية قاطعة ومحققة. رابعًا، تجنّب تحويل النصوص التراثية إلى وصفات سريرية تغني عن التشخيص والعلاج المرخّص. خامسًا، وثّق ما لم يُحسم بعد من طبعات أو أرقام صفحات بوصفه قيد التحقق حتى يطمئن القارئ والمحكم إلى صدق النقل وحدود المعرفة.',
        bodyEn:
          'Before publishing any comparison between classical Islamic concepts and modern psychological constructs, five quick checks protect scholarly integrity: define each term inside its home language and primary source; state functional convergences and philosophical divergences with equal candor; avoid words like "proved" or "anticipated identically" without decisive textual evidence; never turn heritage reflections into clinical prescriptions replacing licensed care; and label unresolved editions or print page numbers openly as pending verification so readers and reviewers can trust every citation.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد أن إقرار الفروق بين التراث والعلم الحديث ينتقص من قيمة علماء الإسلام.',
      'الاكتفاء بمجرد ورود حديث في كتاب تراثي مشهور دون تخريجه من مصادره المعتمدة.',
    ],
    misconceptionsEn: [
      'Thinking candid acknowledgment of differences diminishes classical Islamic scholarship.',
      'Accepting any narration quoted inside a famed classical treatise without independent Hadith grading.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ أبو زيد البلخي مؤسسًا لطب النفس بالمعنى المؤسسي الحديث؟',
        a: 'لا؛ يُعد البلخي رائدًا تاريخيًا متميزًا في تصنيف الأعراض النفسية وتقديم إرشادات معرفية وسلوكية مبكرة في القرن الرابع الهجري، مع الفارق المؤسسي والمنهجي الواضح عن علم النفس السريري الحديث المبني على القياس والتجارب المضبوطة.',
      },
    ],
    faqsEn: [
      {
        q: 'Should Abu Zayd al-Balkhi be called a founder of modern clinical psychiatry in the institutional sense?',
        a: 'No. He stands as a remarkable historical pioneer who distinguished psychological from somatic distress and sketched early coping strategies, yet modern clinical psychiatry rests on distinct psychometric, pharmacological, and randomized-trial frameworks developed centuries later.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-P-050', 'REF-P-051', 'REF-P-052', 'REF-T-009'],
  },
};
