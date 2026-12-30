import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Batch 2B Re-authoring: M01.B01 (3) + M01.B02.C01 (2)
 * Flexible encyclopedic quality standard: sized by epistemic role and depth.
 * Independent AR reference prose & EN authored counterpart; zero padding, zero HTML,
 * zero raw IDs inside prose, strict script purity, synced refIds <-> citationIds.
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

export const REAUTHORED_V39_M01_A: Record<string, FullArticleContent> = {
  'M01.B01.C01.S01.A05': {
    articleId: 'M01.B01.C01.S01.A05',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يرسي منهجية قراءة الأدلة التجريبية والسريرية داخل الموسوعة كلها ويمنع الخلط بين الارتباط والسببية.',
      importanceEn: 'Establishes methodological literacy for interpreting empirical and clinical evidence across the entire encyclopedia.',
      scopeAr: 'التصميمات الكمية والنوعية والمزيجة، معايير الصدق والثبات، أخلاقيات البحث، وحدود القياس النفسي في السياق القيمي.',
      scopeEn: 'Quantitative, qualitative, and mixed designs, validity and reliability, research ethics, and limits of psychometric tools.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل منهجي رئيسي يحتاج عرض التصميمات والمفاهيم الإحصائية وحدودها التطبيقية بوضوح دون اختزال.',
      sizeRationaleEn: 'Major methodological entry requiring clear exposition of research designs, statistical caveats, and applied limits.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'دور المنهجية في بناء معرفة نفسية منضبطة',
        headingEn: 'Why Methodology Anchors Disciplined Psychological Knowledge',
        epistemicTag: 'I',
        bodyAr:
          'يتحدد قدر الثقة في أي نتيجة نفسية بمتانة المنهج الذي أُنتجت به لا بشهرة قائلها أو جاذبية صياغتها. فكثير من الخلط المعاصر في خطاب الصحة النفسية ينشأ من نقل خلاصة دراسة محدودة العينة بوصفها قانونًا بشريًا شاملًا، أو من تسويق استبيان مبسط على الإنترنت باعتباره تشخيصًا طبيًا قاطعًا. ويهدف هذا المدخل إلى تمكين القارئ والباحث من التمييز بين قوة الدليل التجريبي وحدوده الطبيعية، وفهم السبب الذي يجعل علم النفس المعاصر يعتمد التراكم النقدي وتكرار الدراسات بدل الاكتفاء بملاحظة فردية أو تجربة يتيمة. وفي الإطار المعرفي للموسوعة، لا تُستخدم المناهج التجريبية لمحاكمة الوحي أو لتقنين أحكام الشرع، كما لا يُستغنى بالخطاب القيمي عن التحقق المنظم من الظواهر القابلة للملاحظة والقياس.',
        bodyEn:
          'Confidence in any psychological claim rests on the rigor of the method that produced it rather than the prestige of the speaker or the appeal of the phrasing. Much confusion in public mental health discourse stems from stretching small-sample findings into universal human laws or marketing informal online quizzes as medical diagnoses. This entry equips readers and researchers to weigh empirical evidence alongside its natural boundaries, clarifying why contemporary psychology depends on cumulative critique and replication rather than isolated anecdotes or single experiments. Within this encyclopedia, empirical methods are never deployed to adjudicate revelation or derive Sharia rulings, nor do normative frameworks substitute for systematic verification of observable behavioral phenomena.',
        citationIds: ['REF-I-001', 'REF-P-009'],
      },
      {
        key: 'scripture',
        headingAr: 'أخلاقيات التثبت والتمحيص في التصور الإسلامي',
        headingEn: 'Ethics of Verification and Evidentiary Honesty in Islam',
        epistemicTag: 'Q',
        bodyAr:
          'يغرس القرآن الكريم مبدأ التثبت وعدم القفز إلى الحكم قبل استكمال البينة؛ إذ يأمر في سورة الحجرات بالتحقق من الخبر خشية أن يُصاب قوم بجهالة، كما يذكّر في سورة الإسراء بمسؤولية السمع والبصر والفؤاد عن كل قول وشهادة. وتؤكد السنة النبوية الصحيحة أمانة النقل ودقة الفحص بوصفهما ركنين في حماية الحقوق والدماء والأعراض. ومع أن قواعد النقد الحديثي وتوثيق الروايات خُصّصت لحفظ الدين ولم تُوضع بوصفها تصميمًا مخبريًا إحصائيًا، فإن الروح الأخلاقية التي تجمع بين التثبت والإنصاف والتواضع أمام ما لم يُعرف تمثل أرضية أخلاقية متسقة مع أمانة البحث العلمي الحديث في رفض الانتقاء المتحيز والتدليس على البيانات.',
        bodyEn:
          'The Quran cultivates disciplined verification before forming judgments: Surah al-Hujurat commands careful checking of reports lest people act in ignorance and regret harm, while Surah al-Isra stresses moral accountability for hearing, sight, and heart in every claim. Authentic Prophetic guidance similarly elevates accurate reporting and careful scrutiny as safeguards for rights and dignity. Although classical Hadith criticism was forged to preserve revealed transmission rather than serve as a statistical laboratory protocol, its underlying ethos—careful verification, intellectual fairness, and humility before the unknown—harmonizes naturally with modern research integrity against selective reporting and data distortion.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'designs',
        headingAr: 'المناهج الكمية والنوعية والمزيجة وحدود الاستدلال',
        headingEn: 'Quantitative, Qualitative, and Mixed Designs and Inferential Limits',
        epistemicTag: 'P',
        bodyAr:
          'تتنوع المناهج النفسية المعاصرة بحسب طبيعة السؤال البحثي، وتبيّن المراجع المنهجية المحكّمة مثل كتاب غرافتير وفورزانو أن لكل تصميم قوة تفسيرية وحدًا لا يجوز تجاوزه. فالتصميم الوصفي والمسحي يرصد توزيع سمة أو اتجاه داخل عينة محددة ولا يثبت وحده لماذا حدثت الظاهرة. وتقيس الدراسات الارتباطية اتجاه العلاقة وقوتها بين متغيرين، غير أن الارتباط لا يثبت السببية مطلقًا لاحتمال وجود متغير ثالث خفي أو عكس اتجاه التأثير. أما التجربة المضبوطة عشوائيًا فتعد الأداة الأقوى لاختبار السببية حين تتوافر مجموعة ضابطة وضبط صارم للمتغيرات الدخيلة، لكنها تبقى مقيدة أخلاقيًا فلا يصح تعريض البشر للأذى اختبارًا لفرضية، كما قد تواجه صعوبة في تعميم نتائج المختبر على الحياة اليومية المعقدة. وفي المقابل، تبرز المناهج النوعية كالمقابلات المعمقة والتحليل الظاهراتي ودراسات الحالة الطولية في استكشاف المعنى الذاتي والتجربة الثقافية والدينية بدقة لا تلتقطها الأرقام وحدها، غير أن نتائجها لا تُعمَّم إحصائيًا على مجتمع واسع. لذا تجمع التصاميم المزيجة بين الصرامة العددية وفهم السياق، كما تسلط فلسفة العلوم الحديثة كما يعرضها غودفري سميث الضوء على قابلية النماذج العلمية للتعديل والنقد وعلى أثر الفرضيات الخلفية في صياغة الأسئلة وتفسير البيانات.',
        bodyEn:
          'Contemporary psychological designs vary according to the question asked, and standard methodology references such as Gravetter and Forzano emphasize that each design carries both distinct explanatory power and strict inferential boundaries. Descriptive and survey studies map how a trait or attitude distributes inside a sample without explaining causation. Correlational studies estimate the strength and direction of association between variables, yet correlation never establishes causation because confounding variables or reverse causality may drive the link. Randomized controlled experiments offer the strongest test of causal mechanisms by comparing conditions under tight controls, yet ethical boundaries prohibit exposing participants to harm and laboratory settings can sacrifice real-world ecological nuance. Qualitative methods—in-depth interviews, phenomenological analysis, and longitudinal case studies—illuminate lived meaning, moral reasoning, and cultural context that numerical scales flatten, though they cannot establish population-level frequencies. Mixed-method designs combine numerical precision with contextual richness. Philosophy of science, as synthesized by Godfrey-Smith, further reminds investigators that empirical models remain revisable, shaped by background assumptions, measurement choices, and replication scrutiny.',
        citationIds: ['REF-P-006', 'REF-P-009'],
      },
      {
        key: 'measurement',
        headingAr: 'الصدق والثبات ومخاطر الاستسهال القياسي',
        headingEn: 'Validity, Reliability, and Pitfalls of Informal Testing',
        epistemicTag: 'P',
        bodyAr:
          'لا قيمة لدرجة رقمية صادرة عن مقياس نفسي ما لم تثبت خصائصه السيكومترية في المجتمع الذي يُطبَّق عليه. فالثبات يقيس اتساق الأداة واستقرارها عند تكرار القياس أو توافق فقراتها، لكنه لا يكفي وحده؛ إذ قد يكون المقياس ثابتًا في الخطأ. أما الصدق فيختبر هل تقيس الأداة فعلًا المفهوم الذي تدّعي قياسه بالمعنى البنائي والمحتوائي والتنبؤي. وعند نقل استبيان أجنبي إلى بيئة عربية وإسلامية، فإن الترجمة الحرفية وحدها لا تكفي بل يلزم تكييف ثقافي وتحقق إحصائي جديد من صلاحية الفقرات، لأن بعض التعابير العقدية أو الاجتماعية قد تغيّر دلالة السؤال بالكامل. كما يؤكد الدليل التشخيصي والإحصائي للاضطرابات النفسية أن الاستبيانات الذاتية أدوات فحص أولي ومساندة فقط، ولا تحل محل المقابلة السريرية المتخصصة والتاريخ التطوري والسياقي للشخص.',
        bodyEn:
          'A numerical score from a psychological scale carries little value unless its psychometric properties hold in the population tested. Reliability reflects consistency and stability across repeated administrations or items, yet consistency alone is insufficient because an instrument can be reliably wrong. Validity tests whether an instrument genuinely captures the intended construct across content, structure, and predictive relevance. When adapting scales authored in Western contexts for Arabic-speaking Muslim populations, literal translation fails; rigorous cultural adaptation and fresh validation are essential because religious idioms and social norms alter item meaning. Major diagnostic manuals likewise caution that self-report checklists serve solely as screening or tracking aids and never replace a licensed clinical interview integrating developmental history, medical exclusions, and lived context.',
        citationIds: ['REF-P-001', 'REF-P-006'],
      },
      {
        key: 'practice',
        headingAr: 'ضوابط قراءة الدراسات وتطبيقها بمسؤولية',
        headingEn: 'Practical Standards for Reading and Applying Studies Responsibly',
        epistemicTag: 'I',
        bodyAr:
          'عندما يواجه القارئ عنوانًا مثيرًا يدّعي أن عادة يومية معينة «تمنع الاكتئاب» أو «تعيد برمجة الدماغ»، تساعد خمسة أسئلة عملية على حفظ التوازن: هل نُشرت الدراسة في مجلة محكّمة ومستقلة أم في تقرير ترويجي؟ ما حجم العينة وخصائصها الثقافية والعمرية؟ هل التصميم ارتباطي أم تجريبي مضبوط؟ ما حجم الأثر الفعلي لا مجرد الدلالة الإحصائية الشكلية؟ وهل تكررت النتيجة في مراجعات تحليلية تجميعية أم بقيت يتيمة؟ وفي عمل الموسوعة، تُعتمد هذه الأسئلة لحماية القارئ من الوصفات الوهمية ومن إسقاط مصطلحات العيادة على كل ضيق بشري عابر. ويجب الالتزام التام بأخلاقيات البحث: الموافقة المستنيرة، وحفظ السرية، وتقليل الأذى، وتقدير كرامة الإنسان فوق كل فضول أكاديمي.',
        bodyEn:
          'When confronting sensational headlines claiming a single daily habit prevents depression or rewires the brain, five disciplined questions keep judgment grounded: Was the finding published in an independent peer-reviewed journal or a promotional release? How large and diverse was the sample? Did the design establish correlation or controlled causation? How meaningful is the practical effect size rather than statistical significance alone? Has the finding replicated across meta-analytic reviews? This encyclopedia applies those checks continuously to shield readers from overhyped remedies and premature clinical labeling of ordinary distress. Research ethics remain non-negotiable throughout: informed consent, confidentiality, non-maleficence, and protecting human dignity above academic curiosity.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
    ],
    misconceptionsAr: [
      'الارتباط الإحصائي المرتفع بين ظاهرتين يثبت أن إحداهما سبب مباشرة للأخرى.',
      'اجتياز اختبار شخصية أو مزاج سريع عبر الإنترنت يعادل تشخيصًا طبيًا موثوقًا.',
      'كل نتيجة تجريبية نُشرت مرة واحدة تصبح حقيقة علمية ثابتة لا تُراجع.',
    ],
    misconceptionsEn: [
      'A strong statistical correlation automatically proves that one variable causes the other.',
      'Completing a quick online personality or mood quiz equals a reliable clinical diagnosis.',
      'Any finding published once in a journal becomes an unchangeable scientific fact.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد المنهج النوعي أقل علمية من المنهج الكمي؟',
        a: 'لا؛ كل منهج يجيب عن سؤال مختلف. المنهج الكمي يقيس الانتشار والعلاقات والآثار العددية، بينما يكشف المنهج النوعي المعاني والخبرات والسياقات التي تغيب عن المتوسطات الحسابية.',
      },
      {
        q: 'لماذا لا تُترجم الاستبيانات النفسية الأجنبية حرفيًا للاستخدام المباشر؟',
        a: 'لأن دلالة المفردات والأعراف والتعبير عن الألم النفسي تختلف ثقافيًا ودينيًا؛ ومن ثم يلزم تكييف لغوي وميداني وإعادة فحص للصدق والثبات.',
      },
    ],
    faqsEn: [
      {
        q: 'Is qualitative research less scientific than quantitative research?',
        a: 'No. Each answers a different class of question: quantitative methods estimate distributions and causal effects, while qualitative methods uncover lived meaning and context hidden beneath numerical averages.',
      },
      {
        q: 'Why should foreign psychological scales not be translated literally for immediate use?',
        a: 'Idioms of distress, moral framing, and social norms shift across cultures and languages, requiring careful adaptation and fresh psychometric validation before clinical or research reliance.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-006', 'REF-P-009', 'REF-Q-001', 'REF-S-001'],
  },

  'M01.B01.C01.S01.A06': {
    articleId: 'M01.B01.C01.S01.A06',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يضبط معيار المقارنة النقدية بين الرؤية الإسلامية والمدارس النفسية الحديثة دون ذوبان أو قطيعة.',
      importanceEn: 'Sets the critical standard for comparing Islamic frameworks and modern psychology without assimilation or blanket rejection.',
      scopeAr: 'نقاط الالتقاء الوظيفي، مواضع الاختلاف الفلسفي والأنطولوجي، ضوابط المقارنة الأمينة، ومخاطر الإسقاط والتلفيق.',
      scopeEn: 'Functional convergences, philosophical and ontological divergences, fair comparison rules, and risks of anachronism.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل مفصلي يقود المنهجية المقارنة في جميع مجلدات الموسوعة ويحتاج تحليلًا متوازنًا للطرفين.',
      sizeRationaleEn: 'Foundational comparative entry guiding all volumes; warrants balanced, non-reductive analysis of both traditions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'ضرورة المقارنة النقدية بين الإطارين دون انحياز',
        headingEn: 'The Need for Disciplined Comparison Without Bias',
        epistemicTag: 'I',
        bodyAr:
          'تتردد في الأوساط الثقافية العربية مواقف متقابلة حين يُقارن التراث الإسلامي بعلم النفس الحديث؛ ففريق يندفع إلى إثبات سبق القدماء في كل نظرية معاصرة بمجرد تشابه لفظي عابر، وفريق آخر يرفض منجزات العلم التجريبي جملةً بزعم أنها وافدة أو مادية بالكامل، بينما يختزل فريق ثالث الدين في وظيفة استرخاء نفسي مجرد. وتتبنى موسوعة الزاهد مسارًا رابعًا قوامه المقارنة النقدية المنضبطة التي تميز بين مستويات التحليل: مستوى القيم والغاية ومعنى الوجود، ومستوى الآليات المعرفية والبيولوجية والسلوكية، ومستوى التدخل العلاجي العملي. فعند ضبط هذه المستويات يتبين بوضوح أين يلتقي المساران في خدمة الإنسان وأين يفترقان جذريًا في منطلقاتهما الفلسفية.',
        bodyEn:
          'Two polarized reactions dominate discussions comparing Islamic thought with modern psychology: one camp rushes to claim ancient scholars anticipated every contemporary theory on the basis of loose verbal similarity, while another dismisses empirical psychology wholesale as alien or purely materialistic. A third reduces religion itself to a mere stress-reduction tool. This encyclopedia follows a disciplined fourth path built on layered comparison: distinguishing ultimate values, meaning, and ontology from observable cognitive, biological, and behavioral mechanisms, and from practical therapeutic interventions. Separating those layers clarifies both genuine convergence and foundational philosophical divergence without flattening either tradition.',
        citationIds: ['REF-I-001', 'REF-P-009'],
      },
      {
        key: 'scripture',
        headingAr: 'الثوابت القيمية والأنطولوجية في التصور الإسلامي',
        headingEn: 'Normative and Ontological Anchors in the Islamic Vision',
        epistemicTag: 'Q',
        bodyAr:
          'ينطلق التصور الإسلامي للإنسان من ثلاث مسلمات متماسكة تمنح المعرفة النفسية أفقًا يتجاوز المادة الصرفة: أن الإنسان مخلوق مكرّم ذو غاية ومسؤولية أمام الله لا مجرد نتاج صدف بيولوجية عمياء، وأن التكوين البشري جامع بين البعد الجسدي والبعد الروحي والأخلاقي، وأن الفلاح الحقيقي لا يُقاس بالمتعة الآنية وحدها بل بتزكية النفس والعدل والرحمة في الدنيا والآخرة. وتبرز آيات القرآن في سورة التين وسورة الشمس وسورة الإسراء هذه الكرامة وهذه المسؤولية معًا، كما يؤطر الحديث الصحيح القصد والنية والعدل بوصفها معايير حاكمة على قيمة الفعل البشري. ومن جهة أخرى، يظهر في التراث العلمي لدى أبو زيد البلخي والغزالي وابن القيم اهتمام عميق بتشخيص الأعراض النفسية وتعديل الأفكار والعادات وتصنيف الأمراض القلبية والبدنية، دون ادّعاء العصمة لكل اجتهاد تاريخي أو نقله حرفيًا إلى تشخيصات القرن الحادي والعشرين.',
        bodyEn:
          'The Islamic conception of the human person rests on three coherent commitments extending beyond pure materialism: human beings are created with inherent dignity and moral accountability before God rather than accidental biology; human nature integrates bodily, rational, moral, and spiritual dimensions; and flourishing cannot be reduced to immediate pleasure alone because it centers on ethical purification, justice, and compassion. Quranic passages in Surahs al-Tin, al-Shams, and al-Isra weave dignity and accountability together, while authentic Sunnah anchors intention and balanced stewardship. Classical Muslim scholars such as al-Balkhi, al-Ghazali, and Ibn al-Qayyim likewise investigated psychological distress, cognitive distortions, and character habits rigorously—without being infallible or directly equivalent to modern diagnostic manuals.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-005'],
      },
      {
        key: 'convergences',
        headingAr: 'مساحات الالتقاء الوظيفي مع علم النفس الحديث',
        headingEn: 'Areas of Genuine Functional Convergence',
        epistemicTag: 'P',
        bodyAr:
          'توثق الأدبيات الأكاديمية المحكّمة، مثل مراجعة روثمان وكويل لبناء إطار إسلامي في علم النفس والعلاج النفسي، وجهود كيشافارزي وخان في دمج المبادئ الإسلامية ضمن الرعاية النفسية السريرية، تقاطعًا وظيفيًا مثمرًا في عدة ميادين. يظهر الأول في إدراك دور الأفكار والمعتقدات في توليد الانفعال، وهو ما يلتقي مع نماذج العلاج المعرفي السلوكي دون أن يطابقها فلسفيًا. ويظهر الثاني في أهمية تنظيم الانفعال ومراقبة الذات وبناء العادات المتدرجة، حيث تثبت البحوث المعاصرة فعالية خطوات عملية قريبة في روحها من التدرج والمحاسبة التي وصفها التراث الأخلاقي. ويظهر الثالث في قيمة العلاقات الاجتماعية الداعمة والرحمة والتسامح والامتنان والشعور بالمعنى، بوصفها عوامل وقائية تعزز المرونة وتخفف الضغوط المزمنة. كما يؤكد الطرفان أهمية التمييز بين الضيق العابر والمرض العضوي أو العصبي الذي يستلزم تدخلًا طبيًا متخصصًا ومشروعًا.',
        bodyEn:
          'Peer-reviewed integrations—such as Rothman and Coyle’s conceptual framework for Islamic psychology and psychotherapy, and Keshavarzi and Khan’s model for integrating Islamic principles into clinical mental health care—document substantial functional convergence across multiple domains. First, both recognize that appraisals and core beliefs shape emotional distress, resonating practically with cognitive-behavioral principles without assuming identical philosophy. Second, both emphasize gradual habit cultivation, self-monitoring, and structured emotional regulation. Third, empirical literature confirms that supportive relationships, compassion, gratitude, forgiveness, and coherent life meaning act as protective factors strengthening psychological resilience. Finally, both perspectives distinguish ordinary existential strain from acute biological or neuropsychiatric illness requiring licensed medical care.',
        citationIds: ['REF-P-008', 'REF-P-052', 'REF-P-053'],
      },
      {
        key: 'divergences',
        headingAr: 'مواضع الاختلاف الجوهري وحدود الدمج',
        headingEn: 'Core Philosophical Divergences and Integration Boundaries',
        epistemicTag: 'P',
        bodyAr:
          'تظل هناك فروق فلسفية عميقة ينبغي بيانها بصراحة بدل طمسها تحت شعارات التوافق الشامل. فالمدارس النفسية الحديثة المتعددة نشأت غالبًا ضمن أطر وضعية أو علمانية تركز على ما يُقاس حسيًا، وتميل بعض تياراتها التاريخية إلى الاختزال المادي أو الفردانية المطلقة التي تجعل «الرضا الذاتي» المعيار الأعلى للنجاح الأخلاقي. في المقابل، لا يفصل الإسلام بين الصحة النفسية وبين الحقوق والواجبات الأخلاقية، ولا يعد كل لذة أو تحرر من القيود رشدًا، ولا يختزل الروح في نشاط كيميائي محض. كما تختلف بعض المدارس حول دور الإرادة الحرة والمسؤولية؛ فالإطار الإسلامي يقرّ بالضعف البشري والمرض العاذر، لكنه يحافظ على مفهوم التكليف والمساءلة العادلة في دائرة الاستطاعة. ومن جهة أخرى، لا يحل الفقه ولا الإرشاد الديني محل معايير التشخيص السريري وأدلة الفعالية الدوائية أو النفسية في الاضطرابات الشديدة.',
        bodyEn:
          'Genuine philosophical divergences demand candid acknowledgment rather than superficial harmonization. Many modern psychological schools emerged inside positivist or secular frameworks restricted to empirically measurable constructs, and several historical currents leaned toward reductive materialism or radical individualism placing subjective satisfaction above binding duty. By contrast, Islamic thought refuses to sever psychological well-being from moral responsibility, declines to equate limitless self-expression with maturity, and rejects reducing the spirit strictly to neurochemistry. Models also diverge regarding human agency: while recognizing biological vulnerability and legitimate medical excuse, the Islamic horizon retains accountable choice within real capacity. Conversely, jurisprudence and spiritual counseling never replace diagnostic criteria, pharmacological evidence, or specialized psychiatric protocols for severe disorders.',
        citationIds: ['REF-P-009', 'REF-P-028', 'REF-P-052'],
      },
      {
        key: 'practice',
        headingAr: 'قواعد المقارنة السليمة في الدراسة والعلاج',
        headingEn: 'Practical Rules for Honest Comparison and Care',
        epistemicTag: 'I',
        bodyAr:
          'يوصى الباحث والقارئ بأربع قواعد تحمي المقارنة من التلفيق: أولًا، تعريف كل مصطلح داخل سياقه الأصلي قبل المقارنة، فلا يُساوى «النفس الأمارة» مثلًا بمفهوم «الهو» الفرويدي دون رصد فروقهما الجذرية. ثانيًا، التمييز بين «الاقتباس الوظيفي» لمهارة علاجية مفيدة وبين «تبني الفلسفة الخلفية» للمدرسة التي طورتها. ثالثًا، عدم التوسع في إسقاط النصوص الشرعية على قضايا تجريبية متغيرة قد تُعدَّل غدًا بأبحاث أدق. رابعًا، احترام التخصص عند التعامل مع الحالات السريرية الواقعية؛ فالتكامل الناضج يجمع بين رعاية إيمانية رحيمة تحفظ كرامة الإنسان وبين علاج علمي محكّم يراعي الأمان الطبي والنفسي دون تعارض مصطنع.',
        bodyEn:
          'Four working rules protect comparative scholarship from distortion: first, define every term inside its home framework before drawing parallels—never equating the commanding soul casually with the Freudian id while ignoring foundational differences. Second, distinguish adopting a useful clinical skill from endorsing the underlying worldview of its school. Third, refrain from forcing fixed scriptural texts to validate shifting empirical hypotheses that future research may refine. Fourth, uphold domain expertise in real care: mature integration pairs compassionate, dignity-affirming spiritual support with evidence-based clinical treatment rather than manufacturing false conflict between them.',
        citationIds: ['REF-I-001', 'REF-P-053'],
      },
    ],
    misconceptionsAr: [
      'القول إن كل نظرية نفسية حديثة مأخوذة حرفيًا من التراث الإسلامي بسبب تشابه عام.',
      'الافتراض بأن الاستفادة من أداة علاجية حديثة تستلزم قبول الفلسفة المادية الخلفية لها.',
      'الزعم بأن قوة الإيمان تغني وحدها عن مراجعة الطبيب المختص في الاضطرابات الشديدة.',
    ],
    misconceptionsEn: [
      'Claiming every modern psychological theory was copied directly from classical Islamic writings due to loose similarity.',
      'Assuming practical use of an evidence-based clinical skill requires adopting a materialistic worldview.',
      'Asserting that religious devotion alone eliminates the need for specialized care in severe mental illness.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز استخدام العلاج المعرفي السلوكي مع الحفاظ على القيم الإسلامية؟',
        a: 'نعم عند ملاءمته سريريًا ومراجعة معتقداته الضمنية بوعي؛ لأن كثيرًا من أدواته في فحص الأفكار التلقائية والتدرج السلوكي تتكامل وظيفيًا مع الضبط العقلاني والرحمة، دون تبني أي فلسفة تخالف الثوابت.',
      },
    ],
    faqsEn: [
      {
        q: 'Can cognitive-behavioral strategies be integrated respectfully with Islamic values?',
        a: 'Yes, when clinically appropriate and culturally adapted: evaluating automatic thoughts and practicing gradual behavioral steps work smoothly alongside rational discernment and mercy without forcing incompatible metaphysical premises.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-008', 'REF-P-009', 'REF-P-028', 'REF-P-052', 'REF-P-053', 'REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-005'],
  },

  'M01.B01.C01.S01.A07': {
    articleId: 'M01.B01.C01.S01.A07',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يختتم الكتاب التأسيسي الأول بتحديد سقف المعرفة البشرية بالنفس وحماية القارئ من الغرور العلمي والادعاءات المطلقة.',
      importanceEn: 'Closes the foundational opening book by establishing epistemic humility and boundaries around human knowledge of the self.',
      scopeAr: 'حدود الوحي والعلم التجريبي والخبرة الذاتية، التواضع المعرفي، الفجوة بين الفهم والغيب، وضوابط الامتناع عن الجزم.',
      scopeEn: 'Boundaries of revelation, empirical science, and introspection; epistemic humility; limits on diagnosing hearts or unseen realities.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يرسم السقف المعرفي للموسوعة كلها ويحتاج توضيح الفروق بين الغيب والمقيس والظني.',
      sizeRationaleEn: 'Major boundary-setting entry requiring clear distinction among the unseen, observable, and conjectural.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'التواضع المعرفي بوصفه علامة نضج علمي',
        headingEn: 'Epistemic Humility as a Mark of Scholarly Maturity',
        epistemicTag: 'I',
        bodyAr:
          'من أخطر ما يصيب الخطاب النفسي والتربوي وهم الإحاطة الكاملة بالإنسان؛ إذ يظن المتكلم أحيانًا أن نظرية واحدة أو مقياسًا واحدًا أو قراءة سريعة لسلوك عابر تكفي لتفسير أعماق شخص آخر أو الحكم على نيته ومآله. غير أن العلم الحقيقي يبدأ بالاعتراف الصادق بما نعرفه وبما لا نعرفه بعد. ويحدد هذا المدخل حدود المعرفة البشرية بالنفس في ثلاثة محاور مترابطة: ما استأثر الله بعلمه من حقيقة الروح والنيات والعواقب، وما يدركه البحث التجريبي ضمن احتمالات ونماذج قابلة للتعديل، وما يعجز عنه التأمل الذاتي بسبب التحيزات ونقص الوعي بالذات. وبذلك يغدو التواضع المعرفي درعًا يحمي الإنسان من قسوة الحكم المسبق، ويحمي الباحث من تزوير اليقين في مساحات الظن.',
        bodyEn:
          'One of the greatest hazards in psychological and educational discourse is the illusion of exhaustive mastery—assuming a single theory, checklist, or fleeting observation suffices to explain another person’s depths or judge their motives and destiny. Genuine knowledge begins with honest recognition of both what we know and what remains beyond our reach. This entry charts three interlocking limits on human knowledge of the self: unseen realities known solely to God (such as the essence of the spirit, hidden intent, and ultimate fate), empirical claims bounded by probability and revision, and introspective limits shaped by cognitive bias and blind spots. Epistemic humility thus shields people from harsh stereotyping and guards scholars against projecting false certainty onto conjectural terrain.',
        citationIds: ['REF-I-001', 'REF-P-009'],
      },
      {
        key: 'scripture',
        headingAr: 'الأصل الشرعي: الإقرار بقلة ما أوتينا من العلم',
        headingEn: 'Scriptural Grounding: Acknowledging Limited Human Knowledge',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم حدًّا واضحًا أمام الفضول البشري المتجاوز لقدرته؛ ففي سورة الإسراء يبيّن الوحي أن الروح من أمر الله وأن ما أوتيه البشر من العلم قليل، وفي سورة الكهف وسورة البقرة يذكّر الإنسان بأن علمه جزئي تحيط به أبعاد لا يبلغها حسّه المباشر. كما تمنع السنة النبوية الصحيحة التفتيش عن سرائر الناس أو الجزم بما في قلوبهم، وتؤسس قاعدة القضاء بالظاهر مع ترك السرائر إلى الله. ويشير الإمام الشاطبي وابن تيمية وغيرهما من أعلام التراث في سياقاتهم المنهجية إلى خطر القول على الله بغير علم أو توسيع الظنيات إلى مرتبة القطعيات، وهي قاعدة معرفية تمنح الموسوعة انضباطًا مزدوجًا في المجالين الشرعي والعلمي معًا.',
        bodyEn:
          'The Quran sets unmistakable limits before overreaching curiosity: Surah al-Isra declares that the spirit belongs to God’s command and humanity has been given only a small portion of knowledge, while Surahs al-Kahf and al-Baqarah repeatedly remind readers that partial human perception cannot encompass every consequence or hidden variable. Authentic Prophetic teaching likewise prohibits probing people’s secret intentions or issuing absolute verdicts about hidden hearts, judging visible conduct justly while entrusting unseen reality to God. Classical jurists and thinkers warned steadily against speaking without knowledge or elevating conjecture to certainty—a discipline anchoring both religious and scientific restraint across this encyclopedia.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'science_limits',
        headingAr: 'حدود العلم التجريبي وعلم الأعصاب المعاصر',
        headingEn: 'Limits of Empirical Psychology and Neuroscience',
        epistemicTag: 'P',
        bodyAr:
          'تُقرّ مراجع علم النفس المعرفي وعلم الأعصاب المعاصر، كأعمال إيسنك وكين وغاتزانيغا، بأن المعرفة العلمية بالنفس تراكمية واحتمالية وليست نهائية. فالاستدلال من نشاط منطقة دماغية مصورة بالرنين المغناطيسي الوظيفي إلى شعور دقيق أو نية أخلاقية معينة يواجه مشكلة تعدد المعاني والارتباطات غير السببية، كما تتباين الاستجابات البشرية تباينًا واسعًا تبعًا للعمر والتجربة والثقافة والسياق الاجتماعي. ومن جهة أخرى، تؤكد فلسفة العلوم كما يشرحها غودفري سميث أن النماذج التجريبية لا تعكس الواقع مثل مرآة تامة، بل تبني خرائط تقريبية قابلة للتحسين أو الاستبدال حين تظهر أدلة أقوى. وتظهر أيضًا محدودية أزمة التكرار في بعض فروع العلوم السلوكية، مما يوجب الحذر من التعميمات المتسرعة قبل توثيق النتيجة عبر فرق بحثية مستقلة ومتعددة الثقافات.',
        bodyEn:
          'Leading syntheses of cognitive psychology and cognitive neuroscience—including Eysenck and Keane as well as Gazzaniga and colleagues—candidly acknowledge that scientific knowledge of the mind is cumulative, probabilistic, and inherently provisional. Inferring a specific moral motive or private thought solely from localized brain activation runs into reverse-inference fallacies and complex network overlap, while human responses vary sharply across age, history, and cultural context. Philosophy of science, as surveyed by Godfrey-Smith, emphasizes that empirical models serve as revisable maps rather than flawless mirrors of reality. Ongoing replication lessons across behavioral science reinforce why scholars remain cautious before generalizing single-lab findings across diverse populations.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-009'],
      },
      {
        key: 'introspection',
        headingAr: 'محدودية المعرفة الذاتية والتحيزات الخفية',
        headingEn: 'Limits of Introspection and Hidden Cognitive Biases',
        epistemicTag: 'P',
        bodyAr:
          'لا يقتصر النقص في المعرفة على دراسة الآخرين، بل يمتد إلى معرفة الإنسان بنفسه؛ فقد أوضحت أبحاث الاستدلال تحت عدم اليقين التي قدّمها تفيرسكي وكانيمان أن الذهن البشري يعتمد على اختصارات معرفية سريعة تولّد تحيزات منهجية في تذكر الأحداث وتقدير الاحتمالات وتفسير الدوافع الشخصية. لذلك قد يصدق الإنسان رواية متوهمة عن أسباب غضبه أو قراراته وهو يظن أنه يرى الحقيقة كاملة، وقد يضخم أثر نيته الطيبة ويغفل أثر سلوكه المؤذي في غيره. ومن هنا تظهر الحكمة من اجتماع ثلاثة روافد متكاملة: فحص ذاتي متواضع، ومشورة صادقة من أهل الخبرة والثقة، وملاحظة موضوعية للآثار الواقعية للسلوك بدل الاكتفاء بما يشعر به الشخص في لحظته.',
        bodyEn:
          'Knowledge limits apply inwardly just as much as outwardly. Foundational research on judgment under uncertainty by Tversky and Kahneman demonstrates that human cognition relies on fast mental shortcuts generating systematic biases in memory recall, probability estimation, and self-explanation. People can sincerely endorse flattering narratives about why they grew angry or chose a path while overlooking external pressures or the real impact of their actions on others. Wise self-knowledge therefore integrates three checks rather than relying on private intuition alone: humble self-examination, candid counsel from trustworthy people, and sober attention to observable outcomes.',
        citationIds: ['REF-P-075', 'REF-P-006'],
      },
      {
        key: 'practice',
        headingAr: 'تطبيقات يومية لأمانة القول ووقف التسرع',
        headingEn: 'Daily Practices of Honest Restraint and Non-Judgment',
        epistemicTag: 'I',
        bodyAr:
          'تتجسد حدود المعرفة في سلوك عملي بسيط يحفظ القلوب والعلاقات: أن نستبدل عبارة «أنت تفعل كذا لأن نيتك سيئة» بعبارة تصف السلوك المرئي والأثر الواقع وتفتح باب الاستفهام، وأن نتدرب على قول «لا أعلم» و«هذا احتمال يحتاج تحققًا» عند الحديث عن القضايا النفسية والشرعية المعقدة. وفي التعامل مع الذات، يساعد القبول المتزن لعدم الكمال على طلب المساعدة الطبية أو النفسية المبكرة دون مكابرة، وعلى تمييز التفسير المؤقت من الهوية النهائية. وكلما زاد علم المرء زاد إشفاقه على الناس والتزامه بالستر والعدل والرحمة بدل التسلط بالتصنيف والتأويل.',
        bodyEn:
          'Respecting epistemic limits translates into concrete habits that protect dignity and trust: replacing accusations of hidden malice with clear descriptions of observable actions and inviting dialogue, and practicing plain honesty—saying "I do not know" or "this requires verification"—when discussing complex psychological or religious questions. Inwardly, accepting bounded understanding lowers defensiveness, encourages timely clinical or counseling support without shame, and keeps temporary struggles from hardening into permanent labels. Deeper learning should enlarge compassion, fairness, and discretion rather than fueling arrogance or intrusive diagnosis.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد أن التقدم في تصوير الدماغ يمكّننا من قراءة النيات والأفكار الخاصة بدقة مطلقة.',
      'التعامل مع «لا أعلم» بوصفها ضعفًا علميًا بدل كونها أعلى درجات الأمانة المنهجية.',
      'الادعاء أن كل إنسان يعرف دوافع نفسه دائمًا بمجرد التأمل الداخلي السريع.',
    ],
    misconceptionsEn: [
      'Believing brain imaging allows exact, definitive reading of private intentions and moral character.',
      'Treating "I do not know" as scholarly weakness rather than disciplined intellectual honesty.',
      'Assuming every person automatically grasps their true motives through casual introspection.',
    ],
    faqsAr: [
      {
        q: 'هل يعني محدودية المعرفة البشرية أن نمتنع عن البحث النفسي والعلمي؟',
        a: 'على العكس؛ إدراك الحدود يوجّه البحث نحو الأسئلة القابلة للفحص والتحقق، ويمنع التبديد والتزييف، ويفتح الباب لتراكم معرفي أمين يخدم الإنسان.',
      },
    ],
    faqsEn: [
      {
        q: 'Do limits on human knowledge imply abandoning psychological research?',
        a: 'Not at all. Recognizing boundaries directs inquiry toward testable questions, prevents overclaiming, and sustains cumulative, trustworthy knowledge that genuinely serves human well-being.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-005', 'REF-P-006', 'REF-P-009', 'REF-P-075', 'REF-Q-001', 'REF-S-001', 'REF-S-002'],
  },

  'M01.B02.C01.S01.A01': {
    articleId: 'M01.B02.C01.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'foundational',
      importanceAr: 'أول مدخل أنثروبولوجي تأسيسي في الموسوعة يرسم كرامة الإنسان الأصيلة ومكانته التي تُبنى عليها الحقوق والعلاج.',
      importanceEn: 'Opening foundational entry establishing inherent human dignity as the ethical base for rights and care.',
      scopeAr: 'حقيقة الخلق المكرّم، الكرامة الذاتية غير المشروطة، الجمع بين التراب والنفخة الروحية، والفرق بين التكريم والتأليه.',
      scopeEn: 'Honored creation, unconditional dignity, embodied-spiritual constitution, and psychological implications for worth and respect.',
      targetMinWords: 900,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع تأسيسي محوري يجمع الأبعاد العقدية والتراثية والنفسية والاجتماعية لكرامة الإنسان ويحتاج بسطًا وافيًا.',
      sizeRationaleEn: 'Foundational core topic uniting scriptural, heritage, psychological, and ethical dimensions of human dignity.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الكرامة الإنسانية نقطة انطلاق علم النفس القيمي',
        headingEn: 'Human Dignity as the Anchor of Value-Guided Psychology',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل تعامل المجتمعات والأفراد مع أنفسهم ومع الآخرين بحسب الإجابة الضمنية عن سؤال واحد: ما قيمة الإنسان؟ فإذا اختُزلت قيمته في الإنتاجية الاقتصادية أو الجمال الجسدي أو التفوق الاجتماعي، أصبح الضعيف والمريض وكبير السن عبئًا مهددًا في كرامته وحقه. وإذا صُوِّر الإنسان شريرًا بطبعه لا يُقوَّم إلا بالقهر، برّرت الأنظمة والبيوت الإذلال والتسلط. وإذا ضُخّمت الذات إلى حد التأليه والاستغناء المطلق، ولّد ذلك طغيانًا وعجزًا عن تقبل الضعف والفقد. وتنطلق موسوعة الزاهد من تصور متوازن يثبت للإنسان كرامة أصيلة غير مشروطة بماله أو منصبه أو صحته، مقترنة في الوقت نفسه بعبودية متواضعة لله ومسؤولية أخلاقية عن أفعاله. ومن هذه الأرضية وحدها يصبح احترام المريض النفسي والطفل والمخالف واجبًا ثابتًا لا منّة عاطفية عابرة.',
        bodyEn:
          'How societies and families treat themselves and others hinges on one foundational question: what gives a human being worth? Whenever worth shrinks to economic output, physical attractiveness, or social rank, vulnerable, ill, and older individuals lose protection and respect. Whenever human nature is assumed purely corrupt and controllable only through domination, humiliation finds justification at home and in public life. Conversely, inflating the self into autonomous supremacy breeds arrogance and fragility before weakness and loss. This encyclopedia begins from a balanced anchor: inherent, unconditional dignity conferred independently of wealth, status, or health—paired with humble accountability before God. Only on that ground does respect for patients, children, and those who differ stand as a binding obligation rather than fleeting charity.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التكريم الإلهي في القرآن والسنة الصحيحة',
        headingEn: 'Divine Honoring in the Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'تتكاثر النصوص القرآنية التي تؤسس لكرامة بني آدم جميعًا من غير قيد عرقي أو طبقي؛ فالله سبحانه يعلن في سورة الإسراء تكريم بني آدم وحملهم في البر والبحر ورزقهم من الطيبات، ويقرر في سورة التين خلق الإنسان في أحسن تقويم، ويبرز في سورة ص وسورة الحجر الجمع الفريد بين التكوين الطيني وبين نفخ الروح، في رمز جامع يربط الإنسان باحتياجاته الجسدية المتواضعة وبأفقه الروحي والأخلاقي الرفيع. أما السنة النبوية الصحيحة فتترجم هذا التكريم إلى حماية عملية وملموسة؛ فقد قام النبي صلى الله عليه وسلم لجنازة يهودي مارٍ فلما ذُكّر بأمره قال: «أليست نفسًا»، وشدد في خطبة الوداع على حرمة الدماء والأموال والأعراض، ونهى عن التحقير والظلم وتجريد الناس من اعتبارهم الإنساني. وهكذا يصبح التمييز الدقيق بين إنكار الخطأ أو الجرم وبين حفظ الكرامة الآدمية الأصلية للمذنب والمبتلى والمخالف ركيزة راسخة في الأخلاق الإسلامية لا يجوز التفريط فيها.',
        bodyEn:
          'Quranic scripture repeatedly establishes universal human dignity free of racial or economic ranking: Surah al-Isra proclaims the honoring of the children of Adam, Surah al-Tin speaks of creation in the finest proportion, and Surahs Sad and al-Hijr depict the union of earthy embodiment with spiritual breath—linking humble physical dependency to lofty moral aspiration. Authentic Prophetic practice translates dignity into immediate, tangible protection: rising in respect as a Jewish funeral passed and replying simply, "Is it not a soul?", declaring life, property, and honor inviolable in the Farewell Sermon, and forbidding humiliation or dehumanization. Distinguishing firm rejection of wrongdoing from preserving basic human dignity even for the mistaken, afflicted, or dissenting remains a non-negotiable pillar of Islamic ethics.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage',
        headingAr: 'قراءة التراث الإسلامي لطبيعة الإنسان المركّبة',
        headingEn: 'Classical Islamic Reading of Composite Human Nature',
        epistemicTag: 'T',
        bodyAr:
          'التفت علماء التراث إلى أن الكرامة الإنسانية لا تتحقق بإهمال الجسد ولا بتقديسه، ولا بإنكار الغرائز بل بضبطها وتوجيهها بالحكمة. فقد أوضح الراغب الأصفهاني في مفرداته دلالات التكريم والتسوية والتزكية، وحلّل الغزالي في «إحياء علوم الدين» التوازن بين نوازع البقاء وبين شرف المعرفة والأخلاق، فيما تناول ابن مسكويه في «تهذيب الأخلاق» أثر البيئة والتربية والعدالة الاجتماعية في صون الكرامة أو إهدارها. كما لفت ابن خلدون في «المقدمة» الانتباه إلى خطورة القهر والإذلال في إفساد المروءة وتوليد المكر والخوف والكذب لدى الإنسان؛ فمتى حُرِم الفرد من كرامته وأمانه النفسي تشوهت شخصيته وانحسر إبداعه. وتستفيد الموسوعة من هذه البصائر التراثية في سياقها التاريخي مع مراعاة عدم الخلط بين اجتهادات العلماء وبين نص الوحي المعصوم.',
        bodyEn:
          'Classical Muslim scholars recognized that human dignity thrives neither by despising the body nor by idolizing it, and neither by denying instincts nor by surrendering blindly to them. Al-Raghib al-Isfahani unpacked the lexical precision of honoring, proportioning, and purification; al-Ghazali explored the tension between survival drives and ethical nobility; and Ibn Miskawayh examined how justice and sound upbringing protect or erode character. Ibn Khaldun acutely observed in the Muqaddimah that chronic coercion and humiliation deform human integrity, breeding fear, cynicism, and dishonesty whenever safety and dignity vanish. These heritage insights are read carefully within their historical frame without conflating scholarly analysis with infallible revealed text.',
        citationIds: ['REF-T-003', 'REF-T-005', 'REF-T-010', 'REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'الكرامة والقيمة الذاتية في البحث النفسي الحديث',
        headingEn: 'Dignity, Unconditional Worth, and Evidence in Modern Psychology',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي أبحاث علم النفس الاجتماعي والتطوري مع قيمة الكرامة الأصيلة من زاوية تجريبية لافتة؛ فدراسة باوميستر وليري حول الحاجة إلى الانتماء تؤكد أن الإحساس بالقبول والاعتبار الإنساني حاجة دافعية أساسية لا تقل أثرًا عن الحاجات العضوية في الحفاظ على الاتزان النفسي والصحة البدنية. كما تبيّن أبحاث كريستين نيف في الرحمة بالذات أن بناء قيمة الإنسان على المقارنات التنافسية أو الأداء المثالي الهش يولّد قلقًا مزمنًا وشعورًا حادًا بالعار عند الفشل، بينما يتيح الاعتراف بالإنسانية المشتركة واللطف غير المهين مع الذات مرونة أعلى في التعافي والتصحيح. وفي السياق ذاته توثق مراجعات العنف والإهمال النفسي أن الإذلال المزمن يترك آثارًا عميقة على تنظيم الانفعال والثقة بالآخرين وتقدير الذات. غير أن العلم النفسي لا يملك بنفسه تأسيس القيمة الأخلاقية العليا للبشر، وإنما يوثق الآثار الواقعية لاحترام الكرامة أو انتهاكها على الصحة والعلاقات، مما يكمل التأصيل القيمي دون أن ينوب عنه.',
        bodyEn:
          'Empirical findings in social and personality psychology converge noticeably with the practical reality of unconditional dignity. Baumeister and Leary’s synthesis on the need to belong shows that feeling respected and securely connected functions as a fundamental human motivation tied directly to emotional stability and physical health. Research by Kristin Neff on self-compassion reveals that anchoring worth in fragile perfectionism or ruthless social comparison fuels chronic anxiety and paralyzing shame during failure, whereas recognizing shared humanity and maintaining non-humiliating self-kindness strengthen resilience and honest repair. Reviews of psychological maltreatment likewise document how chronic humiliation disrupts emotion regulation, relational trust, and long-term self-regard. Empirical science does not itself legislate why humans possess moral worth, yet it powerfully maps the measurable human cost of honoring or violating dignity.',
        citationIds: ['REF-P-065', 'REF-P-069', 'REF-P-042'],
      },
      {
        key: 'practice',
        headingAr: 'ممارسات صون الكرامة في الأسرة والعمل والرعاية',
        headingEn: 'Everyday Practices Protecting Dignity in Family, Work, and Care',
        epistemicTag: 'I',
        bodyAr:
          'لا تبقى الكرامة شعارًا مجردًا حين تُترجم إلى قواعد سلوكية يومية واضحة: التوقف التام عن السخرية والإهانة والشتم في الخصومات الزوجية والأسرية والمهنية، وتصحيح خطأ الطفل أو الموظف على انفراد دون تشهير علني يكسر مروءته، ومنح المريض النفسي وكبير السن حق الاستماع والشرح والمشاركة في القرارات التي تخصه. كما يظهر أثر الكرامة في ضبط الميزان الداخلي للشخص نفسه؛ فلا يسمح لفشله المؤقت أو لزلّته بأن تسلبه الأمل في الإصلاح والتوبة، ولا يسمح لتفوقه أن يحوّل نظرته للآخرين إلى استعلاء أو ازدراء. وعندما يتعرض الإنسان لعنف أو إذلال ممنهج في محيطه، لا يُطلب منه الصبر السلبي على الهوان، بل يُدعم للبحث عن حدود آمنة ومشورة قانونية ونفسية متخصصة تحفظ سلامته.',
        bodyEn:
          'Dignity becomes real when embedded in plain daily norms: ending sarcasm, insults, and contempt during marital, family, and workplace conflict; correcting a child’s or colleague’s mistake privately rather than through public shaming; and ensuring older adults and people facing mental health challenges retain voice, clear explanation, and dignified participation in decisions affecting them. Inwardly, anchored dignity keeps a temporary setback or moral lapse from erasing hope for repair, while keeping success from hardening into contempt toward others. Wherever a person faces systematic abuse or humiliation, dignity never demands silent endurance; it supports protective boundaries alongside qualified legal, social, and psychological help.',
        citationIds: ['REF-I-001', 'REF-P-042'],
      },
    ],
    misconceptionsAr: [
      'ربط كرامة الإنسان بنجاحه المالي أو مستواه الاجتماعي أو خلوه من الأمراض النفسية.',
      'الخلط بين حفظ الكرامة الآدمية وبين تبرير المعاصي أو إلغاء المساءلة العادلة.',
      'ظن أن الإذلال والقسوة يربيان النفوس ويبنيان الانضباط الحقيقي.',
    ],
    misconceptionsEn: [
      'Tying human dignity to financial achievement, social rank, or absence of psychological illness.',
      'Confusing protection of inherent human dignity with excusing wrongdoing or erasing fair accountability.',
      'Assuming humiliation and harshness build resilient character and lasting self-discipline.',
    ],
    faqsAr: [
      {
        q: 'هل يفقد الإنسان كرامته إذا أخطأ أو ارتكب ذنبًا؟',
        a: 'لا؛ يُرفض الخطأ ويُحاسَب عليه بإنصاف أو يُتاب منه، لكن الأصل الآدمي للإنسان يبقى مصونًا من التشفي والإهانة والتحقير غير المشروع.',
      },
      {
        q: 'ما الفرق بين الكرامة الإنسانية والكِبر؟',
        a: 'الكرامة تحفظ الحق والاحترام للذات وللآخرين جميعًا مع التواضع لله، بينما الكِبر بطر للحق وازدراء للناس.',
      },
    ],
    faqsEn: [
      {
        q: 'Does a person forfeit basic human dignity after making a mistake?',
        a: 'No. Wrong actions warrant fair accountability, repair, and repentance, yet fundamental human dignity remains protected from gratuitous cruelty or dehumanization.',
      },
      {
        q: 'How does human dignity differ from arrogance?',
        a: 'Dignity upholds equal respect for oneself and others alongside humility before God, whereas arrogance rejects truth and looks down upon people.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-042', 'REF-P-065', 'REF-P-069', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-005', 'REF-T-010', 'REF-T-014'],
  },

  'M01.B02.C01.S01.A03': {
    articleId: 'M01.B02.C01.S01.A03',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يربط بين فهم الحاجات الإنسانية الأساسية وبين اتزان الزهد والسعي والتدخل التربوي والأسري.',
      importanceEn: 'Connects foundational human needs with balanced zuhd, healthy striving, and educational or family care.',
      scopeAr: 'الحاجات الفسيولوجية، والأمان، والانتماء، والكفاءة، والمعنى، والفروق بين الحاجة والرغبة العارضة، ونقد الهرمية الجامدة.',
      scopeEn: 'Physiological, safety, belonging, autonomy, competence, and meaning needs; distinguishing needs from impulsive wants; critiquing rigid hierarchies.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يمهد لمبحث الدافعية والحاجات في المجلد الثاني ويحتاج مقارنة دقيقة مع نظرية تقرير المصير.',
      sizeRationaleEn: 'Major entry preparing Volume II motivation studies; requires nuanced engagement with self-determination theory.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الحاجة الإنسانية بين الحرمان والاتزان',
        headingEn: 'Human Needs Between Deprivation and Balanced Stewardship',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر كثير من الناس في فهم ذواتهم حين يخلطون بين «الحاجات الأساسية» التي يختل التوازن بغيابها وبين «الرغبات الاستهلاكية العارضة» التي تتضخم بالتقليد والإعلانات ولا تشبع أبدًا. فثمة تصور زهدي مغلوط يطالب الإنسان بإلغاء حاجته إلى الأمان أو المحبة أو الراحة الجسدية وكأن الاحتياج عيب أخلاقي، وفي المقابل هناك خطاب استهلاكي معاصر يحوّل كل رغبة طارئة إلى «حق عاجل» ويزعم أن السعادة تتوقف على إشباعها فورًا. وتفكك هذه المقالة طبيعة الحاجات البشرية في ضوء التكوين المركّب للإنسان، وتبيّن كيف يؤدي إهمالها إلى الإرهاق أو التشوه النفسي، وكيف يحفظ الوعي بها كرامة النفس ويدفعها نحو الاعتدال والعمل المثمر.',
        bodyEn:
          'Self-understanding falters whenever people confuse basic human needs—whose neglect undermines balance—with manufactured consumer wants amplified by comparison and advertising. A distorted asceticism asks people to abolish legitimate needs for safety, affection, or rest as though vulnerability were a moral flaw, while consumer culture converts every passing impulse into an urgent entitlement promising happiness. This entry distinguishes core needs within human nature, examining how chronic neglect produces exhaustion or relational strain while balanced awareness safeguards dignity, moderation, and purposeful effort.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الاعتراف الشرعي بحاجات البدن والنفس والروح',
        headingEn: 'Scriptural Recognition of Bodily, Relational, and Spiritual Needs',
        epistemicTag: 'Q',
        bodyAr:
          'يخاطب القرآن الكريم الإنسان بوصفه كائنًا يحتاج إلى الغذاء والأمان والسكينة والانتماء والمعنى لا ملاكًا مجردًا عن اللوازم المادية؛ إذ يمتنّ على عباده في سورة قريش بإطعامهم من جوع وآمانهم من خوف، ويجعل المودة والرحمة والسكينة حاجات أصيلة في السكن الأسري، ويذكّر في سورة الرعد بأن طمأنينة القلب العليا ترتبط بالصلة الصادقة بالله ومعنى الوجود. كما أرست السنة النبوية الصحيحة مبدأ الحقوق المتوازنة حين أقرّ النبي صلى الله عليه وسلم نصيحة سلمان لأبي الدرداء قائلًا إن للنفس وللأهل وللجسد حقوقًا كما أن لله حقًا، فنهى عن الرهبانية المنهكة وحرم الترف والإسراف معًا. وفي التراث الإسلامي، فصّل الشاطبي في المقاصد حفظ الضروريات والحاجيات والتحسينات، وتناول البلخي أثر النوم والغذاء والسكينة والحديث الطيب في حفظ صحة النفس والبدن معًا.',
        bodyEn:
          'Quranic guidance addresses humans as embodied beings needing nourishment, security, affection, and existential meaning rather than disembodied angels. Surah Quraysh names freedom from hunger and fear as foundational blessings; Surah al-Rum frames marital companionship around tranquility, affection, and mercy; and Surah al-Rad connects deepest steadiness of heart to grounded remembrance and meaning. Authentic Prophetic teaching reinforced balanced rights through the endorsement of Salman’s counsel to Abu al-Darda: body, family, and soul each hold legitimate claims alongside devotion to God—rejecting both destructive ascetic deprivation and wasteful indulgence. Classical jurists such as al-Shatibi organized human interests into necessities, needs, and refinements, while al-Balkhi linked sleep, nutrition, calming company, and mental health directly.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-009'],
      },
      {
        key: 'psychology',
        headingAr: 'الحاجات النفسية الأساسية في الدراسات المحكّمة',
        headingEn: 'Core Psychological Needs in Peer-Reviewed Research',
        epistemicTag: 'P',
        bodyAr:
          'انتقل علم النفس المعاصر من التصورات الهرمية الجامدة الشائعة ثقافيًا إلى نماذج أكثر دقة واختبارًا تجريبيًا. وتعد نظرية تقرير المصير لرايان وديسي من أكثر الأطر البحثية رسوخًا؛ إذ تحدد ثلاث حاجات نفسية فطرية متلازمة لا تسقط بالتعاقب الآلي: الحاجة إلى الاستقلال الذاتي أي الشعور بأن الإنسان يختار مساره بوعي لا بقسر مهين، والحاجة إلى الكفاءة أي اختبار القدرة على التعلم والإتقان والأثر، والحاجة إلى الترابط أي بناء علاقات آمنة تحترم الكرامة. كما تؤكد مراجعة باوميستر وليري أن الحاجة إلى الانتماء متجذرة في البناء الإنساني وتؤثر في المزاج والمناعة والتماسك الاجتماعي، في حين تبرز تحليلات ديتماير وزملائها للمادية أن مطاردة الثروة والمظاهر كبديل عن إشباع هذه الحاجات الأساسية ترتبط بانخفاض الرفاه النفسي وزيادة القلق والاكتئاب. غير أن هذه النماذج العلمية تظل وصفية لوظائف التكيف البشري ولا تحل وحدها محل المرجعية القيمية التي تحكم متى تكون الاستقلال أو الرغبة في حدود العدل والرحمة.',
        bodyEn:
          'Modern psychological science has progressed beyond popular rigid pyramid diagrams toward more rigorously tested models. Self-determination theory, formulated by Ryan and Deci, identifies three enduring, non-sequential psychological needs: autonomy (acting from endorsed choice rather than demeaning coercion), competence (experiencing learning, mastery, and contribution), and relatedness (forming secure, respectful bonds). Baumeister and Leary’s review confirms that belonging operates as a pervasive human motive influencing mood, immunity, and social cohesion, while Dittmar and colleagues’ meta-analysis reveals that chasing materialism and status as substitutes for core needs correlates with lower well-being and elevated distress. At the same time, empirical frameworks describe adaptive functioning without independently settling moral boundaries for when autonomy or desire respects justice and compassion.',
        citationIds: ['REF-P-054', 'REF-P-056', 'REF-P-065'],
      },
      {
        key: 'practice',
        headingAr: 'إدارة الحاجات اليومية بصورة واعية وواقعية',
        headingEn: 'Managing Everyday Needs Wisely and Realistically',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ التوازن العملي بفحص دوري بسيط يطرح أربعة أسئلة عند اشتداد الضيق أو التوتر: هل هناك حاجة جسدية مهملة كقلة النوم أو سوء التغذية أو الإرهاق المتواصل؟ هل أشعر بفقدان الأمان أو بضغط قهري يسلبني حرية القرار المشروع؟ هل أعاني من عزلة وضعف تواصل آمن مع أهل الثقة؟ وهل أجد معنى وغاية فيما أفعله يوميًا؟ كثيرًا ما يتبين أن نوبة انفعال أو يأس مفاجئ مرتبطة بنقص حقيقي في هذه الحاجات الأساسية لا بخلل شخصي دائم. وفي التربية، يفهم المربي الحكيم أن وراء سلوك العناد أو الانسحاب لدى الطفل قد تختبئ حاجة مشروعة إلى الأمان أو الاعتبار أو الكفاءة. أما في مواجهة سعار الاستهلاك، فالتدريب على التمييز بين «ما ينفعني ويقيم حياتي» وبين «ما أشتهيه للمقارنة والتفاخر» يحرر النفس ويعيد إليها الطمأنينة والكرم.',
        bodyEn:
          'Practical balance begins with a steady four-question check whenever distress or irritability rises: Is a bodily need neglected—sleep, nutrition, or chronic overwork? Do I feel unsafe or trapped under demeaning control? Am I isolated from trustworthy, supportive connection? Does my daily effort carry coherent meaning? Often an acute wave of exhaustion or pessimism traces back to unmet foundational needs rather than permanent personal defect. In parenting and leadership, noticing the unmet need for safety, recognition, or competence beneath withdrawal or defiance shifts responses from harshness to wisdom. Against consumer pressure, distinguishing what genuinely sustains life from what merely feeds envy restores quiet gratitude and generosity.',
        citationIds: ['REF-I-001', 'REF-P-056'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الاحتياج إلى المحبة أو الراحة الجسدية ضعفًا في الإيمان أو نقصًا في الزهد.',
      'التعامل مع جميع الرغبات الاستهلاكية باعتبارها حاجات نفسية ملحة يجب إشباعها فورًا.',
      'تفسير هرم الحاجات بصورة جامدة تزعم أن الإنسان لا يسعى للمعنى إلا بعد الكمال المادي.',
    ],
    misconceptionsEn: [
      'Viewing legitimate needs for rest, safety, or affection as weak faith or poor zuhd.',
      'Treating every consumer impulse as an urgent psychological need requiring instant gratification.',
      'Reading need hierarchies rigidly, as though humans cannot pursue meaning amid material hardship.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق العملي بين الحاجة الأساسية والرغبة العارضة؟',
        a: 'الحاجة الأساسية يؤدي غيابها طويلًا إلى ضرر واضح في الصحة أو الأمان أو الاتزان النفسي، بينما الرغبة العارضة يرتبط إلحاحها غالبًا بالمقارنة أو التعود أو الملل وتخف بالصبر وتعديل الانتباه.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the practical difference between a basic need and a passing want?',
        a: 'Prolonged deprivation of a basic need measurably impairs health, safety, or psychological equilibrium, whereas passing wants are typically triggered by habit, novelty, or social comparison and fade with perspective.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-054', 'REF-P-056', 'REF-P-065', 'REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-009'],
  },
};
