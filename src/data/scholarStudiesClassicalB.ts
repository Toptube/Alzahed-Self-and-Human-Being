import { BookChapterNode } from '../types/encyclopedia';
import { buildChapters } from './scholarStudiesClassicalA';

/**
 * In-depth multi-chapter study & thematic summary expansions for
 * Classical Islamic Scholar Works WRK-011 through WRK-022.
 * Zero fabricated verbatim quotes, zero invented page numbers, zero raw inline codes.
 */

export const CLASSICAL_STUDIES_B: Record<string, BookChapterNode[]> = {
  'WRK-011': buildChapters('WRK-011', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'المفردات للراغب الأصفهاني ومفتاح الدلالة القرآنية',
      titleEn: 'Al-Raghib’s Lexical Key to Quranic Terms',
      summaryAr: 'أهمية تحليل جذور الكلمات القرآنية لفهم مصطلحات النفس والقلب والعقل والفطرة بدقة.',
      summaryEn: 'How tracing Quranic roots guards psychological terminology against sloppy drift.',
      pages: [
        {
          headingAr: 'قيمة المعجم المفاهيمي قبل كل دراسة نفسية',
          headingEn: 'Why Lexical Precision Precedes Analysis',
          contentType: 'bibliographic_note',
          bodyAr:
            'صنّف أبو القاسم الحسين بن محمد المعروف بالراغب الأصفهاني، المتوفى في أوائل القرن الخامس الهجري، معجم المفردات في غريب القرآن ليكشف المعنى الأصلي المشترك لكل جذر لغوي وكيف يتفرّع استعماله بين الحسي والمعنوي داخل السياق القرآني. وبالنسبة لباحث النفس والإنسان، يمثل هذا الكتاب صمام أمان يحمي من إسقاط المعاني العصرية المتداولة على ألفاظ وحيٍ دقيقة ذات ظلال متعددة.',
          bodyEn:
            'Al-Raghib al-Asfahani (d. early 5th century AH) crafted al-Mufradat fi Gharib al-Quran to uncover the core meaning of each Arabic root and how it shifts across physical and inner Quranic contexts—protecting scholars from projecting modern slang onto precise scriptural terms.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B02.C01.S01.A01'],
          citationRefIds: ['REF-T-010'],
        },
        {
          headingAr: 'طريقة الراغب في الجمع بين الجذر والسياق',
          headingEn: 'Root Meaning Meeting Verse Context',
          contentType: 'editorial_study',
          bodyAr:
            'لا يعامل الراغب الكلمة كبطاقة معزولة، بل يشرح أصلها المادي البسيط ثم يبيّن كيف توسّعت للدلالة على معنى روحي أو أخلاقي أو عقلي. وهكذا تتضح الروابط اللطيفة بين صور الخلق والتكوين وبين أحوال القلب والسلوك الإنساني.',
          bodyEn:
            'Rather than freezing words into rigid dictionary labels, al-Raghib traces how concrete physical images branch into rich inner, moral, and intellectual senses inside Quranic usage.',
          relatedArticleIds: ['M01.B04.C01.S01.A03'],
          citationRefIds: ['REF-T-010'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'تفكيك جذور النفس والقلب والعقل والفطرة والفلاح',
      titleEn: 'Key Roots: Soul, Heart, Intellect, Fitrah & Falah',
      summaryAr: 'ملخص لغوي تطبيقي لأهم المصطلحات المحورية التي تتأسس عليها الموسوعة.',
      summaryEn: 'A practical lexical guide to the cornerstone vocabulary of Zahed Encyclopedia.',
      pages: [
        {
          headingAr: 'النفس والروح والقلب والعقل: فروق لا تطابقات عمياء',
          headingEn: 'Soul, Spirit, Heart & Intellect: Distinct Shades',
          contentType: 'editorial_study',
          bodyAr:
            'يكشف التحليل اللغوي في المفردات أن كل مصطلح يحمل نغمة دلالية متميزة: فالنفس تدور معانيها حول الذات الإنسانية والوعي وميل الرغبة والدم والحياة؛ والروح تتصل بالمبدأ الخفي الذي به الحياة والوحي والإلهام؛ والقلب يرتبط بالتقليب والتحول ومركز الإدراك العاطفي والأخلاقي؛ أما العقل فأصله الإمساك والربط، أي ضبط الفكر والاندفاع ومنع الإنسان من الانفلات خلف كل هوى.',
          bodyEn:
            'Lexical inquiry reveals distinct shades rather than careless synonyms: nafs circles the self, living drive, and person; ruh touches life-giving spirit and revelation; qalb evokes turning and moral-emotional center; and aql stems from restraining and binding—holding thought and impulse steady.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B04.C01.S01.A03'],
          citationRefIds: ['REF-T-010'],
        },
        {
          headingAr: 'الفطرة والكرم والفلاح والتزكية',
          headingEn: 'Fitrah, Honor, Falah & Purification',
          contentType: 'editorial_study',
          bodyAr:
            'تتضح الدلالات الموحية حين يُفحص أصل كل مفهوم تربوي: فالفطرة من الشق والابتداء على هيئة أصلية سوية؛ والكرم يجمع بين الشرف والبذل الخالي من المنّ؛ والفلاح يشير إلى الشق والزرع والظفر بالخير الباقي الدائم؛ والتزكية تجمع بين الطهارة والنماء معًا. فتكشف اللغة أن النمو النفسي والروحي ليس انكماشًا وحرمانًا، بل إزالة للعوائق لينمو الخير الكامن.',
          bodyEn:
            'Each ethical root illuminates human flourishing: fitrah evokes original healthy fashioning; karam pairs honor with ungrudging generosity; falah evokes breaking ground for lasting fruit; and tazkiyah unites cleansing with healthy growth.',
          relatedArticleIds: ['M01.B02.C01.S01.A01'],
          citationRefIds: ['REF-T-010'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'الضبط المنهجي للغة عند الترجمة والمقارنة النفسية',
      titleEn: 'Guarding Terminology in Translation & Dialogue',
      summaryAr: 'منع الترجمات المتعسفة بين المصطلحات العربية الكلاسيكية والمفاهيم الغربية الحديثة.',
      summaryEn: 'Avoiding hasty one-to-one equivalences across languages and eras.',
      pages: [
        {
          headingAr: 'مخاطر المساواة الآلية مع المصطلحات الإنجليزية',
          headingEn: 'Risks of Rigid One-to-One Equivalents',
          contentType: 'conceptual_analysis',
          bodyAr:
            'ترجمة النفس دائمًا بكلمة واحدة أو القلب بكلمة العاطفة فقط يُفقد النص ثراءه ويشوّه المقارنة العلمية. تفيد المفردات في بناء جدول فروق دقيق يشرح للقارئ أين تلتقي اللغة التراثية مع مفاهيم الوعي والانفعال والإدراك الحديثة وأين تحتفظ بخصوصيتها.',
          bodyEn:
            'Flattening nafs or qalb into a single modern English term erases rich layers. Al-Mufradat helps map thoughtful overlaps while preserving each tradition’s integrity.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-010'],
        },
        {
          headingAr: 'وضوح المصطلح أولى خطوات الكتابة الهادئة',
          headingEn: 'Clarity of Words as Clarity of Care',
          contentType: 'conceptual_analysis',
          bodyAr:
            'حين يتقن الكاتب دلالة الكلمة التي يستعملها، يصبح خطابه أهدأ وأقرب للفهم وأبعد عن التلبيس، وهذا ما تلتزم به موسوعة الزاهد في كافة مجلداتها.',
          bodyEn:
            'Precise language yields calmer, kinder, and clearer scholarship—a core commitment across every volume of Zahed.',
          relatedArticleIds: ['M01.B02.C01.S01.A01'],
          citationRefIds: ['REF-T-010'],
        },
      ],
    },
  ]),

  'WRK-012': buildChapters('WRK-012', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'إحياء علوم الدين وأثره الهائل في فهم القلب والنفس',
      titleEn: 'Al-Ghazali’s Ihya Ulum al-Din in Context',
      summaryAr: 'التعريف بالأرباع الأربعة وبأزمة الغزالي الروحية التي أثمرت هذا المشروع الإصلاحي الضخم.',
      summaryEn: 'Overview of the four quarters and al-Ghazali’s personal crisis shaping the Ihya.',
      pages: [
        {
          headingAr: 'رحلة البحث عن الصدق الداخلي',
          headingEn: 'A Search for Living Sincerity',
          contentType: 'bibliographic_note',
          bodyAr:
            'وُلد إحياء علوم الدين لأبي حامد محمد بن محمد الغزالي، المتوفى سنة خمسمئة وخمس هجرية، من قلب أزمة روحية ونفسية حادة قادته إلى ترك منصبه العلمي المرموق والتأمل في الفرق بين المعرفة المحفوظة في الذهن وبين المعرفة الحية التي تغيّر القلب والسلوك. وقد قسّم مشروعه الضخم إلى أربعة أرباع متكاملة: العبادات، والعادات، والمهلكات، والمنجيات، ليقدّم خارطة متدرجة لحياة الإنسان الداخلية والاجتماعية.',
          bodyEn:
            'Born from a deep existential crisis that led Abu Hamid al-Ghazali (d. 505 AH) to step away from prestige, Ihya Ulum al-Din bridges formal knowledge and lived inner transformation across four quarters: Worship, Daily Habits, Destructive Traits, and Saving Virtues.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-005'],
        },
        {
          headingAr: 'منهج الغزالي في تشبيه القلب ورياضة النفس',
          headingEn: 'Educating the Heart Through Gradual Habit',
          contentType: 'editorial_study',
          bodyAr:
            'يمزج الغزالي بين البصيرة الشرعية والتنظيم الفلسفي والأسلوب القصصي والتمثيل الحسي؛ فيشبّه القلب بالمرآة أو بالحوض الذي ترده المياه، أو بالمدينة التي تحكمها القوى والأخلاق. ويساعد هذا الأسلوب القارئ على استيعاب العمليات النفسية المعقدة بصورة حية قريبة من التجربة اليومية.',
          bodyEn:
            'Using vivid analogies—the heart as a mirror, a courtyard pool, or a governed city—al-Ghazali turns subtle inner dynamics into memorable, accessible human portraits.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-005'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'شرح عجائب القلب ورياضة النفس وأمراض المهلكات',
      titleEn: 'Wonders of the Heart, Discipline & Destructive Traits',
      summaryAr: 'استعراض معمق لأغنى كتب الإحياء صلةً بموسوعة النفس والإنسان في الإسلام.',
      summaryEn: 'Close overview of the Ihya’s richest chapters on inner life and emotional healing.',
      pages: [
        {
          headingAr: 'عجائب القلب وتمييز الألفاظ الأربعة',
          headingEn: 'Distinguishing Heart, Spirit, Soul & Intellect',
          contentType: 'editorial_study',
          bodyAr:
            'في كتاب شرح عجائب القلب يقدّم الغزالي التمييز التراثي الأشهر بين القلب والروح والنفس والعقل، موضحًا أن لكل لفظ معنى جسديًا ماديًا ومعنى لطيفًا إدراكيًا وروحيًا يلتقيان عند حقيقة الإنسان المسؤولة. كما يبيّن أن الخواطر تمرّ بالقلب لتتحول بالتدريج من فكرة عابرة إلى ميل ثم إلى عزم ثم إلى فعل وعادة، مما يمنح الإنسان فرصة مبكرة لإدارة انفعالاته قبل ترسّخها.',
          bodyEn:
            'In Marvels of the Heart, al-Ghazali maps physical and subtle meanings of heart, spirit, soul, and intellect—tracing how passing thoughts evolve gradually into inclinations, firm resolve, action, and enduring habit.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-005'],
        },
        {
          headingAr: 'رياضة النفس وتدرّج التغيير الأخلاقي',
          headingEn: 'Character Training & Balanced Desire',
          contentType: 'editorial_study',
          bodyAr:
            'في كتاب رياضة النفس وتهذيب الأخلاق، يؤكد الغزالي أن مجاهدة النفس ليست إعدامًا للشهوة والغضب بل تعديلٌ لهما نحو الاعتدال؛ لأن الإنسان لو انعدم فيه الغضب لم يدفع الظلم، ولو انعدمت شهوته لم يعمر الأرض. ويعتمد مبدأ التكلّف الواعي في البداية حتى تصير الفضيلة طبعًا هادئًا، كما يولي أهمية بالغة لرفقة النصح الصادق ومراقبة العادات الصغيرة.',
          bodyEn:
            'Discipline of the Soul argues that virtues refine rather than erase anger and desire: without rightful anger justice goes undefended, and without healthy appetite life ceases. Deliberate gentle practice gradually ripens effort into calm habit.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-005'],
        },
        {
          headingAr: 'المهلكات والمنجيات: من الغضب والحسد إلى الصبر والشكر',
          headingEn: 'From Anger & Envy to Patience & Gratitude',
          contentType: 'editorial_study',
          bodyAr:
            'يعالج ربع المهلكات دوائر الأذى النفسي والاجتماعي مثل الغضب والحقد والحسد والبخل وحب الجاه والرياء والكبر والغرور، ويكشف في كل داء أسبابه المعرفية وعلاجه العلمي والعملي معًا. ثم يبني في ربع المنجيات فضائل السكينة: التوبة المتزنة، والصبر والشكر، والرجاء والخوف المعتدل، والمحبة والرضا، والنية والإخلاص والصدق والمراقبة.',
          bodyEn:
            'Across Destructive Traits and Saving Virtues, al-Ghazali pairs cognitive and behavioral remedies for anger, envy, status hunger, and vanity with practices of gratitude, balanced hope, honest repentance, and serene trust.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-005'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط قراءة الإحياء علميًا وحديثيًا اليوم',
      titleEn: 'Safeguards When Reading the Ihya Today',
      summaryAr: 'التنبيه الأمين على تخريج الأحاديث ومراعاة التوازن ضد الغلو في التقشف.',
      summaryEn: 'Honoring editorial integrity regarding hadith verification and balanced living.',
      pages: [
        {
          headingAr: 'ضرورة الاعتماد على تخريجات الأحاديث المعتمدة',
          headingEn: 'Verifying Hadith Citations Carefully',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تُنبّه موسوعة الزاهد بأمانة علمية إلى أن الإحياء يضمّ بعض الأحاديث الضعيفة أو التي لا أصل لها كما بيّن الحافظ العراقي وغيره من أهل الحديث. ولذلك تُستقى من الإحياء بصائره التحليلية والتربوية النفيسة، ولا يُعتمد على رواية فيه للاستدلال الشرعي إلا بعد التحقق منها في مصادرها الحديثية المعتبرة.',
          bodyEn:
            'Scholars of hadith, notably al-Iraqi, noted that the Ihya contains weak or unsourced narrations alongside authentic ones. Zahed treasures al-Ghazali’s psychological wisdom while requiring independent verification for every scriptural citation.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-005'],
        },
        {
          headingAr: 'الاعتدال في العزلة والزهد الإيجابي',
          headingEn: 'Balanced Engagement Over Extreme Isolation',
          contentType: 'conceptual_analysis',
          bodyAr:
            'رغم نبرة التقشف القوية في بعض مواضع الإحياء، يرى منهج الزاهد أن الزهد المعاصر الناضج هو خفة القلب تجاه التكاثر والاستعراض مع البقاء داخل المجتمع نافعًا وعادلًا ورحيمًا، لا اعتزال الحياة والأسرة.',
          bodyEn:
            'Tempering certain austere passages, Zahed champions positive restraint: light attachment in the heart alongside active kindness, fairness, and family stewardship.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-005'],
        },
      ],
    },
  ]),

  'WRK-013': buildChapters('WRK-013', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'لسان العرب لابن منظور بوصفه خزانة الذاكرة اللغوية',
      titleEn: 'Lisan al-Arab as a Treasury of Arabic Meaning',
      summaryAr: 'التعريف بمنهج ابن منظور التجميعي وقيمته في حفظ الاستعمالات العربية الأصيلة.',
      summaryEn: 'How Ibn Manzur preserved centuries of classical Arabic semantics and nuance.',
      pages: [
        {
          headingAr: 'موسوعة جمعت أمهات المعاجم السابقة',
          headingEn: 'Synthesizing Five Major Lexicons',
          contentType: 'bibliographic_note',
          bodyAr:
            'أنجز جمال الدين محمد بن مكرم بن منظور، المتوفى سنة سبعمئة وإحدى عشرة هجرية، معجمه الكبير لسان العرب ليحفظ في عمل واحد منظّم خلاصة خمسة من أمهات معاجم اللغة العربية السابقة، مستشهدًا بالقرآن والحديث والشعر وأقوال العرب. وبذلك صار مرجعًا لا غنى عنه لمن يريد تتبّع تاريخ استعمال أي لفظ يتصل بالإنسان والمشاعر والسلوك.',
          bodyEn:
            'Ibn Manzur (d. 711 AH) gathered five landmark earlier lexicons into Lisan al-Arab, documenting Quranic, Prophetic, and poetic usages—creating an unmatched archive of classical human and emotional vocabulary.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
        {
          headingAr: 'أهمية التتبع اللغوي في الدراسات البينية',
          headingEn: 'Protecting Conceptual Accuracy',
          contentType: 'editorial_study',
          bodyAr:
            'يساعد الرجوع إلى لسان العرب في كشف التغيرات الدلالية التي تطرأ على الكلمات بمرور القرون؛ فكلمات مثل الحزن والهم والغم والوجل والسكينة والحلم والمروءة لها فروق لطيفة في الاستعمال العربي الكلاسيكي تفيد الباحث في وصف التجربة البشرية بدقة ودفء.',
          bodyEn:
            'Consulting Lisan al-Arab illuminates subtle distinctions across classical emotional terms—sorrow, worry, grief, awe, serenity, forbearance, and noble character—enriching descriptive accuracy today.',
          relatedArticleIds: ['M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'دلالات الألفاظ النفسية والوجدانية والأخلاقية في المعجم',
      titleEn: 'Lexical Profiles of Emotion, Self & Character',
      summaryAr: 'نظرة مقارنة على جذور الوجدان والرحمة والفروسية والزهد والحلم في اللسان.',
      summaryEn: 'Comparing roots of compassion, chivalry, restraint, and self-hood.',
      pages: [
        {
          headingAr: 'الرحمة والمودة والحلم والمروءة',
          headingEn: 'Mercy, Affection, Forbearance & Muru’a',
          contentType: 'editorial_study',
          bodyAr:
            'تتصل مادة الرحمة في المعجم بالرقة والتعطف المقرون بالعمل والإحسان، وتتشعب إلى صلة الرحم. وتدور المروءة حول كمال الإنسانية وصدق المعاملة وصون النفس عما يشينها. ويُفهم الحِلم بوصفه الأناة وضبط النفس عند القدرة على الغضب والانتقام لا ضعفًا ولا ذلًا. وهذا النسيج اللغوي يؤكد أن الأخلاق الفاضلة تجمع دائمًا بين رقة القلب وصلابة الإنصاف.',
          bodyEn:
            'In Lisan al-Arab, mercy unites tenderness with concrete kindness; muru’a evokes humane dignity free of pettiness; and hilm denotes steady poise when angered rather than passive weakness.',
          relatedArticleIds: ['M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
        {
          headingAr: 'النفس والعقل والزهد في الاستعمال العربي',
          headingEn: 'Self, Mind & Positive Restraint',
          contentType: 'editorial_study',
          bodyAr:
            'يعرض المعجم ثراء استعمالات لفظ النفس بين الحياة والذات والعين والإرادة، ويبين ارتباط العقل بالحجز والمنع والتدبّر، كما يبيّن أن أصل الزهد هو الانصراف القلبي عن الشيء وقلة الرغبة فيه لا تحريمه على البدن ولا هجر العمل الصالح.',
          bodyEn:
            'The lexicon documents nafs spanning life, selfhood, and will; aql evoking thoughtful restraint; and zuhd signifying lightness of attachment rather than forbidding lawful blessings or leaving useful work.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-011'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط الاحتجاج المعجمي داخل الموسوعة',
      titleEn: 'Using Classical Lexicons Responsibly',
      summaryAr: 'التفريق بين المعنى اللغوي العام وبين المصطلح الشرعي أو النفسي المتخصص.',
      summaryEn: 'Distinguishing general Arabic roots from technical legal or clinical terms.',
      pages: [
        {
          headingAr: 'المعنى اللغوي مدخل للفهم لا بديل عن العلم الاختصاصي',
          headingEn: 'Lexicon as Gateway, Not Final Clinical Word',
          contentType: 'conceptual_analysis',
          bodyAr:
            'على الرغم من عظمة لسان العرب، لا يُستخدم المعجم القديم لتشخيص اضطرابات نفسية حديثة أو لمحاجّة أدلة طبية معاصرة؛ بل هو أداة تحرير دقيقة لضبط الألفاظ العربية وصون الأصالة والتوضيح للقارئ.',
          bodyEn:
            'Dictionary definitions illuminate heritage meaning and clarity of style, without substituting for empirical diagnosis or modern clinical evidence.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-011'],
        },
        {
          headingAr: 'إحياء الوعي اللغوي في القراءة الهادئة',
          headingEn: 'Cultivating Nuanced Emotional Language',
          contentType: 'conceptual_analysis',
          bodyAr:
            'امتلاك مفردات دقيقة لوصف ما يشعر به الإنسان (فرق الهم من الغم، والضيق من الجزع، والرضا من الاستسلام) يعينه نفسيًا على تسمية حالته والتعبير عنها بصدق بدل الغرق في مشاعر مبهمة.',
          bodyEn:
            'Rich, accurate vocabulary for naming feelings—distinguishing worry from grief, calm acceptance from surrender—supports genuine emotional literacy.',
          relatedArticleIds: ['M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-011'],
        },
      ],
    },
  ]),

  'WRK-014': buildChapters('WRK-014', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'إغاثة اللهفان لابن القيم ومنهج تشخيص علل القلوب',
      titleEn: 'Ibn al-Qayyim’s Ighathat al-Lahfan',
      summaryAr: 'التعريف بسياق الكتاب ومقاربته التشخيصية لأحوال القلب الثلاثة والوسواس.',
      summaryEn: 'Introducing Ibn al-Qayyim’s compassionate diagnosis of spiritual-emotional snares.',
      pages: [
        {
          headingAr: 'كتاب يجمع بين الطبيب النفسي التراثي والفقيه المربي',
          headingEn: 'A Pastoral Guide Rooted in Realism',
          contentType: 'bibliographic_note',
          bodyAr:
            'ألّف الإمام شمس الدين محمد بن أبي بكر ابن قيم الجوزية، المتوفى سنة سبعمئة وإحدى وخمسين هجرية، كتاب إغاثة اللهفان في مصايد الشيطان ليُعين القارئ المضطرب على فهم مداخل الضيق والحيرة والوسوسة والخداع الذاتي. وتتميّز لغته بدفء ملحوظ يجمع بين صرامة التحليل العقلي والشفقة على الإنسان المتعثّر، فلم يكتب للمعصومين بل لمن يبحثون عن طريق للنجاة والتوازن.',
          bodyEn:
            'Ibn al-Qayyim (d. 751 AH) wrote Ighathat al-Lahfan to guide distressed readers through confusion, intrusive doubt, and self-deception—blending sharp analysis with deep compassion for struggling human beings.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
        {
          headingAr: 'فكرة تشخيص الداء قبل وصف الدواء',
          headingEn: 'Diagnosing Before Advising',
          contentType: 'editorial_study',
          bodyAr:
            'يرى ابن القيم أن كثيرًا من محاولات الإصلاح تفشل لأنها تتعامل مع الظاهر دون فهم أصل الاضطراب؛ ولذلك يبدأ بتقسيم القلوب إلى صحيح حيّ، وميت غافل، ومريض متأرجح يحتاج إلى رعاية وعلاج، مما يعكس حسًا تشخيصيًا هادئًا يراعي تفاوت الناس.',
          bodyEn:
            'Recognizing that rushed advice often misses the root, Ibn al-Qayyim begins by distinguishing healthy, numbed, and wounded hearts—tailoring care realistically to each state.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'تفكيك الوسوسة والقلق وتأمل مداخل التشدد والتمييع',
      titleEn: 'Scrupulosity, Anxiety & Extremes of Excess',
      summaryAr: 'قراءة معمّقة في معالجة ابن القيم للوسواس والغلو في الطهارة والنية وحيل التفلت.',
      summaryEn: 'Exploring Ibn al-Qayyim’s remarkably empathetic critique of scrupulous excess.',
      pages: [
        {
          headingAr: 'رفق ابن القيم بالمبتلى بالوسوسة والشك المتكرر',
          headingEn: 'Gentle Relief for Scrupulous Doubt',
          contentType: 'editorial_study',
          bodyAr:
            'من أروع فصول الكتاب دفاع ابن القيم عن التيسير الشرعي في مواجهة الوسواس الذي يرهق صاحبه في الوضوء والصلاة والنية. فهو يبيّن أن الإفراط في التفتيش والتكرار والشك ليس ورعًا ولا تقوى، بل مشقة مرفوضة تناقض الهدي النبوي وتستنزف طاقة الإنسان وخشوعه. وهذا الموقف التراثي الصريح سند عظيم لتخفيف العذاب النفسي عن الموسوسين وتوجيههم إلى التجاهل المتزن والعلاج المتخصص عند الحاجة.',
          bodyEn:
            'Among the book’s finest passages is its resolute critique of obsessive doubt in purification and intention—insisting that endless repetition is never true piety, but an exhausting burden contradicting Prophetic ease.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
        {
          headingAr: 'ثنائية الإفراط والتفريط ومقاومة العجز واليأس',
          headingEn: 'Resisting Both Rigidity & Despair',
          contentType: 'editorial_study',
          bodyAr:
            'يكشف ابن القيم قاعدة تربوية عميقة: إن الخلل يقتحم الإنسان عادة من أحد بابين متقابلين، إما غلو وتشدد وقسوة تنتهي بالانقطاع، وإما تساهل وتبرير وميل للهوى. ويعالج الحزن العقيم بتذكير الإنسان بأن اليأس يجمّد الحركة، بينما يفتح الصدق والرجاء والتدرج باب الإصلاح حتى لو تكرر الخطأ.',
          bodyEn:
            'Imbalance enters through two opposite gates: harsh perfectionism ending in burnout, or careless rationalization drifting into harm. Honest hope and gentle pacing break the trap of despair even after repeated stumbles.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-007'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'حدود التفسير الإيماني للوسواس أمام الطب النفسي الحديث',
      titleEn: 'Bridging Heritage Wisdom & Clinical Care for OCD',
      summaryAr: 'التكامل بين الرؤية التربوية عند ابن القيم وبين العلاج النفسي المعرفي السلوكي والطبي.',
      summaryEn: 'Uniting classical gentleness with evidence-based clinical treatment.',
      pages: [
        {
          headingAr: 'المعنى الروحي لا يلغي الأسباب العصبية والسريرية',
          headingEn: 'Spiritual Comfort Alongside Medical Evidence',
          contentType: 'conceptual_analysis',
          bodyAr:
            'عندما ينسب ابن القيم بعض الوساوس إلى مداخل الشيطان، يظل هذا في نطاق التفسير الغيبي والتربوي، أما من حيث التدخل العملي مع المصاب اليوم فإن موسوعة الزاهد تؤكد التكامل الكامل مع العلاج الطبي والمعرفي السلوكي للوسواس القهري، دون إلقاء لوم أخلاقي على المريض.',
          bodyEn:
            'While classical theology frames intrusive doubt within spiritual vigilance, modern clinical understanding identifies neurobiological and behavioral drivers of OCD—calling for compassionate medical and therapeutic care free of blame.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
        {
          headingAr: 'رسالة الأمل الدائمة في كتابات ابن القيم',
          headingEn: 'The Enduring Message of Mercy',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تبقى روح إغاثة اللهفان درسًا في الرحمة: أن يُعالَج المتألم بيد حانية لا بسوط متهم، وأن يُقاس التدرج بالطاقة الحقيقية للإنسان.',
          bodyEn:
            'The enduring soul of Ighathat al-Lahfan is compassionate care—meeting wounded people with steady hands rather than harsh accusation.',
          relatedArticleIds: ['M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-007'],
        },
      ],
    },
  ]),

  'WRK-015': buildChapters('WRK-015', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'مدارج السالكين: موسوعة منازل القلب والنمو الروحي',
      titleEn: 'Madarij al-Salikin: A Map of Inner Stations',
      summaryAr: 'التعريف بمنهج ابن القيم في شرح منازل السائرين وتحرير التوازن بين الفقه والتزكية.',
      summaryEn: 'How Ibn al-Qayyim structured a balanced guide to inner stations and serenity.',
      pages: [
        {
          headingAr: 'بناء الكتاب وشرح منازل إياك نعبد وإياك نستعين',
          headingEn: 'Structure of the Work & Its Guiding Axis',
          contentType: 'bibliographic_note',
          bodyAr:
            'جاء كتاب مدارج السالكين للإمام ابن قيم الجوزية شرحًا ومراجعةً نقديةً لكتاب منازل السائرين لأبي إسماعيل الهروي، فجعل محوره الجامع الآية الكريمة إياك نعبد وإياك نستعين. وتميّز ابن القيم بإنصافه البديع: يحفظ للمؤلف مقامه العلمي ويعظّمه، ثم يناقش بلطف وحجة كل عبارة قد توهم غلوًا أو شططًا، مما يجعله نموذجًا راقيًا للنقد العلمي المؤدّب.',
          bodyEn:
            'Structured around the axis of worship and seeking God’s help, Ibn al-Qayyim’s Madarij al-Salikin expands and gently critiques al-Harawi’s earlier manual—modeling rare intellectual courtesy alongside firm scriptural balance.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
        {
          headingAr: 'تدرّج النمو الإنساني: لا قفز فوق المراحل',
          headingEn: 'Gradual Growth Without Skipping Steps',
          contentType: 'editorial_study',
          bodyAr:
            'يقدّم الكتاب الحياة الداخلية كطريق ذي منازل مترابطة تبدأ باليقظة، والتفكّر، والبصيرة، والتوبة، والمحاسبة، ثم تتدرج إلى الصبر، والرضا، والشكر، والتوكل، والسكينة، والحياء، والمروءة، والمحبة. وهذه النظرة التدرّجية تداوي آفة الاستعجال المعاصر الذي يطلب الكمال بين عشية وضحاها.',
          bodyEn:
            'Inner growth unfolds along connected stations—awakening, reflection, repentance, patience, contentment, gratitude, trust, serenity, humility, and love—curing modern impatience that demands instant perfection.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'منازل السكينة والتوكل والصبر والرضا والمروءة',
      titleEn: 'Serenity, Trust, Patience, Contentment & Chivalry',
      summaryAr: 'دراسة تطبيقية لأبرز المنازل الوجدانية والأخلاقية وأثرها في الصحة النفسية اليومية.',
      summaryEn: 'Close reading of key emotional and ethical stations in Madarij al-Salikin.',
      pages: [
        {
          headingAr: 'التوكل المقترن بالأخذ بالأسباب والرضا بلا استسلام للظلم',
          headingEn: 'Active Trust & Dignified Contentment',
          contentType: 'editorial_study',
          bodyAr:
            'يصحح ابن القيم فهمين مغلوطين شائعين: الأول أن التوكل يعني ترك العمل والعلاج، فيؤكد أن التوكل الحقيقي يجمع بين صدق اعتماد القلب وبين بذل الجهد والأسباب المشروعة تمامًا. والثاني أن الرضا والصبر يعنيان قبول الظلم أو إطفاء الحزن الطبيعي، فيفرّق بين الرضا بقضاء الله وبين كراهية الأذى والعمل العادل على رفعه.',
          bodyEn:
            'Ibn al-Qayyim corrects two lasting misconceptions: genuine trust (tawakkul) unites wholehearted reliance with diligent effort and care, while contentment and patience never demand accepting injustice or suppressing natural sorrow.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
        {
          headingAr: 'منزلة السكينة والزهد والفتوّة',
          headingEn: 'Serenity, Zuhd & Noble Chivalry (Futuwwa)',
          contentType: 'editorial_study',
          bodyAr:
            'يخصّ الكتاب السكينة بتحليل لطيف يربطها بثبات القلب أمام المخاوف وتنقية الخواطر من الاضطراب. كما يبيّن في حديثه عن الزهد أن حقيقته إخراج التعلق القلبي لا إخراج المال من اليد، ويصف الفتوة والمروءة بأنها أن لا ترى لنفسك فضلًا على غيرك، وأن تعذر إخوانك، وتصون عرضهم، وتقف مع الضعيف بنبل وهدوء.',
          bodyEn:
            'Serenity anchors the heart amid turmoil; zuhd frees inner attachment rather than forbidding lawful means; and noble chivalry (futuwwa) refuses superiority, offers generous excuses, protects honor, and stands calmly with the vulnerable.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'تحرير لغة المنازل للقارئ المعاصر',
      titleEn: 'Reading Classical Stations Responsibly Today',
      summaryAr: 'الإفادة من ثراء مدارج السالكين دون تحويل المنازل إلى معايير قاسية لمقارنة الناس.',
      summaryEn: 'Turning spiritual stations into quiet nourishment rather than harsh benchmarks.',
      pages: [
        {
          headingAr: 'الترقي رحلة رحمة لا سباقًا بين الأفراد',
          headingEn: 'Growth as Mercy, Not Spiritual Competition',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تحذر الموسوعة من استعمال أوصاف المنازل العالية للحكم على الآخرين أو إشعار المبتدئ أو المنهك نفسيًا بالتقصير. فهذه المنازل بوصلة تلهم القلب نحو السكينة والإنصاف وليست مقياسًا لإقصاء الناس.',
          bodyEn:
            'These stations illuminate a compassionate horizon rather than rigid tests to rank believers or shame weary beginners.',
          relatedArticleIds: ['M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-008'],
        },
        {
          headingAr: 'الجمع بين القلب الحي والعقل المتزن',
          headingEn: 'Uniting Warm Heart & Clear Mind',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يظل مدارج السالكين من أقرب الكتب التراثية لروح موسوعة الزاهد؛ إذ يلتقي فيه الزهد الواعي، والفتوة الكريمة، والرحمة الواسعة مع وضوح العقل وانضباط المنهج.',
          bodyEn:
            'Madarij al-Salikin embodies Zahed’s own compass—weaving positive restraint, chivalry, and wide mercy with intellectual clarity.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-008'],
        },
      ],
    },
  ]),

  'WRK-016': buildChapters('WRK-016', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'الموافقات للشاطبي وعلم مقاصد الشريعة',
      titleEn: 'Al-Shatibi’s al-Muwafaqat & Legal Objectives',
      summaryAr: 'التعريف بسياق الكتاب المقاصدي ودوره في ربط التكليف بمصالح الإنسان الواقعية.',
      summaryEn: 'How al-Shatibi revealed the human-centered objectives guiding Islamic ethics.',
      pages: [
        {
          headingAr: 'نقلة نوعية في فهم حكمة التشريع والتكليف',
          headingEn: 'Reading Law Through Human Well-Being',
          contentType: 'bibliographic_note',
          bodyAr:
            'وضع الإمام أبو إسحاق إبراهيم بن موسى الشاطبي الغرناطي، المتوفى سنة سبعمئة وتسعين هجرية، كتاب الموافقات في أصول الشريعة ليبين أن أحكام الشريعة ليست أوامر متفرقة منفصلة عن حياة البشر، بل منظومة متماسكة وُضعت لحفظ مصالح العباد في الدنيا والآخرة بالعدل والرحمة ورفع الحرج.',
          bodyEn:
            'Abu Ishaq al-Shatibi (d. 790 AH) demonstrated in al-Muwafaqat that Islamic norms form a coherent moral architecture aimed at preserving human flourishing in justice, mercy, and ease.',
          relatedArticleIds: ['M01.B02.C01.S01.A05', 'M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-T-009'],
        },
        {
          headingAr: 'الطبقات الثلاث: الضروريات والحاجيات والتحسينيات',
          headingEn: 'Necessities, Needs & Enhancements',
          contentType: 'editorial_study',
          bodyAr:
            'يرتّب الشاطبي مصالح الإنسان في ثلاث دوائر متداخلة: الضروريات التي لا تستقيم الحياة من دونها (حفظ الدين، والنفس، والعقل، والنسل، والمال)، والحاجيات التي ترفع المشقة والضيق وتيسّر العيش الكريم، والتحسينيات التي تجمل الأخلاق والذوق والآداب. وبذلك يقدّم إطارًا متكاملًا شبيهًا في غايته التنظيمية بفهم تدرج أولويات الإنسان وحقوقه.',
          bodyEn:
            'Al-Shatibi arranges human goods across three concentric tiers: essential necessities (faith, life, intellect, lineage, property), supportive needs relieving hardship, and refinements elevating manners and beauty.',
          relatedArticleIds: ['M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-T-009'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'الوسع الإنساني، وإخراج المكلف من الهوى، ومآلات الأفعال',
      titleEn: 'Human Capacity, Freedom from Whim & Consequences',
      summaryAr: 'أبرز القواعد المقاصدية التي تنير فهم الحرية والمسؤولية والصحة النفسية.',
      summaryEn: 'Exploring core Maqasid principles for ethics, agency, and mental health.',
      pages: [
        {
          headingAr: 'حفظ النفس والعقل وقاعدة لا تكليف بما لا يُطاق',
          headingEn: 'Protecting Mind & Life Within Realistic Capacity',
          contentType: 'editorial_study',
          bodyAr:
            'يبرز في الموافقات مبدأ بالغ الأهمية لكل مربٍ ومعالج: إن الشريعة لا تكلّف الإنسان ما يعجز عنه بدنه أو عقله، بل شرعت الرخص والتخفيف لحماية النفس من الانهيار واليأس. ويصبح حفظ العقل والنفس مسوغًا أخلاقيًا واضحًا لدعم العلاج النفسي وحماية المنهكين والمرضى وتخفيف الأعباء القاسية.',
          bodyEn:
            'Al-Muwafaqat stresses that obligation never demands what exceeds physical or mental capacity; concessions safeguard human resilience and ethically anchor care for the ill and exhausted.',
          relatedArticleIds: ['M01.B02.C01.S01.A05'],
          citationRefIds: ['REF-T-009'],
        },
        {
          headingAr: 'مقصد إخراج الإنسان من داعية هواه واعتبار المآلات',
          headingEn: 'Freedom from Whim & Weighing Consequences',
          contentType: 'editorial_study',
          bodyAr:
            'يقرّر الشاطبي أن من أسمى مقاصد الشرع إخراج الإنسان من أسر هواه المتقلّب ليحيا عبدًا لله بالوعي والاختيار، كما يرسّخ أصل اعتبار المآلات: أي النظر إلى عاقبة الفعل أو القول قبل الإقدام عليه. فالكلمة القاسية أو الفتوى المتعجلة قد تبدو صائبة في ظاهرها، لكن إذا كان مآلها كسر إنسان أو إفساد أسرة أو تشويه الدين وجب مراجعتها بحكمة وإنصاف.',
          bodyEn:
            'Al-Shatibi frames moral law as liberating humanity from shifting impulse, and establishes the rule of weighing outcomes: any speech or ruling whose foreseeable fruit harms dignity, fractures families, or drives people to despair must be revisited wisely.',
          relatedArticleIds: ['M01.B01.C01.S01.A03', 'M01.B02.C02.S01.A02'],
          citationRefIds: ['REF-T-009'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط استعمال المقاصد في الأخلاق التطبيقية',
      titleEn: 'Using Maqasid Responsibly in Modern Ethics',
      summaryAr: 'التوازن بين روح المقاصد والانضباط العلمي دون تسويغ الأهواء باسم المصلحة.',
      summaryEn: 'Applying Maqasid thoughtfully without reducing ethics to convenience.',
      pages: [
        {
          headingAr: 'المصلحة الحقيقية لا الأهواء العاجلة',
          headingEn: 'Enduring Good vs. Short-Term Desire',
          contentType: 'conceptual_analysis',
          bodyAr:
            'لا يبيح علم المقاصد نقض القيم الثابتة كلما اختلف مزاج العصر؛ بل يضبط مفهوم المصلحة بحفظ الحقوق الكلية ودفع الضرر المؤكد وموازنة المنافع القريبة بالبعيدة.',
          bodyEn:
            'Maqasid never turns ethics into sheer convenience; it anchors welfare in universal rights, clear harm-prevention, and long-term human dignity.',
          relatedArticleIds: ['M01.B01.C01.S01.A03'],
          citationRefIds: ['REF-T-009'],
        },
        {
          headingAr: 'البوصلة المقاصدية لموسوعة النفس والإنسان',
          headingEn: 'Maqasid as Ethical Compass in Zahed',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تُفيد الموافقات موسوعة الزاهد في بناء خطاب رحيم يراعي مآلات الكلمة، ويقدّم حفظ النفس والعقل والكرامة في قلب كل معالجة تربوية أو نفسية.',
          bodyEn:
            'Al-Muwafaqat anchors Zahed’s calm rhetoric—always asking how a word affects real human lives, minds, and dignity.',
          relatedArticleIds: ['M01.B02.C01.S01.A05'],
          citationRefIds: ['REF-T-009'],
        },
      ],
    },
  ]),

  'WRK-017': buildChapters('WRK-017', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'مقدمة ابن خلدون وعلم الاجتماع والتاريخ النفسي',
      titleEn: 'Ibn Khaldun’s Muqaddimah & Human Society',
      summaryAr: 'التعريف بمنهج ابن خلدون في دراسة العمران وأثر المجتمع والسلطة والتربية في النفس.',
      summaryEn: 'Introducing Ibn Khaldun’s pioneering sociology of culture, power, and pedagogy.',
      pages: [
        {
          headingAr: 'اكتشاف قوانين العمران البشري',
          headingEn: 'Uncovering Patterns of Human Association',
          contentType: 'bibliographic_note',
          bodyAr:
            'أسّس عبد الرحمن بن محمد بن خلدون، المتوفى سنة ثمانمئة وثمان هجرية، في مقدمته الشهيرة علم العمران البشري، مبيّنًا أن الإنسان مدني بالطبع لا يقدر على العيش بمفرده، وأن أحواله النفسية وعاداته ولغته وطموحه تتشكل بقوة داخل شبكات البيئة والمناخ والمعيشة والسلطة. وقد مثلت المقدمة نقلة غير مسبوقة من سرد الأخبار إلى تحليل الأسباب الاجتماعية والنفسية العميقة.',
          bodyEn:
            'Ibn Khaldun (d. 808 AH) founded the study of human civilization (ilm al-umran), showing that human beings depend on society and that temperament, language, ambition, and ethics are deeply shaped by ecology, economy, and political climate.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
        {
          headingAr: 'تمييز الطبع البشري من العادة المكتسبة',
          headingEn: 'Nature vs. Social Habit',
          contentType: 'editorial_study',
          bodyAr:
            'يؤكد ابن خلدون عبر فصول المقدمة أن ما نظنه أحيانًا صفات ثابتة في شعب أو بيئة ليس قدرًا جينيًا أزليًا، بل ثمرة تربية وعادات ومعيشة متوارثة تتغير بتغير الأنظمة والظروف الاقتصادية والأمان.',
          bodyEn:
            'He repeatedly argues that traits wrongly attributed to fixed destiny are often cultivated habits shaped by security, livelihood, and upbringing—shifting as conditions change.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'أثر القسوة التربوية والاستبداد والعصبية في الشخصية',
      titleEn: 'Harsh Pedagogy, Oppression & Social Solidarity',
      summaryAr: 'أشهر الملاحظات النفسية والتربوية في مقدمة ابن خلدون.',
      summaryEn: 'Ibn Khaldun’s landmark observations on fear-based schooling and moral courage.',
      pages: [
        {
          headingAr: 'كيف تُفسد الشدة والقسوة شجاعة الطفل وصدقه؟',
          headingEn: 'Why Harsh Discipline Breeds Deceit & Timidity',
          contentType: 'editorial_study',
          bodyAr:
            'يتضمن فصل تعليم الولدان في المقدمة إحدى أعمق الملاحظات النفسية في التراث الإسلامي كله: فابن خلدون يقرّر أن القهر والشدة المفرطة في تربية الطفل أو الطالب تطفئ نشاط نفسه وتضيق صدره، وتدفعه إلى الكذب والتصنّع وإظهار غير ما يبطن خوفًا من العقاب، فتموت فيه المروءة والقدرة على الدفاع عن نفسه وأهله. ولذلك يدعو إلى الرفق والاعتدال ومراعاة الطاقة الفكرية للمتعلم.',
          bodyEn:
            'In one of classical Islam’s sharpest psychological passages, Ibn Khaldun shows how harsh schooling and domination crush a child’s spirit, teaching fear, concealment, and deceit to dodge punishment—and stripping away future moral courage.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
        {
          headingAr: 'العصبية، وتقليد المغلوب للغالب، وأثر الترف',
          headingEn: 'Group Belonging, Internalized Inferiority & Comfort',
          contentType: 'editorial_study',
          bodyAr:
            'يرصد ابن خلدون ديناميات نفسية جماعية دقيقة: كالعصبية بمعنى التكاتف والانتماء الذي يحفظ المجتمع حين يُضبط بالعدل ويهدمه حين يتحول إلى تعصب أعمى؛ وظاهرة اقتداء المغلوب بالغالب حين تتأثر المجتمعات الضعيفة بمظاهر القوي نفسيًا لا بجوهر كفاءته؛ وأثر الترف المفرط في إضعاف الهمة وإرهاق القيم.',
          bodyEn:
            'He also illuminates collective psychology: social solidarity supporting justice yet turning toxic as blind bias; marginalized groups imitating dominant powers outwardly out of awe; and indulgent luxury eroding purpose and grit.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-014'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'تطبيق بصيرة ابن خلدون في التربية والإعلام المعاصر',
      titleEn: 'Relevance to Modern Schools, Families & Media',
      summaryAr: 'الإفادة من نقد الاستبداد والشدة دون تبني حتمية تاريخية صارمة.',
      summaryEn: 'Honoring his insights into humane environments without fatalistic determinism.',
      pages: [
        {
          headingAr: 'الوعي بدور السياق لا يلغي إمكانية النهوض',
          headingEn: 'Context Shapes Without Sealing Fate',
          contentType: 'conceptual_analysis',
          bodyAr:
            'رغم ميل نظرية أطوار الدول عند ابن خلدون إلى نمط دوري متكرر، فإن رسالته الحية للتربية والمجتمع واضحة: كلما حُميت كرامة الإنسان وأُبعِد عن القهر والإذلال والتنافس الاستعراضي، نهضت فيه الشجاعة والصدق والعمل البنّاء.',
          bodyEn:
            'Beyond cyclical theories of empires, Ibn Khaldun’s enduring truth rings clear: protect human dignity from humiliation and coercion, and courage, honesty, and creativity flourish.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-014'],
        },
        {
          headingAr: 'صلة المقدمة بعلم النفس الاجتماعي والتنظيمي',
          headingEn: 'Dialogue with Social & Developmental Science',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يلتقي تحليل ابن خلدون بوضوح مع ما تؤكده أبحاث علم النفس التربوي والاجتماعي اليوم حول بيئة الأمان النفسي في المدارس والبيوت وأماكن العمل.',
          bodyEn:
            'His insights converse seamlessly with modern evidence on psychological safety across homes, classrooms, and institutions.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-014'],
        },
      ],
    },
  ]),

  'WRK-018': buildChapters('WRK-018', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'ذم الهوى لابن الجوزي وتشريح الانقياد للاندفاع',
      titleEn: 'Ibn al-Jawzi’s Dhamm al-Hawa in Context',
      summaryAr: 'التعريف بأسلوب ابن الجوزي التحليلي والقصصي في دراسة الصراع بين العقل والرغبة.',
      summaryEn: 'Introducing Ibn al-Jawzi’s vivid study of desire, attachment, and self-command.',
      pages: [
        {
          headingAr: 'سياق الكتاب ومنهجه الوعظي التحليلي',
          headingEn: 'Context & Style of the Work',
          contentType: 'bibliographic_note',
          bodyAr:
            'ألّف الحافظ أبو الفرج عبد الرحمن بن علي بن الجوزي، المتوفى سنة خمسمئة وسبع وتسعين هجرية، كتاب ذم الهوى ليواجه واقعًا اجتماعيًا شاعت فيه الاندفاعات العاطفية الجامحة والتعلق المدمر. ولم يكتف بالتقريع المجرد، بل بدأ ببيان شرف العقل وحقيقته، ثم تتبع أسباب انقياد الإنسان لهواه، وعرض مئات الحكايات والشواهد التاريخية والأدبية لتحليل مآلات التعلق والغفلة.',
          bodyEn:
            'Ibn al-Jawzi (d. 597 AH) wrote Dhamm al-Hawa to address destructive obsession and impulsive desire—opening with the dignity of reason before unpacking how unchecked attachment unfolds through real historical and literary cases.',
          relatedArticleIds: ['M01.B05.C01.S01.A07', 'M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
        {
          headingAr: 'الفرق بين الميل الطبيعي وبين الهوى المفسد',
          headingEn: 'Healthy Love vs. Destructive Compulsion',
          contentType: 'editorial_study',
          bodyAr:
            'يتفادى ابن الجوزي إدانة كل محبة أو متعة؛ إذ يبيّن أن الميل العاطفي والمودة والزواج والسرور أمور طبيعية ومشروعة، وإنما يبدأ الهوى المذموم حين يطغى الاندفاع على العقل والعدل فيدفع صاحبه إلى الأذى والظلم وإهدار كرامته وحقوق غيره.',
          bodyEn:
            'Crucially, Ibn al-Jawzi does not condemn ordinary affection or lawful joy; harm begins only when desire eclipses judgment and justice, driving self-injury or exploitation.',
          relatedArticleIds: ['M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'قوة العادة والنظرة الأولى ووسائل كسر التعلق المؤذي',
      titleEn: 'Habit, Early Triggers & Stepping Back from Obsession',
      summaryAr: 'ملخص لأبرز الأدوات العملية التي يقدمها ابن الجوزي لإدارة الرغبة والتعلق.',
      summaryEn: 'Practical reflections on curbing escalation before habits lock in.',
      pages: [
        {
          headingAr: 'إدارة المثيرات الأولى قبل تضخمها',
          headingEn: 'Interrupting Escalation Early',
          contentType: 'editorial_study',
          bodyAr:
            'يلاحظ ابن الجوزي أن التعلق المؤذي والعادات القاهرة نادرًا ما تهبط مكتملة مرة واحدة، بل تبدأ بخاطرة عابرة أو نظرة مكرّرة أو فراغ غير منظم. ولذلك يركز على سد المثيرات الأولى، وإشغال الوقت بما يبني العقل والقلب، والابتعاد عن الأماكن والأجواء التي تغذّي الفضول المرهق، وتذكّر المآلات البعيدة بدل الاستسلام للذة الدقيقة الراهنة.',
          bodyEn:
            'Destructive cravings rarely arrive fully formed; they grow through repeated small cues and unguided boredom. Early interruption, purposeful occupation, and weighing long-term consequences keep small sparks from becoming fires.',
          relatedArticleIds: ['M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
        {
          headingAr: 'المقارنة بين شرف الحرية وذل التبعية للعواطف الجامحة',
          headingEn: 'Inner Freedom vs. Emotional Captivity',
          contentType: 'editorial_study',
          bodyAr:
            'يشرح الكتاب بوضوح كيف يفقد الإنسان استقراره حين يُعلّق كامل سعادته بموافقة شخص آخر أو بمتعة حسية عاجلة؛ فكلما غابت تلك المتعة انهار، وكلما حضرت خاف فقدانها. هنا يلتقي التحليل مع الزهد الواعي بوصفه تحريرًا للقلب كي يحب دون عبودية ويرغب دون ذل.',
          bodyEn:
            'Anchoring entire peace in a single fleeting pleasure or person’s approval traps the heart in anxiety. Positive restraint restores dignified freedom: loving deeply without losing one’s footing.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-015'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط قراءة القصص والروايات الأدبية في الكتاب',
      titleEn: 'Reading Classical Stories with Critical Care',
      summaryAr: 'التحذير من التعميم القاسي على المشاعر الإنسانية مع التحقق من الأسانيد التاريخية.',
      summaryEn: 'Distinguishing literary anecdotes from verified evidence and honoring humane warmth.',
      pages: [
        {
          headingAr: 'تمييز الحكايات الأدبية عن الدليل الشرعي والسريري',
          headingEn: 'Separating Literary Anecdote from Proof',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يضم ذم الهوى حكايات وأشعارًا تراثية وأخبارًا منسوبة إلى شخصيات أدبية قديمة؛ وتُقرأ تلك المادة بوصفها شواهد ثقافية وتربوية لا أدلة شرعية قطعية أو حالات طبية محققة، كما يُحتاط من نبرة الشدة المفرطة التي قد تخجل من يحتاجون إلى دعم نفسي في إدارة التعلق أو الإدمان.',
          bodyEn:
            'Historical anecdotes and poetry serve as cultural illustration rather than binding proof or clinical case studies; modern care pairs firm boundaries with genuine empathy for compulsive struggles.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-015'],
        },
        {
          headingAr: 'العافية العاطفية في ضوء الرحمة والاتزان',
          headingEn: 'Emotional Health Through Gentle Discipline',
          contentType: 'conceptual_analysis',
          bodyAr:
            'خلاصة الإفادة هي التوفيق بين حزم العقل ورفق القلب: تنظيم المثيرات الرقمية واليومية دون قسوة على المشاعر الطبيعية.',
          bodyEn:
            'Healthy discipline balances clear boundaries with kindness toward natural human longing.',
          relatedArticleIds: ['M02.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-015'],
        },
      ],
    },
  ]),

  'WRK-019': buildChapters('WRK-019', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'صيد الخاطر: يوميات نفسية صريحة من القرن السادس الهجري',
      titleEn: 'Sayd al-Khatir: Candid Psychological Reflections',
      summaryAr: 'التعريف بطبيعة الكتاب الحرة القريبة من التأمل اليومي في تقلبات النفس.',
      summaryEn: 'Introducing Ibn al-Jawzi’s warm journal of honest self-observation.',
      pages: [
        {
          headingAr: 'فكرة الكتاب وتدوين الخواطر العابرة',
          headingEn: 'Capturing Passing Insights Before They Fade',
          contentType: 'bibliographic_note',
          bodyAr:
            'اختار ابن الجوزي لكتاب صيد الخاطر قالبًا إنسانيًا دافئًا يختلف عن المصنفات الأكاديمية الجافة: كان كلما خطرت له فكرة أو لاحظ تقلبًا في نفسه أو في سلوك الناس سارع إلى تدوينها خشية أن تتفلت. ولذلك يقرأ الكتاب اليوم وكأنه يوميات عالم حكيم يتحدث بصدق عن ضعفه وتردده وإرهاقه وساعات صفائه، مما يجعله من أقرب الكتب التراثية إلى قلب القارئ المعاصر.',
          bodyEn:
            'Unlike formal treatises, Ibn al-Jawzi wrote Sayd al-Khatir like a candid notebook—capturing fleeting observations on fatigue, ambition, loneliness, and clarity before they slipped away, creating one of the most relatable classics in Islamic literature.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
        {
          headingAr: 'واقعية التعامل مع الفتور وتقلب المزاج',
          headingEn: 'Honesty About Emotional Seasons',
          contentType: 'editorial_study',
          bodyAr:
            'من أكثر ما يريح القارئ في صيد الخاطر اعتراف ابن الجوزي الصريح بأن همة الإنسان لا تبقى على وتيرة واحدة؛ فالنفس تمر بساعات إقبال وساعات ملل وتعب وحاجة للراحة والتغيير الحلال، مما يكسر وهم الكمال المستمر.',
          bodyEn:
            'Few classical works acknowledge so warmly that human vigor rises and falls in seasons—requiring lawful rest and gentle variety rather than relentless pressure.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'إدارة الوقت والوحدة والهموم المتوقعة والموازنة',
      titleEn: 'Time, Solitude, Anticipatory Worry & Balance',
      summaryAr: 'جولة في أثرى تأملات الكتاب العملية حول التوازن النفسي وجودة الحياة.',
      summaryEn: 'Key reflections on protecting focus, resting wisely, and easing anxiety.',
      pages: [
        {
          headingAr: 'أثر الترفيه المشروع وحفظ الطاقة الذهنية',
          headingEn: 'Rest & Gentle Pace Protect Productivity',
          contentType: 'editorial_study',
          bodyAr:
            'ينصح ابن الجوزي بأن يُعطى القلب والعقل قسطًا من الترويح اللطيف والرياضة الهادئة والتغيير دون إفراط، مشيرًا إلى أن إكراه النفس على الجد المتواصل بلا انقطاع يورث الملل والنفور، بينما يحفظ التوازن جودة العمل ويديمه عبر السنين.',
          bodyEn:
            'Pushing the mind without breaks breeds burnout; modest lawful recreation, quiet walking, and paced goals sustain both peace and long-term excellence.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
        {
          headingAr: 'القلق من المستقبل الوهمي وقيمة الصدق مع الذات',
          headingEn: 'Easing Imagined Dread & Practicing Candor',
          contentType: 'editorial_study',
          bodyAr:
            'يتأمل الكتاب في ظاهرة إنسانية مألوفة وهي تعجيل الهم قبل وقوع البلاء، وتضخيم احتمالات الخسارة في الخيال؛ ويدعو إلى التعامل مع كل يوم بمسؤوليته الحاضرة، وحسن الظن، وتخفيف التعلق بالوجاهة، والكتابة والتفكير الهادئ لمراجعة الأخطاء دون تحطيم للذات.',
          bodyEn:
            'He notes how often people suffer twice by rehearsing imagined calamities ahead of time—recommending grounded attention to today’s duties, measured self-reflection, and lightness toward social prestige.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'روح الكتاب كمرشد للتأمل الذاتي الرحم',
      titleEn: 'Sayd al-Khatir as a Model of Kind Self-Reflection',
      summaryAr: 'استلهام الكتابة التأملية الصادقة دون جلد ذات أو عزلة مفرطة.',
      summaryEn: 'Embracing honest journaling with balanced companionship.',
      pages: [
        {
          headingAr: 'التمييز بين الخلوة المجددة والعزلة الممرضة',
          headingEn: 'Restorative Solitude vs. Lonely Withdrawal',
          contentType: 'conceptual_analysis',
          bodyAr:
            'قد يتحدث ابن الجوزي أحيانًا بحماسة عن تفضيل العزلة بالكتب، لكن قراءة الكتاب كاملةً مع واقع اليوم توضّح أن المراد حماية الوقت والتركيز لا قطع الرحم أو الهروب من العلاقات الإنسانية الداعمة.',
          bodyEn:
            'Occasional praise of solitude celebrates quiet focus and reading—never advocating isolation from supportive family or healthy community.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
        {
          headingAr: 'أدب المراجعة الهادئة والاعتراف بالحدود',
          headingEn: 'Humility & Honesty in Daily Life',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يمثل صيد الخاطر دعوة مفتوحة لكل إنسان كي يصادق نفسه بصدق ورحمة ويكتب خواطره بوضوح ليدير حياته بأقل قدر من التصنع.',
          bodyEn:
            'Above all, Sayd al-Khatir invites readers to be candid, compassionate observers of their own inner weather.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-016'],
        },
      ],
    },
  ]),

  'WRK-020': buildChapters('WRK-020', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'مجموع الفتاوى لابن تيمية: المجلدات المتصلة بالقلب والنفس',
      titleEn: 'Ibn Taymiyyah’s Majmu al-Fatawa on Heart & Soul',
      summaryAr: 'نظرة تعريفية على البنية الموسوعية للمجموع وموقع مباحث الإرادة والقلب والنية فيه.',
      summaryEn: 'Situating the psychological and ethical treatises inside Majmu al-Fatawa.',
      pages: [
        {
          headingAr: 'طبيعة الكتاب وتجمع فتاوى ورسائل متعددة',
          headingEn: 'An Encyclopedic Collection of Treatises',
          contentType: 'bibliographic_note',
          bodyAr:
            'يضم مجموع فتاوى شيخ الإسلام أحمد بن عبد الحليم بن تيمية، المتوفى سنة سبعمئة وثمان وعشرين هجرية، ذخيرة واسعة من الرسائل والأجوبة في العقيدة والفقه والسلوك. وتبرز قيمته في هذه الموسوعة في الأجزاء المتصلة بعلم السلوك وأعمال القلوب والإرادة والاختيار وحقيقة الفطرة ومراتب المحبة والصبر، إذ تتسم بتحليل دقيق للمسائل الجدلية وبنظرة واقعية ترفض الغلو.',
          bodyEn:
            'Compiled centuries after Ibn Taymiyyah (d. 728 AH), Majmu al-Fatawa spans theology, law, and ethics. Its volumes on inner deeds, will, fitrah, patience, and balanced spirituality offer sharp conceptual analysis resistant to sentimental excess.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
        {
          headingAr: 'جمع العقل والنقل في فهم الإرادة الإنسانية',
          headingEn: 'Balancing Reason, Scripture & Agency',
          contentType: 'editorial_study',
          bodyAr:
            'يسعى ابن تيمية في أجوبته إلى إثبات إرادة الإنسان واختياره الحقيقي مع الإيمان بالقدر، رافضًا الجبرية التي تلغي المسؤولية والعمل، كما يرفض في المقابل الغلو الفردي الذي يستغني عن الهداية والعلم.',
          bodyEn:
            'Throughout his responses, Ibn Taymiyyah affirms genuine human will and responsibility alongside divine sovereignty—rejecting both paralyzing fatalism and reckless self-sufficiency.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'فقه أعمال القلوب، والاعتدال في العبادات، وتحرير الزهد',
      titleEn: 'Inner Deeds, Balanced Devotion & Practical Zuhd',
      summaryAr: 'ملخص لأبرز المفاهيم التحليلية حول الإخلاص والتوكل والزهد الواقعي.',
      summaryEn: 'Reviewing key arguments on sincerity, agency, and meaningful restraint.',
      pages: [
        {
          headingAr: 'تعريف الزهد والورع بوصفهما اختيارًا نافعًا لا حرمانًا',
          headingEn: 'Zuhd Defined Through Utility & Balance',
          contentType: 'editorial_study',
          bodyAr:
            'يقدّم ابن تيمية تعريفًا مشهورًا ودقيقًا للزهد والورع يرفع كثيرًا من اللبس التاريخي: فالزهد ترك ما لا ينفع في الآخرة، والورع ترك ما يُخشى ضرره؛ ولا يشترط في الزهد إتلاف المال ولا ارتداء الخشن ولا اعتزال الكسب. وهذا المعنى العملي يُغذّي مباشرةً أحد أهم أركان موسوعة الزاهد: الزهد الإيجابي الذي يحرر القلب ويشجع الإتقان والبذل.',
          bodyEn:
            'Offering a wonderfully lucid formula, Ibn Taymiyyah frames zuhd as setting aside what yields no lasting benefit and scruple (wara) as avoiding what risks harm—never condemning lawful livelihood, beauty, or generous service.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
        {
          headingAr: 'الجمع بين الإخلاص والعمل وإعفاء غير القادر',
          headingEn: 'Sincerity, Action & Mercy for Limitation',
          contentType: 'editorial_study',
          bodyAr:
            'تؤكد فتاويه في أعمال القلوب أن النية والمحبة والخوف والرجاء أفعال قلبية حقيقية توجه السلوك الظاهر، كما تُبرز بوضوح مراعاة الأعذار ورفع التكليف عمن فقد القدرة أو العقل أو أُكره، مما يؤسس لعدل نفسي وتربوي في الحكم على الناس.',
          bodyEn:
            'Inner states—love, hope, sincere resolve—are treated as real psychological engines driving outward conduct, consistently paired with mercy toward coercion, error, and incapacity.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط قراءة الفتاوى التاريخية بإنصاف وتروٍ',
      titleEn: 'Reading Historical Fatwas in Context',
      summaryAr: 'التنبيه على طبيعة الأجوبة الموجهة لأسئلة عصرها وتجنب انتزاع العبارات الحادة.',
      summaryEn: 'Honoring historical context and avoiding polemical cherry-picking.',
      pages: [
        {
          headingAr: 'الفصل بين السجال التاريخي والبصيرة التربوية',
          headingEn: 'Historical Debate vs. Universal Insight',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تضم الفتاوى نقاشات عقدية وجدلية شديدة مرتبطة بظروف القرن الثامن الهجري؛ فتستفيد موسوعة الزاهد من عمقها في الإرادة وأعمال القلوب والزهد، مع إبقاء النقد الموضوعي الهادئ وتجنب استدعاء لهجة السجال إلى مساحات الإرشاد النفسي والرحمة.',
          bodyEn:
            'Because many fatwas arose during sharp eighth-century AH debates, Zahed draws upon their clarity regarding agency and zuhd while keeping counseling spaces calm and free of polemical harshness.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
        {
          headingAr: 'التفكير المستقل والعدل مع المخالف',
          headingEn: 'Fairness Across Scholarly Disagreement',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يبرز في المجموع أحيانًا خطاب لافت عن التماس الأعذار للمجتهدين والمخطئين بحسن نية، وهو قيمة أخلاقية رفيعة في تخفيف الاحتقان والخصومة الفكرية.',
          bodyEn:
            'His reflections on excusing sincere scholarly error remain a welcome antidote to harsh polarization.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-017'],
        },
      ],
    },
  ]),

  'WRK-021': buildChapters('WRK-021', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'رسالة أمراض القلوب وشفاؤها لابن تيمية',
      titleEn: 'Ibn Taymiyyah on Illnesses of the Heart & Healing',
      summaryAr: 'التعريف بالرسالة المركزة التي تعالج الحسد والهوى والتعلق المؤذي.',
      summaryEn: 'Introducing a concise classical treatise on envy, craving, and inner healing.',
      pages: [
        {
          headingAr: 'التمييز التراثي بين مرض القلب ومرض البدن',
          headingEn: 'Classical Distinction Between Moral & Bodily Illness',
          contentType: 'bibliographic_note',
          bodyAr:
            'تمثل رسالة أمراض القلوب وشفاؤها لابن تيمية دراسة موجزة عميقة توضح مفهوم المرض القلبي بوصفه فسادًا في الإدراك أو الإرادة يجعل الإنسان يميل إلى ما يضره ويكره ما ينفعه. وتلتفت الرسالة إلى أن المرض قد لا يظهر بألم فوري كآلام الجسد، بل يتخفى وراء متعة مؤقتة أو شعور زائف بالانتصار.',
          bodyEn:
            'This concise treatise defines spiritual illness as a distortion of perception or desire leading a person to crave what harms and resist what heals—often masked by fleeting pleasure rather than immediate pain.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
        {
          headingAr: 'الهدف العملي: فهم آليات التعلق المفرط',
          headingEn: 'Understanding Compulsive Attachment',
          contentType: 'editorial_study',
          bodyAr:
            'لا يركز الكتيّب على اللوم الجاف، بل يوضّح كيف يضعف القلب حين يُسلَّم بالكامل لصورة عابرة أو لمكانة أو لمنافسة، وكيف يعود إلى توازنه حين يستعيد علاقة مستقرة بمعنى أسمى.',
          bodyEn:
            'Rather than mere reprimand, the treatise shows how the heart loses equilibrium when surrendered wholly to fleeting status or rivalry—and regains peace when anchored in enduring purpose.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'تشريح الحسد، والاعتدال في العاطفة، ومسؤولية الاختيار',
      titleEn: 'Envy, Emotional Balance & Ethical Choice',
      summaryAr: 'قراءة تطبيقية لأبرز ما تناولته الرسالة في مداواة الغيرة والتعلق الضار.',
      summaryEn: 'Unpacking Ibn Taymiyyah’s practical analysis of envy and emotional freedom.',
      pages: [
        {
          headingAr: 'الحسد بوصفه اعتراضًا مؤذيًا لصاحبه أولًا',
          headingEn: 'Envy Injures the Envious Heart First',
          contentType: 'editorial_study',
          bodyAr:
            'يعالج ابن تيمية الحسد بلغة نفسية صادقة: فالحاسد يتألم لمجرد رؤية النعمة عند غيره، ويعيش في ضيق مستمر دون أن ينتفع، بل يزداد كمدًا كلما ازدهر من يحسده. ويدعو إلى كفّ الأذى عن المحسود، ومقاومة الشعور الأول بالإنصاف والدعاء بالخير، وشكر ما يملكه الإنسان بالفعل.',
          bodyEn:
            'Envy harms its host long before touching the target—trapping the mind in quiet resentment over another’s good. Healing begins with refusing outward harm, practicing fair gratitude, and wishing others well.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
        {
          headingAr: 'الحب المتوازن مقابل التعلق المستعبِد',
          headingEn: 'Healthy Affection vs. Controlling Attachment',
          contentType: 'editorial_study',
          bodyAr:
            'يفرّق ابن تيمية بدقة بين المحبة الفطرية الصافية (للأهل والأبناء والعمل الجميل) وبين التعلق القهري الذي يشلّ العقل ويُذل صاحبه؛ فالأولى تحيي القلب وتجعله رحيمًا، والثانية تستنزف طاقته وتُورث القلق والخوف من الفقد.',
          bodyEn:
            'Natural affection for loved ones and meaningful craft nourishes mercy, whereas obsessive attachment paralyzes judgment and feeds constant fear of loss.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-018'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضابط أمان: فصل أمراض القلوب عن الاضطرابات السريرية',
      titleEn: 'Safeguard: Moral States vs. Clinical Illness',
      summaryAr: 'التأكيد القاطع على عدم خلط الاكتئاب أو الصدمة أو القلق الطبي بأمراض القلوب الأخلاقية.',
      summaryEn: 'Protecting clinical patients from harmful moral labeling.',
      pages: [
        {
          headingAr: 'المرض النفسي السريري ليس فسادًا في القلب',
          headingEn: 'Depression & Anxiety Are Not Moral Corruption',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تؤكد موسوعة الزاهد بوضوح لا يقبل اللبس أن الاكتئاب الجسيم، واضطراب القلق، واضطرابات الصدمة، والوسواس القهري أمراض طبية ونفسية حقيقية قد تصيب الأتقياء والعلماء والعباد؛ ومن الخطأ الفادح والظلم أن يُوصف المصاب بها بأنه مصاب بمرض قلب أخلاقي أو ضعف إيمان.',
          bodyEn:
            'Zahed states unequivocally that major depression, anxiety disorders, trauma responses, and OCD are genuine health conditions affecting devout believers as well; labeling patients morally corrupt causes real harm.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-018'],
        },
        {
          headingAr: 'اجتماع العلاج الطبي مع العافية الروحية',
          headingEn: 'Medical Care Walking Beside Inner Peace',
          contentType: 'conceptual_analysis',
          bodyAr:
            'أفضل ثمرة لقراءة الرسالة اليوم هي أن يجمع الإنسان بين الدواء والدعم النفسي وبين تنظيف قلبه من الحسد والمقارنة والضغينة في سلام ورحمة.',
          bodyEn:
            'Read responsibly, the treatise complements medical care by lightening the heart of resentment and comparison.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-T-018'],
        },
      ],
    },
  ]),

  'WRK-022': buildChapters('WRK-022', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'كتاب الروح لابن القيم وتمييز المسائل الغيبية عن النفسية',
      titleEn: 'Ibn al-Qayyim’s Kitab al-Ruh in Context',
      summaryAr: 'التعريف ببنية الكتاب المكونة من مسائل متعددة وموقع مباحث النفس والروح فيه.',
      summaryEn: 'Understanding Kitab al-Ruh’s question-based structure and theological framing.',
      pages: [
        {
          headingAr: 'مؤلف موسوعي يعرض الخلاف بأمانة وإنصاف',
          headingEn: 'An Open Survey of Classical Views',
          contentType: 'bibliographic_note',
          bodyAr:
            'ألّف ابن قيم الجوزية كتاب الروح على هيئة مسائل علمية مستقصاة يناقش فيها ما ورد في القرآن والسنة وأقوال العلماء حول حقيقة الروح والنفس، والفرق بينهما، وأحوال الإنسان في المنام والموت والبرزخ. وتميّز بأسلوب منصف يستعرض آراء المدارس المختلفة ثم يرجّح بما يراه أقوى دليلًا دون إلغاء احترامه للمخالفين.',
          bodyEn:
            'Structured as detailed scholarly inquiries, Ibn al-Qayyim’s Kitab al-Ruh examines scriptural and classical debates on spirit, soul, sleep, dreams, and the afterlife—surveying differing views fairly before weighing evidence.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
        {
          headingAr: 'فصل الغيب المسلَّم به عن الفحص التجريبي',
          headingEn: 'Respecting the Boundary of the Unseen',
          contentType: 'conceptual_analysis',
          bodyAr:
            'بما أن الكتاب يناقش كثيرًا من قضايا الغيب كالروح والبرزخ، تحافظ موسوعة الزاهد على الفصل الصارم بين مسائل الإيمان والوحي والغيب التي لا تخضع للمختبر، وبين مباحث الوعي واليقظة والنوم التي تدرسها العلوم الحديثة بأدوات الرصد.',
          bodyEn:
            'Because Kitab al-Ruh explores unseen metaphysical questions, Zahed clearly separates matters of faith from empirical studies of sleep, consciousness, and cognition.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-019'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'الفرق بين الروح والنفس ومراتب النفس في التراث',
      titleEn: 'Spirit, Soul & Evolving Inner States',
      summaryAr: 'ملخص لأشهر المسائل التراثية في الكتاب وأثرها في فهم تكوين الإنسان.',
      summaryEn: 'Exploring classical distinctions between ruh, nafs, and dream experience.',
      pages: [
        {
          headingAr: 'متى يُطلق لفظ الروح ومتى يُطلق لفظ النفس؟',
          headingEn: 'Contextual Use of Ruh & Nafs',
          contentType: 'editorial_study',
          bodyAr:
            'تأتي خلاصة ابن القيم دقيقة ولطيفة: فالروح والنفس في حق الإنسان قد تدلان على ذات واحدة باعتبارين مختلفين؛ يُقال لها روح من جهة ما تمنح الجسد من حياة وإشراق وارتباط بعالم المعنى، ويُقال لها نفس من جهة اتصالها بالبدن وميولها وتقلبها وتدبيرها للأفعال. وهذا الفهم الوحدوي يمنع تخيل الإنسان ككائن ممزق إلى أرواح متناحرة.',
          bodyEn:
            'Ibn al-Qayyim concludes that ruh and nafs often denote the same human reality viewed from complementary angles: ruh emphasizing life-giving spirit and transcendence, and nafs emphasizing embodied desire, agency, and moral change—preserving human unity.',
          relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
        {
          headingAr: 'حالات النفس والنوم والأحلام بتفريق متزن',
          headingEn: 'Soul States & Measured View of Dreams',
          contentType: 'editorial_study',
          bodyAr:
            'يستعرض الكتاب أحوال النفس الثلاث (الأمارة واللوامة والمطمئنة) باعتبارها صفات متغيرة تبعًا للوعي والسلوك لا أجزاء منفصلة في الجسد. كما يفرّق في باب المنامات بين الرؤيا الصادقة وبين حديث النفس وانعكاس الهموم اليومية وأضغاث الأحلام، مما يحمي القارئ من التوهم وتأويل كل حلم مزعج كإشارة مخيفة.',
          bodyEn:
            'He treats commanding, self-reproaching, and tranquil states as shifting qualities of one soul, and distinguishes genuine dreams from ordinary reflections of daily worry—shielding anxious readers from fearful over-interpretation.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط التوثيق والتدقيق في الروايات الواردة في الكتاب',
      titleEn: 'Verification Safeguards & Ethical Perspective',
      summaryAr: 'الإقرار العلمي بتفاوت أسانيد الآثار في الكتاب وأثره في إغناء مفهوم كرامة الإنسان.',
      summaryEn: 'Noting narration verification needs while honoring the book’s humane insight.',
      pages: [
        {
          headingAr: 'التعامل المنهجي مع المنامات والمرويات التاريخية',
          headingEn: 'Handling Anecdotes & Sleep Experiences',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يضم كتاب الروح قصصًا ومرويات كثيرة في شؤون البرزخ والرؤى يحتاج بعضها إلى تمحيص حديثي مستقل قبل الاستشهاد به كحكم شرعي، كما تؤكد الموسوعة عدم بناء قرارات طبية أو مصيرية أو اتهامات للآخرين على المنامات.',
          bodyEn:
            'Many afterlife anecdotes require independent hadith verification, and sound ethics never bases medical, legal, or relational judgments upon dreams.',
          relatedArticleIds: ['M01.B03.C01.S01.A01'],
          citationRefIds: ['REF-T-019'],
        },
        {
          headingAr: 'الربط بين الخلود والكرامة وحسن العمل',
          headingEn: 'Meaningful Life Rooted in Dignity',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يبقي الكتاب في وجدان القارئ معنى جليلًا: أن الإنسان ليس مادة زائلة بلا أثر، بل كائن مكرّم ذو وعي ومسؤولية تمتد قيمته أبعد من ضجيج اللحظة.',
          bodyEn:
            'The book leaves readers with quiet reassurance: humanity is more than fleeting dust—an honored being of conscience whose goodness endures.',
          relatedArticleIds: ['M01.B03.C01.S01.A02'],
          citationRefIds: ['REF-T-019'],
        },
      ],
    },
  ]),
};
