import { BookChapterNode } from '../types/encyclopedia';
import { buildChapters } from './scholarStudiesClassicalA';

/**
 * Phase 10 Deep Encyclopedic Studies — Classical Heritage Masterpieces
 * WRK-013 through WRK-017 (Lisan al-Arab, Ighathat al-Lahfan, Madarij al-Salikin,
 * Al-Muwafaqat, and The Muqaddimah of Ibn Khaldun).
 *
 * Strict editorial & epistemic rules:
 * - Zero fabricated verbatim quotes, zero invented print page numbers or hadith numbers.
 * - Authentic, varied Zahed prose—clear, calm, analytical, humane, free of canned openings.
 * - Zero raw internal IDs or unexplained Latin acronyms inside Arabic reader prose.
 */

export const CLASSICAL_DEEP_A: Record<string, BookChapterNode[]> = {
  'WRK-013': buildChapters('WRK-013', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'ابن منظور ومشروع حفظ الوعي اللغوي للأمة',
      titleEn: 'Ibn Manzur & Preserving the Arabic Lexical Memory',
      summaryAr: 'كيف جمع كاتب مصري ديواني في القرن السابع الهجري خمسة معجمات كبرى في عمل واحد يحفظ دلالات الألفاظ النفسية والأخلاقية.',
      summaryEn: 'How a seventh-century scholar-administrator gathered five major lexicons into a lasting guardian of Arabic meaning.',
      pages: [
        {
          headingAr: 'رجل عاش بين الديوان والقلم في عصر التحولات الكبرى',
          headingEn: 'A Scholar-Clerk Across Cairo & Tripoli',
          contentType: 'bibliographic_note',
          bodyAr:
            'حين تتغير أحوال المجتمعات، لا تتغير القوانين والمباني وحدها؛ بل تتعرض الكلمات أيضًا للتآكل أو الانكماش أو الفهم المقلوب. أدرك جمال الدين محمد بن مكرم المعروف بابن منظور (ت ٧١١ هـ / ١٣١١ م) هذا الخطر وهو يشهد زمنًا مضطربًا في المشرق بعد سقوط بغداد، فآثر أن يجمع شتات اللغة العربية من مصادرها الكبرى قبل أن تضيع أو تتشعب. عمل ابن منظور في دواوين الإنشاء والقضاء في مصر وطرابلس، وكان شغوفًا باختصار المطوّلات وضبط المرويات، حتى أخرج «لسان العرب» ليكون خزانة جامعة تحفظ للدارس أصل الكلمة وصور استعمالها عبر القرون.\n\nلم يخترع ابن منظور معجمًا من رأسه، بل بنى عمله على دمج خمسة أمهات سابقة، أبرزها «تهذيب اللغة» للأزهري، و«الصحاح» للجوهري، و«المحكم» لابن سيده، و«النهاية» لابن الأثير، مع حواشٍ ومراجعات دقيقة. وهذا الصدق في الإسناد إلى من سبقه هو الذي منح «لسان العرب» موثوقيته الفريدة، وجعله حتى اليوم نقطة الرجوع الأولى لكل باحث يريد أن يتحقق مما كانت تعنيه الكلمة قبل أن تزحمها الاستعمالات العابرة.',
          bodyEn:
            'When societies shift, language shifts alongside them—sometimes enriching, sometimes flattening or distorting words that once carried immense nuance. Living through the turbulent aftermath of Baghdad’s fall, Jamal al-Din Muhammad ibn Mukarram, known as Ibn Manzur (d. 711 AH / 1311 CE), served in chancery and judicial posts across Egypt and Tripoli. Rather than inventing a dictionary from scratch, he devoted years to gathering five foundational lexicons—including works by al-Azhari, al-Jawhari, Ibn Sida, and Ibn al-Athir—into one monumental archive.\n\nThat transparent fidelity to earlier authorities gives Lisan al-Arab its lasting reliability as a starting point whenever a researcher asks what a word truly meant before later habits narrowed it.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
        {
          headingAr: 'كيف يرتب المعجم مواده، ولماذا يفيد ذلك باحث النفس؟',
          headingEn: 'Rhyme-Order Design & Why It Helps Researchers',
          contentType: 'editorial_study',
          bodyAr:
            'اعتمد ابن منظور ترتيب القافية الذي يبدأ بآخر حرف أصلي في الجذر (الباب) ثم أول حرف (الفصل). قد يبدو هذا النظام غير مألوف للقارئ المعاصر المعتاد على الترتيب الهجائي من أول الكلمة، غير أنه يمتاز بثباته الصرفي وملاءمته للبحث في الشعر والشواهد. الأهم من ذلك بالنسبة لدارس النفس والإنسان أن «لسان العرب» لا يقدّم تعريفًا مختصرًا من كلمتين، بل يعرض الجذر محاطًا بأمثال العرب وأشعارهم ومروياتهم، فيرى القارئ كيف تتنقل الكلمة بين صورة حسية ملموسة في البادية وبين معنى أخلاقي أو وجداني دقيق.\n\nوهكذا يصبح البحث عن مادة واحدة رحلة كشف ثقافي: من أين جاء تشبيه القلق بالضيق؟ ولماذا يرتبط الحِلم بالثبات والأناة؟ وكيف اجتمع معنى الرحمة مع الصلة والقرابة؟ هذه الصلات الدلالية تساعدنا على فهم الوجدان العربي والإسلامي من داخله لا عبر ترجمة سطحية.',
          bodyEn:
            'Following the rhyme-order tradition, Ibn Manzur organizes roots by their final radical letter and then their initial letter. Though unfamiliar to modern readers raised on initial-letter dictionaries, the design reflects Arabic morphology with remarkable precision. Better yet for psychological inquiry, entries are rarely two-word glosses; they unfold alongside poetry, proverbs, and classical reports showing how a concrete physical image evolved into an inner emotional or moral concept.\n\nConsulting a single root becomes a cultural exploration—illuminating why patience evokes steady anchoring, why mercy shares roots with kinship, and why distress feels like narrowing chest space.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-011'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب التحليل المعجمي والنفسي',
      partLabelEn: 'Part II · Core Lexical & Psychological Analysis',
      chapterNum: 2,
      titleAr: 'مفاتيح الألفاظ النفسية والانفعالية داخل لسان العرب',
      titleEn: 'Emotional & Selfhood Vocabulary in Lisan al-Arab',
      summaryAr: 'قراءة تطبيقية لمجموعات الألفاظ المتصلة بالنفس والقلب والعقل والحياء والغضب والحزن والطمأنينة.',
      summaryEn: 'A practical reading of root families describing self, heart, intellect, modesty, anger, grief, and serenity.',
      pages: [
        {
          headingAr: 'العلاقة الدقيقة بين النفس والروح والقلب والفؤاد والصدر',
          headingEn: 'Distinguishing Self, Spirit, Heart & Chest',
          contentType: 'editorial_study',
          bodyAr:
            'يخطئ كثير من الكتاب حين يتعاملون مع ألفاظ «النفس» و«الروح» و«القلب» و«الفؤاد» و«العقل» كما لو كانت مترادفات متطابقة تُستعمل بالتبادل دون فرق. لكن الرجوع إلى «لسان العرب» يكشف طبقات مختلفة من المعنى. فمادة «نفس» تتسع لتشمل الذات الإنسانية، والتنفّس والحياة، والعزيمة والميل، والنفاسة والغِيرة؛ ولهذا قد تتلون الكلمة بظلال المدح أو الذم بحسب ما يُضاف إليها. أما مادة «قلب» فتومئ إلى التحول والتقلب السريع بين الأحوال، بينما توحي مادة «فؤاد» بالتوقّد والتأثر الانفعالي الحاد، وتستحضر مادة «صدر» الساحة الواسعة التي تتوارد عليها الخواطر والوساوس قبل أن تستقر في القلب.\n\nوعلى صعيد «العقل»، يبرُز الأصل الحسي الدقيق في معنى الربط والإمساك والضبط. فالعاقل في اللسان العربي ليس مجرد شخص بارد سريع الحساب أو كثير المعلومات، بل إنسان يمسك زمام غضبه ولسانه وهواه حين تموج به الانفعالات. وبجمع هذا المعنى مع معاني «الرشد» و«البصيرة» نجد أن اللغة تضع الإدراك الذهني في خدمة الاتزان الأخلاقي لا بمعزل عنه.',
          bodyEn:
            'Everyday writing often swaps “self,” “spirit,” “heart,” and “intellect” as flat synonyms. Lisan al-Arab recovers their textured distinctions: the root of nafs spans breath, living personhood, appetite, and preciousness, shifting tone according to context; qalb evokes rapid turning and fluctuation; fuad captures keen emotional warmth and impact; and sadr suggests the wide threshold where passing thoughts gather.\n\nMost revealingly, the root of aql points to binding and holding firm. In classical Arabic sensibility, a wise person is not merely clever or coldly analytical—but one able to restrain anger, speech, and impulse when feeling surges.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
        {
          headingAr: 'ثراء معجم المشاعر: فروق الغضب والحزن والحياء والسكينة',
          headingEn: 'Nuances of Anger, Grief, Modesty & Serenity',
          contentType: 'editorial_study',
          bodyAr:
            'يلفت النظر في «لسان العرب» دقة التمييز بين درجات الانفعال الواحد. فالخوف مثلًا يتفرع بين الرهبة والوجل والخشية والفزع والهلع، وكل لفظ يصف مزيجًا مختلفًا من الشدة والسبب وحضور المعرفة. وكذلك الحزن يتمايز بين الأسى والهم والغم والكمد والبث، حيث يتصل الهم بما يقلق الإنسان من القادم أو يثقل صدره، والغم بما يغطي القلب ويضيق معه النفس، بينما يشير الكمد إلى حزن مكتوم يأكل صاحبه في صمت.\n\nوهذه الدقة تلامس مبدأً معروفًا في علم النفس الانفعالي المعاصر يُسمى «التمييز الانفعالي»؛ إذ تشير الأبحاث إلى أن قدرة الإنسان على تسمية شعوره بدقة—هل هو خجل أم ذنب أم إرهاق أم قلق أم غضب؟—تخفف حدة اندفاعه وتمنحه فرصة أرحب لفهم نفسه وطلب العون المناسب. وتظل نصوص القرآن الكريم والسنة الصحيحة، عند الرجوع إليهما موثقَين، الميدان الأعلى الذي ظهرت فيه هذه الفروق بأبلغ وجوهها.',
          bodyEn:
            'Equally striking is how finely Arabic differentiates shades of feeling. Fear branches across awe, trepidation, informed reverence, alarm, and panic. Sorrow distinguishes anxious anticipation (hamm), enveloping distress (ghamm), and quiet, unexpressed grief (kamad).\n\nThat lexical richness resonates naturally with contemporary research on emotional granularity: naming what one feels precisely—exhaustion versus guilt, dread versus disappointment—helps regulate reactions and clarifies what support is actually needed.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الميزان النقدي والتطبيق المعاصر',
      partLabelEn: 'Part III · Critical Reading & Applications',
      chapterNum: 3,
      titleAr: 'حدود المعجم اللغوي وقيمته في كتابة موسوعة معاصرة',
      titleEn: 'Limits of a Lexicon & Value in Modern Writing',
      summaryAr: 'ما الذي ننتفع به من «لسان العرب» وما الذي لا يصح تحميله إياه عند دراسة علم النفس الحديث.',
      summaryEn: 'Clarifying what a classical lexicon proves reliably—and what it was never meant to decide on its own.',
      pages: [
        {
          headingAr: 'المعجم حجة في دلالة اللسان، وليس مرجعًا للتشخيص الطبي أو الحديثي',
          headingEn: 'A Linguistic Authority, Not a Clinical or Hadith Manual',
          contentType: 'conceptual_analysis',
          bodyAr:
            'من الإنصاف لابن منظور وللقارئ معًا أن نعرف حدود هذا السفر الضخم. فقد حفظ لنا كنزًا لغويًا فريدًا، غير أنه ليس كتابًا في تصنيف الأمراض النفسية ولا مصدرًا مستقلًا لإثبات صحة الحديث النبوي أو ضعفه. فقد ترد في أثناء شواهده روايات وأشعار وأقوال لم تتحقق كلها بميزان المحدثين، كما أن بعض التعريفات الطبية القديمة التي نقلها تعكس معارف عصره لا تشخيصات الطب المعاصر.\n\nكذلك لا يصح اختزال مفهوم علمي حديث—مثل اضطراب القلق أو الاكتئاب السريري—في مجرد أصل لغوي قديم لنخلص إلى حكم قاسٍ أو علاج مرتجل. فاللغة تفتح باب الفهم وتحرس الدقة، لكن إثبات المسائل الشرعية يرجع إلى أصوله المحققة، وإثبات المسائل الطبية والسريرية يرجع إلى البحث العلمي والفحص المتخصص.',
          bodyEn:
            'Fair respect for Ibn Manzur means honoring what Lisan al-Arab does best without overloading it. It is an unmatched witness to Arabic usage, yet it is neither a clinical diagnostic manual nor an independent authority on hadith authenticity; some illustrative reports quoted inside entries require separate verification, and old medical glosses reflect the knowledge of his era.\n\nNor should a modern clinical syndrome ever be reduced to a dictionary root in order to pass harsh moral judgment. Language guides clarity, while scriptural rulings require authenticated sources and clinical claims require empirical care.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-011'],
        },
        {
          headingAr: 'أدب الدقة: كيف تصوغ اللغة الرحيمة فهم الإنسان؟',
          headingEn: 'Precision in Service of Mercy & Clarity',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تقدّم دراسة «لسان العرب» فائدة عملية يومية في عصر تختلط فيه الشعارات والمبالغات: حين يفتّش المرء عن المعنى الدقيق للكلمات التي يرمي بها نفسه أو الناس—كالفشل والجبن والضعف والوسوسة والكرامة والزهد—تتلاشى أحكام كثيرة متسرعة. فالكلمة النظيفة تحفظ الكرامة الإنسانية (الرحمة)، وتمنع التزوير والتدليس في المعاني (الفروسية)، وتفصل بين الجوهر الثابت والمسميات العابرة التي تخدع الناس بظاهرها (الزهد).\n\nوما تزال الطبعات المحققة لـ«لسان العرب» بحاجة إلى مطابقة يدوية لأرقام الأجزاء والصفحات قبل تثبيت أي نقل حرفي مطوّل في الموسوعة.',
          bodyEn:
            'Studying Lisan al-Arab offers an everyday shield against inflated slogans. Checking what words like failure, weakness, dignity, and detachment actually mean softens hasty judgments against oneself and others. Clean language safeguards human dignity, guards honesty in public speech, and separates substance from passing labels.\n\nNote on verification: exact volume and page citations require manual inspection of a locked print edition prior to verbatim quotation.',
          relatedArticleIds: ['M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
      ],
    },
  ]),

  'WRK-014': buildChapters('WRK-014', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'ابن قيم الجوزية وتشريح أمراض القلب والوسوسة',
      titleEn: 'Ibn al-Qayyim & Diagnosing Ills of the Heart',
      summaryAr: 'التعريف بسياق تأليف «إغاثة اللهفان» وبمنهج ابن القيم الفريد في الجمع بين البصيرة النصية والملاحظة النفسية الحية.',
      summaryEn: 'Situating Ighathat al-Lahfan and Ibn al-Qayyim’s distinctive blend of scriptural fidelity and keen psychological insight.',
      pages: [
        {
          headingAr: 'عالم يكتب كطبيبٍ يعالج قلوب الناس لا كقاضٍ يُحصي عثراتهم',
          headingEn: 'Writing as a Compassionate Physician of the Heart',
          contentType: 'bibliographic_note',
          bodyAr:
            'لماذا يبقى كتاب «إغاثة اللهفان في مصايد الشيطان» حيًا في وجدان القراء بعد أكثر من ستة قرون من تأليفه؟ الإجابة تظهر من عنوانه ومن نبرته الأولى: فالمؤلف شمس الدين محمد بن أبي بكر ابن قيم الجوزية (ت ٧٥١ هـ / ١٣٥٠ م) لم يكتب لإفحام الخصوم أو استعراض المحفوظات، بل لإغاثة «اللهفان»—الإنسان المتعب المحاصر بالحيرة والتردد والوساوس وضيق الصدر.\n\nعاش ابن القيم في دمشق في القرن الثامن الهجري، وتلمّذ سنوات طويلة على ابن تيمية، فتشرب منه شجاعة المراجعة العلمية والاهتمام بعلل القلوب ومقاصد الشريعة. لكنه أضاف إلى ذلك رقة نادرة في الأسلوب، وقدرة استثنائية على تفكيك الحيل النفسية التي يبرر بها الإنسان أخطاءه أو يعذب بها نفسه بلا طائل، فخرج الكتاب قريبًا من كتب العلاج والتبصير الأخلاقي.',
          bodyEn:
            'Why does Ighathat al-Lahfan continue to speak vividly more than six centuries after it was written? Even its title discloses the heart behind the ink: relief for the distressed seeker. Shams al-Din Muhammad ibn Abi Bakr, known as Ibn Qayyim al-Jawziyya (d. 751 AH / 1350 CE), wrote from Damascus not merely to win debates, but to rescue people tangled in inner unrest, compulsive hesitation, and self-sabotage.\n\nShaped by years of mentorship under Ibn Taymiyya, he paired courageous analytical rigor with unusual warmth of prose—unraveling the rationalizations through which people either excuse harm or torment themselves needlessly.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
        {
          headingAr: 'بناء الكتاب: من تشخيص صحة القلب إلى فكّ عقد الوسوسة',
          headingEn: 'Architecture of the Work: Health, Distress & Safeguards',
          contentType: 'editorial_study',
          bodyAr:
            'يتدرج الكتاب في فصوله عبر بناء منطقي لافت: يفتتح بتقسيم القلوب إلى ثلاثة أنماط—القلب السليم، والقلب الميت، والقلب المريض—ثم ينتقل إلى شرح أسباب مرض القلب وعلامات صحته ومقومات شفائه، ثم يقف وقفات مطولة ومثيرة للإعجاب عند آفات يومية دقيقة، على رأسها الوسواس في الطهارة والعبادة والنية، وما يُصاحب ذلك من مشقة وتكلّف لم يشرعه الله. وبعد ذلك يتوسع في تحليل مداخل التلبيس التي يبرّر بها الناس التحايل على الأحكام أو إهمال جوهر الأخلاق لمصلحة الشكليات.\n\nويجمع منهج ابن القيم بين الاستدلال بالقرآن والسنة الصحيحة، وبين استنطاق التجربة الحية وملاحظة ما يقع فيه الناس في المساجد والبيوت والأسواق. وهذه الواقعية هي التي تفسر لماذا يجد فيه القارئ المعاصر صورة مألوفة جدًا لتوتراته اليومية.',
          bodyEn:
            'The treatise follows a remarkably clear arc. It opens with a threefold portrait of the heart—sound, hardened/dead, and afflicted—then investigates causes of illness, signs of vitality, and pathways of recovery. Substantial chapters confront everyday torments, notably intrusive scrupulosity in purification, prayer, and intention, exposing how harsh self-made burdens contradict divine ease. Later chapters examine moral evasions and legalistic tricks that prize empty form over honest ethics.\n\nBy pairing Quran and authentic Sunnah with shrewd observation of lived human habits in homes, mosques, and markets, Ibn al-Qayyim speaks straight into contemporary struggles.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب الأفكار والتحليل النفسي',
      partLabelEn: 'Part II · Core Themes & Psychological Analysis',
      chapterNum: 2,
      titleAr: 'الحزن، والوسواس القهري في العبادة، وحيل تبرير الهوى',
      titleEn: 'Distress, Scrupulosity & Moral Rationalization',
      summaryAr: 'قراءة معمقة لأهم ما يقدّمه «إغاثة اللهفان» حول فكّ حلقة الوسواس والتمييز بين التيسير الشرعي والتشدد المؤذي.',
      summaryEn: 'A close reading of the book’s guidance on breaking scrupulosity loops and spotting hidden self-justification.',
      pages: [
        {
          headingAr: 'تشريح الوسواس: كيف يصبح الاحتياط المبالغ فيه سجنًا للنفس؟',
          headingEn: 'When Excessive Caution Becomes a Mental Cage',
          contentType: 'editorial_study',
          bodyAr:
            'من أنفس ما في «إغاثة اللهفان» حديثه الصريح الرحيم عن الموسوسين الذين يعيدون الوضوء أو التكبير مرات متتابعة ظنًا منهم أنهم يحمون دينهم، بينما هم يقعون في دائرة قلق لا تنتهي. ويفكك ابن القيم هذه الظاهرة بوعي دقيق: فالإصرار على البحث عن «يقين شعوري كامل» فوق ما طلبه الشرع يغذّي الفكرة المزعجة ويزيد الشك قوة؛ أما التجاهل الحازم للخاطر المتكرر، والاكتفاء بالظاهر المشروع واليسر النبوي، فيكسر الدائرة.\n\nوالمثير للدهشة أن هذا التحليل التراثي يتقاطع على نحو ملموس مع المبدأ السلوكي الحديث في التعامل مع الوسواس القهري الديني: إذ إن طقوس التطمين وإعادة الفعل تعطي راحة لحظية عابرة ثم تضاعف قوة الفكرة القهرية لاحقًا. غير أن الأمانة العلمية تفرض التذكير بأن ابن القيم لم يدرس اضطرابًا عصبيًا-سريريًا بأدوات الطب الحديث، ولذلك يظل العلاج الطبي والسلوكي المرخّص ضروريًا للحالات الشديدة.',
          bodyEn:
            'Among the book’s brightest pages are its candid, gentle discussions of worshippers trapped repeating ablutions or opening prayers endlessly out of fear of imperfection. Ibn al-Qayyim spots the vicious cycle clearly: chasing an impossible emotional certainty beyond legal requirements feeds the very doubt it tries to silence, whereas refusing to indulge the intrusive demand and resting in prophetic ease weakens its grip.\n\nRemarkably, this classical observation aligns in practice with modern behavioral care for scrupulosity, where repetitive checking brings brief relief only to deepen long-term compulsion. Intellectual honesty adds an essential boundary: classical moral insight is not modern neuro-clinical medicine, so severe cases still warrant licensed medical and psychological care.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
        {
          headingAr: 'خداع الذات والحِيَل الشكلية أمام صدق النية',
          headingEn: 'Self-Deception & Hollow Formalism',
          contentType: 'editorial_study',
          bodyAr:
            'لا يتوقف الكتاب عند ألم الخوف والوسواس، بل يكشف الوجه الآخر لأمراض القلب: قدرة الإنسان العجيبة على التحايل وتسمية الرغبات والأذى بأسماء محترمة. فقد يشتد الحقد فيُلبَّس لباس الغيرة على الحق، وقد يُمنع الضعيف حقه بحيلة قانونية ظاهرية، وقد يتحول التدين إلى مظهر خالٍ من الرحمة والأمانة.\n\nوهنا يرسخ ابن القيم مبدأً فاصِلًا في فهم الشخصية الأخلاقية: صحة الدين والاتزان النفسي تُقاس بأثرهما في صدق المقاصد، وسلامة الصدر، والإنصاف مع الخلق، لا بمقدار البراعة في تبرير الرغبات أو تكثيف المظاهر الشكلية.',
          bodyEn:
            'The treatise equally exposes the opposite face of inner ailment: our remarkable talent for dressing selfish desires in respectable names. Resentment masquerades as righteous zeal; unfairness hides behind clever loopholes; and religiosity risks shrinking into hollow performance stripped of fairness and kindness.\n\nIbn al-Qayyim insists on a bracing test: genuine health of heart reveals itself in honest intent, freedom from malice, and justice toward others—not in skillful excuses or outward show.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق المعاصر',
      partLabelEn: 'Part III · Critical Reading & Living Guidance',
      chapterNum: 3,
      titleAr: 'ضوابط قراءة «إغاثة اللهفان» في زمننا',
      titleEn: 'Reading Ighathat al-Lahfan Wisely Today',
      summaryAr: 'التوفيق بين عمق التداوي الروحي في الكتاب وبين الوعي الطبي الحديث ضد الوصم أو الإهمال العلاجي.',
      summaryEn: 'Honoring the book’s spiritual depth while safeguarding modern clinical boundaries.',
      pages: [
        {
          headingAr: 'حدود الاستفادة: لا يصح تحويل ألم المريض إلى اتهام أخلاقي',
          headingEn: 'Avoiding Moral Blame for Clinical Distress',
          contentType: 'conceptual_analysis',
          bodyAr:
            'عند قراءة توصيفات ابن القيم لمصايد الشيطان ومرض القلب اليوم، يحتاج القارئ إلى يقظة رحيمة: فالخاطر المقتحم أو الحزن الثقيل أو ضعف الدافعية قد يكون في كثير من الحالات عرضًا لاضطراب بيولوجي أو اكتئاب سريري أو أثر صدمة عميقة، لا علامة على فساد النية أو غلبة الهوى. وتحويل هذه اللغة الروحية إلى سلاح لتخويف المصابين أو منعهم من الطبيب هو سوء استخدام يناقض روح الكتاب نفسه، الذي كُتب أصلًا لإغاثة المتعبين.\n\nكما ينبغي التحقق المستقل من بعض الآثار والأخبار التاريخية التي يستشهد بها المؤلف في أثناء نقاشاته قبل نقلها باعتبارها نصوصًا نبوية ثابتة.',
          bodyEn:
            'Modern readers need tender discernment when encountering talk of heart ailments and intrusive whispers. Persistent dread, crushing sadness, or intrusive thoughts frequently reflect medical vulnerability, clinical depression, or trauma rather than moral corruption. Weaponizing spiritual language to frighten sufferers away from physicians betrays the very purpose of a book written to relieve anguish.\n\nLikewise, secondary reports and historical anecdotes cited along the way warrant independent verification before being presented as established Prophetic texts.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-007'],
        },
        {
          headingAr: 'ما نأخذه للحياة اليومية: الرفق بالقلب وحراسة البساطة والصدق',
          headingEn: 'Daily Fruits: Ease, Honesty & Inner Freedom',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يخرج القارئ من «إغاثة اللهفان» بثلاث بصائر عملية تحكم تعامله مع نفسه والناس: في باب «الرحمة»، أن الله لم يجعل الدين سجن تعسير وشك، وأن الرفق بالموسوس والقلق أولى من توبيخه؛ وفي باب «الفروسية»، أن الصدق مع النفس عند مواجهة التبرير والحيل أشد شجاعة من الانتصار على الخصوم؛ وفي باب «الزهد»، أن القلب يهدأ حين يتحرر من لهفة إثبات الكمال الزائف ويقنع بالطاعة الهادئة المتوازنة.',
          bodyEn:
            'Three durable insights shine for everyday life: mercy reminds us that faith is not a prison of anxious perfectionism and that distressed minds deserve gentleness over scolding; chivalry insists that unmasking our own excuses takes deeper courage than defeating critics; and inner freedom brings rest once the heart lets go of exhausting perfectionism in favor of calm, steady faithfulness.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
      ],
    },
  ]),

  'WRK-015': buildChapters('WRK-015', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'مدارج السالكين: رحلة النفس في منازل القرب والصدق',
      titleEn: 'Madarij al-Salikin: Mapping Inner Transformation',
      summaryAr: 'التعريف بأهم مصنفات ابن القيم في التربية الروحية، وبمنهجه النقدي المتزن في شرح «منازل السائرين» للهروي.',
      summaryEn: 'Introducing Ibn al-Qayyim’s masterwork of spiritual psychology and his balanced commentary on al-Harawi.',
      pages: [
        {
          headingAr: 'كيف تحول شرح كتاب وجيز إلى موسوعة في أحوال القلب؟',
          headingEn: 'How a Concise Manual Became a Monumental Guide',
          contentType: 'bibliographic_note',
          bodyAr:
            'وقف ابن قيم الجوزية (ت ٧٥١ هـ / ١٣٥٠ م) أمام رسالة صغيرة مشهورة في التراث السلوكي عنوانها «منازل السائرين» لأبي إسماعيل الهروي (ت ٤٨١ هـ)، فرأى فيها غنى دقيقًا في رصد تحولات القلب البشري، غير أنه لاحظ فيها عبارات غامضة أو شطحات قد يُساء فهمها. فجاء كتابه الكبير «مدارج السالكين بين منازل إياك نعبد وإياك نستعين» مثالًا بديعًا على النقد العلمي المؤدّب: يقدّر صاحبه وينصف جهده، ويحكم على كل عبارة بميزان الكتاب والسنة والفطرة السوية.\n\nويتخذ ابن القيم من آية «إياك نعبد وإياك نستعين» محورًا يدور عليه الكتاب كله، لأنها تجمع بين غاية الحياة (العبادة والصدق والمحبة) وبين وسيلتها الواقعية (الاستعانة والافتقار وترك الغرور).',
          bodyEn:
            'Encountering Abu Ismail al-Harawi’s terse classic Manazil al-Sairin, Ibn al-Qayyim (d. 751 AH / 1350 CE) recognized keen observation of the heart alongside ambiguous phrases open to misreading. His vast three-volume commentary, Madarij al-Salikin, models courteous intellectual criticism: honoring a predecessor’s insight while testing every claim against scripture, sound reason, and balanced nature.\n\nHe anchors the entire journey in a single Quranic hinge—“You alone we worship, and You alone we ask for help”—pairing life’s purpose with the humble reliance required to walk it.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
        {
          headingAr: 'هندسة المنازل: النمو الداخلي مراحل مترابطة لا قفزة واحدة',
          headingEn: 'Gradual Growth Over Instant Perfection',
          contentType: 'editorial_study',
          bodyAr:
            'بدل مطالبة الإنسان بأن يبلغ الطمأنينة والكمال في ليلة واحدة، يقسم الكتاب مسيرة النضج الباطني إلى منازل متدرجة يأخذ بعضها بيد بعض: تبدأ باليقظة، ثم التوبة، ثم المحاسبة، ثم الإنابة والتفكر والتذكر، وتتعمق نحو الصبر والرضا والتوكل والرجاء والخوف والصدق والمروءة والفتوة والرحمة والمحبة.\n\nويحرص المؤلف على تنبيه السالك إلى أن هذه المنازل ليست سلّمًا ميكانيكيًا يغلقه الإنسان خلفه إلى الأبد، بل أحوال قلبية متجددة يعود إليها المرء مرارًا في رحلة حياته؛ فقد يتذوق معنى الصبر في أزمة، ثم يحتاج إلى مراجعة الصدق والتواضع في نعمة.',
          bodyEn:
            'Rather than demanding instant serenity, Madarij maps inner growth across linked stations: awakening, repentance, self-examination, turning back, reflection, patience, contentment, trust, hope, sincerity, chivalry, mercy, and love.\n\nCrucially, Ibn al-Qayyim clarifies that these are not sealed rungs checked off once forever, but recurring conditions visited anew as life shifts between hardship and blessing.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · تحليل المنازل النفسية والأخلاقية',
      partLabelEn: 'Part II · Psychological & Ethical Stations',
      chapterNum: 2,
      titleAr: 'التوازن بين الخوف والرجاء والمحبة، وقيمة المروءة والفتوة',
      titleEn: 'Hope, Fear, Love & the Ethics of Chivalry',
      summaryAr: 'نظرة معمقة في أبرز ثلاثيات الكتاب: اتزان العاطفة الدينية، وحقيقة الرضا الفاعل، وأخلاق النبل والرحمة.',
      summaryEn: 'Examining the book’s luminous balances: emotional equilibrium, active contentment, and lived nobility.',
      pages: [
        {
          headingAr: 'جناحا السير: لماذا تهلك النفس إذا طغى الخوف وحده أو التراخي؟',
          headingEn: 'Why Both Terror & Complacency Harm the Soul',
          contentType: 'editorial_study',
          bodyAr:
            'يقدّم ابن القيم صورة تربوية خالدة للقلب السائر نحو الله: المحبة رأسُه، والخوف والرجاء جناحاه. فإذا استقام الجناحان حلق الطائر في اعتدال وسكينة؛ وإذا انكسر أحدهما اختل مسيره وهوى. فالخوف وحده دون رجاء يولد القنوط والانسداد النفسي وجلد الذات؛ والرجاء الأجوف بلا حياء ولا عمل يورث الغرور والتواكل والاستهانة بحقوق الناس.\n\nويُظهر هذا الميزان توافقًا مع ما تدرسه التربية النفسية المعاصرة حول التوازن الانفعالي: فالإنسان يحتاج إلى معيار واضح يوقظ ضميره من الغفلة، ويحتاج في الوقت نفسه إلى أفق رحيم يمنحه الأمل والقدرة على بدء صفحة جديدة بعد التعثر.',
          bodyEn:
            'Ibn al-Qayyim offers a famous portrait of a healthy heart moving forward like a bird: love guides the head, while hope and reverent awe act as balanced wings. Lose either wing and flight falters. Awe stripped of hope sinks into despair and paralyzing self-blame; hollow optimism stripped of accountability slides into recklessness.\n\nThat symmetry mirrors sound emotional development: people need clear conscience to stay awake alongside generous hope that makes renewal possible after failure.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
        {
          headingAr: 'الرضا والتوكل والفتوة: طمأنينة مع السعي ونبلٌ في المعاملة',
          headingEn: 'Contentment, Trust & Practical Chivalry',
          contentType: 'editorial_study',
          bodyAr:
            'من أدق مباحث «مدارج السالكين» فصله الواضح بين السلبية المذمومة وبين الرضا والتوكل المشروعَين؛ فالتوكل الصحيح يجمع بين بذل الأسباب الواقعية وبين تفريغ القلب من هلع السيطرة على المجهول، والرضا بالقضاء لا يمنع الحزن المشروع ولا يلغي واجب رفع الظلم والسعي للتداوي. كما يفرد الكتاب فصولًا بديعة لـ«المروءة» و«الفتوة» و«الخلق الحسن»، مبيّنًا أن كرامة السالك تظهر في كفّ الأذى، وبذل الندى، وجبر الخاطر، وإنصاف الناس حتى عند الخصومة، لا في العزلة الصامتة والادعاءات المجردة.\n\nوهذه الصفات بالضبط هي التي تجعل «مدارج السالكين» من أقرب المصادر التراثية إلى البوصلة الأخلاقية لموسوعة الزاهد.',
          bodyEn:
            'One of Madarij’s sharpest distinctions rescues contentment and trust from fatalistic passivity. Genuine trust unites active effort with release from anxious control; contentment never forbids grief, medical care, or resisting injustice. Rich chapters on chivalry, integrity, and good character further show that spiritual maturity proves itself through sparing others harm, keeping promises, mending broken hearts, and practicing fairness during disagreement—not through lofty claims in isolation.\n\nThat lived nobility directly mirrors Zahed’s own ethical compass.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق المعاصر',
      partLabelEn: 'Part III · Critical Reading & Living Guidance',
      chapterNum: 3,
      titleAr: 'التحرر من المثالية الخانقة وفصل التزكية عن العلاج السريري',
      titleEn: 'Avoiding Harsh Idealism & Respecting Clinical Care',
      summaryAr: 'كيف ننتفع بعمق «مدارج السالكين» دون إرهاق القارئ بمقارنات غير واقعية أو إغفال الفروق المعرفية.',
      summaryEn: 'Drawing nourishment from Madarij without crushing ordinary readers under unattainable idealism.',
      pages: [
        {
          headingAr: 'حدود القراءة الفردية لمقامات السالكين الكبار',
          headingEn: 'Reading High Spiritual Ideals with Compassion',
          contentType: 'conceptual_analysis',
          bodyAr:
            'قد يشعر القارئ العادي وهو يقرأ بعض منازل الكتاب الرفيعة بنوع من الضيق أو العجز حين يقارن نفسه بمستويات عالية من التجرد واليقظة. وهنا تلزم قاعدة تحريرية رحيمة: هذه المنازل أُفق تربوي للتدرج والإلهام وليست عصًا لجلد النفس أو اتهام المؤمنين العاديين بالنقص. فالإنسان المكافح في عمله وأسرته الذي يؤدي واجبه بصدق ويرحم الناس هو على طريق خير حقيقي.\n\nكما يُنبَّه إلى ضرورة التثبت العلمي قبل الخلط بين منازل السلوك الإيماني وبين تقنيات العلاج النفسي الحديث، وإلى أهمية تخريج بعض الآثار الجانبية الواردة في المجلدات قبل الاعتماد عليها منفردة.',
          bodyEn:
            'Ordinary readers sometimes finish exalted descriptions of spiritual stations feeling quietly defeated by comparison. A humane reading treats those horizons as generous lighthouses for gradual growth, never sticks to beat oneself with. A parent or worker earning honestly, keeping faith, and showing kindness already walks sincere ground.\n\nEditorial care also preserves the boundary between spiritual reflection and clinical therapy, while flagging secondary historical reports for independent verification.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-008'],
        },
        {
          headingAr: 'أبرز ثمرات الكتاب في تربية الإنسان وبناء علاقاته',
          headingEn: 'Enduring Lessons for Character & Relationships',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يعطي «مدارج السالكين» القارئ المعاصر ثلاث قواعد راسخة: أولًا، أن العافية النفسية الحقيقية تبدأ حين يتصالح الإنسان مع افتقاره وحدوده بدل ادعاء الاكتفاء المغرور؛ وثانيًا، أن النقد العلمي المنصف—كما فعل مع الهروي—يمكن أن يكون مهذبًا وحازمًا ورحيمًا في آن واحد؛ وثالثًا، أن قمة التزكية لا تنفصل أبدًا عن خدمة الخلق، وستر العيوب، والوفاء بالعهد، والابتعاد عن الأذى.',
          bodyEn:
            'Three lessons remain deeply alive today: inner peace begins when we accept human limitation instead of pretending total self-sufficiency; principled disagreement can remain gracious and fair as modeled in Ibn al-Qayyim’s treatment of al-Harawi; and genuine refinement never separates itself from mercy, modesty, and keeping trust with people.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
      ],
    },
  ]),

  'WRK-016': buildChapters('WRK-016', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'الشاطبي وكتاب الموافقات: فلسفة المقاصد وحماية الإنسان',
      titleEn: 'Al-Shatibi & Al-Muwafaqat: The Philosophy of Purpose',
      summaryAr: 'كيف أعاد فقيه غرناطة صياغة أصول الشريعة حول الحكمة والرحمة ورعاية مصالح العباد الخمس.',
      summaryEn: 'How the jurist of Granada reframed legal theory around mercy, wisdom, and five core protections for human life.',
      pages: [
        {
          headingAr: 'غرناطة في القرن الثامن وبحث فقيهٍ عن روح الأحكام لا قشورها',
          headingEn: 'Seeking the Living Purpose Beneath Legal Form',
          contentType: 'bibliographic_note',
          bodyAr:
            'قد يتساءل القارئ: ما شأن كتابٍ في «أصول الفقه» بموسوعة في النفس والإنسان؟ يكفي أن يفتح المرء كتاب «الموافقات في أصول الشريعة» لأبي إسحاق إبراهيم بن موسى الشاطبي (ت ٧٩٠ هـ / ١٣٨٨ م) ليرى الإجابة ساطعة. عاش الشاطبي في غرناطة الأندلسية وشهد التباين الشديد بين تشدّد شكلي يجمد على الألفاظ وبين تفلت يتخلى عن الضوابط، فتأمل استقراء نصوص القرآن والسنة حتى كشف نظامًا كليًا محكمًا تُبنى عليه الشريعة كلها: جلب المصالح للعباد ودرء المفاسد عنهم في الدنيا والآخرة.\n\nوتتجلى عبقرية الشاطبي المنهجية في الانتقال من التقاط النصوص الجزئية المتفرقة إلى قراءة الكليات المستقراة التي تثبت بتكرار المعنى في عشرات الأدلة، وهو منهج شديد الشبه بالبحث الرصين الذي يوازن بين التفصيل الفردي والإطار الكلي.',
          bodyEn:
            'A reader might wonder what a classic of legal theory offers an encyclopedia of psychology and human life. Opening Abu Ishaq al-Shatibi’s al-Muwafaqat immediately answers the question. Living in fourteenth-century Granada between rigid literalism and careless laxity, al-Shatibi (d. 790 AH / 1388 CE) inductively surveyed Quran and Sunnah to uncover one overarching harmony: revealed guidance aims to secure genuine human welfare and avert harm in this life and the next.\n\nHis methodological brilliance rests on reading individual passages inside stable universal aims corroborated across many proofs—preventing narrow, fragmenting interpretations.',
          relatedArticleIds: ['M01.B01.C01.S01.A03', 'M01.B02.C01.S01.A05'],
          citationRefIds: ['REF-T-009'],
        },
        {
          headingAr: 'الكليات الخمس والهرم الواقعي للضروريات والحاجيات والتحسينيات',
          headingEn: 'The Five Protections & Tiered Human Needs',
          contentType: 'editorial_study',
          bodyAr:
            'رسّخ الشاطبي (مستفيدًا ومطوّرًا لتراث الغزالي والعز بن عبد السلام) التنظيم الثلاثي لمراتب المصالح البشرية: الضروريات التي لا يستقيم وجود الإنسان والمجتمع بدونها، وتنتظم في حفظ الدين، والنفس، والعقل، والنسل (العرض والأسرة)، والمال؛ ثم الحاجيات التي ترفع الحرج والمشقة وتجعل الحياة قابلة للاحتمال؛ ثم التحسينيات التي تتعلق بمكارم الأخلاق والذوق الرفيع ومحاسن العادات.\n\nوما يلفت النظر هو وعي الشاطبي بأن هذه الدوائر تحمي بعضها بعضًا كالسور الخارجي يحمي القلعة الداخلية؛ فإذا انهارت القيم التحسينية سهل التطاول على الحاجيات، وإذا تآكلت الحاجيات تهددت الضروريات الكبرى. وهذا يمنحنا رؤية عميقة لوحدة صحة الإنسان المادية والعقلية والروحية والاجتماعية.',
          bodyEn:
            'Developing earlier insights from al-Ghazali and Izz al-Din ibn Abd al-Salam, al-Shatibi crystallized three interlocking tiers of human welfare: essentials (preservation of faith, life, intellect, lineage/family, and livelihood), supportive needs that remove crushing hardship, and refinements encompassing grace, courtesy, and beauty.\n\nHe portrayed the outer rings as protective walls guarding the inner core—when decency and relief erode, even fundamental safety becomes fragile. The model unites bodily, mental, relational, and spiritual well-being inside one coherent frame.',
          relatedArticleIds: ['M01.B01.C01.S01.A03', 'M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-T-009'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب القراءة النفسية والاجتماعية للمقاصد',
      partLabelEn: 'Part II · Psychological & Social Reading',
      chapterNum: 2,
      titleAr: 'فهم الطاقة البشرية والمشقة ومآلات الأفعال',
      titleEn: 'Human Capacity, Hardship & Consequences of Action',
      summaryAr: 'كيف يوازن الشاطبي بين التكليف ووسع الإنسان، وبين الدافع الطيب والعاقبة العملية للفعل.',
      summaryEn: 'Balancing duty with real human capacity, and well-meaning intention with actual downstream consequences.',
      pages: [
        {
          headingAr: 'احترام حدود الوسع البشري والتفريق بين الجهد والمشقة المهلكة',
          headingEn: 'Respecting Human Limits & Rejecting Crushing Burdens',
          contentType: 'editorial_study',
          bodyAr:
            'يفرد الشاطبي مباحث مدهشة لقاعدة أن المشقة الزائدة الخارجة عن المعتاد ليست مقصودة لذاتها في التشريع؛ فالتكليف إنما جاء لتهذيب الإنسان وإسعاده وإقامة حياته، لا لكسر جسده أو إنهاك عقله أو دفعه إلى اليأس والنفور. ويبيّن بدقة أن بعض أنواع الجهد لا بد منها لنضج الإنسان كالمذاكرة والعمل وضبط الغضب، لكن حين تتجاوز العبادة أو المسعى التربوي طاقة صاحبه حتى تضر صحته أو أسرته، يتدخل مبدأ التيسير لحفظ الأصل.\n\nوتلتقي هذه القاعدة التراثية على نحو رائع مع الوعي النفسي المعاصر بظاهرة «الاحتراق» واستنزاف الطاقة، وبأهمية التدرج والتعافي والراحة بوصفها شروطًا لاستدامة العطاء لا ضعفًا في الإرادة.',
          bodyEn:
            'Al-Shatibi insists powerfully that crushing hardship is never an end in itself. Law and moral discipline exist to nourish equilibrium, not to break bodies, exhaust minds, or spark alienation. Ordinary effort is naturally part of growth—study, labor, patience—yet once burden threatens health, family, or sanity, ease intervenes to protect life.\n\nThis wisdom resonates cleanly with contemporary understanding of burnout and sustainable recovery, recognizing rest and pacing as safeguards of enduring service rather than weakness.',
          relatedArticleIds: ['M01.B02.C01.S01.A05', 'M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-T-009'],
        },
        {
          headingAr: 'النظر في المآلات: ليس كل فعل طيب النية طيب العاقبة',
          headingEn: 'Considering Consequences Alongside Intent',
          contentType: 'editorial_study',
          bodyAr:
            'من أعظم قواعد «الموافقات» مبدأ اعتبار المآلات: أي أن الحكم الرشيد على سلوك أو نصيحة أو مبادرة اجتماعية لا ينظر فقط إلى ظاهر الفعل أو براءة نية صاحبه لحظة وقوعه، بل يتساءل بمسؤولية عمّا سيفضي إليه على أرض الواقع. فقد تكون النصيحة صادقة في مضمونها لكنها إن أُلقيت بتشهير أو قسوة أفضت إلى عناد وتفكك أسري أو زيادة في اليأس والأذى.\n\nويفتح هذا المبدأ بابًا نفيسًا للتكامل بين الأخلاق والعلوم الاجتماعية والتواصل الآمن؛ إذ يدفع المربي والإعلامي والمعالج إلى مراجعة أثر كلماته الفعلي في قلوب الناس وحياتهم.',
          bodyEn:
            'Another towering principle of al-Muwafaqat is accountability for downstream outcomes. Judging an action, policy, or piece of advice responsibly requires asking not only whether it sounds noble in the moment, but what fruit it actually produces in lived reality. Even truthful counsel delivered through humiliation can deepen alienation or despair.\n\nThat lens bridges ethics directly with safe communication, education, and compassionate leadership.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-T-009'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · المقارنة النقدية والتطبيق المعاصر',
      partLabelEn: 'Part III · Critique & Contemporary Relevance',
      chapterNum: 3,
      titleAr: 'مقاصد الشريعة بجانب نماذج الحاجات الإنسانية الحديثة',
      titleEn: 'Maqasid Alongside Modern Needs Frameworks',
      summaryAr: 'التقاطع المثمر بين الكليات الخمس ونماذج الحاجات كهرم ماسلو مع حفظ الفارق القيمي الجوهري.',
      summaryEn: 'Comparing protective aims with modern needs psychology while preserving their distinct moral horizon.',
      pages: [
        {
          headingAr: 'أين تلتقي الكليات الخمس مع نظريات الحاجات، وأين تختلف؟',
          headingEn: 'Real Overlaps & Essential Differences',
          contentType: 'conceptual_analysis',
          bodyAr:
            'كثيرًا ما تُقارَن ضروريات الشاطبي وحاجياته وتحسينياته بنماذج الحاجات النفسية الحديثة مثل نموذج ماسلو، واللقاء بينهما ملموس في إدراك أن الإنسان يحتاج إلى الأمان والحياة الكريمة والأسرة والمال والاستقرار قبل مطالبته بالإبداع والرفعة. غير أن المقارنة المنصفة تبيّن فارقًا جوهريًا: فنماذج الحاجات الحديثة غالبًا ما تجعل «تحقيق الذات الفردية» قمة الهرم، بينما تضع المقاصد حفظ المعنى والدين وكرامة النفس والعقل والأسرة والمجتمع في إطار مسؤولية جماعية تتجاوز الأنا الفردية.\n\nكما يجب التحذير من التلاعب بمفهوم «المصلحة» لتبرير التخلي عن الثوابت الأخلاقية أو اتباع الهوى الشخصي، وهو خطر نبّه إليه الشاطبي نفسه بصرامة.',
          bodyEn:
            'Readers frequently note parallels between al-Shatibi’s tiers and modern needs hierarchies: both grasp that safety, bodily provision, family stability, and dignity underpin higher flourishing. Fair comparison highlights a key difference as well: modern models typically crown the pyramid with individual self-actualization, whereas maqasid anchor meaning, faith, intellect, family, and livelihood inside shared moral responsibility extending beyond the ego.\n\nEqually vital is al-Shatibi’s own caution against twisting “welfare” into a pretext for unchecked personal appetite.',
          relatedArticleIds: ['M01.B01.C01.S01.A03', 'M01.B02.C01.S01.A05'],
          citationRefIds: ['REF-T-009'],
        },
        {
          headingAr: 'المقاصد ميزانًا لصحة العمل التربوي والوقائي داخل الموسوعة',
          headingEn: 'A Living Compass for Safe Education & Care',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تمنحنا «الموافقات» لغة رصينة لتقييم أي ممارسة نفسية أو تربوية أو إعلامية: هل تحفظ حياة الإنسان وتبعد عنه الأذى؟ هل تصون عقله من التضليل والخرافة؟ هل تحمي أسرته وكرامته من الوصم؟ وهل تراعى مآلات الخطاب على أضعف الناس حالًا؟ في هذه الأسئلة تجتمع الرحمة والاتزان والعدل في ميزان واحد حيّ.',
          bodyEn:
            'Al-Muwafaqat equips Zahed with four calm tests for any educational, clinical, or media practice: does it protect life from harm, preserve intellect from delusion, shield family dignity from stigma, and weigh outcomes for the most vulnerable? In those questions, mercy, balance, and fairness stand united.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-T-009'],
        },
      ],
    },
  ]),

  'WRK-017': buildChapters('WRK-017', [
    {
      partLabelAr: 'القسم الأول · المؤلف والسياق والمنهج',
      partLabelEn: 'Part I · Author, Context & Method',
      chapterNum: 1,
      titleAr: 'ابن خلدون واكتشاف قوانين الاجتماع والنفس البشرية',
      titleEn: 'Ibn Khaldun & the Laws of Human Society',
      summaryAr: 'التعريف بظروف تأليف «المقدمة» ومنهجها النقدي في تمييز الخبر الواقعي من المبالغات والأساطير.',
      summaryEn: 'Exploring how Ibn Khaldun forged a critical science of human culture, habits, and historical realism.',
      pages: [
        {
          headingAr: 'مفكر ووزير وقاضٍ قرأ التاريخ بعين الواقع لا بعين المجاملة',
          headingEn: 'A Statesman-Scholar Reading History Through Reality',
          contentType: 'bibliographic_note',
          bodyAr:
            'بعد تجربة سياسية ودبلوماسية مرهقة امتدت بين تونس وفاس والأندلس، اعتزل ولي الدين عبد الرحمن بن خلدون (ت ٨٠٨ هـ / ١٤٠٦ م) سنوات في قلعة بني سلامة ليكتب تاريخًا عامًا، فانتهى به التأمل النقدي إلى تأسيس علم مستقل في مقدمة ذلك التاريخ—هو «علم العمران البشري». لم يُرِد ابن خلدون تجميع الأخبار كسابقيه، بل تساءل: لماذا نصدق روايات تخالف طبائع البشر وإمكانات الجغرافيا والاقتصاد؟ ولماذا ترتقي أممٌ وتنهار أخرى بعد أجيال متقاربة؟\n\nتكمن عظمة «المقدمة» في أنها قدّمت العقل الاجتماعي الواقعي على المواعظ المتفائلة الساذجة؛ فدرست الإنسان بوصفه كائنًا مدنيًا بطبعه يصعب فهم طباعه ومخاوفه وأخلاقه بمعزل عن طعامه ومناخه ومهنته وطريقة تربيته وسلطانه.',
          bodyEn:
            'After turbulent decades serving courts across Tunis, Fez, and Andalusia, Abd al-Rahman ibn Khaldun (d. 808 AH / 1406 CE) retreated to Qalat Bani Salama to write a universal history—and accidentally founded a new discipline inside its preface: the science of human civilization. Unwilling to repeat exaggerated chronicles blindly, he asked why nations rise, soften, and unravel across recognizable generations.\n\nThe Muqaddimah insists that human character cannot be understood in a vacuum detached from livelihood, climate, craft, education, and political power.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
        {
          headingAr: 'تمحيص الخبر وميزان الإمكان والطبائع',
          headingEn: 'Testing Reports Against Real Human Nature',
          contentType: 'editorial_study',
          bodyAr:
            'من أعظم الدروس المنهجية التي أرساها ابن خلدون نقده للاكتفاء بسلامة ظاهر الرواية حين يخالف متن الخبر قوانين الاجتماع البشري. فقد عدّد أسباب الكذب والخطأ في نقل الأخبار: التحيّز والتشيع لجهة ما، والثقة العمياء بالناقلين، والذهول عن المقاصد، وتقريب أصحاب النفوذ بالمديح والمبالغة، والجهل بطبائع الأحوال العمرانية.\n\nوهذا الجرد النقدي لا يخص المؤرخين وحدهم؛ إنه يصف بدقة آلية انتشار الشائعات والتحيزات في الإعلام والمنصات الرقمية اليوم.',
          bodyEn:
            'Ibn Khaldun sharply critiqued accepting reports solely on apparent prestige when their substance defies human logistics and social reality. He listed recurring sources of distortion: partisan bias, blind trust in transmitters, ignoring speaker motives, flattering power, and ignorance of underlying social conditions.\n\nThat checklist reads with startling freshness beside modern media literacy and research bias.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-014'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب البصيرة النفسية والاجتماعية',
      partLabelEn: 'Part II · Core Psychological & Social Insights',
      chapterNum: 2,
      titleAr: 'البيئة، والعصبية، وأثر القسوة في كسر الشخصية، وتكوّن المَلَكات',
      titleEn: 'Environment, Solidarity, Harsh Education & Habit',
      summaryAr: 'قراءة وافية لثلاثة مباحث مدهشة في «المقدمة» حول التربية والبيئة والتماسك الاجتماعي.',
      summaryEn: 'Studying three remarkable discussions in the Muqaddimah: social cohesion, shaping habits, and gentle pedagogy.',
      pages: [
        {
          headingAr: 'الشدة على المتعلمين تُفسد البأس وتورث النفاق والانكسار',
          headingEn: 'How Harshness Breaks Courage & Breeds Deceit',
          contentType: 'editorial_study',
          bodyAr:
            'في واحد من أروع فصول تاريخ التربية الإنسانية، يعقد ابن خلدون فصلًا صريحًا يقرر فيه أن القسوة والشدة المفرطة في تأديب الصغار والطلاب تضرّ بهم ضررًا عميقًا: فهي تطفئ نشاط نفوسهم، وتضيق انبساطهم للحياة، وتدفعهم إلى الكذب والخُبث والتصنّع اتقاءً للعقاب، حتى يصير الخوف عادة تحل محل الشجاعة والمبادرة والصدق، ثم ينهار الدافع للتعلم والمروءة متى غاب الرقيب.\n\nوهذه الملاحظة الحادة تُظهر بوضوح كيف فهم ابن خلدون العلاقة بين الأمان النفسي في البيت والمدرسة وبين نشأة شخصية قوية حرة ومستقيمة—قبل قرون من أبحاث علم النفس التربوي والتعلق الحديث.',
          bodyEn:
            'In one of the finest chapters in educational history, Ibn Khaldun argues forcefully that severe harshness toward children and students backfires devastatingly. It crushes liveliness, shrinks confidence, and trains young people in deceit and evasion merely to escape punishment—replacing sincerity and courage with fear and compliance that collapse the moment authority turns away.\n\nCenturies before modern developmental research, he connected emotional safety directly to honest, resilient character.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
        {
          headingAr: 'الإنسان ابن عوائده ومألوفه، وتأثير الترف والعصبية والمِهَن',
          headingEn: 'Habit, Luxury, Solidarity & Occupational Shaping',
          contentType: 'editorial_study',
          bodyAr:
            'يشرح ابن خلدون عبارةً عميقة مؤداها أن الإنسان ابن عوائده ومألوفه لا ابن طبيعته الجامدة وحدها؛ فالمهن اليومية، ونمط الغذاء، والسكن، وقسوة البادية أو ترف المدن، كلها تنحت بالتدريج طبائع البشر وأخلاقهم وقدرتهم على التحمل. كما حلّل «العصبية» بوصفها رابطة انتماء وتضامن واقعية تحمل الجماعات على التناصر وبناء الدول، لكنها قد تنقلب إلى تعصب ظالم إذا خرجت عن ميزان العدل والدين.\n\nوفي باب المهارات والتعلم، رسّخ مفهوم «المَلَكة»—أي تحوّل الفهم إلى قدرة راسخة بالتكرار الصحيح والممارسة الحية لا بمجرد حفظ القواعد النظرية على الورق.',
          bodyEn:
            'Ibn Khaldun stresses that people are deeply shaped by their recurring habits and surroundings rather than fixed nature alone. Craft, livelihood, hardship, and urban comfort all gradually sculpt temperament and resilience. Similarly, his famed concept of social solidarity explains how communities sustain trust and momentum—yet can sour into unjust tribalism when divorced from justice.\n\nIn education, he champions deep mastery built through steady practice and living exposure rather than memorizing lifeless rules on paper.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الميزان النقدي والتطبيق المعاصر',
      partLabelEn: 'Part III · Critique & Contemporary Relevance',
      chapterNum: 3,
      titleAr: 'بين عبقرية الملاحظة الواقعية وحدود التعميم التاريخي',
      titleEn: 'Honoring Realism Without Accepting Fatalism',
      summaryAr: 'الإفادة من وعي ابن خلدون بالبيئة والتربية مع نقد الحتمية البيئية والمناخية وبعض تعميمات عصره.',
      summaryEn: 'Benefiting from Ibn Khaldun’s realism while reviewing his climate generalizations and cyclic fatalism.',
      pages: [
        {
          headingAr: 'ما يُراجَع في المقدمة بأمانة علمية',
          headingEn: 'Claims Worth Reviewing Critically',
          contentType: 'conceptual_analysis',
          bodyAr:
            'إن الإعجاب المستحق بعبقرية ابن خلدون لا يمنع قراءته بنظره النقدي نفسه. فقد بالغ في بعض الفصول في أثر الأقاليم والمناخ على أخلاق الشعوب وعقولها وفق ما كان سائدًا في جغرافية عصره اليونانية-الإسلامية، وهو تعميم لا يثبت اليوم أمام التنوع البشري وقدرة التعليم والعدل والمؤسسات على رفع الأمم في شتى المناخات. كما أن دورة صعود الدول وأفولها في ثلاثة أجيال هي نموذج تفسيري مفيد لفهم أثر الترف وضمور العزيمة، لكنها ليست قدرًا حتميًا يتكرر بلا استثناء.\n\nكما ينبغي التحري عند قراءة آرائه عن بعض العلوم الغيبية أو عن الفئات الاجتماعية المتنوعة في زمنه.',
          bodyEn:
            'Admiring Ibn Khaldun means applying his own critical eye to his work. Some passages over-attribute differences in temperament or intellect to climate zones in line with medieval geography—claims modern evidence refuses to generalize across human cultures. Likewise, his three-generation cycle of rise and decline illuminates the dangers of complacency without operating as an unbreakable iron law.\n\nSeveral era-bound social judgments also require historical context rather than uncritical repetition.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
        {
          headingAr: 'حكمة المقدمة في بناء الإنسان الحر المتزن',
          headingEn: 'Practical Wisdom for Free, Resilient Character',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تقدّم «المقدمة» سندًا تاريخيًا نادرًا لثلاثة مبادئ جوهرية: أولها أن القمع والقسوة في البيت أو الصف يقتلان المروءة والصدق ولا يصنعان خلقًا ثابتًا، بل ينتجان إنسانًا متوترًا يمارس المجاملة حين يُراقَب والانفلات حين يختفي الرقيب؛ وثانيها أن الترف الكسول يضعف همة النفس بينما العمل المعتدل وتحمّل المسؤولية المبكر يصقلانها ويمنحانها ثقة واقعية؛ وثالثها أن التثبت النقدي من الأخبار والأدلة شرط لحماية العقول والمجتمعات من الاستغلال والشائعات.\n\nكما يظل مفهوم «المَلَكة» درسًا عمليًا لكل من يريد تغيير عاداته: لا يكفي أن تقرأ عن الصبر أو النظام أو اللطف كي تصير متصفًا بها، بل لا بد من تكرار هادئ متدرّج داخل بيئة مساندة حتى ترسخ الصفة وتغدو سلوكًا تلقائيًا يسيرًا. وبهذا المعنى، تصلح «المقدمة» جسرًا متينًا بين علم الاجتماع التاريخي وبين تربية الإنسان المعاصر.',
          bodyEn:
            'The Muqaddimah anchors three enduring principles: coercion at home or school erodes sincerity rather than nurturing virtue, producing compliance under surveillance and drift without it; idle comfort softens resolve while purposeful work and early responsibility build durable confidence; and disciplined scrutiny of claims protects communities from manipulation and rumor.\n\nIbn Khaldun’s concept of rooted mastery also offers a calm rule for habit change: reading about patience or order never builds character alone—only patient, repeated practice inside supportive surroundings turns insight into second nature.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
      ],
    },
  ]),
};
