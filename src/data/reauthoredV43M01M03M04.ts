import type { ArticleSectionBlock } from '../types/encyclopedia';

export interface V43OverlayEntry {
  /** English-only expansion appended verbatim to existing section keys (keeps AR byte-for-byte identical). */
  appendBodyEnByKey?: Record<string, string>;
  /** Replace exact inline bullet block inside existing section keys with structured bullets arrays. */
  extractInlineBullets?: Array<{
    sectionKey: string;
    newBodyAr: string;
    newBodyEn: string;
    prependBulletsAr: string[];
    prependBulletsEn: string[];
  }>;
  /** Additional deeply authored bilingual sections appended after existing sections. */
  addSections?: ArticleSectionBlock[];
  /** Additional verified reference IDs synced with citations in added sections. */
  addRefIds?: string[];
  /** Honest Phase 43 editorial notes appended to existing notes. */
  editorialNoteAr: string;
  editorialNoteEn: string;
}

export const V43_OVERLAY_M01_M03_M04: Record<string, V43OverlayEntry> = {
  // EN-ONLY expansion (AR already 652 words, preserved byte-for-byte)
  'M01.B01.C01.S01.A01': {
    appendBodyEnByKey: {
      intro:
        'A sound definition also clarifies what the reader should expect across disciplines. When the field is framed with precision, students of theology do not dismiss measurable neurobiological vulnerability as weak faith, and clinicians do not treat questions of meaning, conscience, or ultimate belonging as mere noise outside human health. Instead, conceptual clarity protects both scientific rigor and human dignity across every subsequent volume of the encyclopedia.',
      definition:
        'Historically and epistemologically, confusion arises whenever writers blend normative claims about how human beings ought to live with descriptive claims about how cognitive or emotional systems actually operate under stress. Separating those layers allows Islamic psychology to engage experimental findings without surrendering its teleological account of the person, and allows spiritual ethics to guide care without encroaching on empirical diagnostic criteria reserved for regulated medicine.',
      modern:
        'In contemporary research programs, the credibility of any integrative field depends on testable operational definitions, peer review, transparent reporting of null results, and humility about cultural limits. Integrative models such as Traditional Islamically Integrated Psychotherapy gain scholarly standing precisely when they articulate clear mechanisms, specify inclusion boundaries, welcome clinical outcome evaluation, and decline to extrapolate unverified claims beyond the evidence available in clinical trials.',
      editorial:
        'Accordingly, this opening entry establishes a working covenant for every reader, educator, and practitioner consulting the project. Revelation anchors meaning, mercy, and moral responsibility; heritage preserves centuries of thoughtful observation open to scrutiny; and empirical psychology investigates mechanisms, risk factors, and effective interventions. Keeping those responsibilities distinct prevents both reductive materialism and pious overreach while safeguarding vulnerable people who seek honest guidance and timely medical care.',
    },
    editorialNoteAr:
      'توسيع المرحلة الثالثة والأربعين (v43.0.0): أُبقي المتن العربي كما هو حرفيًا لاستيفائه حد 600 كلمة (652 كلمة نثرية)، واقتصر التطوير على تعميق المتن الإنجليزي المستقل علميًا دون حشو أو تغيير للمعنى أو المراجع.',
    editorialNoteEn:
      'Phase 43 (v43.0.0) EN-only expansion: Arabic prose preserved verbatim (652 bodyNoBullets words). Expanded English analytical prose independently to exceed 600 pure prose words with clear epistemic separation and zero new unverified citations.',
  },

  // EN-ONLY expansion (AR already 725 words, preserved byte-for-byte)
  'M01.B01.C01.S01.A02': {
    appendBodyEnByKey: {
      intro:
        'Reading this history responsibly also guards against two symmetrical distortions found in popular surveys. One distortion exaggerates premodern treatises into fully formed equivalents of modern laboratories, obscuring how measurement and controlled trials evolved over centuries. The opposite distortion dismisses classical Arabic and Islamic scholarship as merely decorative prose, overlooking sophisticated clinical observation, hospital traditions, and careful moral taxonomy that shaped later intellectual exchanges across the Mediterranean.',
      early_moral_medical:
        'What distinguished early practitioners such as al-Balkhi and al-Razi was their willingness to observe everyday distress without forcing every sorrow, obsession, or bodily fatigue into a single moral verdict. Recognizing seasonal melancholy, sleep disruption, somatic triggers, and habituated fears as intelligible patterns laid groundwork for humane bedside care in classical bimaristans, where diet, rest, conversation, and supportive environments accompanied pharmacological remedies available in that era.',
      philosophical_ethical:
        'At the same time, later historians must distinguish clinical descriptions from broader Aristotelian, Neoplatonic, or scholastic frameworks within which medieval authors organized the faculties of the soul. Knowing that a treatise drew upon humoral medicine or tripartite faculty theory allows readers to appreciate its enduring psychological insight—such as habit loops, social comparison, or anger regulation—while transparently acknowledging which physiological claims were superseded by modern biology and neuroscience.',
      modern_separation:
        'Recovering that layered history helps contemporary Muslim communities heal a false modern rupture between faith and psychological care. Rather than treating clinics as foreign imports detached from Islamic civilization, historically grounded education shows that attentive observation of mind and body belongs within a long, self-critical scholarly tradition. Today, that heritage inspires rigorous historical research, culturally responsive clinical dialogue, and renewed humility before emerging empirical evidence.',
    },
    editorialNoteAr:
      'توسيع المرحلة الثالثة والأربعين (v43.0.0): أُبقي المتن العربي كما هو حرفيًا لاستيفائه حد 600 كلمة (725 كلمة نثرية)، واقتصر التطوير على تعميق المتن الإنجليزي المستقل تاريخيًا ومنهجيًا.',
    editorialNoteEn:
      'Phase 43 (v43.0.0) EN-only expansion: Arabic prose preserved verbatim (725 bodyNoBullets words). Expanded English historical-methodological analysis independently to exceed 600 pure prose words while keeping classical and modern methods clearly distinguished.',
  },

  // EN-ONLY expansion (AR already 646 words, preserved byte-for-byte)
  'M01.B01.C01.S01.A03': {
    appendBodyEnByKey: {
      intro:
        'Without a disciplined map of sources, readers routinely witness avoidable conflicts where two people cite entirely different levels of authority to answer the same human question. A jurisprudential ruling cannot settle whether a specific medication reduces manic relapse, and a neuroimaging study cannot declare what constitutes moral accountability before God. Clear epistemic labeling turns heated misunderstanding into orderly, accountable scholarship that respects every domain.',
      definition:
        'Each epistemic layer therefore carries both a rightful competence and an explicit boundary. Scriptural texts carry foundational authority in matters of creed, worship, and ultimate moral norms, yet must be read carefully alongside linguistic rules and scholarly context. Heritage writings illuminate lived reflection and ethical synthesis, yet remain historically situated human endeavors open to verification and disagreement rather than infallible pronouncements beyond criticism.',
      usul_heritage:
        'Classical legal theorists understood this discipline intuitively through the distinction between definitive proof and probable inference, as well as the difference between universal objectives of law and mutable customary means. Translating that methodological maturity into contemporary mental-health discourse means resisting hasty appeals to weak narrations, checking exact editions and attributions before quoting scholars, and refusing to dress personal editorial opinion in the authority of scripture.',
      scientific_empirical:
        'Empirical science contributes a distinct, self-correcting form of discipline grounded in reproducible observation, operationalized constructs, control groups, effect sizes, and peer scrutiny. Its strength lies precisely in its openness to revision when stronger data emerge. When an encyclopedia honestly flags preliminary findings, small samples, or cross-cultural replication gaps, it protects readers from both scientistic overconfidence and unwarranted skepticism toward well-established medical treatments.',
      disagreements:
        'Healthy disagreement across scholars and disciplines should therefore be presented transparently rather than smoothed over with forced slogans. Naming which claims rest on consensus, which reflect active empirical debate, and which represent cautious editorial synthesis lets learners think independently. That intellectual honesty honors both classical norms of scholarly integrity and modern standards of evidence-based clinical communication in sensitive areas of human suffering.',
    },
    editorialNoteAr:
      'توسيع المرحلة الثالثة والأربعين (v43.0.0): أُبقي المتن العربي كما هو حرفيًا لاستيفائه حد 600 كلمة (646 كلمة نثرية)، واقتصر التطوير على تعميق المتن الإنجليزي المستقل في منهجية تراتب المصادر.',
    editorialNoteEn:
      'Phase 43 (v43.0.0) EN-only expansion: Arabic prose preserved verbatim (646 bodyNoBullets words). Expanded English epistemological analysis independently to exceed 600 pure prose words with strict source-tier clarity.',
  },

  // AR+EN expansion
  'M01.B01.C01.S01.A04': {
    addSections: [
      {
        key: 'epistemic_complementarity_rules',
        headingAr: 'قواعد التكامل المنضبط بين الوحي والعقل والتجربة في فهم الإنسان',
        headingEn: 'Rules of Disciplined Complementarity Among Revelation, Reason, and Empirical Inquiry',
        epistemicTag: 'T',
        bodyAr:
          'يتطلب الجمع المتوازن بين الوحي والعقل والتجربة الانتقال من الشعارات العامة إلى قواعد تشغيلية واضحة تمنع التعارض المصطنع. فالخطأ الأول يقع حين يُعامل العقل بوصفه خصمًا للنص أو حين يُفترض أن الاستدلال التجريبي يُلغي الغاية الأخلاقية للوجود، بينما يقع الخطأ الثاني حين يُطلب من النص الشرعي تفصيل الآليات الفسيولوجية أو العصبية أو بدائل الفحص المخبري. وفي أصول الفقه ومقاصد الشريعة — كما يؤصله الشاطبي — يتكامل النص القطعي مع الاستقراء الواقعي والمصلحة المعتبرة، فلا يصح بناء حكم تطبيقي على تصور فاسد للواقع النفسي أو الطبي. ومن جهة البحث العلمي المعاصر، تبيّن مناهج القياس والتحقق أن كل أداة نفسية تحمل هامش خطأ وسياقًا ثقافيًا يجب التصريح به، مما يجعل العقل النقدي جسرًا يميز بين الحقيقة المبرهنة والفرضية القابلة للمراجعة، ويحفظ للإنسان حقه في الفهم الدقيق والرعاية المسؤولة.',
        bodyEn:
          'Holding revelation, reason, and empirical science together requires operational rules rather than broad slogans. One recurring distortion treats rational critique as hostile to faith or assumes experimental inquiry erases moral purpose; the opposite distortion demands that scripture supply neurobiological mechanisms or replace diagnostic laboratory work. In classical legal theory—exemplified by al-Shatibi’s attention to inductive reality—sound application pairs normative texts with accurate knowledge of lived human conditions. Within contemporary research methodology, peer-reviewed standards clarify that every psychological measure carries margins of error, sampling limits, and cultural boundaries requiring explicit disclosure. Critical reason therefore functions as a disciplined bridge: distinguishing well-supported evidence from provisional hypotheses, guarding scriptural texts from strained pseudoscientific readings, and defending each person’s right to clear understanding and competent care.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'applied_scenarios_conflict_resolution',
        headingAr: 'أمثلة تطبيقية لتجنب الخلط عند قراءة الظواهر النفسية المعاصرة',
        headingEn: 'Applied Examples for Avoiding Confusion in Contemporary Psychological Cases',
        epistemicTag: 'I',
        bodyAr:
          'تظهر فائدة هذا التفريق المنهجي بوضوح عند معالجة قضايا حساسة مثل اضطرابات المزاج أو الوساوس القهرية أو أزمات المعنى. فالنص القرآني والسنة النبوية يرسّخان كرامة الإنسان وقيمة الصبر والرحمة ومشروعية التداوي، لكن تحديد سبب هبوط الطاقة الحاد أو اختلال النوم أو القلق المعطل للحياة يستدعي استقصاءً طبيًا ونفسيًا تجريبيًا يشمل الفحص العضوي والتقييم السريري المنهجي. وعلى النحو ذاته، قد تكشف الدراسات النفسية دور التشوهات المعرفية أو بيئة الضغط في إدامة المعاناة، لكنها لا تستطيع وحدها أن تصدر حكمًا أخلاقيًا على نوايا الإنسان أو مكانته عند الله. وهكذا يؤدي الفصل الواضح إلى تعاون ناضج؛ إذ يستنير الطبيب بقيم الرحمة وحفظ الخصوصية، ويستنير المرشد الشرعي بحقائق الطب فلا يلقي باللائمة على المتألم، ويطمئن القارئ إلى أنه لا تناقض بين إيمانه الواعي واستعانته بالعلاج العلمي الموثوق.',
        bodyEn:
          'This methodological clarity proves decisive in sensitive topics such as mood disorders, intrusive obsessions, or crises of meaning. Scripture anchors human dignity, compassion, patience, and the legitimacy of seeking treatment, yet identifying the biological, developmental, or cognitive contributors behind severe exhaustion, disrupted sleep, or disabling anxiety requires empirical medical and clinical assessment. Likewise, psychological research illuminates how maladaptive thinking patterns, trauma exposure, or chronic stress maintain distress, yet empirical data alone cannot judge a person’s moral standing or inner sincerity before God. Clean separation therefore yields constructive cooperation: clinicians practice with respect for dignity and confidentiality, religious advisors avoid shaming distressed believers by relying on accurate health literacy, and readers gain reassurance that thoughtful faith aligns naturally with trustworthy, evidence-based healthcare.',
        citationIds: ['REF-Q-002', 'REF-S-002', 'REF-I-001'],
      },
    ],
    editorialNoteAr:
      'توسيع المرحلة الثالثة والأربعين (v43.0.0): رُفع المتن النثري في العربية والإنجليزية فوق 600 كلمة خالصة بإضافة مبحثين حول قواعد التكامل المنضبط وأمثلة الفصل المنهجي، مع حفظ جميع الأقسام والأسئلة والمفاهيم والمراجع الأصلية.',
    editorialNoteEn:
      'Phase 43 (v43.0.0): expanded both Arabic and English prose above 600 pure words with two sections on disciplined complementarity rules and applied boundary cases; preserved all original sections, FAQs, misconceptions, and references.',
  },

  // AR+EN expansion
  'M03.B02.C01.S01.A02': {
    addSections: [
      {
        key: 'cognitive_biases_and_argument_evaluation',
        headingAr: 'التحيزات المعرفية الشائعة ومهارات تقويم الحجة والدليل',
        headingEn: 'Common Cognitive Biases and Skills for Evaluating Claims and Evidence',
        epistemicTag: 'P',
        bodyAr:
          'لا يقتصر التفكير النقدي على كشف المغالطات المنطقية في كلام الآخرين، بل يبدأ بملاحظة التحيزات الذهنية التي تحرف حكم الإنسان نفسه دون أن يشعر. فمن أبرز هذه التحيزات الانحياز التأكيدي الذي يدفع الباحث أو القارئ إلى جمع ما يوافق رأيه المسبق وتجاهل الشواهد المعارضة، وتحيز التوفر الذي يضخم خطر الحوادث المثيرة إعلاميًا على حساب الإحصاءات الدقيقة، ومغالطة الخلط بين الارتباط والسببية عند تفسير الظواهر النفسية والاجتماعية المعقدة. وتُظهر أبحاث علم النفس المعرفي ومناهج البحث أن تقويم أي ادعاء عملي يحتاج إلى أربع خطوات متسلسلة: تحديد الادعاء بدقة قابلة للقياس، وفحص جودة العينة وطريقة جمع البيانات، ومقارنة التفسير المطروح بفرضيات بديلة معقولة، ومراجعة حدود التعميم عبر الثقافات والأعمار المختلفة قبل إطلاق أحكام قاطعة تؤثر في حياة الناس.',
        bodyEn:
          'Critical thinking extends far beyond spotting fallacies in an opponent’s speech; it begins by recognizing mental shortcuts that quietly distort one’s own judgment. Confirmation bias encourages selective gathering of agreeable evidence while sidelining inconvenient data; the availability heuristic inflates vivid, widely publicized events above baseline probabilities; and confusing correlation with causation breeds simplistic explanations for complex psychological and social patterns. Cognitive psychology and research-methods literature show that sound claim evaluation follows a repeatable sequence: defining the claim with measurable clarity, scrutinizing sample quality and measurement tools, testing competing explanations, and checking cross-cultural and developmental limits before turning tentative findings into sweeping verdicts over real human lives.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'critical_thinking_and_scholarly_humility',
        headingAr: 'التواضع المعرفي والتمحيص التراثي في الممارسة اليومية',
        headingEn: 'Intellectual Humility, Verification Discipline, and Daily Practice',
        epistemicTag: 'T',
        bodyAr:
          'يرتبط النقد المنهجي في التراث الإسلامي بمفهوم التثبت والتحري الأخلاقي، كما يوجّه القرآن الكريم إلى التحقق قبل التصديق وبناء الأحكام على علم لا على ظن، وكما يظهر في عناية ابن خلدون بتمحيص الأخبار ومقارنتها بطبائع العمران، وعناية الأصوليين بفرز القواعد الكلية عن الآراء الظنية. أما الخلط بين التفكير النقدي وبين الشك العبثي أو التشكيك الدائم في كل حقيقة، فيفرغ العقل من وظيفته البنائية ويهدم الثقة في العلم والأخلاق معًا. ويترجم التفكير النقدي الراشد في الحياة اليومية إلى قدرة عملية على تعليق الحكم حتى تتوافر القرائن، وتعديل الرأي بشجاعة عند ظهور دليل أقوى، والفصل بين كرامة الشخص وقيمة حجته، وهو ما يصنع وعيًا عامًا أكثر مقاومة للإشاعات الطبية والمعلومات النفسية المضللة.',
        bodyEn:
          'Within Islamic scholarly heritage, critical scrutiny is anchored in moral accountability and careful verification—echoing the Quranic ethic of checking reports before acting, Ibn Khaldun’s examination of historical claims against real social conditions, and classical jurists’ distinction between firm principles and conjectural readings. Confusing critical thinking with cynical disbelief hollows out its constructive purpose and erodes trust in both ethics and science. In daily life, mature critical reasoning shows up as disciplined restraint: suspending judgment until credible evidence arrives, revising conclusions honestly when stronger data appear, and separating a speaker’s human dignity from the strength of an argument. Those habits equip families and communities to resist viral health myths, diagnostic labeling, and misleading psychological advice.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-T-014', 'REF-I-001'],
      },
    ],
    editorialNoteAr:
      'توسيع المرحلة الثالثة والأربعين (v43.0.0): رُفع المتن النثري في العربية والإنجليزية فوق 600 كلمة بإضافة مبحثين عن التحيزات المعرفية والتواضع المعرفي والتمحيص التراثي مع حفظ المحتوى والمراجع الأصلية.',
    editorialNoteEn:
      'Phase 43 (v43.0.0): expanded Arabic and English prose above 600 pure words with two sections covering cognitive biases, claim evaluation, and verification discipline; all original content and references preserved.',
  },

  // AR+EN expansion
  'M04.B04.C01.S01.A01': {
    addSections: [
      {
        key: 'memory_transfer_and_durable_learning',
        headingAr: 'آليات ترسيخ التعلم وانتقال أثره والظروف المعززة للاتقان',
        headingEn: 'Consolidation Mechanisms, Transfer of Learning, and Conditions Supporting Mastery',
        epistemicTag: 'P',
        bodyAr:
          'يكشف علم النفس المعرفي وعلم النفس التربوي أن الفارق بين الحفظ العابر والتعلم العميق يكمن في كيفية معالجة المعلومات وتكرار استرجاعها عبر الزمن. فالمراجعة المتباعدة واسترجاع المعلومة النشط من الذاكرة والربط بين المفهوم الجديد والمعرفة السابقة تنتج آثارًا ذاكرية أكثر ثباتًا بكثير من القراءة المتكررة السلبية في جلسة واحدة. كما تبرز أبحاث انتقال أثر التعلم أهمية فهم المبادئ الكلية والممارسة في سياقات متنوعة حتى يتمكن المتعلم من توظيف المهارة خارج جدران الفصل الدراسي. وتؤكد الأدبيات التربوية أن جودة النوم والانتباه المتدرج وتوافر التغذية الراجعة البناءة وإدارة العبء المعرفي ليست كماليات ثانوية، بل شروط وظيفية مباشرة لتمكين الدماغ من دمج الخبرات الجديدة وتحويلها إلى قدرات مرنة قابلة للاستخدام عند مواجهة مشكلات واقعية.',
        bodyEn:
          'Cognitive and educational psychology clarify that the divide between fleeting memorization and durable learning hinges on depth of processing and spaced retrieval over time. Distributed practice, active recall from memory, and elaborative linking between new ideas and prior knowledge build far stronger retention than passive rereading in a single crammed session. Transfer-of-learning research further shows that learners generalize skills beyond the classroom when they grasp underlying principles and practice across varied, realistic contexts. Equally important, empirical education literature demonstrates that adequate sleep, focused attention, timely corrective feedback, and prudent management of cognitive load are not optional luxuries; they are functional conditions enabling neural consolidation and flexible problem-solving across real-world settings.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-P-013'],
      },
      {
        key: 'lifelong_learning_motivation_and_ethics',
        headingAr: 'الدافعية الذاتية والتعلم مدى الحياة والمسؤولية الأخلاقية للمتعلم',
        headingEn: 'Self-Regulation, Lifelong Learning, and Educational Responsibility',
        epistemicTag: 'T',
        bodyAr:
          'يرتبط التعلم المثمر بقدرة المتعلم على تنظيم دافعيته ووضع أهداف واقعية ومراقبة تقدمه بتواضع ومنهجية، وهو ما يعبر عنه علم النفس الحديث بالتعلم المنظم ذاتيًا. وفي المنظور التربوي الإسلامي والتراثي — كما تتناوله نصوص القرآن في طلب العلم وملاحظات ابن خلدون حول التدرج في التعليم ومراعاة استعداد المتعلم — يُنظر إلى اكتساب المعرفة بوصفه عملية نمائية مستمرة تتكامل فيها الملكة العلمية مع حسن الخلق ومراعاة الكرامة الإنسانية. ومن ثم ترفض البيئات التعليمية الصحية أساليب الإهانة والمقارنة المدمرة والضغط العقابي المفرط؛ لأنها تثير القلق الدفاعي وتضعف الفضول الطبيعي والجرأة على السؤال. وتتحقق الثمرة الحقيقية للتعلم حين يجمع الإنسان بين الفهم الدقيق والنقد المتزن وتسخير معرفته في خدمة مجتمعه بإنصاف وصدق.',
        bodyEn:
          'Lasting growth depends on the learner’s ability to regulate motivation, set realistic goals, and monitor comprehension honestly—processes modern psychology describes as self-regulated learning. Within Islamic heritage and educational reflection—echoed in Quranic encouragement of knowledge and Ibn Khaldun’s observations on gradual instruction suited to developmental readiness—learning is framed as a lifelong cultivation uniting intellectual competence with moral integrity. Healthy learning environments therefore reject humiliation, destructive comparison, and chronic fear-based pressure, because excessive threat impairs attention, suppresses curiosity, and blocks honest questioning. Learning fulfills its highest purpose when rigorous understanding and critical humility serve the common good with fairness, mercy, and practical reliability.',
        citationIds: ['REF-Q-001', 'REF-T-014', 'REF-P-014', 'REF-P-017', 'REF-I-001'],
      },
    ],
    editorialNoteAr:
      'توسيع المرحلة الثالثة والأربعين (v43.0.0): رُفع المتن النثري في العربية والإنجليزية فوق 600 كلمة بإضافة مبحثين حول ترسيخ التعلم وانتقال أثره والتعلم المنظم ذاتيًا، مع حفظ المحتوى والمراجع الأصلية.',
    editorialNoteEn:
      'Phase 43 (v43.0.0): expanded Arabic and English prose above 600 pure words with two sections covering consolidation, transfer of learning, and self-regulated lifelong learning; all original content and references preserved.',
  },
};
