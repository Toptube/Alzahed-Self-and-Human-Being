import { BookChapterNode } from '../types/encyclopedia';
import { buildChapters } from './scholarStudiesClassicalA';

/**
 * Phase 10 Deep Encyclopedic Studies — Classical Heritage Masterpieces
 * WRK-018 through WRK-022 (Dhamm al-Hawa, Sayd al-Khatir, Majmu al-Fatawa,
 * Amrad al-Qulub wa Shifa’uha, and Kitab al-Ruh).
 *
 * Strict editorial & epistemic rules:
 * - Zero fabricated verbatim quotes, zero invented print page numbers or hadith numbers.
 * - Authentic, varied Zahed prose—clear, calm, analytical, humane, free of canned openings.
 * - Zero raw internal IDs or unexplained Latin acronyms inside Arabic reader prose.
 */

export const CLASSICAL_DEEP_B: Record<string, BookChapterNode[]> = {
  'WRK-018': buildChapters('WRK-018', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'ابن الجوزي وكتاب ذم الهوى: مواجهة الاندفاع والعاطفة المنفلتة',
      titleEn: 'Ibn al-Jawzi & Dhamm al-Hawa: Confronting Impulse',
      summaryAr: 'التعريف بالعالم الموسوعي البغدادي وبمنهجه القصصي والتحليلي في دراسة العلاقة بين الهوى والعقل والإرادة.',
      summaryEn: 'Introducing the Baghdadi polymath and his narrative-analytical study of how unchecked desire bends judgment.',
      pages: [
        {
          headingAr: 'عالم يراقب مدينةً حيةً في زمن الوفرة والشهوات',
          headingEn: 'A Sharp Observer Inside Bustling Baghdad',
          contentType: 'bibliographic_note',
          bodyAr:
            'عاش أبو الفرج عبد الرحمن بن علي بن الجوزي (ت ٥٩٧ هـ / ١٢٠١ م) في بغداد في قرن شهد امتزاج الثراء والتعقيد الاجتماعي والجدل الفقهي. وكان ابن الجوزي غزير التأليف، يجمع بين التفسير والتاريخ والطب الوعظي وملاحظة طبائع الناس في المجالس والأسواق. ومن هنا خرج كتابه المعروف «ذم الهوى» لا كخطبة زهد جافة تكره الحياة، بل كدراسة واسعة تحاول أن تجيب عن سؤال محرج ومستمر: كيف يسقط شخص ذكي متعلّم أسير رغبة عاجلة تضرّ به وبمن يحب رغم وضوح العاقبة أمام عينيه؟\n\nيتكئ المؤلف في منهجه على ثلاث ركائز: إيراد آيات وأحاديث في ضبط النفس (مع لزوم التحقق الحديثي المستقل مما ينقله)، واستحضار حكايات تاريخية وتجارب بشرية واقعية عن انكسار الإرادة أمام الهوى، ومقارنة ذلك بما أعدّه الشرع والعقل من وسائل للوقاية والمجاهدة.',
          bodyEn:
            'Living in sixth-century AH Baghdad amid affluence, scholarly rivalry, and vivid urban life, Abu al-Faraj ibn al-Jawzi (d. 597 AH / 1201 CE) combined exegesis, history, and close observation of everyday conduct. Dhamm al-Hawa reads less like a dry anti-world sermon than a candid inquiry into a timeless puzzle: why do bright, knowledgeable people surrender to impulses they clearly know will hurt themselves and others?\n\nHis method weaves scriptural guidance (with secondary reports needing independent grading), historical case stories of unguarded desire, and practical strategies for strengthening resolve.',
          relatedArticleIds: ['M01.B05.C01.S01.A07', 'M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
        {
          headingAr: 'العقل والهوى: صراع البصيرة بعيدة المدى والرغبة العاجلة',
          headingEn: 'Long-Term Judgment vs. Immediate Craving',
          contentType: 'editorial_study',
          bodyAr:
            'يقدّم ابن الجوزي تعريفًا عميقًا وعمليًا لـ«الهوى»: ليس هو كل ميل طبيعي في الإنسان كحب الطعام والزواج والجمال والنجاح؛ بل هو انحراف الميل واستبداده بالقرار حتى يُسكت العقل ويدفع الإنسان إلى اختيار اللذة القريبة التي تورث ألمًا بعيدًا وندمًا طويلًا. ويوضح في فصول متتابعة كيف ينمو الهوى تدريجيًا عبر إطلاق البصر والفكر والتسويف وتبرير الخطأ الصغير.\n\nوفي المقابل لا يدعو الكتاب إلى إلغاء العواطف أو عداوة الجسد، بل إلى «الرياسة العادلة»: أن يكون العقل المؤيد بالقيم هو قائد المركبة، وأن تبقى الشهوة والعاطفة خادمين متزنين يزودان الحياة بالحرارة والنشاط دون أن يمسكا المقود.',
          bodyEn:
            'Ibn al-Jawzi defines hawa with surprising nuance. It does not condemn natural human inclinations toward beauty, affection, food, or ambition; rather, it names unchecked craving hijacking judgment—trading brief gratification for lasting regret. He traces how temptation escalates gradually through unguarded attention, dwelling thought, and small rationalizations.\n\nRather than hating emotion or the body, he advocates fair leadership: value-guided reason steering the vehicle while passion supplies energy without seizing the wheel.',
          relatedArticleIds: ['M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب التحليل السلوكي والوقاية',
      partLabelEn: 'Part II · Behavioral Analysis & Prevention',
      chapterNum: 2,
      titleAr: 'آليات الانزلاق التدريجي واستراتيجيات إدارة الرغبة',
      titleEn: 'Gradual Drift & Strategies of Self-Control',
      summaryAr: 'كيف يتقاطع تحليل ابن الجوزي لخطوات الإغواء والوقاية مع مفاهيم التحكم في الاندفاع وتنظيم البيئة اليوم.',
      summaryEn: 'How Ibn al-Jawzi’s steps of drift and prevention intersect with modern impulse regulation and stimulus control.',
      pages: [
        {
          headingAr: 'قطع السلسلة مبكرًا: من الخاطر العابر إلى العادة المستحكمة',
          headingEn: 'Interrupting the Loop Early',
          contentType: 'editorial_study',
          bodyAr:
            'يلاحظ ابن الجوزي حقيقة نفسية دقيقة: مقاومة الاندفاع تكون سهلة جدًا عند بدايته حين يكون خاطرًا عابرًا أو نظرة يمكن صرفها، وتشتد صعوبتها أضعافًا حين يتحول إلى فكرة متكررة ثم رغبة متأججة ثم عادة مستحكمة يصعب فطامها. ولذلك يركز علاجه الوقائي على «سدّ المداخل» لا على القتال في ذروة العاصفة: تغيير المكان والصحبة، وشغل الوقت بعمل نافع، ومباغتة الكسل بالمبادرة، وحساب العواقب بوضوح قبل الخطوة الأولى.\n\nوعند وضع هذه الملاحظات في حوار مع علم النفس السلوكي المعاصر، يتبين تقارب ملموس مع استراتيجية «التحكم في المثيرات» وتنظيم البيئة قبل الاعتماد المرهق على قوة الإرادة المجردة لحظة الإغراء، وكذلك مع فهم «الخصم الزمني» حيث تميل النفس لتفضيل مكافأة صغيرة قريبة على خير عظيم مؤجل.',
          bodyEn:
            'Ibn al-Jawzi notices an everyday law of self-control: refusing an urge is far easier at its first whisper—a passing glance or idle thought—than after repeated dwelling hardens it into blazing craving and ingrained habit. His prevention therefore targets entryways rather than wrestling at the storm’s peak: changing spaces and companions, filling empty hours purposefully, and weighing real consequences early.\n\nModern behavioral science recognizes the same realism inside stimulus-control strategies and present-bias research: reshaping surroundings beats relying purely on depleted willpower in peak temptation.',
          relatedArticleIds: ['M01.B05.C01.S01.A07', 'M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
        {
          headingAr: 'التعلق المرضي ومخاطر تقديس الرغبات أو الأشخاص',
          headingEn: 'Unhealthy Attachment & Emotional Captivity',
          contentType: 'editorial_study',
          bodyAr:
            'يمتد الكتاب في أجزائه المتأخرة إلى دراسة صور العشق المفرط والتعلق المستبد الذي يذلّ صاحبه ويشله عن مسؤولياته وعمله ودينه. ورغم أن كثيرًا من الحكايات الأدبية المروية هناك تحتاج إلى فرز بين الواقع والمبالغة الأدبية، فإن الجوهر النفسي حاضر بقوة: حين يستثمر الإنسان كامل قيمته وكرامته في نيل قبول شخص واحد أو لذة واحدة، يفقد توازنه واستقلاله ويصبح هشًا أمام أي رفض أو فقد.\n\nوهنا يظهر معنى «الزهد» بمعناه العميق داخل الموسوعة: تحرير القلب من الاستعباد لأي تعلق قاهر حتى يعود الإنسان قادرًا على المحبة السوية والعمل دون ذلٍّ أو هوس.',
          bodyEn:
            'Later chapters examine obsessive attachment and infatuation that strip a person of dignity, peace, and responsibility. While several dramatic tales belong to literary lore rather than verified biography, the psychological truth endures: pinning all self-worth on one person’s approval or one fleeting pleasure leaves the heart brittle and captive.\n\nHere zuhd reveals its humane meaning: inner freedom from enslaving attachment so that love can remain steady, dignified, and mutual.',
          relatedArticleIds: ['M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق المعاصر',
      partLabelEn: 'Part III · Critical Appraisal & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط قراءة «ذم الهوى» بعيدًا عن القسوة أو التعميم',
      titleEn: 'Reading Dhamm al-Hawa With Balance & Verification',
      summaryAr: 'التفريق بين التهذيب الراشد وبين الوعظ المتشائم أو نسبة كل قصة تاريخية إلى الحقيقة الثابتة.',
      summaryEn: 'Separating wise restraint from grim asceticism and verifying secondary stories inside the text.',
      pages: [
        {
          headingAr: 'الملاحظات التوثيقية والتربوية اللازمة للقارئ الحديث',
          headingEn: 'Verification & Humane Reading Guardrails',
          contentType: 'conceptual_analysis',
          bodyAr:
            'عُرف عن ابن الجوزي غزارة جمعه للقصص والأخبار، وتُنبهنا الأمانة العلمية إلى ضرورة عدم الاستشهاد بكل حديث أو قصة وردت في «ذم الهوى» قبل تخريج مستقل، فقد تساهل بعض الوعاظ في إيراد آثار ضعيفة بغرض التأثير والترهيب. كما أن لهجة الكتاب تميل أحيانًا إلى التحذير القاسي أو تعميم بعض أوصاف العواطف والنساء وفق سياق عصره الأدبي، وهو ما ينبغي قراءته بإنصاف تاريخي ورحمة.\n\nكذلك نؤكد أن الإدمان السلوكي أو القهري الشديد اليوم قد تداخله عوامل دماغية وصدمات نفسية تستلزم علاجًا مختصًا، فلا يكفي القول للمصاب: «اضبط هواك وكفى».',
          bodyEn:
            'Intellectual honesty requires flagging two cautions. First, Ibn al-Jawzi packed his book with vivid anecdotes and reports that require independent verification before being cited as authoritative traditions. Second, portions of his cautionary tone—and certain gendered literary tropes of his century—warrant fair historical framing.\n\nIn clinical terms as well, severe compulsive or addictive conditions involve real neurobehavioral and trauma factors calling for professional treatment rather than willpower slogans alone.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-015'],
        },
        {
          headingAr: 'الفروسية في ضبط النفس والرحمة عند التعثر',
          headingEn: 'Courage in Restraint & Mercy After Falling',
          contentType: 'conceptual_analysis',
          bodyAr:
            'أثمن ما نحتفظ به من «ذم الهوى» هو تحويل إدارة الرغبة من معركة كراهية للذات إلى وعي هادئ بالكرامة والمآل: أن يمتلك المرء شجاعة قول «لا» لما يضره حتى لو استطاع فعله، وأن يحمي بيئته من المثيرات المؤذية بدل التفاخر بالقوة الوهمية، وأن يهب لنفسه ولغيره طريق عودة رحيمًا بعد الخطأ بدل السقوط في اليأس.',
          bodyEn:
            'The book’s lasting gift reframes self-control as dignified stewardship rather than self-hatred: having the courage to decline what harms us, redesigning surroundings wisely rather than boasting of immunity, and keeping a merciful road open for return after any stumble.',
          relatedArticleIds: ['M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
      ],
    },
  ]),

  'WRK-019': buildChapters('WRK-019', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'صيد الخاطر: دفتر يوميات عقلي ونفسي من قلب القرن السادس',
      titleEn: 'Sayd al-Khatir: Candid Journals of a Thinking Mind',
      summaryAr: 'التعريف بأحد أصدق الكتب الذاتية في التراث الإسلامي، حيث دوّن ابن الجوزي خواطره ومراجعاته الصريحة كما سنحت له.',
      summaryEn: 'Introducing one of classical Islam’s most candid reflective journals, capturing lived doubts, growth, and honesty.',
      pages: [
        {
          headingAr: 'لماذا يشعر القارئ اليوم أن ابن الجوزي يكتب عن حياته هو؟',
          headingEn: 'Why Readers Feel Ibn al-Jawzi Writes Straight to Them',
          contentType: 'bibliographic_note',
          bodyAr:
            'بين مئات الكتب التي صنفها ابن الجوزي (ت ٥٩٧ هـ / ١٢٠١ م)، يحتل «صيد الخاطر» مكانة حميمة لا تشبه غيرها. فالمؤلف هنا لا يلقي درسًا مصقولًا من فوق منبر، بل يفتح دفتره الخاص ليلتقط الفكرة قبل أن تفرّ من ذهنه—فكرة عن التوازن بين العلم والعمل، عن حسد الأقران، عن تربية الأبناء، عن فتور الهمة في منتصف العمر، عن التملق الخفي للجاه، وعن مرارة الوحدة حين يندر الصديق الصادق.\n\nهذه العفوية الصادقة هي سر جاذبيته الاستثنائية؛ إذ يرى القارئ عالمًا كبيرًا يتألم ويراجع نفسه ويعترف بتناقضاته، فيستشعر أن النمو الإنساني حوار مستمر لا تمثال مثالي من حجر.',
          bodyEn:
            'Among Ibn al-Jawzi’s vast output, Sayd al-Khatir occupies an unusually intimate shelf. Here he steps down from the formal lecture chair and opens a personal notebook to catch fleeting insights before they vanish—reflections on professional rivalry, aging and waning energy, raising children, subtle craving for praise, and the ache of rare sincerity.\n\nThat unvarnished honesty accounts for its enduring pull: watching a towering scholar question himself openly reassures readers that growth is a living conversation rather than a marble statue.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
        {
          headingAr: 'قيمة الكتابة التأملية في ضبط الذهن وتفكيك الحيرة',
          headingEn: 'Reflective Writing as Mental Stewardship',
          contentType: 'editorial_study',
          bodyAr:
            'يتأسس عنوان الكتاب على استعارة لطيفة: الخاطر يشبه صيدًا سريع الهرب، إن لم يُقيَّد بالكتابة والمراجعة تبعثر في ضجيج اليوم. وبذلك سبق ابن الجوزي عمليًا إلى إبراز قيمة «الكتابة التعبيرية والتأملية» بوصفها أداة لتهدئة الفكر، وفرز الدوافع الخفية، وتحويل الخبرة الشخصية العابرة إلى حكمة قابلة للتدقيق.\n\nلا يفرض الكتاب نظام فصول صارمًا كالكتب المدرسية، بل ينتقل بحرية حيّة من مسألة إلى أخرى كما تتوالد أفكار الإنسان في حياته اليومية، غير أن موضوعاته تتجمع حول محاور واضحة: تهذيب القصد، وعقلانية العيش، والإنصاف في العلاقات، وحراسة العمر من التشتت.',
          bodyEn:
            'Even the title—“capturing the passing thought”—captures a luminous method: fleeting realizations vanish inside daily noise unless pinned down in writing. Long before modern journaling practices, Ibn al-Jawzi modeled reflective writing as a way to slow rushing thoughts, audit motives, and distill raw experience into examineable wisdom.\n\nRather than following rigid textbook chapters, entries flow organically through intention, practical sanity, fair relationships, and guarding limited time.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · أبرز البصائر النفسية والعملية',
      partLabelEn: 'Part II · Core Reflective & Practical Insights',
      chapterNum: 2,
      titleAr: 'التوازن في العيش، ونقد التصنع، وإدارة الوقت والعلاقات',
      titleEn: 'Balanced Living, Anti-Pretense & Guarding Time',
      summaryAr: 'قراءة منظمة لأهم ما يميز فصول الكتاب: واقعية الاعتدال ضد التطرف الروحي، وذكاء التعامل مع الناس.',
      summaryEn: 'Highlights of the journal’s practical wisdom: moderation against harsh asceticism and lucid realism in relationships.',
      pages: [
        {
          headingAr: 'دفاع جريء عن الاعتدال والجمال ضد الزهد الكئيب المصطنع',
          headingEn: 'Defending Healthy Moderation Over Grim Asceticism',
          contentType: 'editorial_study',
          bodyAr:
            'من أكثر ما يُدهش القارئ في «صيد الخاطر» شجاعة ابن الجوزي في نقد بعض صور الزهد المتشدد التي تحرم الجسد راحته ونومه وغذاءه الطيب وتظن ذلك كمالًا روحيًا. إذ يقرر بعقلية متزنة تشبه لغة الطب الوقائي أن النفس تحتاج إلى قسطها من الراحة والترويح المشروع، وأن التجويع والإرهاق المتعمد يفسدان الفكر والمزاج ولا يعينان على فهم العلم ولا على حسن معاملة الأهل.\n\nهذا الدفاع الصريح عن الاعتدال يضيء ركن «الزهد» في موسوعة الزاهد كما ينبغي أن يُفهم: تحرير القلب من طغيان الدنيا دون كراهية الحياة أو تحطيم الجسد الذي استؤمنّا عليه.',
          bodyEn:
            'One of Sayd al-Khatir’s most refreshing traits is its bold critique of theatrical self-deprivation. Ibn al-Jawzi insists plainly that starving the body, cutting sleep recklessly, or shunning wholesome joy harms thought, mood, and family kindness rather than elevating spirituality. Adequate rest, balanced nourishment, and lawful refreshment keep the mind lucid for long-term service.\n\nThat sanity protects the real meaning of zuhd: freeing the heart from greed without punishing the body entrusted to our care.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
        {
          headingAr: 'نقد الرياء الخفي في العلم والشهرة، وحفظ كرامة المرء في علاقاته',
          headingEn: 'Spotting Subtle Vanity & Protecting Dignity in Society',
          contentType: 'editorial_study',
          bodyAr:
            'يكشف ابن الجوزي بشجاعة نادرة آفاته هو وأقرانه من العلماء والمشهورين: كيف يتسلل حبّ التصدر وإفحام الخصم والحسد إلى أنبل المهن باسم الغيرة على الحق. كما يوصي في العلاقات الإنسانية بالواقعية والإنصاف: ألا ننتظر من البشر كمال الملائكة، وألا نبالغ في الإفصاح عن أسرارنا ومخاوفنا لكل عابر، وألا نُسرف في الثقة الساذجة ولا في سوء الظن الموحش.\n\nويفرد صفحات مضيئة لفكرة «إدارة العمر»: إذ يرى أن تضييع الأيام في الخصومات التافهة والمقارنات والفضول الزائد هو أخطر نزيف يسرق من الإنسان رسالته الحقيقية.',
          bodyEn:
            'With rare candor, he exposes flaws inside his own scholarly guild—how pride, craving spotlight, and envy sneak into noble work disguised as zeal for truth. In relationships, he counsels grounded mercy: stop demanding angelic perfection from ordinary humans, guard privacy wisely, and steer between naive oversharing and bitter paranoia.\n\nEqually sharp are his reflections on time: endless comparison, petty feuds, and idle curiosity quietly drain the years meant for meaningful work.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق المعاصر',
      partLabelEn: 'Part III · Critique & Modern Value',
      chapterNum: 3,
      titleAr: 'حدود التجربة الفردية ومتعة القراءة الحوارية لصيد الخاطر',
      titleEn: 'Limits of Personal Memoir & Dialogical Reading',
      summaryAr: 'قراءة الكتاب كشهادة إنسانية نفيسة لا كنص معصوم، مع الاستفادة من منهج المراجعة الذاتية.',
      summaryEn: 'Reading personal wisdom generously yet critically rather than as infallible doctrine.',
      pages: [
        {
          headingAr: 'كيف نقرأ «صيد الخاطر» بلا تعميم أحكامه الشخصية؟',
          headingEn: 'Distinguishing Personal Reflection from Universal Rule',
          contentType: 'conceptual_analysis',
          bodyAr:
            'لأن «صيد الخاطر» دفتر تأملات شخصية، فبعض انطباعاته تعبّر عن مزاج مؤلفه وتجربته الخاصة في بيئته البغدادية، أو تتضمن حسمًا عابرًا في بعض القضايا التربوية والاجتماعية قد يختلف فيه الناس باختلاف الزمان والشخصيات. كذلك لا تزال بيانات الطبعة المعتمدة لأرقام الصفحات قيد الحسم النهائي قبل أي توثيق حرفي.\n\nلذلك نأخذه بروح الحوار الهادئ: نتفق مع بصائره النافذة، ونضع تجاربه الشخصية في حجمها الطبيعي دون تحويلها إلى قانون إلزامي لكل إنسان.',
          bodyEn:
            'Precisely because Sayd al-Khatir is a personal journal, certain sharp impressions reflect one man’s temperament and medieval Baghdadi surroundings rather than universal laws. Final print pagination lock also remains pending prior to verbatim quotation.\n\nThe wisest way to read it is conversationally—welcoming its lucid candor while scaling individual tastes gently.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
        {
          headingAr: 'تمرين عملي يهديه الكتاب للقارئ المعاصر',
          headingEn: 'A Quiet Practical Habit From Sayd al-Khatir',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يمكن لكل قارئ أن يستعير عادةً بسيطة من ابن الجوزي: دفتر هادئ يدوّن فيه بصدق دون تجميل لحظات توتره، وما تعلّمه من أخطائه، والمواقف التي انزلق فيها إلى مقارنة نفسه بغيره، ثم يختم الصفحة بخطوة صغيرة واقعية يريد إصلاحها بلطف. هذا التدوين لا يهدف إلى تضخيم القلق أو مراقبة النفس بوسوسة، بل إلى استبدال الفوضى الداخلية بوضوح رحيم يشجع على العمل المتزن وحفظ العمر.\n\nوالجميل في روح «صيد الخاطر» أنه يرفض اليأس عند رؤية العيوب: فالمعرفة الصريحة بضعفنا ليست فضيحة نستحي منها، بل بداية النضج، والعودة الهادئة بعد التشتت هي التي تصنع سيرة متماسكة تستحق الاحترام.',
          bodyEn:
            'Any reader can borrow one quiet habit from Ibn al-Jawzi: keeping a private notebook to record real tensions, honest mistakes, moments of anxious comparison, and one modest adjustment for tomorrow—not to fuel scrupulous self-surveillance, but to trade inner clutter for compassionate clarity.\n\nSayd al-Khatir refuses despair when weakness shows up: seeing our flaws plainly is the opening of maturity, and calm return after distraction builds an honest life.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
      ],
    },
  ]),

  'WRK-020': buildChapters('WRK-020', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'مجموع الفتاوى (مختارات القلب والنفس): تكامل العقل والنقل والفطرة',
      titleEn: 'Majmu al-Fatawa: Faith, Reason & Natural Disposition',
      summaryAr: 'نظرة منظمة على المجلدات المختصة بأحوال القلوب والسلوك في هذا الأرشيف الموسوعي الضخم.',
      summaryEn: 'An organized guide to the heart-and-behavior volumes inside Ibn Taymiyya’s vast collected works.',
      pages: [
        {
          headingAr: 'كيف تُقرأ هذه المجموعات الضخمة داخل موسوعة نفسية؟',
          headingEn: 'Navigating a Monumental Corpus Purposefully',
          contentType: 'bibliographic_note',
          bodyAr:
            '«مجموع الفتاوى» ليس كتابًا واحدًا مؤلفًا بترتيب خطي ككتب الفصول المحددة، بل هو أرشيف ضخم يجمع رسائل وفتاوى ومناظرات تقي الدين أحمد بن عبد الحليم بن تيمية (ت ٧٢٨ هـ / ١٣٢٨ م)، جُمعت في العصر الحديث في سبعة وثلاثين مجلدًا. وتهمّنا في موسوعة النفس والإنسان المجلدات المخصصة لعلم السلوك والقلوب والأخلاق والتزكية—وفي مقدمتها المجلد العاشر وما يتصل به من رسائل العبودية والصبر والشكر والحسد والإرادة.\n\nعاش ابن تيمية في عصر صراعات عسكرية وفكرية محتدمة في الشام ومصر، فتميّز فكره بجرأة تحليلية ترفض التقليد الأعمى، وترى أن الوحي الصحيح لا يعارض العقل الصريح ولا الفطرة السليمة، بل يكمّلها ويحميها من التطرف.',
          bodyEn:
            'Rather than a single linear treatise, Majmu al-Fatawa gathers decades of responsa, essays, and debates by Taqi al-Din Ahmad ibn Taymiyya (d. 728 AH / 1328 CE), compiled modernly across thirty-seven volumes. For human psychology and ethics, the heart-and-behavior volumes—especially volume ten and companion essays on servitude, patience, gratitude, envy, and will—hold the richest material.\n\nWriting through political upheaval across Damascus and Cairo, Ibn Taymiyya rejected blind imitation and insisted that sound revelation harmonizes with clear reason and intact innate nature.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
        {
          headingAr: 'طبيعة الاستدلال: تشخيص الداء من زاوية الحرية والتعلق',
          headingEn: 'Analyzing Inner Captivity & Freedom',
          contentType: 'editorial_study',
          bodyAr:
            'لا يكتفي ابن تيمية بسرد المواعظ في هذه الرسائل، بل يبحث في «منطق النفس»: لماذا يقلق الإنسان؟ ولماذا يحسد غيره؟ ولماذا يبحث عن التصديق والمدح من الخلق حتى يتعب؟ وتكمن أصالة تحليله في أنه يربط الاضطراب العاطفي الخانق غالبًا بوقوع القلب في «عبودية غير معلنة» لمحبة المال أو الرئاسة أو الصورة الاجتماعية، ويبيّن أن تمام الحرية النفسية والسكينة يتحقق حين يتحرر القلب من استرقاق المخلوقات.\n\nوتكشف هذه الرسائل أيضًا عن منهج لغوي وفقهي حذر يفرّق بين الثابت القطعي من النصوص وبين ما يقال على سبيل الرأي أو التذوق الذاتي الذي لا يُلزم به غير صاحبه.',
          bodyEn:
            'Across these essays, Ibn Taymiyya probes the inner logic of distress: why do people obsess over envy, applause, or status? He consistently traces suffocating anxiety back to undeclared servitude—hearts enslaved to wealth, image, or public approval—and argues that lasting freedom grows as the heart breaks free from captivity to creatures.\n\nHe also keeps a careful boundary between binding scriptural principles and private spiritual impressions that should never be forced upon others.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · أبرز المحاور النفسية والأخلاقية',
      partLabelEn: 'Part II · Core Psychological & Ethical Themes',
      chapterNum: 2,
      titleAr: 'العبودية بوصفها تحريرًا، والصبر، ومعالجة الحسد، والفروق الفردية',
      titleEn: 'Inner Freedom, Patience, Envy & Individual Differences',
      summaryAr: 'قراءة تطبيقية لأهم الأفكار التي تضيء فهم التعلق والمقارنة الاجتماعية والاعتدال في العبادة.',
      summaryEn: 'Key ideas illuminating attachment, social comparison, balanced effort, and human variety.',
      pages: [
        {
          headingAr: 'الحسد داءٌ يؤلم صاحبه قبل أن يؤذي غيره',
          headingEn: 'Envy as Inner Suffering Before Outward Harm',
          contentType: 'editorial_study',
          bodyAr:
            'يقدّم ابن تيمية في رسائله عن الحسد قراءة نفسية بالغة العمق والواقعية. فهو يلاحظ أن الحسد عاطفة طبيعية قد يخطر شبحها في نفوس كثير من الناس عند المقارنة بمن تفوّق عليهم، غير أن المحك الأخلاقي والنفسي يكمن في التمييز بين «الخاطر العابر» وبين «الإقرار والسلوك». فالحاسد الذي يستسلم لمقارنته القاسية يعاقب نفسه بحرقة متواصلة، ولا يغيّر من نعمة غيره شيئًا، بل يُضعف قدراته هو.\n\nوالأجمل في نصيحته أنه لا يقترح كبت الشعور بغضب، بل يقدّم خطة عملية راقية: منع اللسان والفعل من إيذاء المحسود، وإلزام النفس بقول الخير والدعاء له، وتذكير القلب بحكمة توزيع الأرزاق والمواهب المتنوعة. وهذا المسلك السلوكي يستبق فكرة إعادة توجيه الاستجابة العاطفية بالعمل المعاكس الإيجابي.',
          bodyEn:
            'Ibn Taymiyya’s reflections on envy display rare realism. Recognizing that comparison flashes briefly across almost any human heart, he separates passing feeling from deliberate spite. Nursing envy tortures the envier relentlessly while shrinking their own energy and joy.\n\nHis remedy is strikingly behavioral: refuse to let speech or action harm the envied person, practice speaking well of them and wishing them good, and remember that gifts are distributed in diverse ways. Deliberate contrary action slowly loosens bitterness.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
        {
          headingAr: 'العبودية الحقة تحرر من التعلق، وتركُ التشدد يحترم تنوع الطبائع',
          headingEn: 'True Devotion, Freedom & Respecting Temperaments',
          contentType: 'editorial_study',
          bodyAr:
            'من أكثر عبارات هذا التراث إلهامًا لموسوعة الزاهد ربطه بين تمام التوحيد وتحرر الإنسان الداخلي: فبقدر ما يستغني القلب بالله عن التملق للمال والمنصب ورأي الناس، بقدر ما يزداد شجاعةً وكرامةً واعتدالًا في الخصومة والموافقة. كما يلفت الانتباه إلى تنوّع طبائع البشر وقدراتهم: فليس كل إنسان يُطالب بنمط واحد من النسك أو العزلة أو التعبير؛ فهذا أنفع له العلم، وذاك الإصلاح والعدل وخدمة الناس، وذلك بناء الأسرة ورعاية الضعفاء.\n\nوهذا الاحترام للفروق الفردية يحمي القارئ من القولبة القاسية ويكرّم تنوع أدوار الإنسان في عمارة الأرض.',
          bodyEn:
            'Among the corpus’s most luminous ideas is the link between devotion and dignity: as a heart stops bowing to wealth, office, or applause, it gains calm courage and fairness in both friendship and disagreement. Equally humane is his recognition of human variety—not everyone serves best through the same routine of retreat or expression. Some flourish through scholarship, others through public justice, mercy toward the weak, or steady craft.\n\nRespecting individual temperament protects readers from rigid templates.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق المعاصر',
      partLabelEn: 'Part III · Critique & Contemporary Guidance',
      chapterNum: 3,
      titleAr: 'ضوابط قراءة ابن تيمية بإنصاف تاريخي وعلمي',
      titleEn: 'Reading Ibn Taymiyya With Historical & Scholarly Balance',
      summaryAr: 'التفريق بين بصيرته النفسية والأخلاقية وبين حدة بعض مناظراته السياسية والعقدية في سياق عصره.',
      summaryEn: 'Honoring his psychological lucidity while contextualizing his sharper polemics inside turbulent history.',
      pages: [
        {
          headingAr: 'أهمية السياق التاريخي وعدم تحويل كل رأي اجتهادي إلى إجماع',
          headingEn: 'Context Matters & Ijtihad Is Not Consensus',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يقتضي الإنصاف العلمي أن يقرأ الباحث هذه المجلدات بوعي تاريخي كامل: فبعض الرسائل صدرت في خضم أزمات عسكرية وصراعات مذهبية حادة، فجاءت لهجتها أكثر حدة واستقطابًا مما يقتضيه الخطاب التربوي الهادئ اليوم. كما أن مسائل فقهية وكلامية كثيرة خاض فيها تبقى من باب الاجتهاد المعتبر الذي اختلف فيه علماء الأمة قديمًا وحديثًا، فلا يصح تقديمها باعتبارها إجماعًا لا يُناقش.\n\nوتبقى أرقام المجلدات والصفحات الورقية عند نقل أي فقرة حرفيًا بحاجة إلى مطابقة يدوية دقيقة لنسخة محددة.',
          bodyEn:
            'Fair scholarship reads these volumes in full historical light: several letters arose amid war and fierce sectarian friction, yielding sharper rhetoric than calm modern pedagogy calls for. Likewise, many legal and theological stances remain respected interpretations debated among scholars rather than unanimous consensus.\n\nManual pagination verification remains required prior to verbatim citations.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
        {
          headingAr: 'ثمرة المجلدات في حياتنا: حرية القلب مع رحمة الميزان',
          headingEn: 'Enduring Fruit: Free Heart & Fair Judgment',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تقدّم مختارات «مجموع الفتاوى» درسين لا يخبو بريقهما: الأول أن القوة النفسية الحقيقية هي التحرر من استعباد الناس والمال دون احتقار العمل أو عمارة الأرض؛ والثاني أن العقل والعاطفة والدين لا ينبغي أن يتقاتلوا، بل يتساندون في حفظ كرامة الإنسان والرفق به.',
          bodyEn:
            'Two enduring lessons shine through: authentic strength means inner freedom from captivity to money and applause without scorning honest work, and reason, emotion, and faith belong in steady partnership protecting human dignity.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
      ],
    },
  ]),

  'WRK-021': buildChapters('WRK-021', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'أمراض القلوب وشفاؤها: رسالة مركّزة في تشريح الدافع والألم',
      titleEn: 'Amrad al-Qulub: A Concise Study of Heart Ailments',
      summaryAr: 'التعريف بالرسالة التأسيسية لابن تيمية (المدرجة أيضًا ضمن مجموع الفتاوى) ومنهجها في تقسيم أمراض القلب.',
      summaryEn: 'Introducing Ibn Taymiyya’s focused treatise on distinguishing intellectual confusion from uncontrolled craving.',
      pages: [
        {
          headingAr: 'رسالة صغيرة الحجم عميقة الأثر في تاريخ التزكية',
          headingEn: 'Small in Size, Deep in Analytical Precision',
          contentType: 'bibliographic_note',
          bodyAr:
            'أفرد ابن تيمية (ت ٧٢٨ هـ / ١٣٢٨ م) رسالة مركّزة عُرفت باسم «أمراض القلوب وشفاؤها»—تُطبع مستقلة كما ترد ضمن المجلد العاشر من مجموع الفتاوى—تُعد مدخلًا ممتازًا للقارئ الذي يريد أن يفهم منهجه النفسي-الأخلاقي دون الخوض مباشرة في عشرات المجلدات. وتنطلق الرسالة من حقيقة قرآنية وطبية واضحة: كما أن الجسد قد يصاب بمرض يفسد إحساسه بالطعام فيرى الحلو مرًا والمضر نافعًا، كذلك قد يمرض القلب فتضطرب مقاييسه فيحب ما يضره ويكره ما ينفعه.\n\nيعتمد ابن تيمية في هذه الرسالة على لغة تحليلية هادئة ومقنعة، تميّز بدقة بين نوعين من الاعتلال الداخلي: أمراض «الشبهات» المتعلقة بالتصور والفكر والفهم الخاطئ، وأمراض «الشهوات» المتعلقة بالإرادة والهوى والرغبة القهرية.',
          bodyEn:
            'Known both as a standalone booklet and inside volume ten of Majmu al-Fatawa, Amrad al-Qulub wa Shifa’uha offers the cleanest doorway into Ibn Taymiyya’s moral psychology. Opening with a vivid medical analogy, he compares inner illness to a fevered body losing reliable taste—recoiling from nourishment while craving what harms it.\n\nWith calm analytical clarity, he separates two distinct families of inner distortion: ailments of confusion (misguided belief and perception) and ailments of desire (unruly appetite and compulsive longing).',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
        {
          headingAr: 'علاقة الرسالة بتصنيف الأمراض بين ما يدركه الفكر وما يغلبه الميل',
          headingEn: 'Why Separating Confusion From Craving Matters',
          contentType: 'editorial_study',
          bodyAr:
            'تربويًا ونفسيًا، يوفّر هذا التقسيم الثنائي أداة ذكية للغاية في فهم المشكلات البشرية. فمن يعاني من «شبهة» أو فكرة خاطئة عن نفسه أو عن ربه أو عن الناس يحتاج إلى علم هادئ، وحوار مقنع، وتوضيح للحقائق—ولا يُعالج بمجرد الصراخ أو الحرمان. أما من يعرف الحق بوضوح لكنه يعجز عن التوقف عن سلوك مؤذٍ، فمشكلته في «الإرادة والعادة والشهوة»، ويحتاج إلى تدريب سلوكي، وتغيير بيئة، ومجاهدة متدرجة ومؤازرة.\n\nوكم من خلل تربوي يقع حين نخلط بين الأمرين: فنوبّخ صاحب الفكرة المرتبكة بدل أن نجيب سؤاله بهدوء، أو نعظ صاحب العادة القهرية بنظرية عقلية جافة دون بناء بيئة تساعده على التغيير!',
          bodyEn:
            'Practically, that twofold division prevents a classic educational blunder. A person struggling with confusion or false assumptions needs calm clarification, dialogue, and sound knowledge—never scolding. Someone who already sees the truth yet keeps repeating harmful habits needs behavioral structure, safer surroundings, and steady, compassionate support.\n\nMixing the two wastes effort and deepens hurt: shaming confused seekers or lecturing trapped habits without real scaffolding.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب التشخيص الأخلاقي والوقاية',
      partLabelEn: 'Part II · Diagnosis of Pride, Envy & Anger',
      chapterNum: 2,
      titleAr: 'الحسد، والغضب، والكبر، وضرورة التدرج في الشفاء',
      titleEn: 'Envy, Anger, Pride & Gradual Healing',
      summaryAr: 'نظرة معمقة في كيفية تشخيص الداء وتوقّع ألم الدواء ومراعاة الصبر في طريق الإصلاح.',
      summaryEn: 'Exploring how naming root grievances prepares a person for patient, realistic recovery.',
      pages: [
        {
          headingAr: 'رصد أمراض القلب في الحياة اليومية: التنافس والحقد والتعلّق',
          headingEn: 'Everyday Patterns: Rivalry, Grudge & Over-Attachment',
          contentType: 'editorial_study',
          bodyAr:
            'تتناول الرسالة بواقعية صريحة كيف تتجسد هذه الأمراض في العلاقات البسيطة اليومية، وعلى رأسها «الحسد» بوصفه كراهية ما أنعم الله به على الغير، و«البغي والظلم» عند امتلاك القدرة أو النفوذ، والتعلق بالثناء والمناصب. وتكشف أن خطر هذه الأمراض لا يقف عند أذى الآخرين، بل ينال من سلامة صاحبها نفسه فيجعله ضيق الصدر، متوتر المزاج، غير قادر على فرح بسيط أو شكر صادق.\n\nأما الشفاء فيبدأ بصدق الاعتراف؛ لأن إنكار الجرح هو أكبر عائق أمام مداواته، ثم تجرّع شيء من ألم الصبر وتغيير العادة، كما يصبر المريض على مرارة الدواء لينال العافية.',
          bodyEn:
            'The treatise brings these ailments right into everyday life—spotting envy that resents another’s blessing, abuse of influence, and hungry dependence on applause. Crucially, it stresses that such states wound their host first, breeding tightness of chest, chronic irritability, and inability to enjoy honest gratitude.\n\nHealing opens with truthful acknowledgment—denying a wound blocks its care—followed by patient steadiness akin to accepting bitter medicine for lasting health.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
        {
          headingAr: 'التقارب مع الفهم النفسي الحديث والفرق الجوهري بينهما',
          headingEn: 'Bridging With Contemporary Therapy & Clear Limits',
          contentType: 'editorial_study',
          bodyAr:
            'حين نضع تقسيم الرسالة أمام علم النفس المعاصر، يظهر حوار خصب: فعلاج «أخطاء التصور» يلامس من بعيد العمل المعرفي الذي يفحص المعتقدات غير المنصفة، وعلاج «اندفاع الرغبة والعادة» يلامس التنظيم السلوكي وإدارة الانفعال والتعاطف مع النفس. لكن تبقى الخصوصية المعرفية واضحة: رسالة ابن تيمية تدرس صحة القلب الأخلاقية والروحية وتضع علاقة الإنسان بربه في المركز، بينما يدرس علم النفس السريري الاضطرابات النفسية والعصبية بأدوات قياس وتجربة وتصنيف طبي.',
          bodyEn:
            'Set beside modern therapy, the conversation is genuinely fruitful: examining distorted thoughts echoes cognitive work, and training unruly impulses echoes behavioral regulation. Still, their domains stay distinct: Ibn Taymiyya explores moral and spiritual health centered on relation to God, while clinical psychology studies mental and neurobehavioral disorders using empirical assessment and treatment.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق المعاصر',
      partLabelEn: 'Part III · Critique & Compassionate Application',
      chapterNum: 3,
      titleAr: 'التمييز الرحيم بين مرض القلب الأخلاقي والمرض النفسي الطبي',
      titleEn: 'Separating Moral Ailments From Medical Illness',
      summaryAr: 'شرط أمان أساسي عند قراءة هذا الكتاب اليوم: لا يجوز استخدام لغة أمراض القلوب لتجريح مرضى الاكتئاب أو القلق.',
      summaryEn: 'An essential modern safeguard: never weaponize heart-ailment language against depressed or anxious people.',
      pages: [
        {
          headingAr: 'ضابط أمان صارم: الكآبة السريرية ليست حسدًا ولا ضعف إيمان',
          headingEn: 'Safety Guardrail: Clinical Illness Is Not Moral Failure',
          contentType: 'conceptual_analysis',
          bodyAr:
            'قد يسيء بعض القراء فهم عنوان «أمراض القلوب وشفاؤها» فيظنون أن كل ضيق أو قلق أو انطفاء وجداني أو وسوسة هو مرض أخلاقي سببه التقصير الديني وحده. وتصر موسوعة الزاهد على الفصل الحاسم هنا: مرض القلب في لغة التزكية يشير إلى الكبر والحسد والظلم والنفاق والتعلق المذموم بالهوى؛ أما الاكتئاب السريري، والاضطراب ثنائي القطب، ونوبات الهلع، والوسواس القهري، فحالات طبية معترف بها تتطلب تقييمًا وعلاجًا مرخّصًا، ولا علاقة لها باتهام كرامة المصاب أو إيمانه.\n\nوبهذا الفصل نحمي الإنسان المتألم بالرحمة ونمنح الكتاب حقه ومقامه الصحيح.',
          bodyEn:
            'The very phrase “diseases of the heart” can be tragically misread to imply that every sadness, panic attack, or loss of vitality proves weak faith or moral rot. Zahed maintains a firm line: spiritual ailments name arrogance, envy, malice, hypocrisy, and harmful attachment; clinical depression, bipolar disorder, panic, and obsessive-compulsive illness are recognized health conditions requiring compassionate professional care.\n\nThat distinction protects hurting people and honors the treatise’s true intent.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
        {
          headingAr: 'خلاصة عملية: افحص نوع المشكلة قبل أن تختار الدواء',
          headingEn: 'Practical Takeaway: Diagnose the Layer Before Acting',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تترك لنا هذه الرسالة قاعدة ذكية لكل إنسان ومربٍّ: إذا واجهت صعوبة في نفسك أو في من ترعى، اسأل بهدوء: هل أصلها فكرة تحتاج توضيحًا، أم عادة تحتاج بيئة وتدرجًا، أم جرح وجداني يحتاج إنصاتًا ومواساة، أم خلل صحي يحتاج طبيبًا؟ فالتشخيص المتزن هو نصف الرحمة ونصف الشفاء.\n\nوحين يتأمل القارئ هذه الطبقات الأربع بإنصاف، يقلّ اندفاعه إلى الأحكام القاسية على نفسه وعلى غيره؛ فلا يتهم حزينًا بفساد القلب، ولا يتعالى على متعثر بالوعظ الجاف، بل يقدّم لكل موضع ما يناسبه من علم، أو رفقة صالحة، أو خطوة عملية صغيرة، أو رعاية طبية محترفة عند الحاجة.',
          bodyEn:
            'The book leaves one lucid rule for parents, mentors, and readers alike: when pain appears, pause and ask which layer is hurting—a belief needing clarity, a habit needing structure, an emotional wound needing listening, or a medical condition needing a clinician. Wise discernment is half of mercy.\n\nHolding those four layers cleanly slows harsh judgments: we stop accusing grieving people of moral failure and match each need with sound insight, steady companionship, gentle habit design, or licensed medical care.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-018'],
        },
      ],
    },
  ]),

  'WRK-022': buildChapters('WRK-022', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'كتاب الروح لابن القيم: دراسة الإنسان بين الجسد والحياة الباطنة',
      titleEn: 'Ibn al-Qayyim’s Kitab al-Ruh: Mind, Soul & Mystery',
      summaryAr: 'التعريف بأوسع دراسة تراثية تتناول أسئلة الروح والنفس والأحلام والموت والفوارق الفكرية حول ماهيتها.',
      summaryEn: 'Introducing Ibn al-Qayyim’s wide-ranging inquiry into spirit, soul, sleep, dreams, and human continuity.',
      pages: [
        {
          headingAr: 'إنسان يسأل عن أعماقه: ما الروح، وكيف تتفاعل مع الجسد والنوم؟',
          headingEn: 'Probing the Deepest Questions of Human Identity',
          contentType: 'bibliographic_note',
          bodyAr:
            'لم ينصرف ابن قيم الجوزية (ت ٧٥١ هـ / ١٣٥٠ م) عن الأسئلة الكبرى التي تشغل عقل الإنسان وقلبه حين يفكّر في الموت والنوم والذات والذاكرة والأحلام. فجمع في «كتاب الروح» إحدى وعشرين مسألة عميقة يستعرض فيها أقوال أهل التفسير والحديث والفلاسفة والمتكلمين، ثم يرجّح ما يراه أقرب إلى النصوص الصريحة والفطرة والعقل.\n\nوتبرز أهمية الكتاب لموسوعة النفس والإنسان من زاويتين: الأولى أنه يختص بمسألة بالغة الأهمية هي طبيعة «الروح» وصلتها بـ«النفس» والوعي، والثانية أنه نموذج لتعامل عالم مسلم مع أسئلة غيبية حساسة يحاول فيها التوفيق بين التواضع أمام حدود المعرفة الإنسانية وبين الجرأة في نقد الخلط والتعميم.',
          bodyEn:
            'In Kitab al-Ruh, Ibn al-Qayyim (d. 751 AH / 1350 CE) tackles twenty-one enduring questions surrounding sleep, dreams, mortality, consciousness, and the nature of the soul—weighing views from exegetes, hadith scholars, theologians, and philosophers alike.\n\nFor Zahed, its value runs along two axes: it directly investigates how spirit relates to self and body, and it illustrates a classical scholar wrestling thoughtfully with metaphysical mystery while critiquing reductionism.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-019'],
        },
        {
          headingAr: 'منهج المناقشة: عرض الآراء المتقابلة قبل الترجيح',
          headingEn: 'Fair Debate Before Choosing a Position',
          contentType: 'editorial_study',
          bodyAr:
            'يناقش ابن القيم في «كتاب الروح» قضايا خلافية دقيقة دون أن يخفي اختلاف العلماء فيها: مثل ماهية الروح وهل هي نفس قديمة أم مخلوقة لطيفة سارية في البدن؟ وهل تتطابق مع النفس أم تفترق عنها باعتبار الصفات؟ وهل تفنى الروح بموت الجسد أم تبقى مدركة في عالم البرزخ؟\n\nومنهجه في عرض الخلاف يستحق التأمل: إذ يورد حجج المخالفين كاملة أحيانًا ثم يناقشها بندّية علمية، فيدرّب القارئ على أن المسائل الفلسفية والكلامية الدقيقة تتسع للتأمل والبحث ولا تُحسم بشعارات متسرعة.',
          bodyEn:
            'Ibn al-Qayyim never hides disagreement inside the tradition. Across the book he examines whether the spirit is created and woven dynamically through the body, how it relates to the term nafs, and how consciousness endures beyond bodily death—setting out rival arguments candidly before offering his own reasoning.\n\nThat fair-minded debate reminds readers that subtle metaphysical questions call for humility rather than hasty slogans.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · أبرز المسائل النفسية واللغوية',
      partLabelEn: 'Part II · Key Themes: Soul, Dreams & Identity',
      chapterNum: 2,
      titleAr: 'الفارق بين الروح والنفس، وتصنيف المنامات، وأحوال النفس الثلاث',
      titleEn: 'Spirit vs. Self, Dream Types & Inner States',
      summaryAr: 'قراءة وافية لأقرب مسألتين للبحث النفسي داخل الكتاب: دلالة مصطلح النفس وأحوالها، وموقف ابن القيم من المنامات.',
      summaryEn: 'Exploring the closest intersections with psychology: shifting labels of the self and balanced interpretation of dreams.',
      pages: [
        {
          headingAr: 'ليست للإنسان ثلاث أرواح، بل نفس واحدة تتقلّب بين أحوال ثلاث',
          headingEn: 'One Human Self Moving Across Three Conditions',
          contentType: 'editorial_study',
          bodyAr:
            'يصحح «كتاب الروح» خطأً شائعًا قد يفهمه بعض القراء عند قراءة أوصاف «الأمّارة» و«اللوّامة» و«المطمئنة»: فهذه ليست ثلاث ذوات متناحرة تسكن داخل الجسد كأشخاص مختلفين، بل هي صفات وأحوال متعاقبة لنفس إنسانية واحدة قد ترتقي في ساعة فتطمئن، وتضعف في أخرى فتخطئ وتلوم نفسها، وتندفع في ثالثة وراء رغبة عاجلة.\n\nهذه الرؤية الموحّدة تحمي فهم الشخصية البشرية من التفتيت؛ فالإنسان قابل للتغير والارتقاء والانتكاس والمراجعة ما دام حيًا، فلا يُجمد أحدٌ في قالب صفة واحدة عابرة.',
          bodyEn:
            'Kitab al-Ruh corrects a frequent misreading of the Quranic phrases “commanding,” “self-reproaching,” and “tranquil” souls. These are not three separate spirits battling inside one skull, but shifting conditions of a single human self that may rest in calm faith one hour, feel honest remorse the next, and wrestle with impulse the third.\n\nThat unified vision guards personhood against rigid labeling: as long as a person lives, movement, repair, and growth stay open.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
        {
          headingAr: 'النوم والأحلام: وعي متزن يفرّق بين الرؤيا وحديث النفس',
          headingEn: 'Sleep & Dreams: Differentiating Mind From Mystery',
          contentType: 'editorial_study',
          bodyAr:
            'يعقد ابن القيم مباحث شيقة حول النوم وصلته باليقظة والموت، وحول تنوّع المنامات بين الرؤيا الصالحة، وحديث النفس النابع من هموم اليقظة وتمنياتها وخبراتها، والأحلام المقلقة التي لا يُبنى عليها حكم ولا قرار. ومن اللطيف أنه يلاحظ بوضوح أثر المزاج اليومي والانشغال العاطفي والذكريات في توليد صور المنام، بما يتسق مع الوعي المعاصر بأن النوم ليس مجرد توقف ميت، بل نشاط ذهني ووجداني مركّب.\n\nومع ذلك يرفض الخرافات والقلق الهوسي بتفسير كل تفصيلة منامية، مؤكّدًا أولوية اليقظة والعقل والعمل المسؤول.',
          bodyEn:
            'Engaging chapters explore sleep, waking awareness, and why dreams vary across uplifting true visions, waking preoccupations echoing into sleep, and distressing clutter best let go. Notably, Ibn al-Qayyim recognizes how daily emotions, memories, and temperament color nocturnal imagery—resonating with modern awareness that sleep remains mentally active rather than blank shutdown.\n\nAt the same time, he discourages anxious obsession over deciphering every dream, anchoring real judgment firmly in waking reason and ethical life.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الميزان النقدي والتوثيق',
      partLabelEn: 'Part III · Critical Appraisal & Verification',
      chapterNum: 3,
      titleAr: 'فصل المسائل الغيبية عن نطاق التجربة العلمية',
      titleEn: 'Honoring the Boundary Between Mystery & Science',
      summaryAr: 'التعامل المنهجي الأمين مع قضايا الكتاب الغيبية والتنبيه الصريح إلى ما يحتاج إلى تحقق حديثي أو طبعي.',
      summaryEn: 'Keeping metaphysical inquiry distinct from empirical science and flagging secondary reports for verification.',
      pages: [
        {
          headingAr: 'تواضع العلم أمام الغيب، وتواضع القارئ أمام الخلاف التوثيقي',
          headingEn: 'Humility Before the Unseen & Citation Caution',
          contentType: 'conceptual_analysis',
          bodyAr:
            'أكثر ما يميّز القراءة الرصينة لـ«كتاب الروح» هو التمييز الحاسم بين طبقتين: قضايا نفسية ولغوية وتربوية يمكن مناقشتها ومقارنتها بملاحظات علم النفس الحديث (مثل وحدة النفس وأحوالها وتفاعل الوعي والنوم)، وقضايا غيبية محضة (مثل أحوال البرزخ والتقاء أرواح الموتى) لا يملك المختبر التجريبي أدوات إثباتها أو نفيها، فمرجعها الوحيد هو النصوص الصحيحة الثابتة.\n\nكما ينبغي التحلي بأمانة توثيقية واضحة: فقد ناقش العلماء بعض المرويات والآثار الواردة في «كتاب الروح» (ومنها مسألة نسبته التامة في بعض تفاصيلها أو درجة أحاديث مفردة فيه)، لذا لا يُعتمد أي نقل حديثي من الكتاب منفردًا قبل مراجعته في مصادره الحديثية الأصلية.',
          bodyEn:
            'Sound reading separates two distinct layers inside Kitab al-Ruh: linguistic and psychological insights open to dialogue with contemporary study (such as the unified self across shifting states and waking echoes inside dreams), and unseen metaphysical claims (such as the intermediate realm after death) lying wholly outside laboratory instruments and resting exclusively on verified revelation.\n\nBibliographic honesty also notes that scholars have debated specific secondary reports included in the book; no isolated hadith citation should be taken from it without independent authentication.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-019'],
        },
        {
          headingAr: 'قيمة الكتاب في حفظ كرامة الإنسان أمام الاختزال المادي',
          headingEn: 'Protecting Human Depth Against Flat Materialism',
          contentType: 'conceptual_analysis',
          bodyAr:
            'رغم كل ما حققه علم الأعصاب من دقة مدهشة في قراءة الجسد والدماغ، يبقى «كتاب الروح» تذكيرًا هادئًا بأن الإنسان أوسع من معادلة كيميائية، وأن سؤاله عن المعنى والخلود والكرامة جزء أصيل من حقيقته. وتلك بالضبط هي النغمة التي تجمع البحث الأمين بالاحترام العميق للإنسان في موسوعة الزاهد.\n\nوفي الوقت نفسه، يدفعنا تمحيص ابن القيم إلى أن نكون أمناء حين نتحدث عن النفس والروح: نلتزم بالوقار أمام الغيب الذي لا نراه، ونرحّب بالعلم التجريبي فيما يرصده داخل الدماغ والسلوك والنوم، ونربط دائمًا بين صحة الوعي الباطن وبين صدق السلوك وأثره الرحيم في حياة الناس.',
          bodyEn:
            'Even alongside breathtaking advances in neuroscience, Kitab al-Ruh offers a calm reminder that a human being is more than chemical circuitry, and that longing for meaning, dignity, and enduring purpose belongs deeply to human truth.\n\nAt the same time, Ibn al-Qayyim’s candor invites intellectual honesty: reverence before the unseen, openness to empirical study of sleep and cognition, and a lasting link between inner depth and merciful conduct toward others.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
      ],
    },
  ]),
};
