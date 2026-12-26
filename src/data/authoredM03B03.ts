import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 11 Authorship — Volume III, Book M03.B03 (الانفعالات والمشاعر — Emotions & Feelings)
 * ALL 14 immutable IDs: M03.B03.C01.S01.A01 through A14.
 *
 * Carefully distinguishes:
 * - Natural human emotions from moral heart ailments (Vol II Book 3) and clinical disorders.
 * - Everyday psychological gratitude (A11) from spiritual station of Shukr (Vol II Book 4).
 * - Jealousy (A06) from Envy (Vol II Book 3).
 * - Emotional trigger & regulation of Anger/Fear (A02/A03) from motivational drives (Vol II Book 2).
 *
 * Depth tiers honored naturally:
 * - Level 4 (Encyclopedic Integrated): A01, A02, A03, A04, A14
 * - Level 3 (Analytical Study): A06, A07, A10, A12
 * - Level 1–2 (Introductory / Explanatory): A05, A08, A09, A11, A13
 *
 * Pure Arabic prose paired with independent idiomatic English prose.
 * Zero raw IDs/tags/Latin leaks, zero fabricated quotes/hadith numbers/pages.
 * Internal editorial publication ONLY; human specialist review remains `not_started`.
 */

export const AUTHORED_M03_B03: Record<string, FullArticleContent> = {
  'M03.B03.C01.S01.A01': {
    articleId: 'M03.B03.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-015', 'WRK-032', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): يفتتح كتاب الانفعالات والمشاعر بالتمييز الدقيق بين الانفعال والشعور والعاطفة والمزاج، ثم يدرس الحب الصحي والتعلق المتزن.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): opening Emotions & Feelings by distinguishing emotion, feeling, affection, and mood before examining healthy love and balanced attachment.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية مستقلة حول التعلق والعلاقات الأسرية'],
    openVerificationItemsEn: ['Independent human Sharia and psychological reviews on attachment and love'],
    sections: [
      {
        key: 'emotion_glossary',
        headingAr: 'قبل الحديث عن الحب: ما الفرق بين الانفعال والشعور والعاطفة والمزاج؟',
        headingEn: 'Before Love: Separating Emotion, Feeling, Affection, and Mood',
        epistemicTag: 'P',
        bodyAr:
          'تستخدم لغة الناس كلمات مثل «انفعال» و«شعور» و«عاطفة» و«مزاج» كأنها مترادفات، لكن التمييز الهادئ بينها يوضح خريطة الداخل الإنساني كثيرًا. فالانفعال استجابة قصيرة سريعة تجمع بين إحساس داخلي وتغيّر جسدي — كنبض متسارع أو شدّ في الكتفين — وميل فوري للسلوك عند مواجهة حدث مفاجئ. والشعور هو الإدراك الواعي الذي يقرأ تلك الاستجابة ويسميها («أشعر بارتياح» أو «أشعر بانقباض»). أما العاطفة فميل وجداني أعمق وأطول عمرًا يتعلق بشخص أو قيمة أو معنى، كحب الوالدين أو الولاء لوطن. وأما المزاج فحالة خلفية أهدأ وأطول مدةً قد لا يرتبط سببها بحدث واحد محدد، كفتور يصاحب قلة النوم أو تعب أسبوع شاق.\n\nبهذا الترتيب تصبح المشاعر لغةً طبيعية يفهم الإنسان عبرها ما يهمه وما يؤلمه وما يحتاجه، لا عيبًا في عقله ولا فوضى ينبغي إخمادها.',
        bodyEn:
          'Everyday speech blends emotion, feeling, affection, and mood, yet gentle clarity helps read inner life far better. An emotion is a rapid, brief response tying appraisal to bodily shifts—racing pulse, tight shoulders—and an impulse to act. A feeling is conscious awareness naming that state ("I feel relief," "I feel tight"). Affection runs deeper and lasts longer, attached to people, places, or cherished values. Mood acts like background weather lasting hours or days, often without one single trigger.\n\nSeen clearly, feelings serve as human language signaling what matters, what hurts, and what needs care—never flaws to silence.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'healthy_love_faces',
        headingAr: 'وجوه الحب في حياة الإنسان: من المودة الأسرية إلى الرحمة بالخلق',
        headingEn: 'Faces of Love: From Family Bonds to Quiet Mercy',
        epistemicTag: 'Q',
        bodyAr:
          'يتعامل القرآن الكريم مع الحب بوصفه طاقة كريمة ومكوّنًا فطريًا راسخًا، لا ضعفًا يُستحى منه. وفي وصف الحياة الزوجية تبرز آية سورة الروم (الآية ٢١): ﴿وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾، فتجعل السكينة والمودة والرحمة أركان القرب الإنساني. وفي السيرة النبوية الصحيحة لم يخفِ النبي صلى الله عليه وسلم محبته لعائلته وأصحابه وحفيده، بل علّم أن الرحمة بالصغار والوفاء للرفاق من علامات حياة القلب.\n\nيتسع الحب الصحي لدوائر متعددة ومتكاملة: محبة الله التي تضبط البوصلة وتمنع استعباد القلوب، وبر الوالدين ومودة الزوج والولد، والصداقة الصادقة القائمة على الستر والإنصاف، وحب الجمال والعمل المتقن، والرحمة العامة بسائر خلق الله.',
        bodyEn:
          'The Quran honors love as noble and innate rather than a weakness to hide. Speaking of marriage, Surah al-Rum (30:21) anchors companionship in tranquility, affection, and mercy. Authentic Prophetic life likewise showed open tenderness toward family, children, and loyal friends—marking compassion as the sign of an alive heart.\n\nHealthy love fills multiple circles without rivalry: love for God guiding the moral compass, warmth inside family, honest friendship, care for worthy craft, and broad mercy toward humanity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008'],
      },
      {
        key: 'love_vs_attachment',
        headingAr: 'حين يختلط الحب بالتملّك أو التعلّق المرهق',
        headingEn: 'Where Healthy Love Parts Ways With Possessiveness',
        epistemicTag: 'E',
        bodyAr:
          'توضح أبحاث التعلق التي وضع أسسها جون بولبي أن حاجة الإنسان إلى الأمان والقبول حاجة أصيلة منذ الطفولة، لكن التعب يبدأ حين ينزلق الحب إلى تعلّق خانق يلغي استقلالية الطرفين. فالحب الصحي يفرح بنمو الآخر ويحترم حدوده وقدرته على الاختيار والكرامة، بينما التملّك يراقب الخطوات ويغار من كل نجاح ويهدد بالانفصال عند أبسط خلاف.\n\nومثل ذلك يظهر في التوازن الداخلي: فقد عالج ابن حزم في «الأخلاق والسير» و«مدارج السالكين» لابن القيم مخاطر استسلام القلب لتعلق يُفقد الإنسان رشده ووقاره. المودة الناضجة تجمع بين دفء القرب وبين حرية النفس التي تحمي كرامتها إن غاب الطرف الآخر أو تغيرت الأيام.',
        bodyEn:
          'Attachment research anchored by John Bowlby affirms how deeply humans need reliable closeness. Trouble starts when care slips into anxious possession erasing both people’s dignity: healthy love rejoices in another’s growth and respects boundaries, while possessiveness monitors steps, fears independence, and twists affection into control.\n\nClassical moralists like Ibn Hazm and Ibn al-Qayyim similarly cautioned against attachments that hollow out reason and self-respect. Mature love unites warmth with dignified freedom.',
        citationIds: ['REF-E-001', 'REF-T-004', 'REF-T-008'],
      },
      {
        key: 'ethics_of_care',
        headingAr: 'مروءة الحب: أن لا تستغل احتياج من يحبك',
        headingEn: 'The Chivalry of Love: Never Exploiting Another’s Need',
        epistemicTag: 'I',
        bodyAr:
          'أصدق اختبار لمحبتك لشخص ليس شدة كلماتك حين تسير الأمور كما ترغب، بل عدالتك ورفقك حين يغضب، أو حين يختلف معك في الرأي، أو حين يكون ضعيفًا ومحتاجًا إلى مساندتك. استخدام مشاعر الآخر للضغط عليه أو إذلاله أو ابتزازه باسم «المودة» خيانة لمعنى الحب ذاته. أما الزهد التحرري فيمنح القلب قدرة نادرة على البذل النقي دون أن ينتظر امتلاك الطرف الآخر مقابل ذلك.',
        bodyEn:
          'Love proves its quality less through glowing words during easy hours than through justice during disagreement or vulnerability. Turning affection into leverage or guilt betrays care itself. Inner freedom gives love the grace to offer kindness cleanly without seeking to own the other person.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
    ],
    misconceptionsAr: [
      'اعتبار التحكم والغيرة القاسية ومراقبة الخصوصية دليلًا على شدة الحب.',
      'مساواة الحب الصادق بالتنازل الكامل عن الكرامة أو القبول بالإيذاء المستمر.',
    ],
    misconceptionsEn: [
      'Mistaking controlling jealousy or snooping for intense devotion.',
      'Equating sincere love with erasing personal dignity or enduring ongoing harm.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد فتور الاندفاع العاطفي بعد سنوات الزواج علامة على زوال الحب؟',
        a: 'لا؛ الحماس المتوقد بطبعه حالة أولية متقلّبة، ثم يتحول الحب الناضج إلى مودة أعمق ورحمة وأمان ووفاء يومي. الفتور المؤقت يحتاج تجديد الاهتمام والتواصل الهادئ لا الذعر.',
      },
    ],
    faqsEn: [
      {
        q: 'Does calmer passion after years of marriage mean love died?',
        a: 'No. Early spark naturally softens into steadier affection, safety, loyalty, and shared mercy. Quiet seasons call for gentle renewal and honest presence rather than panic.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-004', 'REF-T-008', 'REF-E-001', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A02': {
    articleId: 'M03.B03.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-014', 'WRK-030', 'WRK-039'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): يفصل بين الخوف الطبيعي الواقي، والقلق النفسي اليومي، واضطرابات القلق السريرية، مع أثر الجسد والذاكرة.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): distinguishing protective fear, everyday worry, and clinical anxiety disorders, noting bodily and memory echoes.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة سريرية وشرعية بشرية حول الرهاب والهلع واضطرابات القلق'],
    openVerificationItemsEn: ['Independent clinical and Sharia reviews on phobias, panic, and anxiety disorders'],
    sections: [
      {
        key: 'protective_system',
        headingAr: 'الخوف حارس أمين حين يبقى في حجمه الطبيعي',
        headingEn: 'Fear as a Faithful Guard While Kept to Scale',
        epistemicTag: 'P',
        bodyAr:
          'يتخيل كثيرون أن الشجاعة تعني ألا يخاف الإنسان أبدًا. الحقيقة البيولوجية والنفسية أبسط وأرحم: الخوف إنذار فطري أودعه الله في الإنسان لحماية حياته. حين ترى سيارة مسرعة نحوك أو تقف على حافة غير آمنة، يرفع الجسم ضربات القلب والانتباه في أجزاء من الثانية كي يبتعد عن الخطر. دون هذه الاستجابة الفطرية ما بقي الإنسان سالمًا.\n\nالفارق الجوهري يبدأ حين تتسع دائرة الإنذار من خطر حاضر ملموس («خوف واقعي») إلى توقع تهديدات غامضة أو بعيدة في المستقبل («قلق وتخوّف»). وهنا قد يضطرب الجسد ويشد التنفس وتدور الذاكرة حول صور مخيفة رغم أمان الغرفة التي يجلس فيها الإنسان.',
        bodyEn:
          'Courage never means feeling zero fear. Physically and psychologically, fear is a built-in alarm defending life: before a speeding car or fragile ledge, heart rate and focus jump instantly to move you toward safety.\n\nTrouble emerges when the alarm widens from concrete present danger (realistic fear) toward vague, imagined future threats (worry and anxiety). Then muscles tighten and breath shortens even inside a completely safe room.',
        citationIds: ['REF-P-005', 'REF-P-004'],
      },
      {
        key: 'memory_and_body',
        headingAr: 'كيف تزرع الذاكرة والجسد استجابة خوف تتكرر؟',
        headingEn: 'How Body and Memory Echo Past Threat',
        epistemicTag: 'P',
        bodyAr:
          'من المفيد أن يعرف القارئ أن الخوف لا يصنعه الفكر المجرد وحده؛ فقد تترك حادثة سيارة أو موقف إحراج علني أو بيئة منزلية متوترة بصمة عميقة في الذاكرة الجسدية. وعند سماع صوت مشابه أو دخول مكان قريب من ذلك السياق، يرسل الجسم إشارة إنذار قبل أن يتذكر العقل تفاصيل القصة أصلًا. هذا يفسّر لماذا ينفزع إنسان من موقف يراه الآخرون بسيطًا؛ فجسمه يقرأ فيه أثرًا قديمًا لا يراه الواقفون بجانبه.',
        bodyEn:
          'Fear does not arise solely from abstract thoughts. A crash, public humiliation, or tense childhood home can leave lasting bodily imprints. Later, a similar tone of voice or crowded hallway sets off alarm before conscious memory even connects the dots—explaining why a moment looks tiny to bystanders yet feels huge inside.',
        citationIds: ['REF-P-005', 'REF-E-001'],
      },
      {
        key: 'anxiety_disorders',
        headingAr: 'متى يتحول الخوف والقلق إلى حالة تستحق رعاية طبية؟',
        headingEn: 'When Fear Crosses Into a Clinical Condition',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المراجع الطبية المعتمدة أن الخوف الطبيعي والقلق العابر قبل امتحان أو خبر عائلي هما جزء لا يتجزأ من الحياة البشرية. أما حين يمتد القلق شهورًا دون توقف، أو تتكرر نوبات الهلع المفاجئة مع خفقان ودوخة وشعور بالاختناق، أو يتحكم الرهاب الشديد في تجنب الخروج أو العمل أو العلاقات، فتصبح المسألة اضطرابًا صحيًا معترفًا به لا ضعف شخصية ولا قلة إيمان.\n\nوقد رسّخ أبو زيد البلخي منذ قرون مبدأ الفصل بين الفزع المفرط وبين الإدانة الأخلاقية، كما أكدت السنة النبوية شرعية التداوي في قول النبي صلى الله عليه وسلم بأن لكل داء شفاء. وطلب العلاج النفسي أو الطبي هنا فعل رشد وتوكل صحيح.',
        bodyEn:
          'Major medical classifications distinguish everyday worry before an exam or family uncertainty from persistent clinical anxiety. When relentless dread endures for months, sudden panic surges bring chest tightness and dizziness, or sharp avoidance locks someone out of work or daily life, the issue becomes a recognized health condition—never weak character or failed faith.\n\nAbu Zayd al-Balkhi separated overwhelming distress from moral blame centuries ago, and Prophetic teaching affirms seeking remedy as sound trust in God.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-T-002', 'REF-S-001'],
      },
      {
        key: 'courage_and_mercy',
        headingAr: 'الشجاعة في مواجهة الخوف والرفق بالخائف',
        headingEn: 'Courage Alongside Fear and Gentleness With the Afraid',
        epistemicTag: 'I',
        bodyAr:
          'الفروسية الحقيقية ليست إنكار الخوف، بل التقدم بخطوة هادئة محسوبة في حضوره. والتعامل الرحيم مع طفل أو قريب يخاف لا يبدأ بالسخرية منه أو دفعه بعنف إلى مواجهة تفوق طاقته، بل بالتصديق الهادئ على شعوره، وبناء الأمان بالتدرّج الصغير. وحين يتعلم الإنسان أن يسمي مخاوفه بصدق ويعرضها على ميزان الواقع والأسباب المتاحة، يبدأ الإنذار المبالغ فيه بالخفوت خطوة بعد خطوة.',
        bodyEn:
          'Real courage is taking one calm, measured step while fear still stands nearby. Mercy toward a frightened child or relative refuses mockery or harsh forcing; it validates the feeling steadily and rebuilds confidence in small safe steps.',
        citationIds: ['REF-I-001', 'REF-T-007'],
      },
    ],
    misconceptionsAr: [
      'وصف الخائف أو المصاب بنوبات الهلع بأنه ضعيف الإيمان أو قليل التوكل.',
      'ظن أن تجنب كل ما يثير قلقًا بسيطًا يحل المشكلة؛ بينما الهروب المستمر يزيد حساسية الإنذار غالبًا.',
    ],
    misconceptionsEn: [
      'Calling someone fearful or experiencing panic weak in faith.',
      'Assuming total avoidance cures everyday anxiety, when endless dodging often heightens alarm.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الخوف من المرض أو المستقبل دليلًا على نقص الإيمان؟',
        a: 'لا؛ الإنسان مخلوق يتفاعل مع المجهول والأذى. الإيمان يعين على السكينة والأخذ بالأسباب وطلب الرعاية الطبية، لكنه لا يمنع شعور الخوف الفطري ولا يجرّم صاحبه.',
      },
    ],
    faqsEn: [
      {
        q: 'Does fearing illness or an uncertain future prove weak faith?',
        a: 'No. Humanity naturally reacts to uncertainty and vulnerability. Faith anchors calm, practical action, and care—it never shames natural fear.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-002', 'REF-T-007', 'REF-E-001', 'REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A03': {
    articleId: 'M03.B03.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-007', 'WRK-010', 'WRK-014'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): يتناول الغضب كانفعال بشري (مفصولًا عن محوره كدافع في المجلد الثاني) مع مهارات التهدئة والفرق بين الحزم والعدوان.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): addressing anger as an acute emotional response—distinct from its Vol II drive profile—with de-escalation skills and non-violent boundaries.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية وحقوقية بشرية حول ضبط الغضب ومنع تبرير العنف'],
    openVerificationItemsEn: ['Independent Sharia, clinical, and safeguarding reviews on anger and violence prevention'],
    sections: [
      {
        key: 'anger_signal',
        headingAr: 'الغضب إنذار عن حدٍّ مُنتهَك لا ترخيصٌ للإيذاء',
        headingEn: 'Anger Signals a Crossed Boundary—Not a License to Harm',
        epistemicTag: 'I',
        bodyAr:
          'الغضب في أصله ليس رذيلة يجب محوها من النفس، بل طاقة دفاعية حادة تتحرك حين يشعر الإنسان بظلم، أو إهانة، أو تهديد لحق أو كرامة، أو حين يتراكم التعب والخذلان طويلًا حتى تضيق السعة. إن الذي لا يغضب أبدًا من الظلم الصريح قد يعاني من تبلّد لا من فضيلة؛ لكن المعضلة تبدأ حين يختطف الغضب دفة اللسان واليد، فيتحوّل إلى أذى يطال البريء أو يدمّر علاقة ثم يترك ندمًا ثقيلًا.',
        bodyEn:
          'At its root, anger is not a flaw to erase; it is sharp protective energy flaring when dignity feels violated, injustice appears, or exhaustion finally overflows. Complete indifference to cruelty signals numbness rather than virtue. Harm starts the moment anger takes the wheel of voice and hand, wounding innocent people and leaving heavy regret behind.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
      {
        key: 'prophetic_guidance',
        headingAr: 'تعريف القوة في السنة: ليس الشديد من يغلب الناس بل من يملك نفسه',
        headingEn: 'Strength Redefined: Mastery Over Oneself Before Others',
        epistemicTag: 'S',
        bodyAr:
          'يعيد التوجيه النبوي الصحيح في الصحيحين تعريف الرجولة والقوة من أساسها؛ فلم يجعل الشجاعة في الصراخ أو الغلبة البدنية، بل في ضبط النفس عند اشتعال الغضب، وأوصى السائل بوصية وجيزة عميقة: «لا تغضب». ويمدح القرآن الكريم في سورة آل عمران (الآية ١٣٤) الكاظمين الغيظ والعافين عن الناس بوصفهم أصحاب إحسان رفيع.\n\nوتؤكد موسوعة الزاهد هنا ضابطًا أخلاقيًا حاسمًا: لا يجوز استخدام «كظم الغيظ» لإسكات المظلومين أو إجبار ضحايا العنف على الصمت، كما لا يجوز تبرير الضرب أو السب أو الترهيب داخل البيت بحجة «أنا عصبي وسريع الغضب». الغضب شعور مشروع أحيانًا؛ أما العنف والعدوان فاختيار مرفوض ومسؤولية كاملة.',
        bodyEn:
          'Authentic Prophetic teaching overturns shallow ideas of toughness: genuine strength belongs to the one who holds steady during anger, not the one who overpowers others physically. Surah Ali Imran (3:134) likewise honors those who restrain fury and act with grace.\n\nOne ethical boundary stays firm: restraining anger never silences victims facing ongoing abuse, and "having a quick temper" never excuses shouting, threats, or violence at home. Anger can be understandable; aggression remains unacceptable.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
      },
      {
        key: 'deescalation',
        headingAr: 'ماذا يحدث في الجسد، وكيف نقطع شرارة التصعيد؟',
        headingEn: 'Inside the Escalation Wave and How to Break It',
        epistemicTag: 'P',
        bodyAr:
          'حين يشتعل الغضب يتدفق التوتر في الصدر والفك واليدين، ويرتفع الصوت تلقائيًا، ويختصر العقل كل تاريخ الشخص الآخر في الخطأ الذي وقع للتو. من المستحيل تقريبًا حل خلاف معقّد في ذروة هذا الفوران. ولذلك تنصح أبحاث تنظيم الانفعال — متوافقةً في المبدأ مع الإرشاد النبوي بتغيير الوضعية والسكوت والوضوء — بخطوة بسيطة فاعلة: إيجاد فاصل زمني قصير قبل الرد.',
        bodyEn:
          'As anger spikes, chest and jaw clench, volume climbs, and memory shrinks the other person down to one offending moment. Resolving complex conflict mid-surge rarely succeeds. Emotion-regulation science—echoing practical Prophetic guidance to pause, lower posture, and step away—relies on inserting cooling distance before speaking.',
        bulletsAr: [
          'أبطئ الإيقاع: تنفس بعمق لثوانٍ وأرخِ الكتفين والفكين، فالجسد الهادئ يرسل إشارة أمان للدماغ.',
          'غيّر المكان مؤقتًا بعبارة محترمة واضحة: «أحتاج ربع ساعة لأهدأ ثم نكمل الحديث باحترام».',
          'ابحث عن الشعور الأهدأ تحت الغضب: هل أُصبت بإحباط أم خوف أم شعور بقلة التقدير أم مجرد إرهاق؟',
          'إن وقع تجاوز منك فاعتذر بوضوح واصفًا خطأك دون تبرير؛ فالاعتذار الشجاع يرمّم الثقة.',
        ],
        bulletsEn: [
          'Slow the body first: unclamp jaw and shoulders and draw slow steady breaths.',
          'Take respectful distance: "I need fifteen minutes to cool down so we can talk fairly."',
          'Look underneath the spark: is hurt, fear, disrespect, or plain fatigue hiding beneath anger?',
          'If you crossed a line, apologize plainly without excuses; honest repair rebuilds trust.',
        ],
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-T-002'],
      },
      {
        key: 'medical_note',
        headingAr: 'متى يستدعي الغضب المتكرر تقييمًا متخصصًا؟',
        headingEn: 'When Recurring Outbursts Need Professional Help',
        epistemicTag: 'P',
        bodyAr:
          'إذا تكررت نوبات انفجار غاضبة خارجة عن السيطرة، أو ارتبطت بأذى جسدي أو تكسير أو ندم متلاحق يعطّل الأسرة والعمل، فقد تختبئ خلفها ضغوط متراكمة أو صدمات أو اضطرابات مزاجية أو عصبية تتطلب تقييمًا علاجيًا أو طبيًا مرخّصًا. طلب الدعم هنا يحفظ كرامة الإنسان ويحمي من حوله.',
        bodyEn:
          'When explosive flare-ups keep breaking out despite genuine effort—bringing intimidation, broken items, or deep harm to loved ones—underlying trauma, mood conditions, or chronic strain may be driving the surge. Licensed evaluation protects both the person and everyone beside them.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الهدوء والحزم وبين الضعف؛ فقول «لا» بنبرة هادئة أشد هيبة وأكثر أثرًا من الصراخ.',
      'ترويج فكرة أن التفريغ العنيف أو الصراخ المستمر ينظّف الغضب؛ إذ كثيرًا ما يرفع شدة الاستثارة.',
    ],
    misconceptionsEn: [
      'Confusing calm firmness with weakness, when quiet boundaries carry far more authority than yelling.',
      'Believing punching things or screaming vents anger safely, when aggressive venting often escalates arousal.',
    ],
    faqsAr: [
      {
        q: 'هل كبت الغضب تمامًا أفضل من التعبير عنه؟',
        a: 'لا الكبت الصامت المؤذي ولا الانفجار الجارح صحي. المسار المتزن هو تهدئة الجسد أولًا، ثم التعبير الواضح المهذّب عمّا ضايقك وما تحتاجه دون إهانة أو تهديد.',
      },
    ],
    faqsEn: [
      {
        q: 'Is bottling anger silently better than expressing it?',
        a: 'Neither silent swallowing nor explosive yelling serves health. Let your pulse cool, then state clearly what hurt and what boundary you need—without contempt or threat.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-002', 'REF-T-004', 'REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A04': {
    articleId: 'M03.B03.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-007', 'WRK-030', 'WRK-039', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): يصون مساحة الحزن المشروع ويفصل بصرامة ورحمة بين الحزن الطبيعي والاكتئاب السريري دون أي لوم أو وصم.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): honoring legitimate grief and strictly separating natural sadness from clinical depression without shame or blame.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة سريرية وشرعية بشرية حول الحزن الممتد والاكتئاب وإرشادات الأمان'],
    openVerificationItemsEn: ['Independent clinical and Sharia reviews on prolonged grief, depression, and safety'],
    sections: [
      {
        key: 'human_grief',
        headingAr: 'الحزن شاهدٌ على محبة القلب لا عيبٌ في الإيمان',
        headingEn: 'Sadness Witnesses a Loving Heart, Not Weak Faith',
        epistemicTag: 'S',
        bodyAr:
          'عندما يفقد إنسان عزيزًا، أو تتعثر أمنية انتظرها سنوات، أو يشاهد ألم مظلوم، فإن الحزن الذي ينقبض له الصدر ليس تمرّدًا على القضاء ولا قلة صبر. في السيرة النبوية الصحيحة دمعت عينا النبي صلى الله عليه وسلم يوم وفاة ابنه إبراهيم، وأوضح أن العين تدمع والقلب يحزن ولا نقول إلا ما يرضي ربنا. هذا المشهد النبوي الرحيم يهدم من جذورها كل قسوة تدّعي أن المؤمن الصادق لا يبكي ولا ينكسر أمام الفقد.\n\nكما أن الاعتراف بالحزن ومشاركته مع شخص أمين يخففان ثقله، بينما يؤدي التظاهر المستمر بالتماسك وإلقاء جمل مبتذلة مثل «لا تحزن، هناك من هو أسوأ منك» إلى زيادة الوحدة والشعور بالذنب فوق الألم الأصلي.',
        bodyEn:
          'When someone loses a loved one, watches a long hope fall apart, or witnesses suffering, the ache in the chest does not signal rebellion or weak faith. Authentic Prophetic tradition preserves the Prophet weeping upon the death of his infant son Ibrahim—affirming that eyes shed tears and hearts grieve while speech remains anchored in faith. That tender moment sweeps away every cruel demand that believers act numb.\n\nAcknowledging grief beside trustworthy company lightens its weight, whereas brushing pain away with clichés like "others have it worse" adds loneliness and shame atop real sorrow.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-I-001'],
      },
      {
        key: 'sadness_vs_depression',
        headingAr: 'الخط الفاصل الرحيم بين الحزن الطبيعي والاكتئاب السريري',
        headingEn: 'The Vital Line Between Grief and Clinical Depression',
        epistemicTag: 'P',
        bodyAr:
          'الحزن الطبيعي مرتبط عادةً بخسارة أو موقف مفهوم، وتأتي موجاته ثم تخفّ أحيانًا عند سماع ذكرى لطيفة أو مؤازرة صديق، وتبقى قيمة الإنسان في عين نفسه محفوظة نسبيًا. أما الاكتئاب السريري فحالة طبية معترف بها قد تطول أسابيع أو شهورًا وتخمد معها القدرة على الفرح حتى بأحب الأشياء، وترافقها اضطرابات واضحة في النوم والشهية والطاقة والتركيز، وقد يتسلل شعور ثقيل بالانطفاء أو انعدام القيمة.\n\nوموسوعة الزاهد تقف موقفًا صلبًا هنا: الاكتئاب ليس «كسلًا» ولا «بعدًا عن الله» ولا «دلعًا نفسيًا»؛ هو مرض يستحق احترامًا ومؤازرة وتقييمًا من طبيب أو معالج نفسي مرخّص، وتتكامل فيه الرعاية الطبية والنفسية مع الرحمة والدعاء والبيئة المساندة.',
        bodyEn:
          'Ordinary sadness usually connects to a recognizable loss, rises and ebbs in waves, still allows brief warmth from kind memories or friends, and leaves basic self-worth intact. Clinical depression is a recognized medical condition where emptiness or numbness lingers across weeks, dulling pleasure, sleep, appetite, concentration, and energy.\n\nDepression is not laziness, ingratitude, or spiritual failure. It calls for dignity, steady companionship, and licensed medical or psychological care—working harmoniously alongside faith and prayer.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-T-002'],
      },
      {
        key: 'safe_support',
        headingAr: 'ماذا يحتاج الحزين فعلًا، ومتى يصبح التدخل الفوري ضروريًا؟',
        headingEn: 'What Grieving People Need—and When Urgent Support Matters',
        epistemicTag: 'E',
        bodyAr:
          'أفضل ما يقدّمه الأهل والصديق لإنسان يمرّ بحزن ثقيل هو حضور صامت صادق: أن تجلس بقربه، وتسمعه دون مقاطعة أو محاضرة سريعة، وتعينه في مهمة يومية صغيرة كطعام أو مشوار. وحين يطول الانطفاء وتغدو الحياة ثقيلة للغاية أو تظهر أفكار باليأس التام أو تمني الأذى للنفس، يصبح التواصل العاجل مع طبيب نفسي أو جهة مساعدة صحية مرخّصة أولويةً قصوى لحماية الحياة وكرامتها دون أي تأخير أو خجل.',
        bodyEn:
          'The finest gift for someone grieving is quiet, honest presence—listening without rushing to lecture, and lifting small practical chores like a meal or errand. Whenever deep heaviness turns crushing or thoughts of hopelessness or self-harm appear, reaching out promptly to a licensed clinician or local emergency support service becomes an urgent priority safeguarding life and dignity.',
        citationIds: ['REF-E-002', 'REF-P-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الحزن الممتد أو البكاء بعد فقد كبير ضعفًا في الرضا بقضاء الله.',
      'تأجيل زيارة المختص النفسي في الاكتئاب بحجة أن الوقت وحده سيكفي دائمًا.',
    ],
    misconceptionsEn: [
      'Equating sorrow and tears after major loss with weak acceptance of God’s decree.',
      'Delaying clinical care for severe depression under the belief time alone always heals it.',
    ],
    faqsAr: [
      {
        q: 'كيف أواسي شخصًا حزينًا دون أن أقول كلمة خاطئة؟',
        a: 'تكفي عبارة بسيطة صادقة مثل: «أنا معك، ومقدر لثقل ما تمر به، وإن أحببت الكلام أو الصمت فأنا بجانبك». الصدق والقرب أعمق أثرًا من الحلول المتسرعة.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I comfort someone grieving without saying the wrong thing?',
        a: 'Simple presence speaks loudest: "I am here with you, this is genuinely heavy, and we can talk or sit quietly whenever you wish."',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-002', 'REF-E-002', 'REF-P-001', 'REF-P-002', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A05': {
    articleId: 'M03.B03.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-019', 'WRK-029'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تفسيرية): يعيد للبهجة والسرور مكانتهما الصحية المشروعة مع التمييز عن البطر والغرور والتطرف الوجداني.',
    editorialNoteEn:
      'Phase 11 authoring (explanatory study): affirming wholesome joy and calm serenity apart from arrogance or fleeting euphoria.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human Sharia and psychological reviews'],
    sections: [
      {
        key: 'lawful_joy',
        headingAr: 'الفرح نعمة تستحق القبول لا شعورًا نستحي منه',
        headingEn: 'Joy Is a Welcome Gift, Not Something to Feel Guilty About',
        epistemicTag: 'I',
        bodyAr:
          'يتسلل إلى بعض القلوب الطيبة خوف غريب من الفرح؛ كأن كل ضحكة صافية أو لحظة ارتياح ستجلب بعدها مصيبة أو تنتقص من الجدّ والوقار. هذه النظرة القاتمة لا تمت إلى روح الرحمة بصلة؛ فقد دافع ابن الجوزي في «صيد الخاطر» بجرأة عن حاجة النفس إلى الراحة والترويح المشروع والبهجة الطيبة، مبيّنًا أن تيبّس الحياة لا يصنع صلاحًا بل يذبل العقل والخلق.\n\nالفرح الصحي قد يكون صاخبًا في عيد أو زواج، وقد يكون هادئًا دافئًا عند فنجان صباح، أو نجاح ابن، أو قراءة كتاب نافع، أو قضاء حاجة إنسان.',
        bodyEn:
          'Some tender hearts quietly fear joy—as if laughing freely might invite disaster or look unserious. That grim posture distorts real faith. Ibn al-Jawzi boldly defended wholesome delight and rest inside Sayd al-Khatir, noting that dry joylessness wears down both mind and kindness.\n\nHealthy joy arrives lively at celebrations and quiet over a warm morning cup, a child’s milestone, a worthy book, or a kindness quietly offered.',
        citationIds: ['REF-T-016', 'REF-I-001'],
      },
      {
        key: 'joy_vs_batar',
        headingAr: 'الفرق بين السرور الشاكر وبين البطر واستعراض النعمة',
        headingEn: 'Quiet Gratitude vs. Boastful Euphoria',
        epistemicTag: 'Q',
        bodyAr:
          'لا يذم القرآن الفرح المطلق، بل يذم «البطر والأشر» الذي ينسي صاحبه أصل النعمة ويجعله يتعالى بها على الضعفاء. أما السرور الذي يعيد القلب إلى التواضع والعطاء، ويتذوق الجمال دون كِبر ودون أذى، فهو زاد نفسي يجدد الطاقة ويلين العلاقات. ومن الحكمة أيضًا عدم مقارنة فرحنا البسيط بصور الاستعراض المصقولة التي تحجب التعب والواقع خلف الشاشات.',
        bodyEn:
          'Scripture never condemns delight itself; it critiques boastful arrogance that forgets the giver and looks down on others. Joy anchored in humility and generosity restores energy and softens relationships—far steadier than shallow comparison with staged highlight reels.',
        citationIds: ['REF-Q-001', 'REF-T-008'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الجدية والتدين مرادفين للعبوس المستمر والابتعاد عن البهجة.',
      'ربط السعادة والفرح بامتلاك الكماليات الضخمة لا بالسكينة والعلاقات الطيبة.',
    ],
    misconceptionsEn: [
      'Equating seriousness or devotion with chronic sternness and joylessness.',
      'Tying joy strictly to luxury rather than peace, meaning, and honest warmth.',
    ],
    faqsAr: [
      {
        q: 'هل من الطبيعي أن يزول شعور الفرح الشديد سريعًا بعد تحقيق إنجاز كبير؟',
        a: 'نعم؛ يعتاد الذهن سريعًا على النجاحات الجديدة ويعود إلى وتيرته الطبيعية، لذا يُستحسن الاستمتاع باللحظة ثم العودة إلى معنى الحياة اليومي والعمل والعلاقات لا مطاردة الإثارة الدائمة.',
      },
    ],
    faqsEn: [
      {
        q: 'Why does excitement fade quickly after reaching a big goal?',
        a: 'Human minds adapt swiftly to new milestones. Savoring the moment and returning to steady meaning and relationships beats chasing endless spikes of thrill.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-008', 'REF-T-016', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A06': {
    articleId: 'M03.B03.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-010', 'WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تحليلية): يفرّق بوضوح بين الغيرة الواقية على الحقوق، والغيرة المرهقة من الشك وفقدان الأمان، وبين الحسد (الذي فُصّل في المجلد الثاني).',
    editorialNoteEn:
      'Phase 11 authoring (analytical study): separating protective jealousy from controlling suspicion, and distinguishing jealousy cleanly from envy.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية وحقوقية بشرية حول الغيرة المرضية وضوابط الأمان الأسري'],
    openVerificationItemsEn: ['Independent Sharia, clinical, and safeguarding reviews on destructive jealousy'],
    sections: [
      {
        key: 'jealousy_vs_envy',
        headingAr: 'ليس كل ما يشبه الغيرة حسدًا: تمييز ضروري',
        headingEn: 'Jealousy and Envy Are Not the Same Emotion',
        epistemicTag: 'I',
        bodyAr:
          'في الاستعمال الدقيق، يخص «الحسد» (الذي درستْه الموسوعة ضمن أمراض القلوب) تمني زوال نعمة عند غيرك أو ضيق الصدر بامتلاكه إياها. أما «الغيرة» فتدور حول الخوف من فقدان علاقة أو مكانة عزيزة تملكها فعلًا — بين زوجين، أو صديقين، أو إخوة يلتفّون حول أبويهم — أو حول الحفاظ على الحرمات والكرامة داخل الأسرة.\n\nهذه الفطرة الدفاعية حين تبقى معتدلة ومهذبة تحمي الحدود وتعبّر عن قيمة الرابطة؛ لكنها حين تخرج عن ميزانها تتحول إلى سجن من التفتيش والشك والاتهام المسبق.',
        bodyEn:
          'In precise usage, envy resents a blessing held by someone else (examined among moral heart ailments in Volume II). Jealousy guards a bond or place you genuinely fear losing—between partners, siblings, or loyal friends—or protects legitimate family honor and boundaries.\n\nMeasured and respectful, that instinct signals how much a tie matters. Unchecked, it hardens into spying, suspicion, and suffocating distrust.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
      {
        key: 'healthy_vs_harmful',
        headingAr: 'الغيرة الواقية مقابل الشك والمراقبة المؤذية',
        headingEn: 'Protective Dignity Against Destructive Surveillance',
        epistemicTag: 'P',
        bodyAr:
          'الغيرة السوية تبقى متسقة مع الأدب والدليل: ترى تعديًا واضحًا فتضع حدًا واضحًا بكرامة وهدوء دون تجسس على ما لم يظهر. أما الغيرة المرهقة فتتغذى على خوف عميق من الهجر أو شعور هشّ بالقيمة الذاتية، فتدفع صاحبها إلى تفتيش الهاتف ومراقبة الكلمات واستجواب يومي يقتل الثقة بيديه ويدفع الآخر إلى النفور.\n\nتؤكد الموسوعة قاعدة أمان واضحة: لا يجوز أبدًا تبرير العزل أو التهديد أو الإهانة أو الضرب باسم «الغيرة المشروعة». فالرحمة والمروءة هما الميزان الذي يحفظ العلاقة قبل أن تنهشها الريبة.',
        bodyEn:
          'Healthy protection responds fairly to visible boundaries without snooping or accusation. Toxic jealousy feeds on hidden fear of abandonment or fragile self-worth, turning daily life into interrogations and phone checks that destroy the very trust they try to secure.\n\nOne safeguarding line stays unbreakable: isolation, threats, humiliation, and violence may never be disguised as "protective jealousy."',
        citationIds: ['REF-E-001', 'REF-P-003', 'REF-I-001'],
      },
      {
        key: 'handling_calmly',
        headingAr: 'التعامل الناضج حين تهبّ موجة الغيرة',
        headingEn: 'Meeting a Wave of Jealousy Honestly',
        epistemicTag: 'I',
        bodyAr:
          'الشجاعة الأهدأ هي أن تصف شعورك بصدق دون اتهام: «شعرت بقليل من القلق والغيرة اليوم وأحتاج طمأنينة أو توضيحًا بسيطًا» بدل إلقاء الأحكام القاسية. ومع الأطفال، يعالج الوالدان غيرة الأخ الجديد بإشراكه في العناية بالمولود ومنحه وقتًا خاصًا دافئًا بدل توبيخه على شعور لم يختره.',
        bodyEn:
          'Speaking plainly beats accusing: "I felt insecure and uneasy today and would appreciate calm clarity." With children, parents ease jealousy over a new sibling through dedicated warm moments rather than scolding a feeling the child never chose.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن من لا يفتش ولا يشتكي لا يحب شريكه ولا يغار عليه.',
      'تأنيب الطفل بعنف حين يظهر غيرة طبيعية من أخيه الصغير.',
    ],
    misconceptionsEn: [
      'Assuming absence of jealousy or checking equals indifference.',
      'Shaming a young child who naturally feels displaced by a newborn sibling.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي الطمأنينة من الطرف الآخر لإزالة الغيرة المرضية؟',
        a: 'الطمأنينة الصادقة تساعد في الحالات الخفيفة، أما الغيرة القهرية الملتصقة بخوف عميق من الفقد فقد لا تكفيها الوعود، بل تحتاج إلى عمل داخلي على الأمان والثقة — وأحيانًا دعم إرشادي متخصص.',
      },
    ],
    faqsEn: [
      {
        q: 'Does reassurance alone cure intense jealousy?',
        a: 'Kind clarity helps mild insecurity, yet relentless obsessive jealousy rooted in fear of loss rarely settles on reassurance alone and often benefits from structured counseling.',
      },
    ],
    refIds: ['REF-T-004', 'REF-E-001', 'REF-P-003', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A07': {
    articleId: 'M03.B03.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-014', 'WRK-030'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تحليلية): يميّز بدقة بين الذنب البنّاء الذي يقود للإصلاح والاعتذار وبين الخزي السام والوسوسة المدمّرة.',
    editorialNoteEn:
      'Phase 11 authoring (analytical study): distinguishing constructive guilt motivating repair from toxic shame and scrupulous self-condemnation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية بشرية حول وسواس الذنب والتمييز عن الخزي السام'],
    openVerificationItemsEn: ['Independent Sharia and clinical reviews on guilt scrupulosity and shame'],
    sections: [
      {
        key: 'two_faces',
        headingAr: 'فرق كبير بين «فعلتُ خطأً» وبين «أنا إنسان سيئ لا أُصلَح»',
        headingEn: 'The Gulf Between "I Did Wrong" and "I Am Rotten"',
        epistemicTag: 'P',
        bodyAr:
          'يظهر ألم الضمير في صورتين مختلفتين جذريًا. الأولى هي «الندم الصحي» أو الذنب البنّاء، وميزته أنه موجَّه إلى فعل محدد: «تأخرت في الوفاء»، «قسوت في كلمتي». وهذا النوع يفتح باب الاعتذار والتعويض والتغيير، ويحترم كرامة الإنسان وقدرته على التحسن. أما الصورة الثانية فهي «الخزي المدمّر» أو الذنب السام، الذي يحوّل الخطأ العابر إلى إدانة شاملة للذات كلها، فيشعر المرء بالعجز والاشمئزاز من نفسه، ويميل إلى الانسحاب والهروب بدل الإصلاح.\n\nهذا التفريق وحده يفسّر لماذا يندفع إنسان بعد الزلة إلى جبر الخاطر، بينما ينغلق آخر في كآبة طويلة لا تُصلح ضررًا ولا تعيد حقًا.',
        bodyEn:
          'Conscience hurts in two sharply different ways. Constructive guilt focuses on a specific act—"I broke a promise," "I spoke harshly"—and motivates apology, repair, and growth while honoring basic dignity. Toxic shame collapses the whole person into one verdict—"I am hopelessly defective"—driving secrecy, avoidance, and despair instead of repair.\n\nThat single divide explains why one regret mends relationships while another traps a person in quiet self-loathing that repairs nothing.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'mercy_in_repair',
        headingAr: 'روح التوبة والاعتذار: إغلاق الملف بعد أداء الحق',
        headingEn: 'Repairing Harm and Allowing the Door to Close',
        epistemicTag: 'I',
        bodyAr:
          'لا تطلب التربية الإسلامية ولا الصحة النفسية السوية من الإنسان أن يبقى سجينًا لأخطائه بعد أن اعترف بها، وأصلح ما أفسد، واستغفر الله بصدق. بل إن جلد الذات اللانهائي على خطأ قديم انتهى أمره قد يستهلك طاقة الخير ويمنع المرء من نفع نفسه وغيره. ويلزم الانتباه أيضًا إلى «الذنب الزائف» حين يتحمّل إنسان رقيق القلب مسؤولية أفعال الآخرين، أو يرهق نفسه بوسوسة دائمة حول نوايا لم يقصدها؛ فهنا يصير التيسير — أو طلب مساعدة مختص في حالات الوسواس — رحمةً واجبة.',
        bodyEn:
          'Neither sound faith nor healthy psychology demands perpetual imprisonment inside a past mistake once it has been owned, repaired, and repented sincerely. Endless self-punishment drains energy meant for good. Just as important is spotting false guilt—gentle hearts carrying blame for others’ cruelty or looping in compulsive doubt over unmeant flaws—where calm ease, or licensed help if obsessive, becomes essential mercy.',
        citationIds: ['REF-T-007', 'REF-T-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'ظن أن استمرار تعذيب النفس على ذنب مضى دليل على صدق التوبة وحساسية الضمير.',
      'تقبل اعتذار لفظي عابر عند وجود أذى مادي أو حق لآخر دون ردّ الحق.',
    ],
    misconceptionsEn: [
      'Believing endless self-torment proves deeper sincerity than repair and moving forward.',
      'Reducing responsibility to bare words while leaving tangible harm unaddressed.',
    ],
    faqsAr: [
      {
        q: 'كيف أعرف أن شعوري بالذنب مبالغ فيه وغير واقعي؟',
        a: 'إذا كان مرتبطًا بأمر لم تملك السيطرة عليه، أو يستمر بالشدة ذاتها بعد أن اعتذرت وأصلحت ما تستطيع، أو يشلّ حياتك عن العمل اليومي دون أي خطوة إصلاح إضافية.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I tell when guilt has turned unfair or excessive?',
        a: 'When it blames you for what you could not control, stays equally harsh after genuine repair, or paralyzes daily living without offering any further constructive step.',
      },
    ],
    refIds: ['REF-T-001', 'REF-T-007', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A08': {
    articleId: 'M03.B03.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-011', 'WRK-039'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تفسيرية): يفصل بين الحياء المحمود، والخجل الفطري المعتدل، والقلق الاجتماعي الذي يعطّل التواصل.',
    editorialNoteEn:
      'Phase 11 authoring (explanatory study): distinguishing praised moral modesty (haya), gentle shyness, and disabling social anxiety.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة لغوية وشرعية وسريرية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent linguistic, Sharia, and clinical reviews'],
    sections: [
      {
        key: 'haya_vs_shyness',
        headingAr: 'ليس الحياء انكماشًا ولا ضعفًا أمام الناس',
        headingEn: 'Moral Modesty Is Dignity, Not Shrinking Back',
        epistemicTag: 'S',
        bodyAr:
          'يخلط البعض خطأً بين كلمتين قريبتين في الشكل مختلفتين في الأثر: «الحياء» في القيم النبوية خلق رفيع يصون الإنسان عن القبح والوقاحة والتعدي، وهو لا يمنع صاحبه من قول الحق، ولا من السؤال للتعلّم، ولا من المطالبة بحقه بأدب وثبات. أما «الخجل المفرط» فانقباض وحرج اجتماعي قد يعطّل المرء عن الحديث أمام الناس أو طلب المساعدة المشروعة أو بناء صداقات سوية خوفًا من نظرة الآخرين أو الخطأ الصغير.\n\nأما الطبع الهادئ الذي يفضل التمهّل قبل الاندماج في المجالس الواسعة فليس عيبًا ولا مرضًا؛ وإنما يحتاج فقط إلى بيئة محترمة تتيح له المشاركة بإيقاعه الطبيعي.',
        bodyEn:
          'Two words often get blurred together despite opposite fruits. Moral modesty (haya) in Prophetic ethics guards grace and decency without silencing truth, honest questions, or dignified self-advocacy. Excessive shyness retreats from ordinary speech, learning, or connection out of acute fear of judgment.\n\nMeanwhile, simply being quiet and warming slowly inside large rooms is a healthy temperament—never a defect requiring forced overhaul.',
        citationIds: ['REF-S-001', 'REF-T-010'],
      },
      {
        key: 'gentle_confidence',
        headingAr: 'بناء الجرأة المهذبة والوعي بحدود القلق الاجتماعي',
        headingEn: 'Building Polite Confidence—and Recognizing Social Anxiety',
        epistemicTag: 'P',
        bodyAr:
          'يتغلب المرء على الخجل المعطِّل بالتدرّج اللطيف لا بالقفز المفاجئ إلى أصعب المواقف: ممارسة التحية والنظر المريح، وطرح سؤال واحد في مجلس صغير، والاعتراف بأن التوتر البسيط أمر مألوف لا يلحظه الناس كما نظن. وإذا بلغ الخوف من التقييم الاجتماعي حدًّا قاسيًا يمنع الدراسة أو العمل أو الزواج ويرافقه خفقان وتعرق ورهبة مزمنة، فذلك يندرج ضمن اضطراب القلق الاجتماعي الذي يستفيد بوضوح من الرعاية النفسية المتخصصة دون أي وصم.',
        bodyEn:
          'Disabling shyness softens through gentle pacing rather than throwing oneself into the deep end: steady greetings, one question in a small circle, and noticing how little others track tiny slips. Whenever fear of scrutiny blocks school, work, or relationships alongside persistent physical dread, recognized social anxiety care brings real relief.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003'],
      },
    ],
    misconceptionsAr: [
      'وصف الطفل الخجول بالجبان أو دفعه بالقوة لإلقاء الكلام أمام الغرباء.',
      'ظن أن الأدب والحياء يتعارضان مع المطالبة الواضحة بالحقوق.',
    ],
    misconceptionsEn: [
      'Labeling a shy child weak or forcing them harshly to perform before strangers.',
      'Assuming modesty forbids stating fair boundaries clearly.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن يتحوّل الشخص الهادئ إلى إنسان جريء اجتماعي جدًا ليكون واثقًا بنفسه؟',
        a: 'لا؛ الثقة الحقيقية تعني أن يرتاح الإنسان لطبعه ويتواصل بوضوح عند الحاجة، دون اضطرار لتمثيل شخصية صاخبة لا تشبهه.',
      },
    ],
    faqsEn: [
      {
        q: 'Must a quiet person become loudly outgoing to be confident?',
        a: 'No. Confidence means feeling steady in your real skin and speaking up when it matters—not performing a noisy persona that does not fit you.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-010', 'REF-P-001', 'REF-P-002', 'REF-P-003'],
  },

  'M03.B03.C01.S01.A09': {
    articleId: 'M03.B03.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-019', 'WRK-031', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تفسيرية): يوضّح آلية الإحباط أمام العوائق وكيفية تحويله من انسحاب وتذمر إلى مرونة عملية.',
    editorialNoteEn:
      'Phase 11 authoring (explanatory study): understanding frustration at blocked goals and transforming it into calm adaptability.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وتربوية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent psychological and educational reviews'],
    sections: [
      {
        key: 'blocked_goal',
        headingAr: 'ماذا يكشف الإحباط حين يتوقف المسار الذي خططنا له؟',
        headingEn: 'What Frustration Reveals When Plans Hit a Wall',
        epistemicTag: 'P',
        bodyAr:
          'يولد الإحباط في اللحظة التي يبذل فيها الإنسان جهدًا أو يتوقع نتيجةً، ثم يعترضه عائق يمنعه أو يؤخّره: موعد أُلغي، مشروع رفض، معاملة متوقفة، أو طفل لم يتعاون في الصباح. هو ليس فشلًا شخصيًا، بل استجابة طبيعية للفجوة بين ما أردناه وما حدث فعلًا.\n\nوتتفاوت قدرة الناس على «تحمّل الإحباط» بحسب درجة التعب، وحجم التوقعات، وعدد المرات التي اصطدموا فيها بالعوائق مؤخرًا. فالإنسان المتعب قد يغضب أو ينهار من عائق صغير لم يكن ليهزّه لو نام جيدًا.',
        bodyEn:
          'Frustration flashes when effort meets an unexpected barrier—a canceled appointment, rejected proposal, stalled paperwork, or chaotic morning. It marks the honest gap between expectation and reality rather than personal failure.\n\nTolerance for friction rises and falls with fatigue, stacked setbacks, and rigid expectations. A tired mind can crack over a small snag it would brush off after real rest.',
        citationIds: ['REF-P-004', 'REF-P-017'],
      },
      {
        key: 'flexible_shift',
        headingAr: 'من الاستسلام المرّ إلى إعادة توجيه الجهد',
        headingEn: 'Moving From Bitter Shutdown to Redirected Effort',
        epistemicTag: 'I',
        bodyAr:
          'الفارق بين من يكسّره الإحباط ومن يتعلم منه يكمن في المرونة: التوقف دقائق للهدوء بدل تحطيم العمل كله، ثم تصنيف العائق بصدق — هل يمكن إصلاحه بتعديل الطريقة، أم تأجيله لحين، أم تقبّل أنه خارج السيطرة والالتفات إلى باب آخر؟ هنا ينفع الزهد العملي كثيرًا: أن تتعلق بإتقان السعي والعمل الصالح، لا بأن تجري الدنيا دومًا وفق جدولك الحرفي.',
        bodyEn:
          'Resilience separates brief irritation from collapse: pause to exhale before throwing the whole plan away, then sort the block honestly—adjust the route, wait calmly, or accept what lies beyond control and step toward another open door. Inner detachment ties self-worth to sincere effort rather than forcing life to follow one script.',
        citationIds: ['REF-T-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن الشعور بالإحباط عند تعثر خطة يدل على عدم الرضا أو قلة الإيمان.',
      'تفسير التراجع عن طريقة لا تنجح بأنه ضعف وهزيمة، مع أنه غالبًا ذكاء وتصحيح مسار.',
    ],
    misconceptionsEn: [
      'Assuming brief frustration over stalled effort equals spiritual ingratitude.',
      'Treating a smart pivot away from a dead-end method as surrender.',
    ],
    faqsAr: [
      {
        q: 'كيف أساعد طفلًا يبكي أو يرمي اللعبة سريعًا عند أول صعوبة؟',
        a: 'اهدأ أولًا، وسمِّ شعوره ببساطة («أعلم أنك منزعج لأن القطعة لم تركب»)، ثم شجعه على محاولة أصغر معك دون إنجاز العمل كله بالنيابة عنه.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I help a child who melts down the instant something gets hard?',
        a: 'Stay steady, name the feeling simply, and invite one small next try together instead of either scolding or rushing to finish it for them.',
      },
    ],
    refIds: ['REF-T-016', 'REF-P-004', 'REF-P-017', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A10': {
    articleId: 'M03.B03.C01.S01.A10',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-019', 'WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تحليلية): يدرس ألم الخذلان وخيانة الثقة وكيف يتعافى الإنسان دون أن يتحوّل إلى قلب قاسٍ يعمم العداوة.',
    editorialNoteEn:
      'Phase 11 authoring (analytical study): navigating disappointment and betrayal while healing without hardening into blanket cynicism.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية بشرية مستقلة حول التعافي من الخيانة وبناء الحدود'],
    openVerificationItemsEn: ['Independent psychological and Sharia reviews on betrayal recovery and boundaries'],
    sections: [
      {
        key: 'why_betrayal_cuts',
        headingAr: 'لماذا يوجع الخذلان أكثر من خسارة مادية أكبر؟',
        headingEn: 'Why Betrayal Stings Deeper Than Material Loss',
        epistemicTag: 'E',
        bodyAr:
          'الألم في الخذلان لا يأتي فقط من ضياع وعد أو مال أو موقف، بل من انكسار الصورة التي اطمأنّ إليها القلب. فالإنسان يعيش في علاقاته بقدر من الائتمان، وحين يصدر الخذلان من قريب أو صديق أو شريك كان موضع ثقة، تهتز مؤقتًا قدرته على تقدير الناس والأمان، فيدور بين الغضب، والحيرة، ولوم نفسه على الثقة التي منحها.',
        bodyEn:
          'Betrayal hurts beyond a broken promise or lost sum because it shatters a shelter the heart counted on. Trust makes daily closeness livable; when a partner, relative, or close friend breaks it, equilibrium shakes—spinning between anger, disbelief, and blaming oneself for having cared.',
        citationIds: ['REF-E-001', 'REF-T-004'],
      },
      {
        key: 'healing_without_bitterness',
        headingAr: 'التعافي المنصف: لا سذاجة تعيد الأذى ولا مرارة تحرق الجميع',
        headingEn: 'Fair Healing: Neither Blind Naivety Nor Blanket Bitterness',
        epistemicTag: 'I',
        bodyAr:
          'بعد الخذلان القاسي، يقف المرء أمام خيارين شائعين كلاهما متعب: إما تجاهل الحقيقة والعودة سريعًا إلى الثقة العمياء وكأن شيئًا لم يقع، وإما إغلاق الباب على البشر جميعًا وترديد عبارة «الجميع خائنون». الفروسية الأخلاقية والاتزان النفسي يشقّان طريقًا ثالثًا أهدأ وأقوى: الاعتراف بالألم وعدم تبرير الغدر، ثم حفظ حق النفس في وضع حدود جديدة أو مسافة أمان واضحة، مع رفض معاقبة الأصدقاء الصادقين بذنب شخص واحد.\n\nوتذكّر أن منح الثقة لغير أهله لم يكن غباءً في ذاته إن كان ظاهر الشخص يومها مستقيمًا؛ بل كان تعاملًا كريمًا يبقي للآخر مسؤولية فعله لا مسؤوليتك أنت.',
        bodyEn:
          'After deep disappointment, two tempting traps wait: pretending nothing broke and stepping straight back into harm, or locking the gate against all humanity with "everyone betrays." Dignity walks a steadier third road: name the hurt plainly without excusing disloyalty, set wiser distance and boundaries, and refuse to punish honest future friends for one person’s failing.\n\nTrusting someone whose conduct looked sincere was decency on your part; breaking that trust rests wholly on their shoulders.',
        citationIds: ['REF-I-001', 'REF-T-016', 'REF-E-001'],
      },
    ],
    misconceptionsAr: [
      'ظن أن العفو عن الخطأ يُلزمك بإعادة المخطئ تلقائيًا إلى موضع الثقة الكاملة دون تغيير.',
      'تفسير خيانة شخص قريب بأنك تستحق الأذى أو أنك عاجز عن التمييز.',
    ],
    misconceptionsEn: [
      'Thinking forgiveness requires instantly restoring full trust without changed conduct.',
      'Concluding that someone else’s betrayal proves you deserved mistreatment.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز أن أحتفظ بمسافة هادئة مع من خذلني دون كراهية أو انتقام؟',
        a: 'نعم؛ وضع مسافة تحفظ كرامتك وسلامك النفسي مع ترك الانتقام والخصومة الباطنة هو قمة العدل والرحمة بالنفس والغير.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it fair to keep calm distance after betrayal without seeking revenge?',
        a: 'Yes. Keeping protective boundaries without nursing malice balances self-respect with quiet dignity.',
      },
    ],
    refIds: ['REF-T-004', 'REF-T-016', 'REF-E-001', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A11': {
    articleId: 'M03.B03.C01.S01.A11',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-028', 'WRK-029'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تفسيرية): يعرض الامتنان كعادة وعي يومية نفسية واجتماعية (مكمّلًا للبعد التعبدي لمقام الشكر في المجلد الثاني).',
    editorialNoteEn:
      'Phase 11 authoring (explanatory study): exploring everyday psychological gratitude alongside—and distinct from—the spiritual station of shukr in Volume II.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent psychological and Sharia reviews'],
    sections: [
      {
        key: 'noticing_ordinary',
        headingAr: 'عادة الانتباه لما اعتدناه فاختفى عن أعيننا',
        headingEn: 'Noticing What Quietly Vanished Behind Familiarity',
        epistemicTag: 'P',
        bodyAr:
          'يتكيف العقل البشري سريعًا مع الأشياء المستقرة في حياته — صحة الصباح، ماء دافئ، وجود أخ يسمعك، سقف يقي المطر — بينما يبقي انتباهه حادًا تجاه النقص والمشاكل. هذا الميل الطبيعي كان مفيدًا للنجاة وتصحيح الأعطال، لكنه إن تُرك وحده سرق من القلب طعم الحياة.\n\nالامتنان اليومي ليس شعارًا فارغًا، بل تدريب بسيط على إعادة التوازن للانتباه: أن تلاحظ الخير الصغير الموجود فعلًا، وأن تعترف بفضل من صنع لك معروفًا بكلمة تقدير صادقة بلا مجاملة.',
        bodyEn:
          'Human attention adapts swiftly to steady comforts—morning health, warm water, a listening friend, a dry roof—while remaining sharply wired toward friction and shortage. That bias helps solve problems, yet left unchecked it slowly flattens everyday life.\n\nDaily gratitude is quiet recalibration: noticing real good already present and thanking the people whose kindness made the day easier.',
        citationIds: ['REF-P-015', 'REF-P-016'],
      },
      {
        key: 'not_silencing_pain',
        headingAr: 'امتنان صادق لا يُسكت الحزن ولا يبرر الظلم',
        headingEn: 'Honest Gratitude That Never Silences Pain',
        epistemicTag: 'I',
        bodyAr:
          'تجنب الإيجابية القسرية هنا ضروري: الامتنان لا يعني أن تقمع شكوى مظلوم أو تخبر مريضًا «توقف عن البكاء واشكر ربك». القلب الإنساني واسع بما يكفي ليحمل وجعًا حقيقيًا وتقديرًا صادقًا في الوقت نفسه؛ فتقول: «هذا الأسبوع شاق ويؤلمني، ومع ذلك أقدّر وقوف أخي بجانبي وصمود صحتي». وعندما يترجم الامتنان إلى ردّ المعروف ومبادرة خير لغيرك، يتحوّل من شعور جميل عابر إلى خلق اجتماعي دافئ.',
        bodyEn:
          'Genuine gratitude never orders grieving or wronged people to hush up. A human heart easily holds ache and appreciation at the same table: "This week hurts deeply, and I am truly grateful my brother stayed beside me." When gratitude flows outward into kind deeds, a warm feeling matures into civic grace.',
        citationIds: ['REF-T-008', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'استخدام تذكير النعم كوسيلة لإسكات الألم المشروع أو التعتيم على حق مهضوم.',
      'حصر الامتنان في قائمة ذهنية دون شكر الناس الذين يبذلون الجهد حولنا يوميًا.',
    ],
    misconceptionsEn: [
      'Using blessing-talk to mute legitimate sorrow or real injustice.',
      'Keeping gratitude purely silent while forgetting to thank ordinary people who help us.',
    ],
    faqsAr: [
      {
        q: 'هل يُشترط تدوين عشرات النعم يوميًا حتى ينجح تدريب الامتنان؟',
        a: 'لا؛ ملاحظة تفصيلتين أو ثلاث حقيقية ومحددة في الأسبوع، وشكر إنسان واحد بصدق، أعمق أثرًا من تكرار عبارات آلية مملة كل ليلة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does gratitude require long nightly lists?',
        a: 'No. Noticing two or three concrete moments a week and genuinely thanking one person hits far deeper than robotic daily checklists.',
      },
    ],
    refIds: ['REF-T-008', 'REF-P-015', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A12': {
    articleId: 'M03.B03.C01.S01.A12',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-015', 'WRK-028', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تحليلية): يوضح الفرق بين التعاطف الوجداني والشفقة الفاعلة، ويحمي المتعاطفين من الاحتراق والاستغلال النفسي.',
    editorialNoteEn:
      'Phase 11 authoring (analytical study): distinguishing feeling-with from active compassion, protecting helpers from burnout and emotional exploitation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وإنسانية بشرية حول إجهاد التعاطف وحماية الحدود'],
    openVerificationItemsEn: ['Independent psychological review on compassion fatigue and healthy boundaries'],
    sections: [
      {
        key: 'empathy_layers',
        headingAr: 'رؤية العالم بعين الآخر، دون أن تغرق مكانَك',
        headingEn: 'Seeing Through Another’s Eyes Without Losing Your Footing',
        epistemicTag: 'P',
        bodyAr:
          'يتخذ التعاطف صورًا متدرجة: فقد يفهم المرء بعقله كيف يرى الآخر الموقف دون انفعال شديد (فهم منظوري)، وقد يشاركه حرارته وحزنه داخل صدره (مشاركة وجدانية)، وقد تتقدّم خطوة أنضج تجمع الفهم واللطف مع إرادة عملية لتخفيف الألم حيث أمكن (رحمة فاعلة).\n\nهذه القيمة تمنح البيوت والمجتمعات دفئها وأمانها، لكنها تحتاج إلى وعي بالحد الفاصل؛ فحين يذوب الإنسان تمامًا في ألم كل محتاج حتى يعجز عن النوم أو العمل، ينقلب التعاطف إلى «استنزاف وإجهاد» يضرّه ولا ينفع من يحاول مساعدتهم.',
        bodyEn:
          'Empathy works across layers: grasping another’s perspective mentally, resonating emotionally with their pain, and—most steadily—moving into active compassion aiming to ease harm wisely.\n\nWarmth needs clear footing alongside it. Absorbing every crisis until sleep and sanity collapse tips care into exhaustion that helps nobody.',
        citationIds: ['REF-P-016', 'REF-P-004'],
      },
      {
        key: 'boundaries_not_cruelty',
        headingAr: 'الحدود الصحية تحمي الرحمة من الاستغلال والتلاعب',
        headingEn: 'Healthy Boundaries Shield Mercy From Manipulation',
        epistemicTag: 'I',
        bodyAr:
          'تقتضي الحكمة والأمانة ألا نسمح بتحويل طيبة القلب إلى باب يُستغَل به الإنسان. فمن يحب مساعدة الناس يحتاج أحيانًا إلى قول «أقدّر ظرفك وأتعاطف معك، لكنني لا أستطيع تحمّل هذا العبء الآن». ووضع هذا الحد الصريح ليس قسوة ولا أنانية؛ بل صيانة للقدرة على العطاء المستمر، وتذكير بأن كل إنسان مسؤول عن اختياراته، وأن الرعاية الرحيمة لا تحلّ محل العلاج المهني عند الأزمات العميقة.',
        bodyEn:
          'Honest wisdom protects kindness from manipulation. Loving people well sometimes requires saying gently, "I care deeply about what you are carrying, and I cannot take on this burden right now." Clear limits preserve long-term compassion rather than shrinking it.',
        citationIds: ['REF-E-002', 'REF-I-001', 'REF-S-001'],
      },
    ],
    misconceptionsAr: [
      'ظن أن التعاطف الحقيقي يوجب الموافقة على كل سلوك خاطئ يصدر عن الشخص المتألم.',
      'مساواة رسم الحدود أو أخذ قسط من الراحة بقسوة القلب والأنانية.',
    ],
    misconceptionsEn: [
      'Believing genuine empathy requires excusing harmful conduct.',
      'Equating calm personal limits or rest with cold selfishness.',
    ],
    faqsAr: [
      {
        q: 'كيف أتعاطف مع إنسان قريب يعاني دون أن ينتقل لي توتره كله؟',
        a: 'اسمعه باهتمام صادق، ثم ذكّر نفسك بهدوء أنك «تقف بجانبه» لا «تحل مكانه». وخذ وقتًا لتنفسك ويومك وراحتك بعد اللقاءات الثقيلة.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I stay caring toward a struggling loved one without absorbing all their tension?',
        a: 'Listen warmly while reminding yourself quietly that you stand beside them rather than living inside their role—and give yourself grounding rest after heavy conversations.',
      },
    ],
    refIds: ['REF-S-001', 'REF-E-002', 'REF-P-004', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A13': {
    articleId: 'M03.B03.C01.S01.A13',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-013', 'WRK-019'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (مدخل تعريفي–تفسيري دافئ): يقرأ الحنين والاشتياق بوصفهما جسر الذاكرة والوفاء دون الانحباس داخل الماضي.',
    editorialNoteEn:
      'Phase 11 authoring (warm introductory-explanatory entry): reading longing and nostalgia as memory’s loyalty without getting trapped in yesterday.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة لغوية ونفسية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent linguistic and psychological reviews'],
    sections: [
      {
        key: 'tender_memory',
        headingAr: 'حين يلتقي الدفء بالغياب في لحظة واحدة',
        headingEn: 'Where Warmth and Absence Meet Inside One Breath',
        epistemicTag: 'I',
        bodyAr:
          'رائحة خبز قديم، أو صوت أذان من طفولة، أو صورة لدار لم تعد قائمة — أشياء بسيطة قد تفتح باب حنين دافئ وموجع في آنٍ واحد. يجمع الحنين بين الامتنان لما عشناه وبين الاعتراف بأن الزمان مضى وأن وجوهًا أو أماكن غابت أو تغيرت. لذلك ليس الحنين عيبًا في نضج الإنسان ولا تعلقًا مذمومًا، بل علامة وفاءٍ وعمق ذاكرة.\n\nوتبقى حكمته في الميزان: أن نزور الماضي برفق لنستمد منه الدفء والعبرة والوفاء لأصحابه بالدعاء والذكر الطيب، لا أن نبني خيمتنا داخله فنفقد طعم الحاضر ونُظلم فيه من يعيشون حولنا اليوم. فالذاكرة أحيانًا تُجمّل الأمس وتحذف متاعبه، وما بين أيدينا الآن يستحق حضورنا الصادق أيضًا.',
        bodyEn:
          'The scent of familiar bread, a courtyard echo from childhood, or an old photograph can unlock nostalgia—that bittersweet union of warmth for what was and quiet ache that seasons move on. Longing is loyalty speaking through memory, never immaturity.\n\nIts grace lies in balance: visit yesterday tenderly to draw warmth, gratitude, and remembrance without pitching permanent camp inside it. Memory often softens old rough edges; the living people beside us today deserve our honest presence too.',
        citationIds: ['REF-T-011', 'REF-T-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الحنين إلى الأهل أو الوطن أو الطفولة ضعفًا عاطفيًا يتنافى مع القوة.',
      'مقارنة الحاضر المعقّد بماضٍ منقَّى من متاعبه ثم الجزم بأن الخير كله قد مضى.',
    ],
    misconceptionsEn: [
      'Dismissing longing for home, loved ones, or youth as emotional weakness.',
      'Measuring messy present life against a softly edited past and declaring all good gone.',
    ],
    faqsAr: [
      {
        q: 'ماذا أفعل حين يصبح الحنين مؤلمًا ومعطّلًا لحياتي اليومية؟',
        a: 'إن ارتبط بفقد قريب فامنح الحزن مساحته وتحدث مع شخص أمين، وحاول ربط يومك بنشاطات بسيطة حاضرة، وإذا طال التعلق المؤلم وعطّل عملك أو نومك فقد يفيدك التحدث مع مختص نفسي.',
      },
    ],
    faqsEn: [
      {
        q: 'What helps when longing turns heavy and disrupts everyday life?',
        a: 'Honor the loss with trusted company, anchor small daily routines inside the present, and reach out to a licensed counselor if grief keeps stalling sleep or work.',
      },
    ],
    refIds: ['REF-T-011', 'REF-T-016', 'REF-I-001'],
  },

  'M03.B03.C01.S01.A14': {
    articleId: 'M03.B03.C01.S01.A14',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-014', 'WRK-030', 'WRK-033', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): ختام كتاب الانفعالات، ويجمع الذكاء العاطفي وأثر الجسد والخبرة والتعامل مع المواقف الصعبة ومهارات الاحتواء المسؤول.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): closing Emotions & Feelings by uniting emotional intelligence, bodily grounding, hard conversations, and responsible regulation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية سريرية بشرية حول حدود مهارات تنظيم الانفعال الذاتية'],
    openVerificationItemsEn: ['Independent clinical review on boundaries of self-guided emotion regulation'],
    sections: [
      {
        key: 'regulation_not_suppression',
        headingAr: 'التنظيم ليس إطفاء المشاعر بل قيادتها برفق',
        headingEn: 'Regulation Means Guiding Emotion, Never Shutting It Off',
        epistemicTag: 'P',
        bodyAr:
          'يتصور كثيرون أن الإنسان «المتزن عاطفيًا» هو الذي لا يغضب ولا يقلق ولا يتأثر. لكن علم النفس المعرفي والوجداني يرسم صورة أكثر إنسانية وواقعية: تنظيم الانفعال لا يعني قمع الشعور ودفنه — لأن الكبت المزمن يخرج غالبًا في صورة توتر جسدي أو انفجار مفاجئ أو انغلاق — بل يعني القدرة على «إدراك الشعور وقت حدوثه، وفهم رسالته، وإدارة حدّته، واختيار طريقة تعبير مسؤولة لا تؤذي النفس ولا الآخرين».',
        bodyEn:
          'Emotional maturity never means walking through life flat and untouched. Contemporary psychology describes regulation as something far more humane than suppression—which tends to leak back as bodily tension, sudden flare-ups, or numbness. Regulation is noticing what you feel while it happens, hearing its message, dialing intensity down gently, and choosing respectful expression.',
        citationIds: ['REF-P-004', 'REF-P-003'],
      },
      {
        key: 'emotional_intelligence',
        headingAr: 'الذكاء العاطفي: أربع قدرات يومية تحمي العلاقات',
        headingEn: 'Emotional Intelligence: Four Quiet Capacities That Guard Bonds',
        epistemicTag: 'P',
        bodyAr:
          'يدور مفهوم الذكاء العاطفي — بمعناه العلمي الرصين لا بصورته الدعائية المبالغ فيها — حول أربع مهارات عملية تنمو مع الخبرة والتدريب: الوعي الدقيق بمشاعرك الخاصة وتسميتها بوضوح («محبَط» أدق من «متضايق»، و«قلق» أدق من «غاضب»)؛ وتهدئة الانفعال قبل التصرف؛ وقراءة انفعالات الآخرين بانتباه رحيم دون ادعاء قراءة نواياهم؛ وإدارة الحوار والخلاف في اللحظات الصعبة بأسلوب يحفظ الكرامة المتبادلة.\n\nوتنبّه الموسوعة إلى أن هذه المهارات أداة للصدق والرحمة؛ أما استخدامها لاستدراج الآخرين أو التلاعب بمشاعرهم فهو نقيض الفروسية والمروءة.',
        bodyEn:
          'Stripped of hype, emotional intelligence centers on four learnable habits: naming your inner state accurately ("frustrated" helps more than "bad"), steadying impulse before reacting, noticing others’ cues carefully without pretending to read minds, and steering tense conversations with mutual dignity.\n\nUsed honestly, emotional insight serves mercy; wielded to steer or manipulate vulnerable people, it violates chivalry outright.',
        citationIds: ['REF-P-004', 'REF-P-008', 'REF-I-001'],
      },
      {
        key: 'body_experience_toolkit',
        headingAr: 'ثلاثة مداخل متكاملة عند المواقف الصعبة: الجسد والفكر والعلاقة',
        headingEn: 'Three Practical Doorways During Hard Moments: Body, Thought, and Bond',
        epistemicTag: 'I',
        bodyAr:
          'لأن الانفعال ينسج من الجسد والذاكرة والتفسير والموقف الاجتماعي، فإن أجدى أدوات التهدئة تعمل على أكثر من مدخل معًا. وقد جمع أبو زيد البلخي هذه الرؤية مبكرًا في «مصالح الأبدان والأنفس» حين أوصى بمعالجة الجسد المرهق والخيال المفزع والمحاور الخاطئة معًا:',
        bodyEn:
          'Because emotion weaves body, memory, meaning, and relationship together, steady tools work across all three—echoing al-Balkhi’s integrated care of body and mind:',
        bulletsAr: [
          'مدخل الجسد: راقب النوم والغذاء والماء والتنفس البطيء والمشي؛ فالجسم المنهك يضاعف حدة كل انفعال.',
          'مدخل الفكر والتسمية: سمِّ الشعور بوضوح ودوّنه باختصار، ثم اختبر الفكرة السريعة خلفه دون تهويل أو تعميم.',
          'مدخل التعبير والعلاقة: تحدّث بعبارات واضحة تبدأ بما تشعر به وتحتاجه («شعرت بضغط عندما... وأرجو...») بدل الهجوم والاتهام.',
        ],
        bulletsEn: [
          'Through the body: protect sleep, water, food, slow breathing, and gentle movement—exhaustion amplifies every wave.',
          'Through naming and thought: label the exact feeling briefly and test the swift story beneath it without exaggeration.',
          'Through relationships: voice clear needs ("I felt strained when... and would appreciate...") rather than launching personal attacks.',
        ],
        citationIds: ['REF-T-002', 'REF-T-007', 'REF-P-005', 'REF-I-001'],
      },
      {
        key: 'clinical_boundary',
        headingAr: 'التواضع في الأدوات الفردية واحترام التخصص العلاجي',
        headingEn: 'Honoring the Limits of Self-Help and Valuing Clinical Care',
        epistemicTag: 'E',
        bodyAr:
          'تنفع هذه المهارات بصورة ملموسة في تقلّبات الحياة وضغوط العمل والعلاقات اليومية. غير أن هناك ظروفًا — كآثار الصدمات العميقة، وتقلبات المزاج الحادة، ونوبات الهلع المتكررة، والأفكار المؤذية للنفس — لا تكفي فيها تمارين التنفس والتدوين الفردي. في تلك اللحظات يكون التوجه إلى معالج أو طبيب نفسي مرخّص خطوة كريمة وشجاعة تكمل رحلة الفهم ولا تتعارض مع الإيمان ولا مع عزة النفس.',
        bodyEn:
          'These skills serve everyday pressures and strained conversations well. Yet deeper loads—persistent trauma echoes, severe mood swings, recurring panic, or thoughts of self-harm—deserve far more than solo exercises. Seeking licensed therapeutic or medical care stands as dignified wisdom harmonizing wholly with faith and self-respect.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-002'],
      },
    ],
    misconceptionsAr: [
      'ظن أن الشخص الذكي عاطفيًا لا يفقد هدوءه أبدًا ولا يعتذر أبدًا.',
      'ترويج مهارات التنظيم الذاتي كبديل كامل عن العلاج الطبي للحالات النفسية الشديدة.',
    ],
    misconceptionsEn: [
      'Expecting emotionally mature people never to lose calm or need to apologize.',
      'Treating self-help tools as a replacement for licensed treatment during severe distress.',
    ],
    faqsAr: [
      {
        q: 'من أين أبدأ إن كنت أشعر بأن مشاعري تربكني سريعًا؟',
        a: 'ابدأ بخطوة واحدة صغيرة: في نهاية كل يوم اكتب سطرًا واحدًا يصف أقوى شعور مر بك، واسمه الدقيق، وما الذي أيقظه. التسمية الهادئة أول مفتاح للفهم والتنظيم.',
      },
    ],
    faqsEn: [
      {
        q: 'Where should I start if intense feelings catch me off guard quickly?',
        a: 'Begin small: jot one calm line each evening naming the strongest feeling of the day and what stirred it. Accurate naming is the first hinge of gentle regulation.',
      },
    ],
    refIds: ['REF-T-002', 'REF-T-007', 'REF-E-002', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-005', 'REF-P-008', 'REF-I-001'],
  },
};
