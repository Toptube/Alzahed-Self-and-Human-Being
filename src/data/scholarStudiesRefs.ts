import { BookChapterNode } from '../types/encyclopedia';
import { buildChapters } from './scholarStudiesClassicalA';

/**
 * In-depth multi-chapter original thematic & analytical studies for
 * Contemporary Reference, Diagnostic & Institutional Works WRK-034 through WRK-041.
 *
 * Strict epistemic & copyright honesty:
 * - ALL eight works are protected copyrighted or institutional publications.
 * - Strictly original analytical summaries in our own words—zero copied passages,
 *   zero diagnostic tables replicated, zero invented print page numbers or quotes.
 * - Zero raw internal IDs or unexplained Latin acronyms in Arabic reader prose.
 */

export const REFS_STUDIES: Record<string, BookChapterNode[]> = {
  'WRK-034': buildChapters('WRK-034', [
    {
      partLabelAr: 'القسم الأول · إطار الإدراك المعاصر',
      partLabelEn: 'Part I · Contemporary Cognition',
      chapterNum: 1,
      titleAr: 'مرجع آيزنك وكين في علم النفس المعرفي المعاصر',
      titleEn: 'Eysenck & Keane’s Cognitive Psychology Reference',
      summaryAr: 'دراسة موضوعية أصلية لأبرز محاور المرجع الجامعي في الإدراك والانتباه والذاكرة والاستدلال وحل المشكلات.',
      summaryEn: 'An original overview of this leading textbook covering perception, attention, memory, language, and reasoning.',
      pages: [
        {
          headingAr: 'كيف يجمع الكتاب أربعة مناهج لفهم العقل البشري',
          headingEn: 'Integrating Four Complementary Approaches to Cognition',
          contentType: 'bibliographic_note',
          bodyAr:
            'يُعد مرجع مايكل آيزنك ومارك كين في علم النفس المعرفي من أوسع الكتب الجامعية اعتمادًا لفهم كيف يلتقط الإنسان المعلومات ويعالجها ويخزنها ويستخدمها في قراراته. وتبرز قوته المنهجية في أنه لا يكتفي بنوع واحد من الأدلة، بل يدمج بين التجارب المخبرية السلوكية، وعلم الأعصاب المعرفي وتصوير الدماغ، ودراسة حالات إصابات الدماغ، والنمذجة الحاسوبية للعمليات الذهنية.\n\nتقدم هذه الصفحات دراسة موضوعية أصلية لمحاور الكتاب بأسلوبنا الخاص دون نسخ أي جزء من نصه المحمي بحقوق النشر.',
          bodyEn:
            'Michael Eysenck and Mark Keane’s Cognitive Psychology stands among the most widely adopted university references on how humans perceive, attend, remember, speak, and decide. Its methodological strength lies in triangulating four streams of evidence: experimental cognitive psychology, cognitive neuroscience and neuroimaging, cognitive neuropsychology from brain-injury cases, and computational modeling.\n\nThese pages present an original thematic study of the book’s scope in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B04.C01.S01.A01', 'M01.B04.C01.S01.A02'],
          citationRefIds: ['REF-P-004'],
        },
        {
          headingAr: 'الإدراك البصري والانتباه وحدود سعة الوعي',
          headingEn: 'Perception, Attention & the Limits of Awareness',
          contentType: 'editorial_study',
          bodyAr:
            'تكشف فصول الإدراك والانتباه أن ما نراه ونسمعه ليس نقلًا آليًا بسيطًا للواقع الخارجي، بل عملية بناء نشطة تجمع بين الإشارات القادمة من الحواس وبين خبراتنا وتوقعاتنا السابقة. ويشرح الكتاب كيف يواجه العقل سيلًا هائلًا من المثيرات في كل ثانية، فلا بد من آليات انتقاء وتركيز تتيح إتمام المهمة الرئيسية وتحدّ من التشتت.\n\nكما يوضّح أن تعدد المهام الذهنية الثقيلة في آن واحد يخفض الدقة ويزيد الأخطاء، وأن الاعتياد المفرط على المقاطعات الرقمية يرهق الانتباه المتعمق ويضعف التذكر طويل المدى.',
          bodyEn:
            'Chapters on perception and attention demonstrate that seeing and hearing are not passive snapshots, but active syntheses combining incoming sensory signals with prior knowledge and expectation. Facing an overwhelming flow of stimuli each second, the mind relies on selective mechanisms to protect focus.\n\nThe research also clarifies why heavy multitasking degrades accuracy and raises error rates—and how constant interruption exhausts sustained attention and weakens lasting memory.',
          relatedArticleIds: ['M01.B04.C01.S01.A01', 'M01.B04.C01.S01.A03'],
          citationRefIds: ['REF-P-004'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الذاكرة واللغة والاستدلال',
      partLabelEn: 'Part II · Memory, Language & Reasoning',
      chapterNum: 2,
      titleAr: 'بنية الذاكرة العاملة وطويلة المدى ومزالق الحكم البشري',
      titleEn: 'Memory Systems & Biases in Everyday Judgment',
      summaryAr: 'نظرة منظمة على لماذا ننسى وكيف تتشوّه الذكريات أحيانًا، وكيف يتخذ الإنسان قراراته تحت عدم اليقين.',
      summaryEn: 'Exploring how memory encodes and reconstructs experience, and why human reasoning relies on mental shortcuts.',
      pages: [
        {
          headingAr: 'الذاكرة ليست شريط تسجيل حرفيًا بل عملية إعادة بناء',
          headingEn: 'Memory as Reconstruction Rather Than Recording',
          contentType: 'editorial_study',
          bodyAr:
            'يعرض المرجع تعدد أنظمة الذاكرة بين الذاكرة العاملة محدودة السعة التي تعالج ما بين أيدينا الآن، والذاكرة طويلة المدى بأقسامها المختلفة: ذاكرة الوقائع الشخصية، وذاكرة المعارف والمفاهيم، وذاكرة المهارات والعادات الحركية. وتبرز هنا حقيقة معرفية بالغة الأهمية: أن استدعاء الذكرى ليس تشغيلًا حرفيًا لملف مصور جامد، بل عملية إعادة بناء قد تتأثر بالحالة المزاجية الراهنة، وطريقة طرح السؤال، والمعلومات اللاحقة.\n\nولهذا تزداد حكمة الباحث والقاضي والمربي تواضعًا وتحريًا حين يتعامل مع شهادة الذاكرة الفردية في القضايا الحساسة.',
          bodyEn:
            'The reference distinguishes working memory—holding and manipulating information in the moment—from long-term systems covering personal events, general knowledge, and practiced skills. A pivotal insight runs through these chapters: recalling a memory is not replaying an untouched video file, but reconstructing an account vulnerable to current mood, leading questions, and later information.\n\nThat finding nurtures healthy epistemic humility in research, justice, and interpersonal conflict.',
          relatedArticleIds: ['M01.B04.C01.S01.A03', 'M01.B04.C01.S01.A04'],
          citationRefIds: ['REF-P-004'],
        },
        {
          headingAr: 'التفكير السريع والاختصارات الذهنية ومشاعر القرار',
          headingEn: 'Heuristics, Biases & Decision-Making',
          contentType: 'editorial_study',
          bodyAr:
            'في أبواب الاستدلال واتخاذ القرار وحل المشكلات، يبيّن الكتاب أن البشر يلجؤون في حياتهم اليومية إلى قواعد اختصارية ذكية توفّر الوقت، لكنها قد توقعهم في تحيزات متكررة: مثل المبالغة في تقدير احتمال حدث لمجرد سهولة تذكر أمثلته المثيرة، أو الانحياز لتأكيد القناعة السابقة وإهمال الأدلة المخالفة. كما يعرض كيف يتفاعل الانفعال مع الحساب العقلي في رسم خيارات الإنسان ومجازفاته.\n\nوالوعي بهذه المزالق يساعد القارئ على التثبت قبل الحكم، وفحص الأدلة المعاكسة، وطلب المشورة في القرارات المصيرية.',
          bodyEn:
            'In chapters on reasoning, problem solving, and judgment, the text explains how everyday heuristics conserve mental effort while inviting predictable biases—such as overestimating dramatic, easily recalled risks, or seeking evidence that confirms prior beliefs while discounting counterevidence. It also traces how emotion weaves into practical choice.\n\nRecognizing these mental shortcuts strengthens fair inquiry, careful deliberation, and openness to wise counsel.',
          relatedArticleIds: ['M01.B04.C01.S01.A04', 'M01.B04.C01.S01.A05'],
          citationRefIds: ['REF-P-004'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الحوار المعرفي مع الموسوعة',
      partLabelEn: 'Part III · Dialogue with Zahed',
      chapterNum: 3,
      titleAr: 'فهم حدود العقل أداةً للإنصاف والتواضع المعرفي',
      titleEn: 'Cognitive Limits as an Invitation to Humility',
      summaryAr: 'قراءة تربط بين أبحاث الذاكرة والتحيز وبين الوصية الإسلامية بالتثبت وترك الجزم بغير دليل.',
      summaryEn: 'Connecting findings on memory and bias with Islamic ethics of careful verification and humility.',
      pages: [
        {
          headingAr: 'تلاقي أبحاث التحيز مع فقه التثبت والشورى',
          headingEn: 'Research on Bias & the Ethic of Verification',
          contentType: 'conceptual_analysis',
          bodyAr:
            'حين ندرك بالبرهان التجريبي أن الانتباه محدود، وأن الذاكرة قابلة للتشوش، وأن العقل يميل إلى تصديق ما يوافق مألوفه، تزداد قيمة القيم الإسلامية التي سبقت بالتحذير من العجلة وإساءة الظن والكتابة بلا تثبت. فالشورى وتعدّد الشهادات والبحث عن الدليل الموثق ليست مجرد آداب اجتماعية لطيفة، بل ضمانات عملية تحمي الإنسان والمجتمع من أخطاء الفرد الواحد.\n\nوهكذا يغدو علم النفس المعرفي حليفًا متزنًا في بناء أخلاق القراءة والبحث والإنصاف.',
          bodyEn:
            'Seeing experimentally that attention is bounded, memory reconstructive, and reasoning prone to confirmation bias deepens appreciation for Islamic commands to verify reports, avoid hasty judgment, and practice consultation. Seeking multiple reliable perspectives is not mere politeness; it is a real safeguard against individual blind spots.\n\nCognitive science thus becomes a steady ally of intellectual fairness.',
          relatedArticleIds: ['M01.B04.C01.S01.A01', 'M01.B04.C01.S01.A05'],
          citationRefIds: ['REF-P-004'],
        },
        {
          headingAr: 'حدود النموذج الحاسوبي في تفسير المعنى الإنساني',
          headingEn: 'Limits of Pure Information-Processing Metaphors',
          contentType: 'conceptual_analysis',
          bodyAr:
            'على الرغم من قوة علم النفس المعرفي في تشريح الآليات الذهنية، تذكّرنا الموسوعة بأن تشبيه العقل بالحاسوب يظل تشبيهًا جزئيًا مفيدًا لا يحيط بكامل الحقيقة الإنسانية. فالحاسوب يعالج الرموز بلا وعي ولا نية ولا ضمير ولا خشية ولا ألم رحمة؛ أما الإنسان فيفهم ويشعر ويسأل عن معنى وجوده ويُحاسب على مقاصده. ومن ثم نحتفي بدقة المرجع العلمي مع إبقاء الإنسان في مقامه الأخلاقي الكريم.',
          bodyEn:
            'While cognitive psychology illuminates information processing with remarkable precision, comparing the mind to a computer remains a useful partial metaphor rather than the whole story. A machine manipulates symbols without conscience, intention, sorrow, or mercy; a human being understands, cares, seeks meaning, and bears moral responsibility. We therefore value the science deeply while safeguarding the full dignity of personhood.',
          relatedArticleIds: ['M01.B04.C01.S01.A01'],
          citationRefIds: ['REF-P-004'],
        },
      ],
    },
  ]),

  'WRK-035': buildChapters('WRK-035', [
    {
      partLabelAr: 'القسم الأول · الجسر العصبي المعرفي',
      partLabelEn: 'Part I · Neural-Cognitive Foundations',
      chapterNum: 1,
      titleAr: 'مرجع غازانيجا وإيفري ومانغون في علوم الأعصاب المعرفية',
      titleEn: 'Gazzaniga, Ivry & Mangun on Cognitive Neuroscience',
      summaryAr: 'دراسة موضوعية أصلية لبيان كيف يربط هذا المرجع العالمي بين بنية الدماغ ووظائف الإدراك والانفعال والقرار.',
      summaryEn: 'An original analytical overview of how this landmark textbook links brain architecture to cognition, emotion, and choice.',
      pages: [
        {
          headingAr: 'كيف يدرس العلم الحديث العلاقة بين الدماغ والخبرة الواعية',
          headingEn: 'Studying Brain Organization & Conscious Experience',
          contentType: 'bibliographic_note',
          bodyAr:
            'يقدّم مرجع مايكل غازانيجا وريتشارد إيفري وجورج مانغون «علوم الأعصاب المعرفية: بيولوجيا العقل» عرضًا جامعيًا شاملًا لكيفية عمل الشبكات العصبية التي تقوم عليها حواسنا وحركتنا ولغتنا وذاكرتنا وانفعالاتنا. ويجمع المرجع بين تاريخ الاستكشاف العصبي، وأساليب القياس والتصوير الحديثة، ونتائج دراسة إصابات الدماغ التي تكشف التخصص والتكامل بين المناطق المختلفة.\n\nتقدم هذه الصفحات ملخصًا تحليليًا أصليًا بأسلوبنا الخاص دون نسخ أي نص محمي بحقوق النشر.',
          bodyEn:
            'Cognitive Neuroscience: The Biology of the Mind by Michael Gazzaniga, Richard Ivry, and George Mangun offers a comprehensive university overview of the neural networks supporting sensation, movement, language, memory, and emotion. It brings together historical findings, modern imaging and measurement tools, and neuropsychological insights into specialization and integration across brain regions.\n\nThese pages offer an original thematic summary in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B02.C02.S01.A01', 'M01.B03.C01.S01.A01', 'M01.B04.C01.S01.A01'],
          citationRefIds: ['REF-P-005'],
        },
        {
          headingAr: 'المرونة العصبية والتخصص المتكامل بدل أسطورة الفصين المنفصلين',
          headingEn: 'Plasticity & Integrated Networks Over Brain Myths',
          contentType: 'editorial_study',
          bodyAr:
            'يصحح المرجع عدة تصورات شائعة ومبسطة عن الدماغ: فبدل الاعتقاد بأن كل وظيفة تسكن داخل صندوق معزول أو أن الإنسان «أيمن الدماغ» مقابل «أيسر الدماغ» بالمعنى الشعبي الساذج، يثبت التصوير المعاصر أن التفكير واللغة والمشاعر تنبثق من شبكات موزعة تتواصل باستمرار عبر مسارات دقيقة.\n\nكما يوضّح مفهوم اللدونة أو المرونة العصبية: إذ يحتفظ الدماغ—خصوصًا في الطفولة والشباب وبقدر معتبر لاحقًا—بقدرة حيوية على التكيف وإعادة تشكيل الوصلات عبر التعلم والممارسة والتعافي التدريجي بعد بعض الإصابات.',
          bodyEn:
            'The book corrects widespread pop-neuroscience myths. Rather than isolating abilities inside sealed boxes or sorting people naively into rigid “left-brain” and “right-brain” types, modern evidence shows that thought, language, and emotion arise from distributed networks collaborating continuously.\n\nIt also highlights neuroplasticity: the brain’s living capacity—especially early on and continuing across adulthood—to adapt and strengthen pathways through learning, practice, and gradual rehabilitation.',
          relatedArticleIds: ['M01.B02.C02.S01.A01', 'M01.B04.C01.S01.A01'],
          citationRefIds: ['REF-P-005'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الانفعال والتحكم التنفيذي',
      partLabelEn: 'Part II · Emotion & Executive Control',
      chapterNum: 2,
      titleAr: 'التحكم التنفيذي والانفعال والإدراك الاجتماعي',
      titleEn: 'Executive Function, Emotion & Social Cognition',
      summaryAr: 'قراءة لدور القشرة الأمامية في التخطيط وضبط الاندفاع، وكيف يتفاعل الجسد والانفعال في الحياة الاجتماعية.',
      summaryEn: 'Exploring prefrontal planning and impulse control alongside neural bases of emotion and social awareness.',
      pages: [
        {
          headingAr: 'الفص الجبهي وضبط الاندفاع والتخطيط بعيد المدى',
          headingEn: 'Prefrontal Circuits & Self-Regulation',
          contentType: 'editorial_study',
          bodyAr:
            'تشرح فصول التحكم المعرفي الدور المحوري لشبكات القشرة الجبهية الأمامية في التخطيط للأهداف، وتأجيل الإشباع العاجل، وكبح الاندفاعات المؤذية، والانتقال المرن بين القواعد عند تغير الموقف. ولأن نضج هذه الشبكات يتواصل تدريجيًا حتى مطلع الرشد، فإن هذا الفهم يمنح الآباء والمعلمين بصيرة أرحم تجاه تهور المراهقين وحاجتهم إلى التوجيه والتدريب لا الإدانة القاسية.\n\nوفي المقابل، فإن الإرهاق المزمن والحرمان من النوم والتوتر الشديد تضعف مؤقتًا كفاءة هذه الشبكات، وهو ما يفسّر لماذا تقل قدرتنا على الحلم وضبط الغضب حين نُستنزف جسديًا.',
          bodyEn:
            'Chapters on cognitive control highlight prefrontal networks guiding goal planning, delaying instant gratification, inhibiting harmful impulses, and shifting flexibly when rules change. Because these circuits mature gradually into early adulthood, parents and teachers gain wiser patience with adolescents’ need for steady coaching rather than harsh condemnation.\n\nEqually practically, chronic stress and sleep deprivation temporarily impair this executive system—explaining why patience and composure thin rapidly when the body is exhausted.',
          relatedArticleIds: ['M01.B02.C02.S01.A01', 'M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-P-005'],
        },
        {
          headingAr: 'شبكات الانفعال وقراءة وجوه الآخرين والتعاطف',
          headingEn: 'Emotion Processing & Social Understanding',
          contentType: 'editorial_study',
          bodyAr:
            'يتناول الكتاب أيضًا كيف يرصُد الدماغ الخطر والمكافأة، وكيف يتعاون اللوزة الدماغية والقشرة الجبهية في الاستجابة السريعة للانفعال ثم تهدئته وتقييمه بعقلانية. وفي باب علوم الأعصاب الاجتماعية، يستعرض كيف يلتقط الإنسان تعابير وجوه الآخرين ونبرة صوتهم ليدرك فرحهم أو ألمهم أو نواياهم، مما يكشف أن الجسد مهيّأ بيولوجيًا للتواصل والرحمة المشتركة.\n\nكما ينبّه المرجع بأمانة علمية إلى أن صور الدماغ تُظهر ارتباطًا لا استغناءً: فمجرد إضاءة منطقة معينة في صورة المسح لا يعني أنها تختزل تمامًا معنى الفكرة أو النية أو القيمة.',
          bodyEn:
            'Further sections examine threat and reward processing, showing how rapid emotional circuits interact with regulatory cortical areas to appraise and calm intense feeling. In social neuroscience, the text explores how humans read facial expressions, tone, and intention—highlighting biological readiness for empathy and shared life.\n\nWith admirable rigor, the authors also caution against over-interpreting brain scans: activity lighting up during a task reveals correlation inside a system, not the entire meaning of a thought or moral motive.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B04.C01.S01.A01'],
          citationRefIds: ['REF-P-005'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الحوار العلمي والموقف من الاختزال',
      partLabelEn: 'Part III · Anti-Reductionist Horizon',
      chapterNum: 3,
      titleAr: 'الدماغ أداة مبدعة وآية خلق، لا بديلًا عن سؤال المعنى',
      titleEn: 'The Brain as a Living Instrument, Not the Whole Soul',
      summaryAr: 'التفريق الدقيق بين احترام العلم العصبي والطب، وبين القفز الفلسفي نحو المادية الاختزالية.',
      summaryEn: 'Distinguishing deep respect for neuroscience and medicine from philosophical materialism.',
      pages: [
        {
          headingAr: 'احترام الأسباب المادية في التشخيص والشفاء',
          headingEn: 'Respecting Biological Causes in Illness & Care',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يعلمنا علم الأعصاب المعرفي تواضعًا طبيًا واجبًا: فقد يكون تغيّر المزاج المفاجئ، أو تعثر الذاكرة، أو نوبات الهلع، أو اضطراب السلوك، مرتبطًا بعوامل حيوية حقيقية كالنقص الغذائي، أو خلل النوم، أو إصابات الرأس، أو تغيرات عصبية وكيميائية تستوجب التقييم الطبي الرصين. وتأخذ هذه الحقيقة عن كاهل المريض وصمة الاتهام الظالم بضعف الإيمان أو قلة الإرادة، وتحفّز على طلب التداوي المشروع الذي حث عليه الإسلام.',
          bodyEn:
            'Cognitive neuroscience teaches essential medical humility: sudden shifts in mood, failing memory, panic episodes, or behavioral changes can stem from real biological factors—sleep loss, medical deficiency, head injury, or neurochemical vulnerability—calling for qualified clinical care. Recognizing bodily realities lifts unfair stigma blaming sufferers for weak willpower or weak faith, encouraging lawful treatment.',
          relatedArticleIds: ['M01.B02.C02.S01.A01', 'M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-P-005'],
        },
        {
          headingAr: 'التمييز بين «الآلية العصبية» و«الموقف الفلسفي المادي»',
          headingEn: 'Separating Neural Mechanisms from Materialist Dogma',
          contentType: 'conceptual_analysis',
          bodyAr:
            'ترى موسوعة الزاهد أن دراسة الدماغ وتفاصيل شبكاته تزيد المؤمن إعجابًا بدقة الخلق وتقديرًا لنعمة العقل والعافية. لكننا نرفض القفز الفلسفي غير البرهاني الذي يزعم أن الوعي والمسؤولية الأخلاقية والرحمة ليست سوى وهم تنتجه الكهرباء والكيمياء؛ فهناك فارق هائل بين وصف الأداة التي تظهر بها الفكرة في الجسد وبين تفسير الحقيقة الكلية للإنسان وروحه ومصيره.\n\nوبهذا الوضوح نجمع بين أقصى درجات الأمانة العلمية وأرفع معاني الكرامة الإنسانية.',
          bodyEn:
            'Studying neural architecture deepens wonder at the intricacy of creation and gratitude for health of mind. Yet Zahed separates empirical neuroscience from an unproven philosophical leap claiming that consciousness, moral accountability, and love are mere illusions. Describing the bodily instrument through which thought acts is distinct from exhausting the whole reality of the human soul and its purpose.\n\nThis clarity unites full scientific honesty with enduring human dignity.',
          relatedArticleIds: ['M01.B02.C02.S01.A01'],
          citationRefIds: ['REF-P-005'],
        },
      ],
    },
  ]),

  'WRK-036': buildChapters('WRK-036', [
    {
      partLabelAr: 'القسم الأول · منطق البحث العلمي',
      partLabelEn: 'Part I · Logic of Behavioral Research',
      chapterNum: 1,
      titleAr: 'مرجع غرافيتر وفورزانو في مناهج البحث السلوكي',
      titleEn: 'Gravetter & Forzano on Research Methods',
      summaryAr: 'دراسة موضوعية أصلية لأسس تصميم الدراسات العلمية، وكيف نحكم على مصداقية خبر أو بحث نفسي.',
      summaryEn: 'An original overview of behavioral research design and how to weigh the credibility of psychological claims.',
      pages: [
        {
          headingAr: 'لماذا نحتاج إلى مناهج البحث قبل تصديق الادعاءات؟',
          headingEn: 'Why Methodological Discipline Protects Truth',
          contentType: 'bibliographic_note',
          bodyAr:
            'يعلّم مرجع فريدريك غرافيتر ولوري آن فورزانو القارئَ كيف يفرّق بين الانطباع العابر وبين الدليل العلمي المحكم. فالعالم المعاصر يضجّ بالعناوين المثيرة عن «دراسات أثبتت» أثر دواء أو عادة أو أسلوب تربية، وغالبًا ما تختبئ خلف تلك العناوين عينات صغيرة أو تجارب ضعيفة التصميم أو خلط فادح بين مجرد التزامن والسببية الحقيقية.\n\nتقدم هذه الصفحات دراسة موضوعية أصلية لمحاور الكتاب بأسلوبنا الخاص دون نسخ أي نص محمي بحقوق النشر.',
          bodyEn:
            'Frederick Gravetter and Lori-Ann Forzano’s Research Methods for the Behavioral Sciences equips readers to tell fleeting impressions apart from disciplined evidence. Modern media overflow with headlines declaring that “studies prove” a remedy, habit, or parenting trick, often resting on tiny samples, weak designs, or confusion between correlation and causation.\n\nThese pages present an original thematic summary of the book’s core principles in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B01.C01.S01.A05', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-006'],
        },
        {
          headingAr: 'أدوات القياس وصدق الأداة وثباتها',
          headingEn: 'Measurement Validity & Reliability',
          contentType: 'editorial_study',
          bodyAr:
            'يشرح الكتاب شرطين جوهريين لكل مقياس نفسي أو استبيان: الثبات، أي أن تعطي الأداة نتائج متقاربة ومستقرة عند تكرار القياس في الظروف نفسها؛ والصدق، أي أن تقيس فعلًا الظاهرة التي تدّعي قياسها لا شيئًا آخر مشوّشًا. وقد يكون الاستبيان ثابتًا لكنه غير صادق إذا قاس انحيازًا ثقافيًا أو رغبة الشخص في تجميل صورته بدل قياس صفته الفعلية.\n\nوتنقل هذه الفكرة حسًا نقديًا نفيسًا لكل باحث في التربية أو الصحة النفسية عند تقييم الاختبارات المنقولة من ثقافات ولغات مختلفة قبل تكييفها والتحقق منها.',
          bodyEn:
            'The authors underline two pillars of every psychological measure: reliability, meaning the tool yields consistent results under similar conditions; and validity, meaning it actually measures what it claims to measure. A questionnaire can be highly consistent yet invalid if it tracks cultural bias or social desirability rather than the intended trait.\n\nThis insight is crucial whenever assessments are translated across languages and cultures without careful local validation.',
          relatedArticleIds: ['M01.B01.C01.S01.A05', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-006'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · التصاميم وأخلاقيات البحث',
      partLabelEn: 'Part II · Designs & Research Ethics',
      chapterNum: 2,
      titleAr: 'الفرق بين الارتباط والسببية وضوابط التجربة العادلة',
      titleEn: 'Correlation vs. Causation & Fair Experimentation',
      summaryAr: 'كيف تُصمَّم التجارب المضبوطة وتُصان كرامة المشاركين بالشفافية وعدم الإضرار.',
      summaryEn: 'How controlled designs test causal claims while protecting participants through consent and non-harm.',
      pages: [
        {
          headingAr: 'أبرز أشكال الدراسات ومتى يجوز الجزم بالسببية',
          headingEn: 'Major Study Designs & Causal Caution',
          contentType: 'editorial_study',
          bodyAr:
            'يستعرض الكتاب الفرق بين الملاحظة الوصفية التي ترصد الواقع كما هو، والدراسات الارتباطية التي تقيس ما إذا كان متغيران يترافقان في الصعود أو الهبوط دون أن تحسم أيهما يسبب الآخر أو إن كان ثمة عامل ثالث خفي يحركهما معًا، وبين التجربة المضبوطة التي تتضمن مجموعة مقارنة وتوزيعًا عشوائيًا وضبطًا للعوامل المشوشة.\n\nولا تتوقف الأمانة العلمية عند نتيجة واحدة؛ بل تحتاج إلى تكرار الدراسة بأيدٍ مستقلة ومراقبة حجم الأثر الحقيقي لا الاكتفاء بضجيج الدلالة الإحصائية الشكلية.',
          bodyEn:
            'The text clarifies differences among descriptive observation, correlational studies that measure co-variation without proving which variable drives which (or whether a hidden third factor moves both), and controlled experiments featuring comparison groups, random assignment, and careful control of confounds.\n\nTrustworthy science also demands replication by independent teams and attention to real-world effect size rather than statistical headlines alone.',
          relatedArticleIds: ['M01.B01.C01.S01.A05', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-006'],
        },
        {
          headingAr: 'أخلاقيات البحث: الموافقة المستنيرة وعدم الإيذاء والأمانة',
          headingEn: 'Research Ethics: Consent, Non-Harm & Integrity',
          contentType: 'editorial_study',
          bodyAr:
            'يولي المرجع عناية بالغة لأخلاقيات التعامل مع البشر في البحث العلمي، مؤكّدًا عدة واجبات لا تقبل التنازل: احترام حرية المشارك عبر الموافقة المستنيرة التي تشرح له طبيعة الدراسة وحقه في الانسحاب بأي وقت دون ضرر، وحماية خصوصية البيانات وسريتها، وتجنّب أي إيذاء جسدي أو نفسي يفوق الفائدة المرجوة، والصدق المطلق في عرض النتائج دون تزوير أو انتقاء مخل.\n\nوهذا المنهج الأخلاقي يذكّر بأن قيمة الإنسان أسمى دائمًا من أي سبق بحثي.',
          bodyEn:
            'Substantial care is devoted to ethical safeguards: informed consent ensuring participants understand the study and may withdraw without penalty, strict privacy protection, minimizing physical or psychological harm, and complete honesty in reporting data without fabrication or cherry-picking.\n\nSuch standards affirm that human dignity always outranks scholarly ambition.',
          relatedArticleIds: ['M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-006'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · صلة المنهج بأخلاقيات الموسوعة',
      partLabelEn: 'Part III · Connection to Zahed Standards',
      chapterNum: 3,
      titleAr: 'التثبت العلمي امتداد لقيمة الأمانة في التراث الإسلامي',
      titleEn: 'Empirical Rigor & Islamic Integrity',
      summaryAr: 'لماذا تعتمد موسوعة الزاهد معايير هذا المرجع في تصنيف الأدلة وعدم التهويل أو الجزم المتسرع.',
      summaryEn: 'Why Zahed uses these standards to rank evidence honestly and resist exaggerated claims.',
      pages: [
        {
          headingAr: 'منهج النقد في التراث ومنهج الضبط في البحث المعاصر',
          headingEn: 'Shared Spirit of Careful Verification',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يجد الدارس المسلم في صرامة مناهج البحث المعاصرة روحًا مألوفة تذكّره بما أسّسه علماء الحديث والتاريخ من التحري في السند والمتن، وتفريقهم الدقيق بين الثابت والظني والموضوع. ومع اختلاف الموضوع والأداة، يشترك المساران في غاية نبيلة واحدة: حماية الناس من الأكاذيب والتهويل، وعدم نسبة ما لم يثبت إلى العلم أو الدين.',
          bodyEn:
            'A student of Islamic heritage recognizes a familiar discipline inside modern research methods—echoing classical scholars’ insistence on verifying chains, examining content, and separating established facts from weak conjecture. Though their domains and tools differ, both share a noble goal: protecting people from exaggeration and never attributing unproven claims to science or faith.',
          relatedArticleIds: ['M01.B01.C01.S01.A05', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-006'],
        },
        {
          headingAr: 'كيف يغيّر هذا المنهج طريقتنا في قراءة أخبار الصحة النفسية',
          headingEn: 'Reading Everyday Mental Health News Wisely',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يمكن لكل قارئ غير مختص أن يقتبس ثلاث أسئلة عملية من هذا الكتاب حين يقرأ منشورًا مثيرًا عن النفس أو العلاج: ما طبيعة الدليل—أهو مجرد رأي فردي أم دراسة مقارنة متزنة؟ وهل تصف النتيجة ترافقًا فقط أم سببًا ثابتًا؟ وما مصلحة الناشر، وهل خضع الكلام لمراجعة مختصين؟ بهذه الأسئلة الهادئة يصبح القارئ أكثر حصانة من الوصفات السحرية المضللة.',
          bodyEn:
            'Any reader can borrow three calm questions when encountering a dramatic mental-health claim: what kind of evidence backs it—an anecdote or a fair comparative study? Does it show mere association or proven cause? And was it reviewed by qualified specialists free of undue bias? Such steady habits shield readers from misleading quick fixes.',
          relatedArticleIds: ['M01.B01.C01.S01.A05'],
          citationRefIds: ['REF-P-006'],
        },
      ],
    },
  ]),

  'WRK-037': buildChapters('WRK-037', [
    {
      partLabelAr: 'القسم الأول · بانوراما التاريخ الحديث',
      partLabelEn: 'Part I · Panorama of Modern History',
      chapterNum: 1,
      titleAr: 'مرجع شولتز وشولتز في تاريخ علم النفس الحديث',
      titleEn: 'Schultz & Schultz on Modern Psychology’s History',
      summaryAr: 'ملخص تحليلي أصلي للكتاب الذي يتتبع تطور المدارس النفسية الغربية في سياقها الفكري والثقافي والاجتماعي.',
      summaryEn: 'An original overview tracing Western psychological schools within their intellectual and cultural contexts.',
      pages: [
        {
          headingAr: 'تاريخ العلم بوصفه حوار أفكار لا مجرد أسماء وتواريخ',
          headingEn: 'History as a Living Dialogue of Ideas',
          contentType: 'bibliographic_note',
          bodyAr:
            'يرسم دوين شولتز وسيدني إيلين شولتز في مرجعهما الواسع «تاريخ علم النفس الحديث» خريطة مترابطة لتحول هذا العلم منذ جذوره الفلسفية والفسيولوجية في أوروبا، مرورًا بنشأة المختبرات الأولى، وانتهاءً بالتيارات المعرفية والتطبيقية المعاصرة. ولا يكتفي المرجع بسرد السير، بل يشرح كيف أثّر روح العصر—بالتطورات الصناعية والحروب والهجرة وتطور الجامعات—في الأسئلة التي طرحها العلماء والأجوبة التي قبلوها.\n\nتقدم هذه الصفحات قراءة موضوعية أصلية لمحاور المرجع بأسلوبنا الخاص دون نسخ أي جزء محمي بحقوق النشر.',
          bodyEn:
            'Duane and Sydney Ellen Schultz’s A History of Modern Psychology maps how the discipline evolved from European philosophical and physiological roots through the first laboratories into contemporary cognitive and applied currents. Beyond biographies, the book highlights the spirit of each era—showing how industrialization, wars, migration, and university growth shaped the questions researchers asked.\n\nThese pages offer an original thematic study in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-007'],
        },
        {
          headingAr: 'من البنيوية والوظيفية إلى السلوكية والجشطالت',
          headingEn: 'From Structuralism & Functionalism to Behaviorism & Gestalt',
          contentType: 'editorial_study',
          bodyAr:
            'يتابع الكتاب موجات التجديد المتتالية في القرن العشرين: فقد بدأت البنيوية بمحاولة تحليل عناصر الوعي الداخلي، فخرجت الوظيفية تسأل عن فائدة العقل في التكيف العملي، ثم جاءت السلوكية فردّت على الاعتماد على الاستبطان بالدعوة إلى الاقتصار على السلوك الظاهر القابل للقياس، بينما ردّت مدرسة الجشطالت على التفتيت الآلي مؤكدة أن الإنسان يدرك الصور الكلية المنظمة لا مجرد أجزاء مبعثرة.\n\nويعلّمنا هذا التتابع أن كثيرًا من المدارس الكبرى كانت ردّ فعل نقديًا على غلوّ المدرسة التي سبقتها، مما يدعو الباحث اليوم إلى الاعتدال وعدم التعصب لزاوية واحدة.',
          bodyEn:
            'The survey tracks waves of renewal across the twentieth century: structuralism dissecting elements of consciousness; functionalism asking how mind serves adaptation; behaviorism reacting against introspection by focusing strictly on observable conduct; and Gestalt psychology insisting that perception grasps organized wholes rather than loose fragments.\n\nThis sequence teaches a sobering lesson: major schools often over-corrected the blind spots of their predecessors, encouraging today’s reader toward balance over sectarianism.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-007'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · التحولات الكبرى والثورة المعرفية',
      partLabelEn: 'Part II · Later Shifts & Cognitive Return',
      chapterNum: 2,
      titleAr: 'التحليل النفسي والمدارس الإنسانية وعودة العقل والمعرفة',
      titleEn: 'Psychoanalysis, Humanism & the Cognitive Return',
      summaryAr: 'تتبع كيف عادت أسئلة المعنى والوعي والانتباه بعد عقود من تغييبها في السلوكية المتشددة.',
      summaryEn: 'Tracing how consciousness, meaning, and attention returned after decades under strict behaviorism.',
      pages: [
        {
          headingAr: 'احتدام الجدل حول الحرية والإنسان والصورة السريرية',
          headingEn: 'Debates Over Freedom, Meaning & Clinical Care',
          contentType: 'editorial_study',
          bodyAr:
            'في النصف الثاني من القصة، يعرض المرجع توسع التحليل النفسي وانقسام مدارسه، ثم بروز التيار الإنساني بوصفه «قوة ثالثة» ثارت على حتمية السلوكية الصارمة وعلى تشاؤم الغريزة التحليلية معًا، فأعادت الاعتبار لقيم الكرامة والحرية والنمو الذاتي والإصغاء. وبعد ذلك جاءت الثورة المعرفية مدعومة بتقدم علوم الحاسوب واللغة والأعصاب لتعيد دراسة الوعي والذاكرة والتخطيط إلى صميم البحث الجامعي.\n\nكما يتناول المرجع توسع حضور النساء والباحثين من خلفيات ثقافية متعددة في تحرير هذا العلم من انحيازات بداياته الضيقة.',
          bodyEn:
            'The later half traces the spread and branching of psychoanalysis, followed by humanistic psychology as a “third force” pushing back against both strict behavioral determinism and pessimistic instinct models to reclaim dignity, choice, and listening. Then the cognitive revolution—spurred by computing, linguistics, and brain science—restored attention, memory, and reasoning to the center of academic study.\n\nThe account also notes the expanding contributions of women and diverse researchers challenging earlier exclusions.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-007'],
        },
        {
          headingAr: 'نسبية النظريات وتراكم المعرفة المنضبطة',
          headingEn: 'Evolving Theories & Cumulative Insight',
          contentType: 'editorial_study',
          bodyAr:
            'تتضح للقارئ من هذا السرد حقيقة تبعث على الهدوء الفكري: ليس كل ما يُطرح اليوم باسم «أحدث نظرية نفسية» حقيقة أبدية لا تتغير؛ فقد راجع العلم نفسه مرارًا وتخلى عن مسلّمات كانت ذات يوم محل احتفاء واسع، وبقيت النتائج المدعومة بالتجربة المتكررة والمراجعة النقدية هي الأقدر على الصمود وتطوير الرعاية الإنسانية.',
          bodyEn:
            'One calming insight emerges from this panorama: not everything announced today as the latest psychological breakthrough stands permanently. The discipline has repeatedly revised or retired ideas once celebrated as orthodoxy, keeping findings tested through replication and critical scrutiny.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-007'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · ما يغيب عن السردية الغربية',
      partLabelEn: 'Part III · Widening the Global Narrative',
      chapterNum: 3,
      titleAr: 'استكمال التاريخ العلمي بإسهام الحضارة الإسلامية',
      titleEn: 'Completing the Record with Islamic Scholarship',
      summaryAr: 'قراءة نقدية ترحّب بقيمة المرجع التاريخي مع التنبيه إلى إغفاله قرونًا من دراسة النفس خارج أوروبا.',
      summaryEn: 'Valuing this Western survey while supplying the centuries of Islamic and global psychology it omits.',
      pages: [
        {
          headingAr: 'التمييز بين تاريخ العلم الغربي وتاريخ الفكر الإنساني الشامل',
          headingEn: 'Western History vs. Global Human History',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يمتاز مرجع شولتز وشولتز بالوضوح والدقة في تأريخ التطور الأوروبي والأمريكي منذ القرن التاسع عشر، لكنه كأغلب المراجع الجامعية الغربية يمرّ مرورًا عابرًا أو يصمت عن القرون المضيئة التي شهدت مصنفات البلخي والمحاسبي والرازي وابن مسكويه وابن سينا والغزالي وابن القيم، وغيرها من تقاليد الأمم الشرقية.\n\nلذلك تقرؤه موسوعة الزاهد مرجعًا ممتازًا لتاريخ الحقبة الحديثة في الغرب، وتكمله في مكتبتها بقسم واسع يوثّق الجذور الإسلامية والعالمية بأمانة علمية دون مبالغة أو انتقاص.',
          bodyEn:
            'Schultz and Schultz excel at chronicling European and North American developments from the nineteenth century onward, yet like most Western surveys they pass lightly over—or omit—centuries of rich psychological reflection by al-Balkhi, al-Muhasibi, al-Razi, Ibn Miskawayh, Ibn Sina, al-Ghazali, Ibn al-Qayyim, and other global traditions.\n\nZahed therefore uses it gratefully for modern Western history while completing the fuller record through its classical Islamic library.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-007'],
        },
        {
          headingAr: 'فائدة التاريخ في بناء عقل علمي غير منبهر ولا جاحد',
          headingEn: 'Historical Literacy Against Blind Awe or Rejection',
          contentType: 'conceptual_analysis',
          bodyAr:
            'حين يتعرف القارئ إلى السياق الذي وُلدت فيه كل مدرسة، يتحرر من الانبهار الساذج الذي يرى كل مصطلح أجنبي حقيقة مقدسة، كما يتحرر من الجحود الأعمى الذي يرفض كل اكتشاف نافع لمجرد نشأته خارج بيئته. فالتاريخ الواعي يربي عقلًا متزنًا يأخذ الحكمة والأداة المجرّبة من مظانّها، ويمحّص الخلفية الفلسفية بهدوء وأدب.',
          bodyEn:
            'Knowing the context behind every school frees readers from both extremes: neither uncritical awe treating every imported term as sacred dogma, nor blanket rejection dismissing useful discoveries solely because of their origin. Historical literacy nurtures calm discernment that welcomes tested tools while weighing philosophical assumptions thoughtfully.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-007'],
        },
      ],
    },
  ]),

  'WRK-038': buildChapters('WRK-038', [
    {
      partLabelAr: 'القسم الأول · فلسفة العلم والمعرفة',
      partLabelEn: 'Part I · Philosophy of Science',
      chapterNum: 1,
      titleAr: 'بيتر غودفري-سميث ومدخله الواضح إلى النظرية والواقع',
      titleEn: 'Peter Godfrey-Smith on Theory and Reality',
      summaryAr: 'دراسة موضوعية أصلية لمدخل فلسفة العلم الذي يوضح كيف تنبني المعرفة العلمية وكيف تُراجَع.',
      summaryEn: 'An original overview of how scientific knowledge grows, faces criticism, and engages real-world evidence.',
      pages: [
        {
          headingAr: 'ما الذي يجعل المنهج العلمي جديرًا بالثقة وحدوده الواضحة؟',
          headingEn: 'What Makes Science Trustworthy—and Where Its Limits Lie',
          contentType: 'bibliographic_note',
          bodyAr:
            'يعرض بيتر غودفري-سميث في كتابه «النظرية والواقع» مدخلًا رشيقًا وواضحًا إلى فلسفة العلم المعاصرة، متتبعًا سؤالًا جوهريًا: كيف نعرف أن العلم يخبرنا حقًا بشيء موثوق عن الواقع، وكيف تتعايش الموضوعية مع كون العلماء بشرًا يتأثرون بثقافاتهم وتنافسهم؟ ويجمع الكتاب بين عرض هادئ للتقاليد الكلاسيكية في فلسفة العلم وبين قراءة واقعية لكيفية عمل البحث داخل الجامعات والمختبرات.\n\nتقدم هذه الصفحات ملخصًا تحليليًا أصليًا بأسلوبنا الخاص دون نسخ أي جزء من نصه المحمي.',
          bodyEn:
            'Peter Godfrey-Smith’s Theory and Reality offers a lucid introduction to modern philosophy of science around a central question: how does science tell us something genuinely reliable about reality while being practiced by fallible humans inside cultures and institutions? It balances classic philosophical debates with a realistic look at how research communities operate.\n\nThese pages present an original thematic study in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B01.C01.S01.A04', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-009'],
        },
        {
          headingAr: 'مشكلة الاستقراء وحدود الملاحظة والتجربة',
          headingEn: 'Induction, Theory-Laden Observation & Caution',
          contentType: 'editorial_study',
          bodyAr:
            'يناقش الكتاب التحديات التي تواجه النظرة الساذجة للعلم: مثل مشكلة الاستقراء، أي كيف ننتقل من ملاحظة حالات محدودة إلى تعميم قانون شامل؛ ومفهوم أن الملاحظة نفسها تتأثر جزئيًا بما يحمله الباحث من فرضيات مسبقة. كما يستعرض نقد كارل بوبر الذي شدّد على أن قوة النظرية العلمية تظهر في جرأتها على تعريض نفسها لاحتمال التكذيب والاختبار الصارم لا في جمع الأمثلة المؤيدة فقط.\n\nوتساعد هذه البصيرة كل قارئ للعلوم النفسية على احترام النتائج الممحصة مع إدراك أنها تظل دائمًا قابلة للتنقيح.',
          bodyEn:
            'The book examines challenges facing naive images of science—including the problem of induction (moving from finite observations to general laws) and how prior expectations subtly shape what observers notice. It explores Karl Popper’s insistence that scientific rigor shines when theories risk falsification under strict testing rather than merely collecting friendly anecdotes.\n\nFor readers of psychology, this cultivates steady respect for tested findings paired with openness to refinement.',
          relatedArticleIds: ['M01.B01.C01.S01.A04', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-009'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · النماذج العلمية والمجتمع العلمي',
      partLabelEn: 'Part II · Paradigms & Scientific Communities',
      chapterNum: 2,
      titleAr: 'التحولات الفكرية ودور الجماعة العلمية في التصحيح',
      titleEn: 'Paradigm Shifts & Collective Self-Correction',
      summaryAr: 'قراءة لدور المدارس العلمية وتنافسها وأهمية المؤسسات المستقلة والشفافية في صون المعرفة.',
      summaryEn: 'Exploring how scientific frameworks shift and why transparent communities help correct error.',
      pages: [
        {
          headingAr: 'كيف تعمل النماذج الإرشادية ولماذا تتبدل أحيانًا؟',
          headingEn: 'Paradigms, Normal Science & Shifts',
          contentType: 'editorial_study',
          bodyAr:
            'يشرح غودفري-سميث أفكار توماس كون عن أن الباحثين يعملون غالبًا داخل نموذج إرشادي مشترك يحدد ما هي الأسئلة المهمة والطرق المقبولة، وأن ذلك يتيح تقدمًا تراكميًا ملموسًا. لكن حين تتكاثر الشواهد التي تعجز القوالب القديمة عن تفسيرها، يدخل الحقل في مراجعة عميقة قد تنتهي بظهور إطار تفسيري أرحب وأدق.\n\nغير أنه يحذّر في الوقت ذاته من المبالغة النسبية التي تزعم أن العلم مجرد صراع آراء اجتماعية لا علاقة له بالواقع؛ فالعالم الخارجي والتجربة المكررة يبقيان القاضي الفاعل الذي يصحح الأخطاء ولو بعد حين.',
          bodyEn:
            'Godfrey-Smith unpacks Thomas Kuhn’s insight that scientists ordinarily work within shared paradigms defining key questions and methods, enabling steady progress—until accumulating anomalies provoke deeper revision toward broader frameworks.\n\nAt the same time, he resists extreme relativism claiming science is merely social opinion detached from reality. Empirical evidence and repeated testing continue to constrain and correct theory over time.',
          relatedArticleIds: ['M01.B01.C01.S01.A04', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-009'],
        },
        {
          headingAr: 'التكامل بين التواضع الفردي وفحص الأقران المنصف',
          headingEn: 'Humble Inquiry & Fair Peer Review',
          contentType: 'editorial_study',
          bodyAr:
            'من أجمل خلاصات الكتاب أن قوة العلم لا تكمن في أن كل عالم معصوم من الهوى أو التحيز، بل في نظام المراجعة المفتوحة والشفافية والنقد المتبادل الذي يتيح لباحث آخر أن يراجع البيانات ويعيد التجربة ويكشف الخلل. فالخطأ الفردي وارد دائمًا، لكن البيئة العلمية النزيهة تقلل أثره وتراكم الفهم السليم.',
          bodyEn:
            'One of the book’s most reassuring lessons is that scientific trustworthiness does not rest on individual scholars being saints free of bias, but on transparent structures of critique, shared data, and replication allowing peers to catch error. Individual mistakes remain common, yet honest institutions steadily narrow them.',
          relatedArticleIds: ['M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-009'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة المعرفية في الموسوعة',
      partLabelEn: 'Part III · Epistemic Value in Zahed',
      chapterNum: 3,
      titleAr: 'تفادي العلموية وتفادي الجهل بالعلم معًا',
      titleEn: 'Avoiding Both Scientism & Anti-Science',
      summaryAr: 'كيف تمنحنا فلسفة العلم ميزانًا رشيدًا يجمع بين تقدير الخبرة البشرية وإدراك حدود الأسئلة المعنوية.',
      summaryEn: 'Gaining a balanced stance honoring empirical discovery while recognizing questions beyond instruments.',
      pages: [
        {
          headingAr: 'العلم أداة عظيمة في مجاله وليس دينًا بديلًا',
          headingEn: 'Science as a Vital Tool, Not a Total Worldview',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يساعدنا هذا المدخل على الفصل الرشيد بين العلم التجريبي بوصفه وسيلة نزيهة لفهم آليات الكون والنفس والجسد، وبين العلموية بوصفها موقفًا فلسفيًا متطرفًا يزعم أن ما لا يُقاس بالمختبر لا قيمة له ولا وجود. فأسئلة معنى الحياة، وواجب العدل، وحرمة الظلم، وكرامة الإنسان، وقيمة الرحمة، هي حقائق كبرى تستند إلى الوحي والعقل والفطرة، وتحتاج إلى أن توجه استخدام العلم لا أن تُلغى باسمه.',
          bodyEn:
            'Philosophy of science helps distinguish empirical science—an admirable way to investigate how body, mind, and nature operate—from scientism, the extreme claim that anything unmeasurable in a laboratory lacks reality or value. Questions of life’s purpose, justice, mercy, and human dignity remain foundational truths guiding how science ought to be used.',
          relatedArticleIds: ['M01.B01.C01.S01.A04'],
          citationRefIds: ['REF-P-009'],
        },
        {
          headingAr: 'آداب التلقي الرصين في موسوعة النفس والإنسان',
          headingEn: 'Disciplined Reading Inside the Encyclopedia',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تجسد الموسوعة هذا الوعي عبر التفريق الدائم بين الحقائق الثابتة، والنماذج النظرية المفيدة، والاجتهادات البحثية قيد الاختبار. وهكذا يخرج القارئ بثقة هادئة: لا يخشى تطور العلم، ولا يندفع وراء كل ضجة إعلامية، بل يضع كل قول في طبقته الصحيحة بأدب وتوازن.',
          bodyEn:
            'Zahed embodies this literacy by carefully separating established findings, useful theoretical models, and active hypotheses open to testing. Readers gain calm confidence—neither fearful of discovery nor swept away by headlines, placing every claim in its honest epistemic tier.',
          relatedArticleIds: ['M01.B01.C01.S01.A04', 'M01.B05.C01.S01.A09'],
          citationRefIds: ['REF-P-009'],
        },
      ],
    },
  ]),

  'WRK-039': buildChapters('WRK-039', [
    {
      partLabelAr: 'القسم الأول · التعريف بالدليل السريري',
      partLabelEn: 'Part I · Understanding the Clinical Manual',
      chapterNum: 1,
      titleAr: 'الدليل التشخيصي والإحصائي للاضطرابات النفسية (المراجعة الخامسة المعدلة)',
      titleEn: 'Understanding DSM-5-TR: Purpose & Scope',
      summaryAr: 'قراءة موضوعية أصلية لطبيعة الدليل التشخيصي الصادر عن الجمعية الأمريكية للطب النفسي، وقيمته المهنية وحدوده.',
      summaryEn: 'An original overview of the APA’s diagnostic manual—its purpose in clinical communication and its honest limits.',
      pages: [
        {
          headingAr: 'ما الغاية الفعلية من وجود دليل تشخيصي موحد؟',
          headingEn: 'Why a Shared Clinical Vocabulary Exists',
          contentType: 'bibliographic_note',
          bodyAr:
            'يمثّل الدليل التشخيصي والإحصائي للاضطرابات النفسية في مراجعته الخامسة المعدلة مرجعًا مهنيًا أعدته الجمعية الأمريكية للطب النفسي لتوحيد لغة الوصف والتشخيص بين الأطباء والباحثين. فقبل وجود معايير متفق عليها، قد يطلق طبيبان تسميتين مختلفتين على الحالة نفسها مما يعيق البحث وتبادل الخبرة وتخطيط الرعاية.\n\nتقدم هذه الصفحات دراسة تعريفية ونقدية أصلية بأسلوبنا الخاص دون نسخ أي نص محمي أو جداول معايير تشخيصية من الدليل، ولا تُعد بديلًا بأي حال عن تقييم الطبيب المختص.',
          bodyEn:
            'The Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, Text Revision (DSM-5-TR), published by the American Psychiatric Association, provides clinicians and researchers with a shared descriptive vocabulary. Without common criteria, professionals could label the same presentation differently, hampering communication, research, and care planning.\n\nThese pages offer an original educational overview in our own words—reproducing zero copyrighted diagnostic tables—and never substitute for qualified clinical assessment.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A06', 'M02.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-001'],
        },
        {
          headingAr: 'تاريخ المراجعة وتغير المعايير دليل على أنه أداة مهنية لا حقيقة مطلقة',
          headingEn: 'Revisions Show a Working Tool, Not Fixed Dogma',
          contentType: 'editorial_study',
          bodyAr:
            'يكفي تأمل تطور الدليل عبر طبعاته المتعددة منذ منتصف القرن العشرين لإدراك طبيعته الدقيقة: إنه توافق مهني مرحلي مبني على أفضل الملاحظات الإكلينيكية والأبحاث المتاحة في وقته، يُحدَّث باستمرار مع اتضاح شواهد جديدة وإعادة تقييم الفواصل بين المعاناة الطبيعية والاضطراب المرضي.\n\nوقد أولت المراجعة النصية الأخيرة عناية أوضح بالعوامل الثقافية والاجتماعية والفوارق المرتبطة بالسياق، وبأهمية عدم إهمال الخسائر الواقعية والعنصرية والفقر عند تفسير الألم النفسي.',
          bodyEn:
            'Tracing the manual’s revisions since the mid-twentieth century clarifies its nature immediately: it is a provisional professional consensus built on current research and clinical observation, periodically updated as evidence sharpens the boundary between ordinary distress and clinical disorder.\n\nThe latest text revision pays fuller attention to cultural context, social stressors, and lived hardship when interpreting psychological suffering.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A06'],
          citationRefIds: ['REF-P-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الاستخدام الآمن وحدود التصنيف',
      partLabelEn: 'Part II · Safe Use & Classification Limits',
      chapterNum: 2,
      titleAr: 'مخاطر التشخيص الذاتي وفرق الوصف عن اختزال الإنسان',
      titleEn: 'Risks of Self-Diagnosis & Labeling People',
      summaryAr: 'تنبيه حاسم ضد التسرع في لصق الأوصاف المرضية على النفس أو الناس دون فحص شامل وسياق واضح.',
      summaryEn: 'A clear safeguard against hasty self-labeling and turning clinical descriptions into permanent human identities.',
      pages: [
        {
          headingAr: 'لماذا لا يجوز تشخيص النفس أو الأحباب عبر الإنترنت؟',
          headingEn: 'Why Checklists Are Never Enough for Diagnosis',
          contentType: 'editorial_study',
          bodyAr:
            'من أخطر الاستخدامات الشائعة للمعايير التشخيصية اليوم أن يطالع إنسان أو قريب قائمة أعراض مختصرة على الشبكة، فيجزم بإصابته أو إصابة ابنه باضطراب محدد. فالتشخيص المهني الحقيقي لا يقوم على حصر نقاط منفردة، بل يتطلب فحصًا معمقًا للمدة والشدة ومستوى الإعاقة الوظيفية، واستبعاد الأسباب العضوية والأدوية وآثار الفقدان أو الصدمة الحادة، وملاحظة التاريخ الأسري والثقافي.\n\nلذلك يبقى التشخيص حصرًا بيد المختص المرخص الذي يلتقي الإنسان ويصغي إليه مباشرة.',
          bodyEn:
            'A growing hazard today occurs when readers scan brief symptom lists online and declare themselves or a loved one diagnosed with a specific disorder. Genuine clinical assessment goes far beyond checking isolated boxes: it weighs duration, severity, everyday impairment, medical causes, medication effects, acute grief or trauma, and cultural context.\n\nDiagnosis therefore belongs strictly to licensed clinicians evaluating the whole person.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M02.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-001'],
        },
        {
          headingAr: 'الحذر من تطبيع المرض أو تحويل الحزن الإنساني إلى خلل',
          headingEn: 'Guarding Against Over-Pathologizing Ordinary Life',
          contentType: 'editorial_study',
          bodyAr:
            'أشار كثير من الأطباء والباحثين النقديين داخل الغرب نفسه إلى تحديين بارزين: خطر تضييق دائرة السواء حتى يُصنَّف كل حزن مشروع أو حياء أو غيرة طبيعية اضطرابًا يحتاج إلى دواء، وخطر اختزال كرامة الإنسان الكلية في مسمى تشخيصي واحد يطغى على اسمه وتاريخه وقدراته.\n\nوالإنسان الكريم ليس مجرد تسمية مرضية؛ بل هو شخص متكامل يمر بظرف صحي يحتاج إلى فهم ورعاية ودعم ليتعافى.',
          bodyEn:
            'Numerous respected clinicians themselves warn against two real pitfalls: narrowing “normalcy” until natural sorrow, shyness, or ordinary struggle is prematurely medicalized; and reducing a whole human being to a single diagnostic label overshadowing their name, story, and strengths.\n\nA person is never merely a disorder; they are a dignified individual navigating a challenge that deserves compassionate care.',
          relatedArticleIds: ['M01.B03.C01.S01.A06', 'M02.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الميزان الأخلاقي في الموسوعة',
      partLabelEn: 'Part III · Ethical Stance in Zahed',
      chapterNum: 3,
      titleAr: 'متى يكون التشخيص رحمةً ومتى يتحول إلى وصمة؟',
      titleEn: 'When Description Brings Relief vs. Stigma',
      summaryAr: 'نظرة متوازنة ترحب بالدقة الطبية التي تسهّل العلاج وترفض الوصمة والخلط الأخلاقي.',
      summaryEn: 'Welcoming accurate clinical communication that opens care while firmly rejecting stigma.',
      pages: [
        {
          headingAr: 'الدليل وصفًا مساعدًا على العلاج لا حكمًا أخلاقيًا',
          headingEn: 'A Map for Care, Not a Moral Verdict',
          contentType: 'conceptual_analysis',
          bodyAr:
            'حين يُستخدم الدليل بيد طبيب أمين رحيم، يتحول التوصيف الدقيق إلى نعمة حقيقية: فيطمئن المصاب بالوسواس القهري أو الاكتئاب الشديد إلى أن ما يرهقه حالة معروفة لها مسارات علاج وتخفيف، وليست علامة على فساد عقيدته أو خيانة قلبه. ومن هنا تنعكس قيمة العلم على تخفيف الشعور بالعار وفتح باب الأمل والالتزام بالرعاية.',
          bodyEn:
            'In the hands of an ethical, attentive clinician, accurate naming becomes a profound mercy. Someone burdened by severe obsessive thoughts or clinical depression discovers that their anguish is a recognized, treatable condition rather than proof of ruined faith or moral failure—lifting shame and opening a path toward steady care.',
          relatedArticleIds: ['M01.B03.C01.S01.A06', 'M02.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-001'],
        },
        {
          headingAr: 'موضع المرجع داخل الموسوعة وحدود الثقافة',
          headingEn: 'Honest Placement & Cultural Discernment',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تعتمد موسوعة الزاهد على هذا الدليل بوصفه مرجعًا وصفيًا معاصرًا مهمًا عند عرض المصطلحات الطبية المتداولة عالميًا، لكنها تستحضر معه دائمًا التصنيف الدولي للأمراض، والفهم الثقافي الإسلامي لمعاني الابتلاء والرحمة والتزكية، فتبقى الأدوات العلمية خادمة للإنسان في سياقه الكامل.',
          bodyEn:
            'Zahed consults this manual as an important contemporary descriptive reference alongside international health classifications and Islamic understandings of trial, mercy, and character—keeping technical tools humbly in service of whole persons inside their living communities.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-P-001'],
        },
      ],
    },
  ]),

  'WRK-040': buildChapters('WRK-040', [
    {
      partLabelAr: 'القسم الأول · التصنيف الصحي العالمي',
      partLabelEn: 'Part I · Global Health Classification',
      chapterNum: 1,
      titleAr: 'التصنيف الدولي للأمراض في إصداره الحادي عشر',
      titleEn: 'Understanding ICD-11: Global Purpose & Structure',
      summaryAr: 'دراسة موضوعية أصلية للإطار الصحي العالمي الصادر عن منظمة الصحة العالمية وتكامل الصحة الجسدية والنفسية.',
      summaryEn: 'An original overview of the World Health Organization’s global classification uniting physical and mental health.',
      pages: [
        {
          headingAr: 'مرجع دولي يخدم الأنظمة الصحية في مختلف ثقافات العالم',
          headingEn: 'A Global Standard Across Diverse Cultures',
          contentType: 'bibliographic_note',
          bodyAr:
            'يمثّل التصنيف الدولي للأمراض في إصداره الحادي عشر، الصادر عن منظمة الصحة العالمية، المرجع الدولي الأوسع لتوثيق الأمراض والاضطرابات والإصابات وأسباب الوفيات حول العالم. وبخلاف الأدلة المقتصرة على الصحة النفسية في سياق إقليمي واحد، يجمع هذا التصنيف بين الصحة الجسدية والنفسية والعصبية في منظومة واحدة، وراعى في صياغته مشاركة خبراء من مناطق وثقافات متعددة.\n\nتقدم هذه الصفحات دراسة تعريفية وتحليلية أصلية بأسلوبنا الخاص دون نسخ أي نص محمي أو قوائم تشخيصية رسمية، ولا تُغني عن استشارة الطبيب المختص.',
          bodyEn:
            'The International Classification of Diseases, 11th Revision (ICD-11), maintained by the World Health Organization, serves as the primary global standard for recording physical, neurological, and mental health conditions across nations. Built with broad international participation, it places psychological health cleanly within general healthcare rather than isolating it.\n\nThese pages offer an original analytical summary in our own words—reproducing no official diagnostic schedules—and never substitute for medical evaluation.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-P-002'],
        },
        {
          headingAr: 'القابلية السريرية والتدرج بدل التعقيد المصطنع',
          headingEn: 'Clinical Utility & Dimensional Clarity',
          contentType: 'editorial_study',
          bodyAr:
            'ركّز القائمون على الإصدار الحادي عشر على رفع الفائدة العملية اليومية للأطباء والعاملين في الرعاية الأولية، خاصة في البلدان ذات الموارد المحدودة. فاعتمد لغة وصفية أوضح تساعد على التمييز العملي بين الحالات المتشابهة، وأدرج أوصافًا تراعي شدة الأعراض وتدرجها بدل الاقتصار على جواب ثنائي جامد، بما يتيح توجيه الرعاية المناسبة لحجم المعاناة الفعلية.\n\nكما أتاح هذا التصميم المرن فهم تداخل العوامل الجسدية والنفسية، كأثر الأمراض المزمنة على المزاج، وأثر القلق الطويل على الجسد.',
          bodyEn:
            'ICD-11 emphasizes practical clinical utility for physicians and primary-care teams worldwide, including lower-resource health systems. It favors clearer narrative descriptions and recognizes severity dimensions rather than relying purely on rigid yes-or-no thresholds—helping tailor support to actual need.\n\nPlacing mental and physical conditions under one roof also highlights their constant interaction, from chronic illness straining mood to enduring stress wearing on the body.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-P-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الفائدة العامة وحدود التصنيف',
      partLabelEn: 'Part II · Public Health Value & Limits',
      chapterNum: 2,
      titleAr: 'الصحة النفسية حقٌ ورعاية وليست قضية معزولة',
      titleEn: 'Mental Health Within Whole-Person Public Health',
      summaryAr: 'كيف يسهم التصنيف العالمي في تخطيط الوقاية وتخفيف العبء الصحي والتمييز بحق المتألمين.',
      summaryEn: 'How shared global tracking supports prevention, fair access to care, and reduced stigma.',
      pages: [
        {
          headingAr: 'أهمية الإحصاءات الدقيقة في بناء الخدمات والوقاية',
          headingEn: 'Data for Prevention & Fair Access to Care',
          contentType: 'editorial_study',
          bodyAr:
            'تتيح اللغة الموحدة بين المستشفيات والدول رصد انتشار الاكتئاب، واضطرابات النوم، وتداعيات الصدمات والكوارث، وضغوط الشباب، وتأثير ذلك على الحياة الأسرية والعمل. ومن دون هذه الصورة الواضحة لا تستطيع المؤسسات الصحية والاجتماعية تخصيص الميزانيات، أو تدريب الأطباء، أو توفير مراكز إرشاد ومساندة قريبة من الناس.\n\nكما يعزز هذا الوعي العام فكرة أن العناية بالصحة النفسية جزء طبيعي من العناية بصحة الإنسان الكاملة.',
          bodyEn:
            'Shared international reporting lets hospitals and public-health bodies track trends in depression, sleep disorders, trauma after disasters, and youth distress. Without dependable data, communities cannot allocate budgets responsibly, train primary clinicians, or expand accessible counseling centers.\n\nIt equally reinforces a healthier civic view: caring for mental health is an ordinary, vital part of caring for human wellbeing.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-P-002'],
        },
        {
          headingAr: 'التمييز بين التوصيف الطبي وبين القيمة الأخلاقية والدينية',
          headingEn: 'Medical Classification vs. Moral & Cultural Meaning',
          contentType: 'editorial_study',
          bodyAr:
            'مع احترام القيمة المهنية الكبيرة لهذا التصنيف، تبيّن الموسوعة بأمانة أن الوثيقة الطبية الدولية تخضع أحيانًا لتوافقات ثقافية وتشريعية عالمية متباينة حول بعض المسائل الاجتماعية والأسرية. لذلك يجب التعامل معها بعقل واعٍ يأخذ منها الدقة الطبية والإنسانية النافعة، دون أن يتخذ من تغيّر بنود التصنيفات العالمية معيارًا وحيدًا لتحديد القيم الأخلاقية أو الأحكام الشرعية.',
          bodyEn:
            'While respecting the document’s medical and public-health utility, Zahed notes transparently that global classifications sometimes reflect evolving cultural and policy debates on sensitive social questions. Thoughtful readers welcome its sound clinical value without treating international policy categories as the sole source of moral or religious ethics.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-P-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · التكامل مع الرعاية الرحيمة',
      partLabelEn: 'Part III · Compassionate Care',
      chapterNum: 3,
      titleAr: 'القراءة المسؤولة لمفاهيم الوقاية والتضامن الاجتماعي',
      titleEn: 'Responsible Reading & Community Solidarity',
      summaryAr: 'ربط الوعي الصحي العالمي بمسؤولية الأسرة والمجتمع في احتواء المتعبين وتيسير طلب العون.',
      summaryEn: 'Linking global public-health insight with family solidarity and making help easy to seek.',
      pages: [
        {
          headingAr: 'من العزلة والكتمان إلى المساندة وطلب المشورة في وقتها',
          headingEn: 'Moving from Silence to Timely Support',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تؤكد بيانات الصحة العالمية حقيقة إنسانية عميقة: أن كثيرًا من المعاناة تتفاقم لا بسبب غياب العلاج وحده، بل بسبب الخجل والخوف من كلام الناس وتأخر طلب العون حتى تستفحل الأزمة. وحين تسود ثقافة الستر والرحمة وتصحيح المفاهيم، يتحول التوجيه إلى الطبيب أو المعالج المختص إلى خطوة حكيمة شجاعة مثل مراجعة طبيب القلب أو العظام.',
          bodyEn:
            'Global health observations highlight a poignant truth: suffering often deepens less from an absence of care than from shame, fear of gossip, and waiting until crisis erupts. Where discretion and mercy prevail, consulting a qualified mental-health clinician feels as sensible and dignified as seeing a cardiologist.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-P-002'],
        },
        {
          headingAr: 'وضوح اللغة دون إثارة الذعر أو التبسيط المخل',
          headingEn: 'Clear Language Without Panic or Over-Simplification',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تلتزم موسوعة الزاهد باستخدام المصطلح الطبي العالمي بدقة عند الحاجة التثقيفية، مع شرحه بلغة عربية هادئة تحفظ الكرامة وتؤكد دائمًا أن تشخيص أي حالة فردية لا يصح إلا عبر المختصين، وأن التنوع الثقافي والإيماني يثري الفهم الإنساني ولا يتناقض مع الطب النزيه.',
          bodyEn:
            'Zahed cites international medical terms accurately where educational clarity benefits from them, always paired with calm, dignified Arabic prose affirming that individual diagnosis belongs to licensed clinicians and that honest medicine works respectfully alongside cultural and spiritual life.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-P-002'],
        },
      ],
    },
  ]),

  'WRK-041': buildChapters('WRK-041', [
    {
      partLabelAr: 'القسم الأول · المسؤولية الإعلامية وحفظ النفس',
      partLabelEn: 'Part I · Media Responsibility & Life Preservation',
      chapterNum: 1,
      titleAr: 'مرجع منظمة الصحة العالمية في التغطية الآمنة والوقاية',
      titleEn: 'WHO Guidance on Safe Messaging & Prevention',
      summaryAr: 'دراسة موضوعية أصلية لأبرز المبادئ الوقائية التي تمنع الأذى عند الكتابة أو الحديث العام عن أزمات الإيذاء الذاتي.',
      summaryEn: 'An original analytical overview of evidence-based communication principles that protect vulnerable people and reduce harm.',
      pages: [
        {
          headingAr: 'لماذا تهم طريقة الكلام والكتابة في لحظات الأزمة؟',
          headingEn: 'Why Careful Words Save Lives in Crisis',
          contentType: 'bibliographic_note',
          bodyAr:
            'أصدرت منظمة الصحة العالمية تحديثها الإرشادي الموجه للعاملين في الإعلام وصنّاع المحتوى بهدف ترسيخ قاعدة أخلاقية ووقائية ثابتة: أن طريقة الحديث العلني عن حوادث الانتحار والأزمات النفسية الحادة ليست مجرد شأن خبري محايد، بل قد تسهم في حماية الأرواح إذا كانت متزنة ورحيمة، أو قد تسبب أذى بالغًا وضاعفًا للخطر إذا وقعت في الإثارة والتفصيل والتبسيط.\n\nتقدم هذه الصفحات ملخصًا تحليليًا أصليًا بأسلوبنا الخاص دون نسخ أي نص محمي، وتلتزم بأعلى معايير الأمان وعدم الإضرار.',
          bodyEn:
            'The World Health Organization’s updated resource for media professionals and communicators rests on a vital ethical truth: how public platforms discuss suicide and acute psychological crisis is never merely neutral reporting. Thoughtful, responsible communication can protect lives, while sensational, detailed, or oversimplified coverage can measurably heighten risk.\n\nThese pages provide an original thematic overview in our own words, strictly upholding non-harm and life-preserving principles.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-E-002'],
        },
        {
          headingAr: 'تجنّب التفاصيل الضارة والإثارة واللغة الموصِمة',
          headingEn: 'Avoiding Harmful Detail, Glamorization & Stigma',
          contentType: 'editorial_study',
          bodyAr:
            'تُجمع الأدلة الوقائية الدولية على عدة ضوابط لا يُتساهل فيها عند التناول الإعلامي أو التعليمي: عدم ذكر الوسائل أو المواقع أو الخطوات التفصيلية مطلقًا؛ وتجنب التغطية الاستعراضية أو العناوين الصادمة التي تضخّم المأساة؛ وعدم تصوير الأزمة كحل وحيد أو عمل بطولي أو رومانسي؛ والامتناع عن التفسير الساذج الذي يردّ مأساة معقدة إلى سبب واحد عابر.\n\nوتؤكد الإرشادات كذلك على أهمية اللغة المحترمة الهادئة التي تراعي مشاعر الأسر المفجوعة ولا تطلق أحكامًا قاسية أو متعالية.',
          bodyEn:
            'International prevention evidence highlights firm communication guardrails: never describe methods, locations, or procedural details; avoid sensational headlines or dramatic imagery; never romanticize, glorify, or present crisis as a solitary escape; and avoid reducing a complex tragedy to a single simplistic trigger.\n\nRespectful, measured language equally shields grieving families from added cruelty and stigma.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-E-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · رسائل الأمل والوقاية الفعالة',
      partLabelEn: 'Part II · Messages of Hope & Practical Help',
      chapterNum: 2,
      titleAr: 'تعزيز الأمل الواقعي وإتاحة سبل طلب العون',
      titleEn: 'Nurturing Realistic Hope & Accessible Help',
      summaryAr: 'كيف يغيّر تقديم المعلومات الموثوقة وقصص التعافي المتزنة مسار المعاناة نحو النجاة وطلب الدعم.',
      summaryEn: 'How pointing clearly to trustworthy support and balanced stories of recovery encourages help-seeking.',
      pages: [
        {
          headingAr: 'إبراز أن الألم قابل للتخفيف وأن المساعدة متاحة',
          headingEn: 'Highlighting Support & Pathways to Recovery',
          contentType: 'editorial_study',
          bodyAr:
            'لا تكتفي الإرشادات الوقائية بالتحذير مما ينبغي تجنبه، بل ترسم ما ينبغي تعزيزه: أن تتضمن المعالجة التوعوية معلومات واضحة وموثوقة عن مصادر الدعم الطبي والنفسي المتاحة في بلد القارئ، وبيان أن لحظات الظلمة الشديدة—مهما بدت مطبقة في حينها—كثيرًا ما تنقشع مع الرعاية المتخصصة والاحتواء الأسري.\n\nكما يُشجَّع على إظهار نماذج واقعية متزنة لأشخاص تجاوزوا أزمات صعبة حين طلبوا المساندة بدل الاستمرار في الصمت والعزلة.',
          bodyEn:
            'Prevention guidance goes beyond what to avoid by illuminating what genuinely helps: pairing honest discussion with clear, trustworthy pathways to local professional and emergency support, and affirming that crushing despair—no matter how total it feels in the moment—can ease with attentive care and connection.\n\nSharing grounded stories of people who sought help and weathered severe hardship strengthens real hope.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-E-002'],
        },
        {
          headingAr: 'دور الأسرة والأصدقاء والمجتمع في الإصغاء الرحيم',
          headingEn: 'Role of Family & Community in Compassionate Listening',
          contentType: 'editorial_study',
          bodyAr:
            'تذكّر الأبحاث الوقائية أن أبسط أفعال الرحمة قد تُحدث فرقًا عميقًا: السؤال الصادق عن حال شخص بدا عليه الانسحاب أو الإرهاق، والإصغاء إليه دون سخرية أو لوم، وعدم تركه وحيدًا وقت اشتداد الضيق، ومساندته عمليًا في الوصول إلى طبيب أو مستشار مختص. فالاهتمام الإنساني الحقيقي شبكة أمان تحمي القلوب الهشة قبل أن تتعاظم الكارثة.',
          bodyEn:
            'Prevention evidence reminds us how powerfully simple compassion can act: checking sincerely on someone growing withdrawn or exhausted, listening without mockery or harsh scolding, refusing to leave them isolated during acute anguish, and helping connect them to a qualified clinician or trusted elder. Everyday care forms a genuine safety net.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-E-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · حفظ النفس في الشريعة والأخلاق',
      partLabelEn: 'Part III · Preserving Life in Islamic Ethics',
      chapterNum: 3,
      titleAr: 'التلاقي الوثيق بين الوقاية العلمية ومقصد حفظ النفس',
      titleEn: 'Prevention Science & the Sacred Value of Life',
      summaryAr: 'التكامل العميق بين ضوابط عدم الإضرار الإعلامية وبين قدسية النفس البشرية والرحمة الشرعية.',
      summaryEn: 'Uniting safe public-health communication with the Islamic mandate to cherish and preserve human life.',
      pages: [
        {
          headingAr: 'إحياء النفس بالرحمة والتثبيت لا بالقسوة والتيئيس',
          headingEn: 'Saving Lives Through Mercy, Not Harshness',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يجد مبدأ الوقاية وعدم الإضرار الإعلامي سندًا روحيًا وأخلاقيًا عظيمًا في مقاصد الشريعة الإسلامية التي جعلت حفظ النفس البشرية وإحياءها من أعظم القربات. وفي لحظات الانكسار الشديد يحتاج المتألم إلى من يحتضنه بالرحمة والرفق والتأكيد على سعة عفو الله وأهمية حياته، لا إلى خطاب الوعيد الفظ الذي يعمّق اليأس ويدفع إلى الانغلاق.',
          bodyEn:
            'Evidence-based non-harm communication finds profound harmony with the Islamic priority of protecting and honoring human life. In moments of acute despair, a hurting person desperately needs steady mercy, gentle presence, and reassurance that their life holds value and that healing exists—not harsh threats that deepen hopelessness and silence.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-E-002'],
        },
        {
          headingAr: 'التزام موسوعة الزاهد الصارم بسياسة الأمان في كل صفحاتها',
          headingEn: 'Zahed’s Standing Commitment to Safe Content',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تلتزم الموسوعة في جميع مقالاتها ودراساتها بتطبيق هذه الضوابط الوقائية التزامًا تامًا: لغة هادئة واضحة، امتناع مطلق عن أي تفاصيل ضارة، تفريق واعٍ بين المعاناة المرضية وبين الضعف الأخلاقي، ودعوة صريحة إلى طلب المساعدة المتخصصة والأسرية الفورية عند أي خطر يمس سلامة النفس.',
          bodyEn:
            'Across every article and study, Zahed upholds these protective standards without exception: calm and respectful wording, strict avoidance of harmful detail, compassionate separation of acute distress from moral condemnation, and clear encouragement to seek immediate family and qualified professional care whenever safety is at risk.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-E-002'],
        },
      ],
    },
  ]),
};
