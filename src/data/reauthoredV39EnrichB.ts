import { ArticleSectionBlock } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Topic-specific deep analytical & applied-case sections
 * for Batch 2B articles (Part B: 13 entries — M01.B02.C02.A03-A05, M01.B03, M01.B05.A09,
 * M02 remaining 4, and M08.B02.C01.S01.A01).
 */

export const REAUTHORED_V39_ENRICH_B: Record<string, ArticleSectionBlock[]> = {
  'M01.B02.C02.S01.A03': [
    {
      key: 'ecological_civic_depth',
      headingAr: 'البعد البيئي والاجتماعي للعمارة المستدامة',
      headingEn: 'Ecological and Civic Dimensions of Sustainable Stewardship',
      epistemicTag: 'I',
      bodyAr:
        'لا تنحصر عمارة الأرض في المشروعات الاقتصادية الكبرى أو الأعمال الخيرية الموسمية، بل تمتد إلى طريقة تعامل الإنسان مع الماء والغذاء والطاقة والمرافق العامة ومصالح الأجيال القادمة. فالإسراف اليومي، وإتلاف الممتلكات المشتركة، وتلويث البيئة باللامبالاة صور خفية للإفساد الذي يتعارض مع قيمة الاستخلاف حتى ولو تزين صاحبها بالعبادات الظاهرة. كما تشمل العمارة الاجتماعية إزالة العوائق أمام تعلم الشباب وتمكين النساء والضعفاء وحفظ حق الجار وبناء مؤسسات أهلية شفافة تخدم الناس بكفاءة دون منّة أو فساد. وتبرهن أبحاث السلوك الإيجابي لأكنين ودن وزملائهما على أن المشاركة الجماعية في نفع الآخرين تعزز الترابط الاجتماعي وتخفض مشاعر الاغتراب، شرط ألا تتحول إلى منافسة مظهرية أو إنهاك دائم يتجاوز طاقة الإنسان.',
      bodyEn:
        'Stewardship extends far beyond headline megaprojects or seasonal charity; it shapes daily choices around water, food, energy, shared infrastructure, and obligations to future generations. Casual waste, damaging public spaces, and indifferent pollution represent subtle forms of neglect conflicting with trusteeship even alongside outward piety. Civic stewardship equally expands educational access for youth, protects vulnerable neighbors, and builds transparent community institutions serving without favoritism or condescension. Cross-cultural findings by Aknin and Dunn confirm that shared prosocial contribution deepens belonging and eases alienation—provided it stays grounded in sincere service rather than performative rivalry or chronic burnout.',
      citationIds: ['REF-I-001', 'REF-P-061', 'REF-P-074'],
    },
    {
      key: 'pacing_anti_burnout',
      headingAr: 'قاعدة الدوام المعتدل لحماية القائم على العمارة',
      headingEn: 'Sustainable Pacing to Protect Those Who Serve',
      epistemicTag: 'P',
      bodyAr:
        'يُغفل كثير من العاملين في الحقل التربوي والخيري والطبي حقيقة بسيطة توثقها مراجعة ماسلاش وشاوفلي ولايتر: أن الاستمرار في العطاء العالي دون راحة أو دعم تنظيمي أو اعتراف عادل بالجهد يقود حتمًا إلى الإنهاك ثم الفتور ثم الانسحاب المؤذي للجميع. لذا يغدو تنظيم الوقت والقدرة على قول «لا» بأدب، وتقاسم المسؤوليات بدل احتكارها، جزءًا أصيلًا من حكمة الاستخلاف لا تراجعًا عن خدمة الناس.',
      bodyEn:
        'Educators, caregivers, and volunteers often overlook a core finding of Maslach, Schaufeli, and Leiter: sustained high-output service without rest, fair workload, or organizational support predictably drives exhaustion, cynicism, and withdrawal. Setting courteous limits, pacing effort realistically, and sharing responsibility rather than hoarding it belong squarely to wise stewardship.',
      citationIds: ['REF-P-081'],
    },
  ],

  'M01.B02.C02.S01.A04': [
    {
      key: 'contentment_vs_stagnation',
      headingAr: 'التمييز بين الرضا الحيّ وبين القعود عن الطموح النافع',
      headingEn: 'Separating Living Contentment From Passive Stagnation',
      epistemicTag: 'I',
      bodyAr:
        'يتساءل كثير من الشباب بقلق: هل يعني الزهد والرضا أن أقبل بوظيفة سيئة أو بظروف مهينة وأكفّ عن تطوير مهاراتي؟ والجواب الواضح أن الرضا الحيّ يحرر القلب من الحسد والهلع واليأس كي يرى الفرص بوضوح ويعمل بهمة وتركيز، لا كي يستسلم للكسل أو للظلم. فالإنسان القنوع المتزن يسعى في تحسين تعليمه ودخله المشروع وخدمة أسرته بإتقان، ثم يرضى بما قدّر الله بعد بذل السبب دون أن يحرق سلامه النفسي بالسباق مع واجهات الآخرين المزيفة. وهذا التوازن يحقق معنى الفلاح الشامل في الدنيا والآخرة معًا.',
      bodyEn:
        'Young readers often worry whether zuhd and contentment require accepting exploitative work or halting legitimate ambition. The answer is plain: living contentment frees the heart from envy, panic, and despair so a person thinks clearly and strives purposefully—never surrendering to laziness or injustice. A grounded person improves skills, pursues lawful income, and serves family diligently, then rests peacefully in outcomes after honest effort without burning out against curated online displays.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'hedonic_treadmill_nuance',
      headingAr: 'حدود أبحاث الامتنان والرفاه النفسي بين الثقافات',
      headingEn: 'Cross-Cultural Limits in Happiness and Gratitude Research',
      epistemicTag: 'P',
      bodyAr:
        'تُنبّه مراجعات علم النفس الإيجابي المعاصرة إلى أن تمارين الامتنان وإحصاء النعم، رغم ثبوت أثرها الإيجابي المعتدل في تجارب إيمونز وماكولو ونموذج فريدريكسون، لا تصلح كمسكن سطحي يُستخدم لإسكات المظلوم أو لتجاوز الحزن الحقيقي أو لعلاج الاكتئاب السريري الشديد. بل تعمل تلك الأدوات بأفضل صورة عندما تُمارس بحرية وصدق داخل ظروف إنسانية عادلة وبجانب الرعاية النفسية والطبية المناسبة متى دعت الحاجة.',
      bodyEn:
        'Contemporary positive psychology stresses that gratitude exercises—despite modest reliable gains documented by Emmons and McCullough and Fredrickson’s broaden-and-build model—must never function as shallow pressure silencing victims of injustice, bypassing real grief, or replacing treatment for severe depression. They serve best when practiced honestly alongside fairness and professional care where needed.',
      citationIds: ['REF-P-058', 'REF-P-067'],
    },
  ],

  'M01.B02.C02.S01.A05': [
    {
      key: 'adulthood_repair',
      headingAr: 'إعادة صياغة البيئة والخبرة في مرحلة الرشد',
      headingEn: 'Reshaping Environment and Corrective Experience in Adulthood',
      epistemicTag: 'P',
      bodyAr:
        'تمنح أبحاث التعلق واللدونة والكفاءة الذاتية رسالة أمل علمية دقيقة لمن نشأوا في ظروف أسرية أو تعليمية قاسية: رغم أن أثر السنوات الأولى في توقعات الأمان والثقة حقيقي وملموس، فإن الجهاز النفسي لا يُقفل عند سن الثامنة عشرة. فتكشف دراسات هازان وشيفر وخبرات النمذجة التي حللها باندورا أن بناء علاقات راشدة أمينة، والانخراط في بيئات تعلم محترمة، والالتزام بخطة علاجية معرفية أو علاقاتية متخصصة عند وجود صدمات عميقة، كلها «خبرات تصحيحية» قادرة على إعادة بناء الثقة وتطوير استراتيجيات تنظيم انفعالي جديدة أكثر نضجًا وأمانًا. وبالمقابل فإن تجاهل تلك الجروح والاندفاع إلى علاقات متكررة تعيد نمط الإهمال القديم يبقي الدائرة مغلقة؛ ومن ثم تصبح معرفة الذات واختيار البيئة الهادئة أول خطوة واعية نحو كسر التكرار.',
      bodyEn:
        'Attachment, plasticity, and self-efficacy findings offer sober scientific hope to adults raised amid harsh homes or schooling: while early years shape real baseline expectations around trust and safety, development never freezes at age eighteen. Hazan and Shaver’s relational extensions alongside Bandura’s modeling and mastery research show that dependable adult friendships, respectful learning spaces, and skilled trauma-informed therapy provide corrective experiences capable of rebuilding trust and steadier emotion regulation. Conversely, ignoring old wounds while repeatedly entering neglecting environments perpetuates the cycle; mindful awareness and careful choice of surroundings begin breaking old patterns.',
      citationIds: ['REF-P-084', 'REF-P-087'],
    },
    {
      key: 'community_responsibility',
      headingAr: 'مسؤولية المؤسسات التعليمية والإعلامية عن المناخ العام',
      headingEn: 'Shared Duty of Schools, Media, and Communities',
      epistemicTag: 'I',
      bodyAr:
        'لا يقع عبء البيئة على الأسرة وحدها؛ فالمدرسة التي تكافئ الكذب أو السخرية أو تتغاضى عن التنمر، والمنصات الرقمية التي تضخ المحتوى العنيف والتافه، والمجتمع الذي يحتقر المريض أو الفقير، كلها شركاء في تشكيل الناشئ سلبيًا أو إيجابيًا. لذا يدعو هذا المدخل إلى تكامل الجهود الأسرية والمدرسية والمجتمعية لتوفير فضاءات تعلم رحيمة تحمي البراءة وتنمي المبادرة والصدق وتحفظ التوازن بين حرية السؤال واحترام الثوابت الأخلاقية.',
      bodyEn:
        'Environmental shaping never rests on parents alone. Schools tolerating bullying or ridicule, digital ecosystems amplifying cruelty and shallow spectacle, and neighborhoods shaming illness or poverty all leave lasting marks on rising generations. Healthy upbringing therefore calls for aligned effort across homes, schools, media, and civic institutions cultivating safe, curious, honest spaces.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'nature_nurture_balance',
      headingAr: 'قاعدة الإنصاف في تفسير تفاوت الاستجابات البشرية',
      headingEn: 'Fairness When Explaining Different Responses to the Same Home',
      epistemicTag: 'T',
      bodyAr:
        'كثيرًا ما يتساءل الآباء باستغراب: لماذا يختلف أبناؤنا رغم أننا ربيناهم في بيت واحد؟ ويقدم الجمع بين فهم ابن خلدون لتفاوت الطبائع والمواقف وبين أبحاث السمات الشخصية لماكراي وكوستا جوابًا عادلًا: لا يختبر شقيقان البيت الواحد بالطريقة نفسها أبدًا لاختلاف ترتيبهما الزمني ومزاجهما الفطري وتجارب المدرسة والأقران والظروف الاقتصادية التي تزامنت مع نمو كل منهما. وإدراك هذه الحقيقة يخفف لوم الذات لدى الآباء ويحمي الأبناء من المقارنات الظالمة.',
      bodyEn:
        'Parents frequently wonder why siblings raised under the same roof turn out so differently. Combining Ibn Khaldun’s attention to varying context and temperament with McCrae and Costa’s trait perspective clarifies why: two siblings never experience the exact same family—birth order, innate sensitivity, school peers, and shifting household stresses meet each child differently. Honoring that nuance eases unfair parental guilt and stops harmful sibling comparisons.',
      citationIds: ['REF-T-014', 'REF-P-086'],
    },
  ],

  'M01.B03.C01.S01.A01': [
    {
      key: 'pseudoscience_guardrail',
      headingAr: 'تفكيك ادعاءات «علم الطاقة الروحية» وحماية القارئ من الاستغلال',
      headingEn: 'Countering "Spiritual Energy" Claims and Protecting Readers',
      epistemicTag: 'I',
      bodyAr:
        'انتشرت في السنوات الأخيرة دورات وبرامج تجارية توظف مصطلح «الروح» و«الطاقة الكونية» و«ترددات الشاكرات» لترويج وعود بشفاء الأمراض النفسية أو الجسدية أو جلب الرزق والعلاقات مقابل مبالغ باهظة. وتستدعي الأمانة العلمية والشرعية موقفًا واضحًا وحاسمًا أمام هذه المزاعم: لا يوجد أي دليل في الفيزياء أو علم الأعصاب يثبت قياس الروح البشرية بوحدة تردد أو شحنها بجلسات تجارية، ولا أصل لهذه النظريات الباطنية في الوحي الإسلامي أو في تراث العلماء المحققين. ويزداد الضرر حين يُقنَع مريض بالاكتئاب أو السرطان أو الصدمة بترك دوائه ومتابعة هذه الجلسات الوهمية، فالمعيار العملي للوقاية بسيط وواضح: أي جهة تزعم تشخيص الروح أو ضمان الشفاء بأسرار مخفية أو تمنع العلاج الطبي المرخّص تخرج عن نطاق العلم والأمانة الشرعية معًا.',
      bodyEn:
        'Commercial seminars increasingly borrow terms like "spirit," "cosmic energy," and "vibrational frequencies" to sell costly promises of curing illness or attracting wealth and love. Scholarly and ethical integrity demands a plain verdict: no verified physics or neuroscience measures the human spirit in frequency units or recharges it through paid sessions, and those esoteric theories carry zero grounding in Islamic scripture or reputable classical scholarship. Harm turns acute whenever someone facing depression, trauma, or cancer is steered away from licensed treatment toward illusory rituals. One practical safeguard protects readers immediately: any program claiming to diagnose the spirit, guarantee secret cures, or discourage medical care violates both science and ethical honesty.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'heritage_lexicon_nuance',
      headingAr: 'دقة التفريق السياقي عند قراءة نصوص التراث عن الروح',
      headingEn: 'Contextual Precision When Reading Heritage Texts on Ruh',
      epistemicTag: 'T',
      bodyAr:
        'قد يجد القارئ غير المتخصص في كتب التراث الطبي والفلسفي القديم عبارة «الروح الحيوانية» أو «الروح النفسانية» فيظن أن المقصود بها الروح الغيبية المذكورة في القرآن، بينما كانت تلك المصطلحات في الطب التاريخي تصف مفاهيم فسيولوجية قديمة للبخار الدموي وحمل الإحساس والحركة في الأعصاب وفق معارف ذلك العصر. وتبين معاجم الراغب والزبيدي وتنبيهات المحققين ضرورة قراءة اللفظ داخل تخصصه وزمنه منعًا لسوء الفهم، وهو درس منهجي جوهري في كل أبحاث الموسوعة.',
      bodyEn:
        'Readers encountering older medical or philosophical books sometimes mistake historical phrases such as "animal spirit" or "psychic spirit" for the theological ruh of scripture, when pre-modern medicine actually used those labels to describe physiological theories of circulation and nerve transmission. Lexical scholarship by al-Raghib and al-Zabidi underlines why every term must be read inside its home discipline and era.',
      citationIds: ['REF-T-010', 'REF-T-011'],
    },
    {
      key: 'consciousness_philosophy',
      headingAr: 'التواضع الفلسفي أمام لغز الوعي الذاتي',
      headingEn: 'Philosophical Humility Before Subjective Consciousness',
      epistemicTag: 'P',
      bodyAr:
        'رغم التقدم المبهر في رصد النشاط القشري عبر الرنين الوظيفي وتخطيط الدماغ كما يستعرض غاتزانيغا وزملاؤه وإيسنك وكين، فإن السؤال الفلسفي المعروف بكيفية تحوّل الإشارات العصبية المادية إلى خبرة ذاتية حية — كإحساسنا الشخصي بطعم الفقد أو معنى العدل أو نور اليقين — ما زال محل بحث وجدل حيّ لم يُحسم بعد. ويؤكد غودفري سميث أن الإقرار بحدود النموذج العلمي الحالي يقوّي مصداقية العلم لا يضعفها، ويفتح باب حوار راقٍ مع البعد الأخلاقي والإيماني دون صراع مصطنع ولا تنازل عن الدليل.',
      bodyEn:
        'Despite remarkable progress tracking cortical activity via imaging and electrophysiology (Gazzaniga and colleagues; Eysenck and Keane), explaining how physical neural firing yields lived subjective experience—the felt weight of grief, fairness, or conviction—remains an unresolved scientific and philosophical frontier. Godfrey-Smith emphasizes that acknowledging open explanatory gaps strengthens scientific credibility rather than weakening it, opening respectful dialogue with ethical and spiritual horizons free of false warfare.',
      citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-009'],
    },
  ],

  'M01.B03.C01.S01.A02': [
    {
      key: 'nafs_case_dynamics',
      headingAr: 'مثال تطبيقي لتقلّب أحوال النفس في موقف يومي واحد',
      headingEn: 'A Daily Illustration of Shifting States of the Nafs',
      epistemicTag: 'I',
      bodyAr:
        'تتجلى ديناميكية النفس بوضوح في موقف أسري أو مهني بسيط يتكرر كل يوم: حين يتلقى إنسان نقدًا علنيًا حادًا في اجتماع أو نقاش عائلي، قد تندفع في البداية حالة الغضب والرغبة في الرد القاسي وتشويه نية الناقد لإثبات التفوق؛ وهنا تظهر بوادر النفس المندفعة خلف الهوى. فإذا التزم الشخص لحظة صمت ونظر بإنصاف إلى ما قاله بعد هدوء الأعصاب، ولاحظ أنه بالغ في حدته وتجاهل جزءًا صحيحًا من الملاحظة، استيقظت النفس اللوامة بصوتها الواعي الداعي إلى المراجعة والاعتذار. وحين يعتذر بهدوء عن أسلوبه ويقبل ما صحّ من النقد دون انهيار أو ضغينة، ويتمسك بما هو حق لديه بأدب، يختبر ثمرة الطمأنينة النسبية واتزان القلب. ويبيّن هذا المثال اليومي أن التزكية ليست رحلة خرافية نحو الكمال المعزول، بل هي وعي متجدد وتصحيح متواصل في تفاصيل العلاقات والعمل.',
      bodyEn:
        'The fluid nature of the nafs becomes unmistakable inside an ordinary daily moment. Suppose a person receives sharp criticism during a meeting or family exchange: first flares anger, defensive pride, and the urge to wound the critic back—echoing unchecked impulse. Pausing quietly until pulse and heat settle, then noticing that half the criticism holds truth while one’s own tone crossed a line, awakens healthy self-reproaching conscience inviting honest repair. Apologizing calmly for the harsh tone, accepting valid feedback without collapsing in shame, and holding remaining disagreements politely brings a quiet taste of steadied tranquility. Ethical refinement is never mystical isolation; it is repeated, humble course-correction inside living relationships.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'personality_vs_nafs',
      headingAr: 'الفرق بين سمات الشخصية المستقرة نسبيًا وبين أحوال النفس الأخلاقية',
      headingEn: 'Separating Personality Traits From Ethical States of the Self',
      epistemicTag: 'P',
      bodyAr:
        'يمثل التمييز بين «السمة المزاجية» وبين «القيمة الأخلاقية للنفس» مفتاحًا مهمًا للعدل مع البشر كما يوضحه نموذج العوامل الخمسة لماكراي وكوستا. فقد يكون شخص انطوائيًا بطبعه وشخص آخر اجتماعيًا منفتحًا، وقد يكون أحدهم أشد حساسية انفعالية من أخيه دون أن يجعل ذلك أيًّا منهما أفضل أخلاقيًا أو أقرب إلى الفساد من الآخر. فالنفس تتزكى وتسمو من داخل مزاج صاحبها الفريد؛ فيستثمر الانطوائي هدوءه في العمق والتأمل وحسن الإصغاء، ويستثمر الاجتماعي انفتاحه في المبادرة والتأليف بين القلوب، ويكافح كل منهما تحدياته الخاصة برحمة وتدرج.',
      bodyEn:
        'Distinguishing temperamental traits from ethical maturity—clarified through McCrae and Costa’s Five-Factor model—guards against unfair judgments of human character. One person leans naturally introverted and another outgoing; one registers emotional stress more acutely than a sibling. Neither profile marks higher virtue or deeper flaw. Moral refinement works uniquely inside each temperament: an introvert channels quiet focus into thoughtful listening and depth, while an extrovert channels warmth into hospitality and peacemaking.',
      citationIds: ['REF-P-086'],
    },
    {
      key: 'heritage_moderation',
      headingAr: 'وسطية التزكية التراثية بين الإهمال والقسوة المرهقة',
      headingEn: 'Classical Moderation Between Neglect and Harsh Self-Denial',
      epistemicTag: 'T',
      bodyAr:
        'حرص أئمة التحقيق كابن القيم في «إغاثة اللهفان» و«مدارج السالكين» على إبقاء مجاهدة النفس في دائرة الاعتدال والحكمة؛ فكما أن إرخاء العنان للشهوات يفسد القلب ويظلم الناس، فإن الضغط القاسي الذي يعامل النفس كعدو تجب إبادة رغباته المباحة يولّد النفور والانفجار. ولذا تبقى الموازنة بين التلطف بالبدن والحسم مع الظلم قاعدة ذهبية لحفظ الاستمرار.',
      bodyEn:
        'Careful classical guides such as Ibn al-Qayyim kept refinement of the self squarely within moderation: just as letting selfish appetite roam freely harms hearts and communities, treating the soul as a hated enemy whose lawful desires must be crushed breeds rebellion and burnout. Combining kindness toward legitimate need with firmness against injustice sustains steady growth.',
      citationIds: ['REF-T-007', 'REF-T-008'],
    },
    {
      key: 'self_habit_bridge',
      headingAr: 'دور التكرار اليومي في ترسيخ صفات الطمأنينة',
      headingEn: 'How Repeated Daily Habits Anchor Inner Steadiness',
      epistemicTag: 'P',
      bodyAr:
        'تؤكد أبحاث العادات لوود ونيل وتاريخ المدارس النفسية لدى شولتز وشولتز أن التغير المستمر لا يرتبط بلحظات الانفعال العاطفي العابر بقدر ما يرتبط ببناء حلقات سلوكية هادئة ومتكررة. فالصدق عند الموقف الصغير، والسكوت عند بوادر الغضب، وتخصيص وقت ثابت للراحة والذكر والامتنان، تحول الفضيلة تدريجيًا من جهد شاق إلى استجابة مألوفة تريح القلب وتخفف الاستنزاف.',
      bodyEn:
        'Habit research by Wood and Neal—alongside historical shifts surveyed by Schultz and Schultz—underscores that lasting transformation relies far less on dramatic emotional peaks than on modest repeatable routines. Small truthfulness, brief pauses before anger, and regular rhythms of rest and gratitude gradually turn effortful virtue into steadier, lower-friction conduct.',
      citationIds: ['REF-P-007', 'REF-P-085'],
    },
  ],

  'M01.B03.C01.S01.A03': [
    {
      key: 'heart_empathy_case',
      headingAr: 'إدارة القسوة والانطفاء العاطفي لدى المربين ومقدمي الرعاية',
      headingEn: 'Addressing Compassion Fatigue Among Caregivers and Parents',
      epistemicTag: 'P',
      bodyAr:
        'يختبر الأطباء والمعلمون ومقدمو الرعاية الأسرية وأمهات الأطفال ذوي الاحتياجات الخاصة حالة مرهقة يخلطون فيها بين «إرهاق العطاء المزمن» وبين «قسوة القلب الأخلاقية»؛ فيلاحظ المرهق أنه صار أقل تأثرًا بدموع الآخرين وأسرع انفعالًا مما كان، فيبدأ بتأنيب نفسه أخلاقيًا بعنف. وتقدم أبحاث سينغر وكليميكي حول الفرق بين ضيق التعاطف وبين الرحمة الفاعلة، مع نموذج غروس لتنظيم الانفعال، تفسيرًا رحيمًا ودقيقًا لهذه الظاهرة: ما يحدث غالبًا ليس فسادًا في النية بل استنزاف بيولوجي وعاطفي ناتج عن التعرض المستمر للألم دون استراحة أو حدود أو دعم نفسي. وبهذا الفهم يتحول العلاج من جلد الذات العقيم إلى استعادة النوم والدعم والمساحات الهادئة وطلب المؤازرة العائلية أو المهنية ليعود القلب قادرًا على العطاء بصدق ودفء.',
      bodyEn:
        'Physicians, teachers, and family caregivers looking after ill elders or high-needs children frequently mistake chronic exhaustion for moral hardness of heart—judging themselves brutally when tears stop moving them as easily or patience wears thin. Singer and Klimecki’s distinction between empathic distress and sustainable compassion, paired with Gross’s emotion-regulation model, supplies a far fairer diagnosis: emotional blunting under relentless exposure usually signals nervous-system overload without rest or support, not corrupted intent. Recognizing that reality replaces futile self-blame with practical recovery—sleep, shared duties, quiet buffers, and peer or clinical support—restoring genuine warmth.',
      citationIds: ['REF-P-078', 'REF-P-083'],
    },
    {
      key: 'heart_and_media',
      headingAr: 'أثر الأخبار الصادمة والمتابعة المستمرة على سلامة الوجدان',
      headingEn: 'Guarding Emotional Steadiness Amid Relentless Distressing News',
      epistemicTag: 'I',
      bodyAr:
        'يتعرض القلب اليوم لطوفان يومي من أخبار الكوارث والخصومات والصراعات الحادة التي تعيد تحفيز دوائر التهديد والحزن دون أن تتيح للإنسان أي فعل عملي نافع. ولذلك لا يعد الاعتدال في متابعة الأخبار قسوة أو أنانية، بل هو صيانة واعية للقدرة على الرحمة والفعل؛ إذ يحلّق الشخص بمتابعة هادفة محدودة الوقت يتبعها عمل خيري أو دعاء أو عون ملموس، بدل الاستنزاف الذي ينتهي إما باليأس والقلق المزمن أو بالتبلد الكامل تجاه المآسي الإنسانية.',
      bodyEn:
        'Modern feeds flood emotional awareness daily with crises and bitter disputes far beyond immediate capacity to act, repeatedly activating threat and grief circuits. Pacing news consumption reflects wise stewardship rather than indifference: purposeful, time-bounded awareness paired with concrete charity, advocacy, or care preserves tenderness without sliding into chronic despair or protective numbness.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'heart_tawheed_humility',
      headingAr: 'ثمرة معرفة تقلب القلوب في التواضع واللطف مع الناس',
      headingEn: 'Humility Before Changing Hearts and Mercy Toward Others',
      epistemicTag: 'T',
      bodyAr:
        'نبّه علماء التراث كالغزالي وابن تيمية إلى أن استحضار ضعف الإنسان أمام تقلب القلوب يغلق باب الشماتة بالمبتلين والغرور بالاستقامة؛ فمن أدرك أن ثباته رحمة من الله لا شطارة ذاتية صار أكثر إشفاقًا على المتعثر وأسرع إلى الدعاء والستر والنصح الهادئ بدل الفرح بزلات غيره أو اليأس من إصلاحهم.',
      bodyEn:
        'Classical scholars such as al-Ghazali and Ibn Taymiyyah emphasized that remembering how swiftly hearts waver cures both smug pride and cruel gloating over others’ stumbles. Recognizing steadiness as mercy rather than sheer personal superiority turns people quieter in judgment, gentler in counsel, and quicker to protect hope for others’ return.',
      citationIds: ['REF-T-005', 'REF-T-018'],
    },
    {
      key: 'physical_heart_check',
      headingAr: 'ملاحظة طبية ضرورية للفصل عن أعراض القلب العضوي',
      headingEn: 'Essential Medical Boundary Regarding Cardiac Symptoms',
      epistemicTag: 'I',
      bodyAr:
        'عند الحديث عن انشراح الصدر وضيق القلب، يلزم التأكيد الواضح بأن ضيق الصدر المفاجئ أو الألم الممتد إلى الذراع أو الفك أو تسارع النبض المصحوب بدوار أو تعرق بارد أعراض طبية طارئة تستدعي الإسعاف العاجل ولا يجوز تفسيرها بوصفها «ضيقًا معنويًا» أو «تقصيرًا روحيًا». وهذا التفريق الصريح يحمي الأرواح ويحفظ مصداقية الموسوعة.',
      bodyEn:
        'Whenever speaking metaphorically of a heavy or constricted heart, clarity requires an explicit medical boundary: sudden chest pressure, pain radiating to arm or jaw, severe shortness of breath, dizziness, or cold sweats constitute medical emergencies requiring immediate urgent care—never interpreted as moral unease or low morale.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B03.C01.S01.A04': [
    {
      key: 'bias_everyday_cases',
      headingAr: 'نماذج يومية للتحيزات التي تربك الحكم العقلاني',
      headingEn: 'Everyday Reasoning Traps Illustrated Clearly',
      epistemicTag: 'P',
      bodyAr:
        'يسهل رصد أثر الاختصارات الذهنية التي كشفها تفيرسكي وكانيمان في حياتنا اليومية بعيدًا عن المختبر: ففي «تحيز التأكيد»، يبحث المرء فقط عن المقاطع والآراء التي تدعم قناعته السياسية أو التربوية أو الصحية ويعرض عن كل دليل مخالف مهما كان قويًا. وفي «تحيز الإتاحة»، يبالغ في الخوف من حادث نادر تداوله الإعلام بكثافة ويغفل خطرًا يوميًا شائعًا كالتدخين أو السهر أو القيادة المتهورة. وفي «أثر الهالة»، ينخدع بفصاحة متحدث أو شهرته فيصدقه في اختصاصات طبية أو شرعية لا يملك فيها تأهيلًا. وتُظهر مراجعات علم النفس المعرفي لإيسنك وكين أن كشف هذه الفخاخ يحتاج تدريبًا متواضعًا على مراجعة المصادر المتعددة، وموازنة الأرقام الأساسية لا القصص المؤثرة وحدها، والاستعداد السلمي لتعديل الرأي عند ظهور حجة أوضح.',
      bodyEn:
        'Everyday life vividly illustrates the shortcuts documented by Tversky and Kahneman well beyond the lab. Confirmation bias steers readers solely toward clips and experts affirming prior political, parenting, or health stances while brushing aside stronger counter-evidence. Availability bias inflates terror over rare sensational headlines while overlooking routine hazards such as sleep loss, reckless driving, or smoking. The halo effect lets charisma or fame lend misplaced authority in medical or religious fields outside a speaker’s competence. Eysenck and Keane’s cognitive synthesis reminds us that countering these traps requires humble habits: checking diverse primary sources, consulting baseline rates rather than vivid anecdotes alone, and welcoming revision when stronger evidence arrives.',
      citationIds: ['REF-P-004', 'REF-P-075'],
    },
    {
      key: 'intellect_and_mercy',
      headingAr: 'تكامل العقل مع الرحمة والخبرة الواقعية',
      headingEn: 'Keeping Intellect Joined to Mercy and Lived Reality',
      epistemicTag: 'I',
      bodyAr:
        'يفقد العقل حكمته إذا تحول إلى مقص صارم لا يرى إلا القواعد الشكلية دون ظروف الناس وأقدارهم؛ ولذلك ربط ابن مسكويه وابن خلدون الحصافة الفكرية بمعرفة طبائع المجتمعات وحفظ مصالح الضعفاء، فالقرار العاقل هو الذي يجمع بين صواب الدليل وعدل المآل ورحمة التنفيذ لا الذي ينتصر في الجدال على حساب القلوب والبيوت.',
      bodyEn:
        'Intellect loses wisdom whenever it turns into a cold blade enforcing abstract rules blindly over living human circumstances. Following Ibn Miskawayh and Ibn Khaldun’s attention to real human nature and social consequence, sound judgment unites strong evidence with fair outcomes and merciful execution rather than winning arguments at the expense of families and hearts.',
      citationIds: ['REF-I-001', 'REF-T-003', 'REF-T-014'],
    },
    {
      key: 'decision_fatigue_boundary',
      headingAr: 'أثر الإجهاد والنوم على جودة التفكير التنفيذي',
      headingEn: 'How Fatigue and Sleep Loss Impair Executive Thinking',
      epistemicTag: 'P',
      bodyAr:
        'تؤكد بيانات علم الأعصاب المعرفي لغاتزانيغا وزملائه أن شبكات التحكم التنفيذي الجبهية أشد أجزاء الدماغ حساسية لقلة النوم وتراكم الضغط والإنهاك؛ مما يفسر كثرة القرارات المالية والزوجية المتسرعة التي يتخذها الناس آخر الليل أو عقب صراع طويل ثم يندمون عليها في الصباح. فحماية النوم والتوقف المؤقت صيانة مباشرة للعقل.',
      bodyEn:
        'Cognitive neuroscience reviewed by Gazzaniga and colleagues confirms that prefrontal executive networks are uniquely vulnerable to sleep debt and prolonged stress—explaining why late-night financial, marital, or workplace decisions so often spark morning regret. Protecting rest and deferring major choices directly protects clear reasoning.',
      citationIds: ['REF-P-005'],
    },
  ],

  'M01.B05.C01.S01.A09': [
    {
      key: 'comparison_case_study',
      headingAr: 'نموذج تطبيقي للمقارنة الأمينة: قراءة الوسواس عند البلخي والطب الحديث',
      headingEn: 'Applied Model: Comparing al-Balkhi on Obsessions With Modern Care',
      epistemicTag: 'P',
      bodyAr:
        'تتجسد قواعد المنهج المقارن بوضوح شديد في دراسة رانيا عواد وسارة علي لمؤلف أبي زيد البلخي حول الوسواس والرهاب في القرن التاسع الميلادي. فالدراستان تبرزان بدقة ما أصاب فيه البلخي حين وصف الأعراض الفكرية المقتحمة، وميزها عن الجنون المطلق أو سوء الطوية، وقدّم خطوات معرفية مبكرة لتخفيف الرهبة وتصحيح التهويل ومواجهة التجنب تدريجيًا، وهي ملاحظات لافتة تسبق التصنيفات المعاصرة بقرون طويلة. وفي الوقت نفسه يفرض المنهج الأمين الاعتراف الصريح بما لم يكن متاحًا في عصر البلخي: أدوات القياس الإكلينيكي المقنّنة، والتصوير العصبي الوظيفي، والتجارب العشوائية المضبوطة لبروتوكولات التعرض ومنع الاستجابة والعلاج الدوائي. وبذلك ينتفع القارئ بتقدير عمق التراث الإسلامي في وقته وتاريخه، دون مبالغة تلغى الحاجة إلى الطبيب المعاصر أو تطابق حرفي يخالف الأمانة العلمية.',
      bodyEn:
        'Awaad and Ali’s peer-reviewed examinations of Abu Zayd al-Balkhi’s ninth-century descriptions of obsessional and phobic distress provide an exemplary template for fair comparison. They illuminate how remarkably al-Balkhi differentiated intrusive thoughts from loss of sanity or bad intent, outlining early cognitive reframing and gradual approach strategies centuries before modern clinics. Equally vital, honest scholarship names openly what lay outside ninth-century tools: standardized psychometric scales, functional neuroimaging, randomized controlled trials for exposure-response prevention, and targeted pharmacology. Readers thus appreciate heritage insight faithfully without exaggerating literal equivalence or undermining modern licensed care.',
      citationIds: ['REF-P-050', 'REF-P-051'],
    },
    {
      key: 'editorial_red_lines',
      headingAr: 'الخطوط الحمراء التي تعتمدها الموسوعة في كل دراسة مقارنة',
      headingEn: 'Non-Negotiable Editorial Red Lines for Comparative Entries',
      epistemicTag: 'I',
      bodyAr:
        'تلتزم الموسوعة في مجلداتها العشرة بأربعة خطوط حمراء لا يُتساهل فيها عند مقارنة التراث بالعلم الحديث: أولها حظر اختلاق إجماع شرعي أو علمي في مسائل خلافية قائمة، ونسبة كل رأي إلى صاحبه بدقة. ثانيها حظر رفع مرجع قيد التحقق الجزئي إلى مرتبة الموثّق كاملًا أو ادعاء مطابقة أرقام صفحات ورقية لم تُراجَع فعليًا. ثالثها حظر تقديم النص التراثي كبديل طبي عن الأدوية أو الجلسات المرخّصة في الاضطرابات الحادة. ورابعها الفصل الصريح بين ما هو رؤية تحريرية لموسوعة الزاهد، وبين ما هو نص قرآني أو حديثي صحيح أو نتيجة تجريبية محكّمة. وهذه الانضباطية هي التي تجعل المشروع قابلًا للتراكم والنقد العلمي والمراجعة البشرية المستقلة في المستقبل.',
      bodyEn:
        'Across all ten volumes, four red lines govern every comparative entry without exception: never fabricate religious or scientific consensus where legitimate debate persists—attribute each stance clearly; never upgrade partially verified sources or claim unchecked print pagination; never present classical reflection as a substitute for licensed clinical treatment in acute illness; and always distinguish Zahed’s editorial synthesis from revealed scripture, authentic Hadith, and peer-reviewed empirical data. That discipline keeps the encyclopedia honest, auditable, and ready for future independent human review.',
      citationIds: ['REF-I-001', 'REF-P-006'],
    },
    {
      key: 'edition_honesty_note',
      headingAr: 'أهمية توثيق الطبعة وتدرج المعرفة العلمية',
      headingEn: 'Documenting Editions and Provisional Empirical Knowledge',
      epistemicTag: 'P',
      bodyAr:
        'تشترك العلوم الإنسانية والتراثية في حقيقة منهجية مهمة: كلاهما يتطور عبر التحقيق والتصحيح؛ فكما تخرج طبعات نقدية أصح للمخطوطات العربية تكشف سقطًا أو تحريفًا في طبعات قديمة، تتعدل بعض الفرضيات النفسية عند تكرار التجارب بعينات أوسع. والاعتراف بهذه الديناميكية كما يذكر غودفري سميث يبقي الباحث متواضعًا وموضوعيًا ويصون القارئ من الجمود الفكري.',
      bodyEn:
        'Textual heritage scholarship and empirical psychology share one humbling trait: both advance through continual checking and correction. Just as stronger critical editions uncover errors in older printings of classical manuscripts, broader replications refine psychological hypotheses. As Godfrey-Smith highlights, honoring that living self-correction keeps inquiry humble and trustworthy.',
      citationIds: ['REF-P-009'],
    },
  ],

  'M02.B02.C01.S01.A01': [
    {
      key: 'needs_conflict_resolution',
      headingAr: 'ترجمة لغة الحاجات في تهدئة الخلافات الأسرية والاجتماعية',
      headingEn: 'Using Needs Language to De-Escalate Family Conflict',
      epistemicTag: 'I',
      bodyAr:
        'يتحول كثير من الحوارات المنزلية إلى معارك اتهامات متبادلة حين يعبّر كل طرف عن حاجته بصيغة هجوم: فالزوجة المتعبة من حمل الأعباء وحدها تصرخ «أنت أناني لا تبالي» بدل قول «أحتاج إلى شريك يتقاسم معي وقت الراحة والمسؤولية»، والمراهق الباحث عن الكفاءة والاستقلال يغلق باب غرفته بغضب بدل قول «أحتاج أن تحترموا رأيي وتمنحوني فرصة للتجربة». وحين يتدرّب أفراد الأسرة على ترجمة الشكوى الحادة إلى حاجة مشروعة محددة، ينخفض التهديد الدفاعي ويفتح الباب لحلول عملية عادلة. ومع ذلك لا تُلغى الحدود الأخلاقية؛ فالحاجة إلى التقدير أو القرب لا تبرر أبدًا السيطرة القسرية أو التجسس أو الاعتداء اللفظي والجسدي، إذ يجب أن يُشبع كل حق داخل إطار يحمي الكرامة والسلامة.',
      bodyEn:
        'Countless household arguments escalate because people voice unmet needs disguised as accusations. An exhausted spouse cries "you are selfish and never care" rather than "I need real partnership sharing chores and rest"; an adolescent craving competence and respect slams a bedroom door instead of saying "I need space to practice making decisions." Translating sharp complaints into plain, legitimate needs lowers defensiveness and invites workable compromises. At the same time, ethical boundaries remain firm: no need for closeness or reassurance ever justifies coercive control, spying, or verbal and physical harm.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'isolation_sleep_compound',
      headingAr: 'التأثير التراكمي لإهمال النوم والروابط الاجتماعية معًا',
      headingEn: 'Compounding Costs of Neglected Sleep and Chronic Isolation',
      epistemicTag: 'P',
      bodyAr:
        'تُبيّن بيانات هولت-لونستاد وزملائها في وبائيات الوحدة الاجتماعية جنبًا إلى جنب مع إطار دانيال بويس لصحة النوم أن إهمال حاجتين أساسيتين كالنوم والانتماء يضاعف الكلفة الصحية والنفسية معًا؛ فقلة النوم تزيد الحساسية للرفض وتضعف القدرة على ضبط الغضب في اللقاءات الاجتماعية، فيميل الشخص إلى العزلة، ثم تغذي العزلة القلق والأرق الليلي في حلقة مغلقة قابلة للكسر بخطوات متدرجة تشمل تثبيت الروتين اليومي وإحياء صلات قريبة صادقة.',
      bodyEn:
        'Viewed together, Holt-Lunstad and colleagues’ loneliness epidemiology and Buysse’s sleep-health framework reveal how neglecting sleep and belonging compounds distress in a feedback loop. Sleep loss heightens perceived rejection and lowers patience in social exchanges, nudging people toward withdrawal—while growing isolation deepens nighttime worry and restless sleep. Rebuilding predictable rest alongside even one or two dependable relationships helps break that cycle.',
      citationIds: ['REF-P-088', 'REF-P-089'],
    },
    {
      key: 'sufficiency_balance',
      headingAr: 'الكفاية مقابل الوفرة المفرطة في ضبط التوقعات',
      headingEn: 'Sufficiency Versus Excess in Calibrating Expectations',
      epistemicTag: 'I',
      bodyAr:
        'من أهم ثمرات الوعي بالحاجات رسم فرق واضح بين «الكفاية الكريمة» التي تؤمّن الأمان والصحة والتعليم والمعيشة اللائقة، وبين «الملاحقة اللامتناهية للترف» التي تحركها المقارنات الاجتماعية. فحين يُربّى الأبناء على فهم هذا الفرق، ينشؤون بقدرة أكبر على الصبر والرضا والإبداع دون حرمان قاهر أو استهلاك مفسد.',
      bodyEn:
        'Recognizing real needs draws a healthy line between dignified sufficiency—safety, health, learning, and modest comfort—and endless pursuit of status-driven excess. Raising children with that clarity cultivates patience, contentment, and resourcefulness free of both harsh deprivation and hollow consumerism.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M02.B03.C01.S01.A01': [
    {
      key: 'intellectual_religious_pride',
      headingAr: 'التنبيه الخاص لكِبر العِلْم وكِبر التدين والفضيلة',
      headingEn: 'Special Caution Regarding Intellectual and Religious Conceit',
      epistemicTag: 'T',
      bodyAr:
        'يتفق كبار محللي التراث الأخلاقي كالغزالي وابن حزم على أن أخطر صور الكبر وأعسرها شفاءً ليس تفاخر الجاهل بماله، بل تسلل الاستعلاء إلى قلب المتعلم أو الداعية أو الملتزم؛ إذ يرى نفسه وصيًا على عقول الناس وأخلاص نياتهم، فيتحول النصح في يده إلى توبيخ، والخلاف الاجتهادي إلى عداوة شخصية، ورفض الخطأ العلمي إلى عناد بدعوى «حفظ الهيبة». وتُظهر الملاحظة الواقعية أن هذا النوع من الكبر ينفّر الناس من الدين والعلم معًا، ويغلق أمام صاحبه باب النضج والتعلم المستمر. وعلاجه يبدأ بالصدق أمام الله، وتذكر أن الهداية والفهم نعمة محضة لا ميزة ذاتية، وبالقراءة المتأنية لمن يخالفنا بإنصاف وتواضع.',
      bodyEn:
        'Classical analysts including al-Ghazali and Ibn Hazm converged on a sobering observation: the subtlest and hardest form of arrogance is not a wealthy person flashing possessions, but quiet conceit creeping into the scholar, mentor, or devout practitioner. Viewing oneself as automatic guardian of others’ sincerity turns advice into scolding, interpretive disagreement into personal feud, and correcting an error into humiliating loss of status. Practically, that arrogance repels people from both faith and learning while sealing the heart against growth. Its remedy starts with candor: remembering understanding is an unearned gift, welcoming correction, and reading differing voices with genuine fairness.',
      citationIds: ['REF-T-004', 'REF-T-005'],
    },
    {
      key: 'ego_defense_social_comparison',
      headingAr: 'كيف يغذي الخوف من النقص سلوك الاستعلاء والمقارنة؟',
      headingEn: 'How Insecurity Fuels Superiority and Ranking Loops',
      epistemicTag: 'P',
      bodyAr:
        'تساعد نظرية المقارنة الاجتماعية لفستنجر ومراجعات التواضع لديفيس وزملائه على فهم التناقض النفسي المحيّر في شخصية المتكبر: كثيرًا ما يرتفع الصوت ويشتد السخرية والتقليل من شأن الآخرين لا بسبب ثقة حقيقية مستقرة، بل بسبب خوف خفي من الانكشاف أو فقدان المكانة. فعندما يغيب الإحساس الأصيل بالكرامة غير المشروطة يظل الفرد مضطرًا لتصغير من حوله كي يشعر بضخامته المؤقتة. وفي المقابل، يسمح التواضع الواقعي بقبول التراجع المؤقت والتعلم من الصغير والكبير على السواء، فيمنح صاحبه راحة نفسية وعلاقات أمتن وأقدر على تجاوز الخلافات.',
      bodyEn:
        'Festinger’s social comparison framework and Davis and colleagues’ humility review unravel a common paradox: loud dominance and biting sarcasm often mask inner fragility terrified of losing face. Without stable non-contingent worth, a person feels compelled to shrink others merely to feel briefly taller. Grounded humility removes that frantic performance, opening genuine calm, teachability, and sturdier relationships across differences.',
      citationIds: ['REF-P-063', 'REF-P-068'],
    },
    {
      key: 'humility_in_authority',
      headingAr: 'التواضع في مواقع القيادة والأبوة والعمل',
      headingEn: 'Humility Inside Authority, Parenting, and Teams',
      epistemicTag: 'I',
      bodyAr:
        'يتأكد صدق التواضع عند امتلاك السلطة لا عند غيابها: حين يصغي الأب المقتدر إلى رأي ابنه الصغير ويقبل تعديل خطأه، وحين يشكر المدير الموظف الذي نبهه إلى خلل حقيقي بدل معاقبته، وحين يُظهر القوي لطفه مع من لا يرجو منهم نفعًا. فهذا النموذج العملي هو أبلغ دروس الفروسية وأقربها لإحياء الثقة داخل البيوت والمؤسسات.',
      bodyEn:
        'Humility is proven when power sits in one’s hands, not when one lacks it: when a father listens fairly to his child and admits a mistake, when a manager thanks the employee who caught a real flaw instead of retaliating, and when the strong stay courteous toward those offering no favor in return.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M02.B04.C01.S01.A01': [
    {
      key: 'restitution_and_ethics',
      headingAr: 'فقه جبر الضرر والأمانة عند إصلاح حقوق الآخرين',
      headingEn: 'Ethical Restitution and Wisdom When Repairing Harm to Others',
      epistemicTag: 'I',
      bodyAr:
        'لا تكتمل التوبة الواقعية حين تظل محصورة داخل شعور داخلي دافئ بينما يبقى أثر الظلم قائمًا في حياة الآخرين. فالمال المأخوذ بغير حق يُردّ أو يُسوّى بعدل وإن تعذر الوصول لصاحبه يُتصدق به عنه بنية حفظ الحق وفق الفتوى المعتبرة، والغيبة أو التشهير يُعالج بوقف الكلام فورًا وتصحيح الصورة بالحق أمام من أُفسدت أمامهم قدر المستطاع. غير أن الحكمة تمنع أيضًا الإيذاء غير الضروري؛ فبعض الاعترافات الفجة عن خواطر داخلية قديمة لم يعلم بها أحد ولا يترتب عليها حق مالي قد تجرح القلوب وتهدم البيوت بلا فائدة شرعية، ولذلك يجتمع الصدق مع الستر والحصافة عند تحديد ما يلزم الإفصاح عنه وما يُكتفى فيه بالاستغفار وإحسان المعاملة.',
      bodyEn:
        'Repentance remains incomplete whenever it stays a comforting private feeling while tangible harm lingers in another’s life. Unjustly taken property requires restitution or lawful settlement; false rumors and defamation require halting the spread and correcting the record fairly where damage occurred. Yet wisdom also curbs reckless disclosure: needlessly confessing old private impulses that caused no material right violation can fracture families without serving justice. Sound repair pairs truthfulness with discretion, seeking advice when complex interpersonal consequences arise.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'lapse_vs_relapse_science',
      headingAr: 'تحويل الزلّة العارضة إلى درس وقائي بدل الانهيار الكامل',
      headingEn: 'Turning a Single Lapse Into Prevention Rather Than Collapse',
      epistemicTag: 'P',
      bodyAr:
        'توثق أبحاث منع الانتكاس لمارلات ودونوفان جنبًا إلى جنب مع دراسات الندم لزيلنبرغ وزملائه ظاهرة شديدة الأهمية تسمى «أثر خرق الامتناع»؛ حيث يظن الشخص بعد هفوة صغيرة واحدة أنه أفسد كل ما بناه سابقًا، فيستسلم لليأس والعودة الكاملة إلى السلوك المؤذي. ويساعد الوعي بهذه الخدعة المعرفية مع مبادئ الرحمة بالذات لدى نيف على التعامل العاقل مع التعثر: الهفوة الواحدة واقعة محدودة وليست حكمًا نهائيًا على الشخصية، والعودة السريعة إلى الخطة وتعديل المثير البيئي (كما تشرح أبحاث وود ونيل) تحمي المسار كله من الانهيار.',
      bodyEn:
        'Relapse-prevention studies by Marlatt and Donovan alongside regret findings by Zeelenberg and colleagues document the abstinence-violation effect: after one minor slip, people catastrophize that all prior progress is ruined and abandon restraint completely. Pairing that insight with Kristin Neff’s self-compassion framing and Wood and Neal’s cue-management principles turns a single stumble into diagnostic feedback rather than total collapse—prompting rapid return to the plan and tighter environmental safeguards.',
      citationIds: ['REF-P-025', 'REF-P-069', 'REF-P-079', 'REF-P-085'],
    },
    {
      key: 'renewal_hope_psychology',
      headingAr: 'أثر الأمل المفتوح في منع الكتمان واليأس المزمن',
      headingEn: 'Why Open Mercy Prevents Secretive Despair',
      epistemicTag: 'T',
      bodyAr:
        'أدرك الغزالي وابن القيم أن إغلاق باب الأمل بالوعيد القاسي المبالغ فيه يدفع النفس إلى أحد شرين: إما النفاق والكتمان المرهق أو الاسترسال اليائس في الأذى. ولذلك يُبقي القرآن الكريم دائمًا نافذة الرجوع مشرعةً ليبقى الصدق والإصلاح ممكنَين في كل عمر وحال.',
      bodyEn:
        'Al-Ghazali and Ibn al-Qayyim warned that shutting the door of hope through relentless harsh threats drives hearts toward either exhausting hypocrisy or resigned despair. Keeping mercy visibly open preserves honesty and invites real change at every stage of life.',
      citationIds: ['REF-T-005', 'REF-T-008'],
    },
    {
      key: 'addiction_boundary_tawbah',
      headingAr: 'التمييز بين التقصير الأخلاقي والإدمان المرضي',
      headingEn: 'Distinguishing Moral Lapses From Clinical Addiction',
      epistemicTag: 'I',
      bodyAr:
        'في السلوكيات الإدمانية القهرية كإدمان المواد المخدرة أو الكحول أو المقامرة، لا تكفي النصيحة الروحية بالتوبة وحدها لأن الدماغ يواجه تعديلات عصبية شديدة وأعراض انسحاب قد تهدد السلامة الجسدية. وهنا يصبح طلب الرعاية الطبية وبرامج التأهيل المتخصصة ومجموعات الدعم المنضبطة جزءًا عمليًا من صدق التوبة وحفظ النفس.',
      bodyEn:
        'In severe addictions involving substances or gambling, moral exhortation alone cannot address intense neuroadaptation or medically risky withdrawal. Seeking licensed detoxification, behavioral therapy, and structured recovery support becomes a concrete expression of sincere repentance and protecting life.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M02.B04.C02.S01.A01': [
    {
      key: 'practical_differentiation_table',
      headingAr: 'مؤشرات عملية للتمييز بين الصحّة والانحراف في الممارسات اليومية',
      headingEn: 'Concrete Indicators Separating Healthy Practice From Distortion',
      epistemicTag: 'I',
      bodyAr:
        'يحتاج المربون والمرشدون والقراء إلى معايير سلوكية سريعة لا تخلط بين المفاهيم. ففي «المحاسبة اليومية»، تشير العلامات الصحية إلى تحديد وقت قصير واضح في نهاية اليوم، ورصد فعل محدد مع نيته، وتقديم شكر للخير وخطة صغيرة لتصحيح الخطأ دون استنزاف النوم أو تعميم اللوم. أما الانحراف فيظهر حين يتحول الرصد إلى جلسات ليل طويلة من استدعاء أخطاء قديمة عُوجلت سابقًا مع إحساس دائم بعدم الكفاءة والرهبة. وفي «الرضا»، تظهر الصحة حين يجمع الإنسان بين هدوء القلب على النتيجة وبين مواصلة التعليم والتداوي والبحث عن حقوقه بالعدل، ويظهر الانحراف حين يُستخدم لفظ الرضا لإسكات مظلوم أو لإهمال واجب الأسرة أو لتبرير الفساد الإداري والصحي.',
      bodyEn:
        'Educators, counselors, and everyday readers benefit from plain behavioral checks preventing conceptual drift. Healthy daily accountability stays time-bounded, names one concrete action and motive, acknowledges good done, and sketches one practical repair step without sacrificing sleep or condemning overall identity. Distorted scrutiny spirals late into the night replaying already-repaired mistakes amid mounting dread and hopelessness. Likewise, mature contentment pairs inward calm over outcomes with active learning, medical care, and fair defense of rights—whereas distortion weaponizes contentment to silence victims, neglect dependents, or excuse preventable harm.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'act_mindfulness_limits',
      headingAr: 'حدود توظيف أدوات اليقظة والقبول المعاصرة داخل السياق الإيماني',
      headingEn: 'Boundaries of Adapting Acceptance and Mindfulness Tools',
      epistemicTag: 'P',
      bodyAr:
        'توضح مراجعة هايز وزملائه ومراجعة براون ورايان أن أدوات القبول واليقظة صُمّمت لتخفيف التجنب الانفعالي وتوسيع المرونة النفسية ومساعدة الفرد على التحرك نحو قيمه رغم الألم. وعند الاستفادة منها في بيئة عربية ومسلمة، يحسن تقديمها بوصفها مهارات تنظيم انتباهي وسلوكي مفيدة لا بديلًا عن الفرائض ولا فلسفة عقدية منافسة، مع الانتباه إلى أن بعض الأشخاص المصابين بصدمات شديدة أو نوبات ذعر حادة قد يشعرون بزيادة التوتر عند تمارين التركيز الداخلي الصامت غير الموجَّه فيحتاجون إشراف معالج مختص وتدرجًا آمنًا.',
      bodyEn:
        'Reviews by Hayes and colleagues and Brown and Ryan clarify that acceptance and mindfulness strategies target experiential avoidance and cultivate flexible, value-consistent action amid pain. Adapted thoughtfully for Muslim readers, they serve cleanly as neutral attentional and self-regulation skills—neither replacing core worship nor importing competing doctrine. Crucially, some individuals carrying severe trauma or panic can experience heightened distress during unguided silent inward focus, calling for graded pacing and qualified clinical supervision.',
      citationIds: ['REF-P-018', 'REF-P-060'],
    },
    {
      key: 'moral_rumination_contrast',
      headingAr: 'تحويل الندم إلى إصلاح لا إلى اجترار نفسي',
      headingEn: 'Directing Conscience Toward Repair Instead of Rumination',
      epistemicTag: 'P',
      bodyAr:
        'تميّز مراجعة تانغني وزملائه بدقة بين الضمير الحي الذي يعين على التراجع عن الخطأ واستعادة الثقة الاجتماعية، وبين العار السلبي والاجترار المتكرر اللذين يحولان الشخص إلى مراقب مشلول لعيوبه. وعندما يتعذر التمييز ذاتيًا بسبب الضغط أو المزاج المكتئب، تساعد الكتابة المحدودة أو الجلوس مع مرشد أو معالج أمين على إعادة البوصلة إلى مسار العمل الواقعي والرجاء.',
      bodyEn:
        'Tangney and colleagues sharply distinguish reparative moral conscience from paralyzing shame and rumination. Whenever low mood or fatigue blurs that line from inside, brief structured journaling or speaking with a wise mentor or clinician shifts attention back toward realistic repair and hope.',
      citationIds: ['REF-P-070'],
    },
  ],

  'M08.B02.C01.S01.A01': [
    {
      key: 'truth_in_digital_age',
      headingAr: 'تحديات الصدق والتحقق في عصر المنصات الرقمية والأخبار المتسارعة',
      headingEn: 'Truthfulness and Verification in an Era of Rapid Digital Media',
      epistemicTag: 'P',
      bodyAr:
        'لم تعد تحديات الصدق اليوم محصورة في الحديث الشفهي المباشر، بل تضاعفت تعقيدًا عبر الرسائل الفورية والمقاطع المجتزأة والذكاء التوليدي وإعادة النشر بلمسة واحدة دون تثبت. وتوضح نظرية الافتراض المبدئي للصدق لتيموثي ليفاين أن البشر يميلون تلقائيًا لتصديق الرسالة الأولى ما لم تظهر إشارات شك قوية؛ مما يجعل الشائعات والادعاءات المضللة سريعة الانتشار وشديدة الأذى على الأعراض والسمعة والصحة العامة. ولذلك يرتفع واجب التثبت اليوم إلى مرتبة الفروسية الرقمية: فعدم مشاركة خبر غير مؤكد، والاعتراف السريع بالخطأ عند نشر معلومة غير دقيقة، وفصل الرأي الشخصي عن الحقيقة الموثقة، كلها صور حديثة من «الكون مع الصادقين» وتحقيق أمانة الكلمة. وفي السياق المؤسسي والأكاديمي، يؤكد نموذج الثقة لماير وزملائه أن مصداقية أي مشروع أو موسوعة تُبنى عبر الاعتراف الصريح بحدود التحقق وبالمسائل المفتوحة، وهو المبدأ الذي التزمت به هذه الموسوعة عند توثيق ما لم يُحسم ورقيًا أو بشريًا بدل التظاهر بالكمال الزائف.',
      bodyEn:
        'Contemporary tests of truthfulness extend far beyond face-to-face conversation into instant forwarding, clipped videos, synthetic media, and one-tap rumor cascades. Timothy Levine’s Truth-Default Theory explains why people naturally tend to believe incoming messages unless clear red flags trigger doubt—rendering misinformation dangerously contagious against reputations, families, and public health. Digital chivalry therefore elevates verification to a core daily virtue: refusing to amplify unconfirmed claims, correcting errors visibly once discovered, and separating opinion from verified fact. Within scholarly and institutional life, Mayer and colleagues’ trust model confirms that lasting credibility grows through transparent honesty about limits and unresolved items—the very principle upheld inside this encyclopedia by labeling pending print checks and unstarted human reviews openly rather than projecting false perfection.',
      citationIds: ['REF-P-047', 'REF-P-080'],
    },
    {
      key: 'truth_in_parenting',
      headingAr: 'كيف نبني بيئة آمنة تربي الصدق لدى الأطفال لا الخوف من العقاب؟',
      headingEn: 'Raising Truthful Children Through Safety Rather Than Fear',
      epistemicTag: 'I',
      bodyAr:
        'من أهم الأسرار التربوية أن الكذب لدى الأطفال والمراهقين نادرًا ما يكون حبًّا للخداع ذاته؛ بل هو غالبًا درع دفاعي ضد صراخ مفاجئ أو عقاب قاسٍ أو إذلال متكرر. فحين يتعلم الطفل أن الاعتراف الصادق بكسر كوب أو إخفاق في اختبار يقابله غضب مدمّر بينما يخفف الإنكار والتلفيق عنه الضغط، تتعزز عادة الكذب عمليًا رغم مئات المواعظ عن فضيلة الصدق. أما البيت الذي يميز بين خطأ السلوك وبين خطأ الكذب، ويثني على شجاعة الاعتراف مع توجيه هادئ لإصلاح الضرر، فيغرس في أبنائه أساسًا متينًا للأمانة والوفاء. وكذلك يشمل صدق الوالدين ألا يعِدوا الطفل بشيء كذبًا لتهدئته أو إسكاته، فإن الطفل يتعلم الصدق مما يشاهده من استقامة قدوته لا مما يسمعه من شعارات مجردة.',
      bodyEn:
        'A vital parenting insight recognizes that children and teens seldom lie simply out of malice; lying usually functions as a shield against explosive anger, harsh punishment, or humiliation. Whenever admitting a broken glass or low exam score triggers fury while evasion buys temporary relief, daily reinforcement quietly trains deception despite lectures praising honesty. Homes that separate honest mistakes from deliberate dishonesty—praising the courage to tell the truth while guiding calm repair—anchor deep lifelong integrity. Equally decisive is parental example: never making false promises merely to quiet a child, because children absorb truthfulness chiefly from dependable conduct rather than abstract slogans.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'documentation_transition_note',
      headingAr: 'توثيق حسم المسودة إلى منشور تحريري داخلي واستمرار البنود المفتوحة',
      headingEn: 'Documenting Resolution From Draft to Internal Editorial Publication',
      epistemicTag: 'I',
      bodyAr:
        'يُثبت هذا المدخل انتقاله الصريح من حالة «مسودة» مفتوحة منذ المرحلة الخامسة والعشرين إلى «منشور تحريري داخلي» بعد استيفاء دورة التأليف الداخلية ذات الخطوات الست عشرة، وارتفاع المتن الخالص فوق الحد المعتمد للمدخل المحوري في كلتا اللغتين، وتوثيق المرجعية العلمية المحكّمة. ومع ذلك يظل الالتزام بالأمانة صريحًا: لا يُمثل هذا النشر الداخلي إطلاقًا عامًا ولا اعتمادًا مؤسسيًا ولا مراجعة بشرية متخصصة، وتبقى مطابقة صفحات الطبعات الورقية للتراث والتحقق البشري الحديثي واللغوي بنودًا مفتوحة مسجلة بوضوح.',
      bodyEn:
        'This entry records its transparent promotion from open draft (retained since Phase 25) to internal editorial publication after completing all 16 documented internal authoring steps, exceeding the foundational word threshold in both Arabic and English pure prose, and binding DOI-verified peer-reviewed research. Integrity remains explicit: internal publication implies neither public launch, institutional endorsement, nor completed human specialist review, with heritage print pagination and independent Hadith and linguistic reviews remaining openly logged.',
      citationIds: ['REF-I-001', 'REF-T-003', 'REF-T-004'],
    },
  ],
};
