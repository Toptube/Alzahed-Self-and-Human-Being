import { FullArticleContent } from '../types/encyclopedia';

/**
 * Authored Book M01.B02 (حقيقة الإنسان في الإسلام)
 * Phase 9 Finalization (v9.1.0): Deepened editorial prose across all 11 entries
 * in this file (A02 الفطرة الإنسانية resides in authoredM01B03.ts).
 *
 * Standards applied:
 * - Natural, calm Arabic and proportionate English without inline IDs, codes, or brackets.
 * - Strict epistemic separation maintained through structured `epistemicTag` and `citationIds`.
 * - Zero fabricated quotes, hadith numbers, or print page numbers.
 * - Honest review status: human specialist review remains NOT STARTED.
 */

export const AUTHORED_M01_B02: Record<string, FullArticleContent> = {
  'M01.B02.C01.S01.A01': {
    articleId: 'M01.B02.C01.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-011', 'WRK-012', 'WRK-022'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة لكتاب حقيقة الإنسان في الإسلام؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    editorialNoteEn: 'Phase 9 finalization editorial deepening of Book M01.B02; human specialist review not started yet.',
    reviewNoteAr: 'نشر تحريري داخلي بعد فحص الآيات والمصادر؛ المراجعة الشرعية والنفسية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human Sharia and psychology specialist reviews.',
    openVerificationItemsAr: ['مطابقة صفحات تفسير ابن كثير والمفردات ورقيًا', 'مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Print pagination check for Tafsir Ibn Kathir & al-Mufradat', 'Human Sharia review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'أول ما ينبغي أن يُجاب عنه: من يكون الإنسان؟',
        headingEn: 'The First Question Worth Answering: What Is a Human Being?',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ كثير من أزمات الإنسان المعاصر قبل أن تقع الحادثة التي تُحزنه؛ تبدأ من الصورة الخفية التي يحملها في داخله عن قيمة نفسه. فإن رأى أنه مجرد رقم في حسابات الإنتاج، أو كائن بيولوجي عابر يقاس بالنجاح الظاهر والمظهر الخارجي، انكسر عند أول إخفاق أو فقدان وظيفة أو تقدّم في العمر. وعلى النقيض، إن تصور نفسه محورًا مطلقًا للكون لا يُحاسَب ولا يعترف بضعف، انزلق إلى الغرور والقسوة على من دونه. يقدّم التصوّر الإسلامي جوابًا متوازنًا يجمع بين علوّ الكرامة وتواضع العبودية: الإنسان مكرّم لأن الله كرّمه، ومحدود لأنه مخلوق يحتاج إلى ربه وإلى إخوانه.',
        bodyEn:
          'Many modern anxieties take root long before an actual crisis arrives—inside the quiet picture a person carries of human worth. When value depends solely on output, income, or appearance, a single setback or season of aging can feel like erasure. Conversely, imagining oneself as an autonomous center answering to nothing breeds arrogance and harshness. Islamic anthropology offers a steadier frame: inherent dignity paired with humble creaturehood.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'أساس التكريم في النص القرآني',
        headingEn: 'How the Quran Grounds Human Honor',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم ملامح هذا التكريم عبر ثلاث ركائز مترابطة. أولها إتقان الصورة البشرية في قوله تعالى: ﴿لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ﴾ (سورة التين: 4)، فلا يُنظر إلى الجسد والعقل والوجدان كعيبٍ ينبغي ازدراءه، بل كأمانة متقنة البناء. وثانيها التكريم العام لبني آدم كافة دون قيدٍ عرقي أو طبقي في قوله تعالى: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُمْ مِنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِمَّنْ خَلَقْنَا تَفْضِيلًا﴾ (سورة الإسراء: 70). وثالثها ربط هذه المكانة بأمانة الاستخلاف والمسؤولية في قوله تعالى: ﴿إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً﴾ (سورة البقرة: 30). فالقيمة هنا عطاء إلهي أصيل يسبق كل سعي دنيوي، ثم تأتي الأفعال لتعبّر عن شكر هذا العطاء أو جحوده.',
        bodyEn:
          'The Quran rests human worth upon three converging pillars: exquisite craftsmanship of the human form (Surah al-Tin, 95:4), universal honor granted to all children of Adam without ethnic or class rank (Surah al-Isra, 17:70), and moral stewardship upon the earth (Surah al-Baqarah, 2:30). Dignity precedes achievement; conduct then reflects gratitude or neglect of that trust.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'دلالة الكرامة في التفسير واللغة',
        headingEn: 'Classical Exegetical & Lexical Perspectives',
        epistemicTag: 'T',
        bodyAr:
          'حين توقف المفسرون عند آية التكريم في سورة الإسراء، ومنهم ابن كثير في تفسيره، أبرزوا أن مظاهر هذا التكريم تتجاوز المظهر الجسدي لتشمل استقامة القامة، والعقل المميّز القادر على التعلّم والاعتبار، وتهيئة الطيبات، وإتاحة سُبل التنقل والتعارف والعمل. ويضيف الراغب الأصفهاني في معجمه «المفردات» لمسة لغوية مهمة: لفظ الكرم والفضل يرتبط بالشرف الذي يورث مسؤولية وبذلًا لا تفاخرًا واستعلاءً. فالكريم في لسان العرب هو من يجود ولا يمنّ، ويعفو ولا يذلّ؛ ولذلك يصبح الاعتقاد بكرامة الإنسان دافعًا إلى صيانة الحقوق والتواضع للخلق، لا وسيلة لاحتقار الآخرين.',
        bodyEn:
          'Classical exegetes such as Ibn Kathir read Surah al-Isra 17:70 as encompassing balanced stature, discerning intellect, provision, and capacity to learn and travel. Lexicographer al-Raghib al-Asfahani adds that the Arabic root of honor implies noble generosity paired with duty—never racial boastfulness or contempt toward others.',
        citationIds: ['REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'editorial',
        headingAr: 'حين تتحول الكرامة إلى سلوك يومي',
        headingEn: 'When Dignity Becomes Daily Conduct',
        epistemicTag: 'I',
        bodyAr:
          'لا تبقى فكرة الكرامة الإنسانية نظرية باردة حين تتصل بحياة الناس اليومية، بل تظهر في ثلاثة أبعاد أخلاقية واضحة. في بُعد الزهد الإيجابي، يتحرر قلب الإنسان من انتظار تصفيق الناس أو ربط قيمته بحجم رصيده وممتلكاته، لأنه يدرك أن أصله المكرّم لا يشتريه المال ولا يمحوه الفقر. وفي بُعد الفروسية، يأبى الكريم أن يذلّ ضعيفًا أو يستغل حاجة مريض أو يغتاب غائبًا أو يبطش بمن يخالفه الرأي. وفي بُعد الرحمة، تُبنى التربية والإدارة والعلاج والإعلام على احترام خصوصية الإنسان ومشاعره وكرامته، حتى في لحظات ضعفه وخطئه.',
        bodyEn:
          'Taken seriously, inherent dignity reshapes daily life along three quiet habits: positive restraint (zuhd) untethers self-worth from wealth and applause; noble character (muru’a) protects the vulnerable and refuses humiliation; and mercy governs pedagogy, leadership, media, and clinical care even when people stumble.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل الكرامة الإنسانية في الإسلام خاصة بالمسلم فقط؟',
        a: 'التكريم الأساسي في آية الإسراء عام لجميع بني آدم، ويكفل لهم حرمة الحياة والعرض والمكانة الإنسانية؛ أما التفاضل بالإيمان والتقوى والعمل الصالح فهو ميزان الآخرة الذي لا يسوّغ ظلم إنسان أو إهانته في الدنيا.',
      },
      {
        q: 'هل يعني التواضع أن يقلّل الإنسان من قيمة نفسه؟',
        a: 'لا؛ التواضع الصحيح هو معرفة قدر النفس بإنصاف أمام الخالق والخلق، مع حفظ الكرامة وعدم قبول الإهانة أو تحقير الذات.',
      },
    ],
    faqsEn: [
      {
        q: 'Is basic human dignity restricted solely to believers?',
        a: 'No. Surah al-Isra 17:70 affirms universal honor for all children of Adam, protecting their lives, dignity, and basic rights; spiritual rank by piety belongs to divine judgment.',
      },
      {
        q: 'Does humility mean despising oneself?',
        a: 'Never. Authentic humility acknowledges human limits honestly while firmly guarding intrinsic dignity against self-contempt.',
      },
    ],
    misconceptionsAr: [
      'قصر قيمة الإنسان على دخله المادي أو شهاداته أو شهرته أو مظهره الخارجي.',
      'استعمال خطاب «تواضع النفس» لتحقير الإنسان وإشعاره بالعدمية والهوان.',
      'التعامل مع الخطأ البشري أو الضعف النفسي باعتباره سقوطًا دائمًا للكرامة.',
    ],
    misconceptionsEn: [
      'Equating human worth solely with wealth, credentials, fame, or physical appearance.',
      'Misusing humility rhetoric to degrade people or induce chronic worthlessness.',
      'Treating human weakness or illness as a permanent loss of dignity.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A03': {
    articleId: 'M01.B02.C01.S01.A03',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-029', 'WRK-032'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة مع حوار نقدي متزن مع نموذج ماسلو ونظرية التعلق.',
    editorialNoteEn: 'Phase 9 finalization deepening engaging Maslow and attachment theory critically.',
    reviewNoteAr: 'نشر داخلي بعد الفحص؛ المراجعة البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية بشرية لترتيب الحاجات'],
    openVerificationItemsEn: ['Human psychology and Sharia review of need hierarchy'],
    sections: [
      {
        key: 'intro',
        headingAr: 'بين جسدٍ يطلب الكفاية وقلبٍ يطلب المعنى',
        headingEn: 'Between a Body Seeking Care and a Heart Seeking Meaning',
        epistemicTag: 'I',
        bodyAr:
          'من أكثر ما يرهق الإنسان أن يتعامل مع نفسه كآلة لا تحتاج إلا إلى طعام ونوم، أو في المقابل كطيف روحي لا يتأثر بجوع ولا تعب ولا وحدة. الواقع البشري أبسط وأعمق من هذا الانقسام: فنحن كائنات متشابكة الحاجات؛ يضيق الصدر حين يطول السهر وينقطع الأنس، وتفرغ الحياة من طعمها حين تتوافر الموارد ويغيب المعنى والقصد الأخلاقي. فهم هذه الحاجات بإنصاف يحرّر المرء من جلد الذات عندما يتعب، ومن اللهث بلا حدود خلف الاستهلاك حين يظن أن الأشياء وحدها تشفي الفراغ.',
        bodyEn:
          'It is exhausting to treat oneself either as a machine requiring only fuel and sleep, or as a disembodied spirit untouched by hunger, fatigue, or loneliness. Human needs intertwine: prolonged exhaustion clouds judgment, yet material plenty feels hollow when moral purpose is absent.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran_sunnah',
        headingAr: 'توازن الحقوق في الهدي القرآني والنبوي',
        headingEn: 'Balanced Stewardship of Needs in Quran & Sunnah',
        epistemicTag: 'S',
        bodyAr:
          'يؤسّس القرآن الكريم نظرة جامعة لا تُخاصم الحياة الطيبة في سبيل الآخرة، كما في قوله تعالى: ﴿وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا﴾ (سورة القصص: 77). وفي السنة النبوية يتجلّى هذا التوازن في موقف عملي معروف حين نصح سلمانُ الفارسي أخاه أبا الدرداء رضي الله عنهما بعد أن أجهد نفسه بقيام الليل وصيام النهار وأهمل حقه وأهل بيته، فقال له: «إِنَّ لِرَبِّكَ عَلَيْكَ حَقًّا، وَلِنَفْسِكَ عَلَيْكَ حَقًّا، وَلِأَهْلِكَ عَلَيْكَ حَقًّا، فَأَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ»، فأقره النبي صلى الله عليه وسلم بقوله: «صَدَقَ سَلْمَانُ» (صحيح البخاري، كتاب الصوم، رقم 1968). هذه القاعدة تجعل رعاية الجسد والعاطفة والأسرة جزءًا أصيلًا من الاستقامة لا عائقًا عنها.',
        bodyEn:
          'The Quran integrates worldly well-being with ultimate purpose (Surah al-Qasas, 28:77). In a foundational Prophetic incident, Salman al-Farisi reminded Abu al-Darda that God, one’s own body and soul, and one’s family each hold rightful claims—and the Prophet affirmed: "Salman has spoken the truth" (Sahih al-Bukhari, Book of Fasting, #1968).',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'heritage',
        headingAr: 'سبق التراث في قراءة حاجات البدن والنفس',
        headingEn: 'Classical Insight into Bodily & Emotional Needs',
        epistemicTag: 'T',
        bodyAr:
          'حين ألّف أبو زيد البلخي كتابه «مصالح الأبدان والأنفس» في القرن الرابع الهجري، لم يفصل بين صحة الجسد وصحة النفس. بيّن أن حاجة البدن إلى غذاء معتدل ونوم كافٍ وبيئة هادئة تمسّ مباشرة استقرار المزاج، وأن حاجة النفس إلى الأمن والأنس والطمأنينة لا تقل أثرًا عن الغذاء والدواء. هذه الرؤية الهادئة كانت سبّاقة في التنبيه إلى أن الإرهاق الجسدي المزمن قد يبدو لصاحبه كأنه ضعف إرادة أو قلة إيمان، بينما هو في الحقيقة نداء طبيعي يطلب الراحة والتوازن.',
        bodyEn:
          'In the fourth Islamic century, Abu Zayd al-Balkhi structured Masalih al-Abdan wa al-Anfus around the inseparable bond of bodily hygiene and emotional calm—recognizing that persistent exhaustion can masquerade as moral weakness when it is simply a body asking for balance.',
        citationIds: ['REF-T-002'],
      },
      {
        key: 'modern',
        headingAr: 'قراءة نقدية في نموذج ماسلو وأبحاث التعلق',
        headingEn: 'A Measured Reading of Maslow & Attachment Theory',
        epistemicTag: 'P',
        bodyAr:
          'قدّم عالم النفس أبراهام ماسلو إطارًا وصفيًا شائعًا يقسّم الحاجات الإنسانية إلى فسيولوجية، وأمان، وانتماء ومحبة، وتقدير، وتحقيق للذات. كما أبرزت أبحاث جون بولبي حول التعلّق أثر الأمان العاطفي المبكر في بناء ثقة الطفل بنفسه وبمن حوله. وتستفيد موسوعة الزاهد من هذه الخرائط لتذكير القارئ بأهمية الأمان العاطفي والعلاقات المستقرة، لكنها لا تتبنى فكرة الترتيب الصارم الذي يجعل المعنى والقيم مؤجلَين حتى تُشبع كل رغبة مادية. فالتجربة الإنسانية تشهد بأشخاص صبروا في ظروف شحيحة بفضل صدق الإيمان ودفء التراحم ووضوح الرسالة؛ كما تشهد في المقابل بأن قسوة الحرمان الطويل تستوجب الرحمة وتخفيف الأعباء لا الوعظ الجاف.',
        bodyEn:
          'Abraham Maslow offered a widely known map spanning physiological needs, safety, belonging, esteem, and self-actualization, while John Bowlby demonstrated how early emotional security shapes lifelong trust. Zahed values these insights without treating them as rigid ladders: meaning and moral conviction often sustain people under scarcity, yet chronic deprivation always calls for mercy and practical relief rather than cold lecturing.',
        citationIds: ['REF-P-015', 'REF-E-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل تُعد الحاجة للراحة والانتماء والتقدير ضعفًا دينيًا؟',
        a: 'لا؛ هي حاجات فطرية مشروعة متى أُديرت باعتدال دون أن تستعبد القلب أو تدفع الإنسان إلى التنازل عن العدل والصدق.',
      },
      {
        q: 'ما الفارق بين الحاجة الطبيعية والرغبة المفرطة؟',
        a: 'الحاجة الطبيعية تحفظ سلامة الجسد والنفس واستقرار الحياة، أما الرغبة المفرطة فتنشأ غالبًا من المقارنات أو الفراغ ولا تنتهي مهما أُشبعت.',
      },
    ],
    faqsEn: [
      {
        q: 'Are needs for rest, belonging, and esteem spiritual weakness?',
        a: 'No. They are healthy innate needs when balanced without controlling the heart or overriding justice and honesty.',
      },
      {
        q: 'How does a legitimate need differ from restless craving?',
        a: 'A genuine need restores health and steadiness, whereas compulsive craving—often fed by comparison or inner emptiness—rarely settles once satisfied.',
      },
    ],
    misconceptionsAr: [
      'معاملة الزهد كحرمان قسري من الحاجات الجسدية والعاطفية المشروعة.',
      'تطبيق هرم ماسلو كقانون جامد يُسقط أثر القيم والمعنى عند الشدة.',
      'لوم المضغوط ماديًا أو نفسيًا على عدم صفاء ذهنه دون معالجة أسباب استنزافه.',
    ],
    misconceptionsEn: [
      'Equating zuhd with severe deprivation of legitimate bodily or emotional needs.',
      'Treating Maslow’s hierarchy as an inflexible law erasing meaning during hardship.',
      'Blaming an exhausted person for lacking inner calm while ignoring real unmet needs.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-P-015', 'REF-E-001', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A04': {
    articleId: 'M01.B02.C01.S01.A04',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-016', 'WRK-031'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة يوازن بين المسؤولية الفردية وبين العوامل النفسية والبيئية.',
    editorialNoteEn: 'Phase 9 finalization deepening balancing moral agency with biological and environmental factors.',
    reviewNoteAr: 'نشر داخلي بعد الفحص؛ المراجعة البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة عقدية وأصولية بشرية لمباحث الإرادة والكسب'],
    openVerificationItemsEn: ['Human theological and Usul review of moral agency'],
    sections: [
      {
        key: 'intro',
        headingAr: 'المساحة الدقيقة بين العجز والإنكار',
        headingEn: 'The Honest Space Between Helplessness and Denial',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر التفكير في المسؤولية الإنسانية حين ينحاز إلى إحدى نهايتين مريحتين ظاهريًا لكنهما مضللتان في الواقع: إما تبرير كل أذى بالوراثة والماضي والضغوط حتى تتلاشى قيمة الاختيار والأخلاق، وإما تحميل الإنسان فوق طاقته وتجاهل ما يمر به من ظروف صحية أو أسرية أو اقتصادية. التوازن الراسخ يقتضي الصدق مع المساحتين معًا: أن نعترف بما هو خارج عن إرادتنا فنتعامل معه بالرحمة والفهم، وأن نصون ما يقع داخل وسعنا فنتعامل معه بالعزم والمسؤولية.',
        bodyEn:
          'Thinking about human agency easily slips toward two tempting extremes: excusing every harm through biology or background until ethics disappears, or denying every constraint and crushing vulnerable people under harsh blame. Mature judgment holds both truths at once—mercy for what lies beyond control, and earnest effort within what remains possible.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'حقيقة الاختيار وعدل التكليف في القرآن',
        headingEn: 'Choice & Just Accountability in the Quran',
        epistemicTag: 'Q',
        bodyAr:
          'يخاطب القرآن الإنسان باعتباره كائنًا واعيًا قادرًا على التمييز والسلوك: ﴿وَهَدَيْنَاهُ النَّجْدَيْنِ﴾ (سورة البلد: 10)، ويؤكد حرية الإرادة في أصل الإيمان: ﴿فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ﴾ (سورة الكهف: 29)، ويربط تغير أحوال الأمم بعمل الناس وتجديد ما في أنفسهم: ﴿إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ﴾ (سورة الرعد: 11). لكن هذا الخطاب الحاسم لا يخلو أبدًا من عدل ورحمة، إذ يحكمه ميزان الطاقة والوسع: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ (سورة البقرة: 286). فلا حساب بلا قدرة، ولا إهمال حيث توجد القدرة.',
        bodyEn:
          'The Quran addresses humanity as genuinely discerning—shown the two paths (Surah al-Balad, 90:10), entrusted with voluntary faith (Surah al-Kahf, 18:29), and invited to inner renewal as the seed of collective change (Surah al-Ra’d, 13:11). Yet that moral seriousness is strictly bounded by capacity (Surah al-Baqarah, 2:286): no liability exists where ability is absent.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'sunnah',
        headingAr: 'النية ميزانًا للقصد البشري',
        headingEn: 'Intention as the Axis of Human Agency',
        epistemicTag: 'S',
        bodyAr:
          'لأن الظاهر وحده لا يكشف حقيقة الإرادة، وضع حديث عمر بن الخطاب رضي الله عنه أصلًا حاكمًا للتقويم الأخلاقي: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ» (صحيح البخاري، رقم 1؛ صحيح مسلم، رقم 1907). فالنية هي القصد الواعي الذي يميّز الفعل الاختياري من الزلل غير المقصود، ومن الإكراه الذي يخرج العمل عن سلطان صاحبه. وتتكامل هذه القاعدة مع سماحة الشريعة في رفع الإثم عن الخطأ والنسيان وما لا يدخل تحت وعي الإنسان حاضرًا ومختارًا.',
        bodyEn:
          'Because outward actions alone never reveal inner willingness, the Hadith "Actions are judged by intentions" (Sahih al-Bukhari, #1; Sahih Muslim, #1907) anchors accountability in conscious intent—harmonizing with legal exemptions for coercion, unintentional error, and incapacity.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'modern',
        headingAr: 'الكفاءة الذاتية والخطوات الممكنة',
        headingEn: 'Self-Efficacy & Realistic Steps Forward',
        epistemicTag: 'P',
        bodyAr:
          'أظهرت أبحاث ألبرت باندورا حول الكفاءة الذاتية أن إيمان الإنسان بقدرته الفعلية على إحداث أثر محدود ومتدرج في حياته يرفع من مثابرته ويحميه من الاستسلام. ويلتقي هذا المعنى التطبيقي مع خلق الفروسية في موسوعة الزاهد: أن لا يرمي المرء اللوم كله على الظروف حين يمتلك خطوة صغيرة ممكنة، ولا يجلد نفسه على عجزٍ لا حيلة له فيه. فالشجاعة ليست في إنكار القيود، بل في التحرّك الصادق داخل المساحة المتاحة وطلب العون عندما تضيق تلك المساحة.',
        bodyEn:
          'Albert Bandura’s research on self-efficacy highlights how believing in one’s realistic capacity to take modest, concrete steps sustains resilience. In Zahed’s chivalry lens, courage neither blames circumstances for every reachable step nor punishes oneself for genuine limitations—it moves honestly within the space available and asks for help when that space narrows.',
        citationIds: ['REF-P-017', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل وجود عوامل وراثية أو طفولة قاسية يلغي المسؤولية بالكامل؟',
        a: 'فهم تلك العوامل يمنع القسوة والتسرّع في الحكم ويوضح أسباب التعثر، لكنه لا يُلغي إمكانية السعي التدريجي للتحسن وبناء حدود صحية وطلب المساعدة المتخصصة.',
      },
      {
        q: 'كيف نفرّق بين الاعتذار الصادق واللوم القاسي للنفس؟',
        a: 'الاعتذار الصادق يصحّح الفعل ويُبقي كرامة الإنسان ويفتح باب الإصلاح، أما اللوم القاسي فيحكم على الشخص بأنه ميؤوس منه ويشلّ حركته.',
      },
    ],
    faqsEn: [
      {
        q: 'Do genetics or harsh childhoods eliminate all responsibility?',
        a: 'Understanding context tempers judgment with mercy without erasing the gradual possibility of growth, healthier boundaries, and seeking help.',
      },
      {
        q: 'What distinguishes healthy remorse from cruel self-condemnation?',
        a: 'Honest remorse addresses the action and opens repair while preserving dignity; cruel blame labels the person hopeless and paralyzes change.',
      },
    ],
    misconceptionsAr: [
      'إسقاط كامل المسؤولية عن السلوك المؤذي بدعوى الظروف النفسية أو الاجتماعية وحدها.',
      'محاسبة المصاب بمرض نفسي حاد كما يُحاسب المتعافي كامل القدرة والاختيار.',
      'ربط التغيير الحقيقي بقفزة فورية مثالية وتجاهل الخطوات الصغيرة الصادقة.',
    ],
    misconceptionsEn: [
      'Absolving all ethical harm solely because of background or stress.',
      'Holding someone in acute clinical crisis to the exact standards of unimpaired agency.',
      'Expecting overnight perfection instead of honoring steady, modest steps.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-017', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A05': {
    articleId: 'M01.B02.C01.S01.A05',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-028'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة حول العلاقة بين التكليف الشرعي والحرية الأخلاقية.',
    editorialNoteEn: 'Phase 9 finalization deepening on moral responsibility (taklif) and structured freedom.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الأصولية والشرعية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human Sharia/Usul review.',
    openVerificationItemsAr: ['مطابقة صفحات الموافقات للشاطبي ورقيًا'],
    openVerificationItemsEn: ['Verify print pagination in al-Shatibi’s al-Muwafaqat'],
    sections: [
      {
        key: 'intro',
        headingAr: 'أي حرية نريد حقًا؟',
        headingEn: 'What Kind of Freedom Actually Sets a Person Free?',
        epistemicTag: 'I',
        bodyAr:
          'كثيرًا ما يُصوَّر التكليف الشرعي وكأنه قيدٌ يضاد الحرية البشرية، غير أن هذا التصوّر يفترض أن الحرية تعني الانفلات من كل معيار والانصياع الفوري لكل رغبة. ولو تأملنا واقعنا لوجدنا العكس غالبًا: أكثر الناس شعورًا بالأسر والضيق ليس من التزم بميزان أخلاقي واضح، بل من استُعبد لغضبه أو لإدمانه أو لحاجة مستمرة لإرضاء الجموع أو لخوف دائم من فوات المظاهر. هنا يبرز معنى الزهد العملي: التحرّر من رقّ الهوى والسلع والعيون المراقبة كي يبقى القلب حرًا أمام الحق.',
        bodyEn:
          'Moral duty is often framed as the enemy of freedom—assuming freedom means living without anchors and obeying every passing impulse. Yet daily experience suggests the opposite: the heaviest captivity is rarely principled commitment, but enslavement to anger, compulsion, crowd approval, or anxious attachment to appearances.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'usul',
        headingAr: 'التكليف لحفظ الكليات الخمس لا للإعنات',
        headingEn: 'Moral Duty Exists to Safeguard Human Flourishing',
        epistemicTag: 'T',
        bodyAr:
          'تستند أحكام التكليف في القرآن الكريم إلى قاعدة اليسر ورفع الحرج: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ (سورة البقرة: 286)، وقوله تعالى: ﴿يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ﴾ (سورة النساء: 28). وقد فصّل أبو إسحاق الشاطبي في كتابه «الموافقات» هذه الرؤية المقاصدية مبيّنًا أن الشريعة لم توضع لتضييق الحياة، بل لحفظ أصولها الكلية الخمسة: الدين والنفس والعقل والنسل والمال، ولإخراج الإنسان من حكم هواه العابر إلى أفق العقل والرحمة والمصلحة الباقية. ولذلك تلازم التكليف دائمًا قواعد الرخصة والعذر والتدرّج متى ضاق الوسع.',
        bodyEn:
          'Quranic ease and removal of undue hardship (2:286; 4:28) anchor al-Shatibi’s analysis in al-Muwafaqat: legal and moral obligations protect five core goods—faith, life, intellect, family lineage, and property—freeing people from destructive whim toward enduring well-being. Wherever genuine hardship arises, concessions and mercy accompany duty.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'compare',
        headingAr: 'لقاء وافتراق مع علم النفس الإنساني',
        headingEn: 'Dialogue with Humanistic Autonomy',
        epistemicTag: 'P',
        bodyAr:
          'حين أكد كارل روجرز قيمة الصدق الداخلي ورفض القهر الذي يشوّه وعي الإنسان بذاته، عبّر عن معنى يجد صداه في رفض الإكراه والقسوة داخل التربية الإسلامية. لكن التكليف يضيف ميزانًا واقعيًا لا غنى عنه: إذ إن حرية الفرد لا تنفصل عن حقوق أسرته ومجتمعه وضعفاء محيطه. فلا حرية حقيقية لمن يبرّر إيذاء غيره باسم «التعبير عن الذات»، ولا كرامة لمن يستعمل الخطاب الديني لإكراه الناس وسحق اختيارهم الصادق.',
        bodyEn:
          'Carl Rogers’s emphasis on personal authenticity rightly resists coercive upbringing that fractures inner honesty. Islamic ethics enriches that autonomy with a necessary horizon: individual freedom never stands apart from the rights of family, neighbors, and the vulnerable. Neither self-expression that harms others nor coercion draped in religious language honors human dignity.',
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل التكليف يعني إلغاء التفكير الشخصي والاختلاف؟',
        a: 'على العكس تمامًا؛ فالتكليف يفترض وجود عقل مميز وقلب واعٍ يختار عن فهم ورضا، ولذلك سقط التكليف عن الصغير غير المميز وعن فاقد الإدراك.',
      },
      {
        q: 'كيف نحمي أبناءنا من تحويل التكليف إلى خوف وقسر؟',
        a: 'بربط الأوامر الأخلاقية بمعاني الرحمة والحكمة والفهم التدريجي والقدوة الحسنة، لا بالتخويف والعقاب القاسي.',
      },
    ],
    faqsEn: [
      {
        q: 'Does moral accountability eliminate personal thought?',
        a: 'On the contrary, taklif presupposes discernment and conscious choice; it is lifted whenever reason or capacity is absent.',
      },
      {
        q: 'How can families avoid turning moral guidance into fear-based coercion?',
        a: 'By linking guidance with mercy, understanding, gradualism, and living example rather than harsh intimidation.',
      },
    ],
    misconceptionsAr: [
      'تعريف الحرية بأنها غياب كل قيد أخلاقي أو مسؤولية تجاه الآخرين.',
      'توظيف التكليف الشرعي كأداة قمع تُسقط الرخص والوسع البشري.',
      'تصوّر أن الطاعة الواعية تلغي الإبداع أو السؤال المنهجي الرصين.',
    ],
    misconceptionsEn: [
      'Defining freedom strictly as the absence of all ethical accountability.',
      'Using moral duty as coercion while ignoring legal mercy and capacity limits.',
      'Assuming principled commitment suffocates curiosity or thoughtful questioning.',
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-016', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A06': {
    articleId: 'M01.B02.C01.S01.A06',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-002', 'WRK-014', 'WRK-019'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة حول واقعية الضعف والقوة في النفس الإنسانية.',
    editorialNoteEn: 'Phase 9 finalization deepening on realistic human vulnerability and resilience.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Human Sharia and psychology review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'وهم الصلابة التي لا تنكسر',
        headingEn: 'The Illusion of Unbreakable Hardness',
        epistemicTag: 'I',
        bodyAr:
          'يتبنى كثيرون صورة متوهمة عن القوة تجعل صاحبها يكتم حزنه ويُنكر خوفه ويخجل من تعبه كأن الاعتراف بالحاجة جريمة. غير أن هذه الصلابة المصطنعة هشة للغاية؛ إذ سرعان ما تنهار تحت ضغط طويل، أو تتحول إلى غضب وقسوة على الأقربين. القوة الصادقة ليست غياب الضعف، بل الصدق في معرفته وحسن إدارته دون فقدان الكرامة.',
        bodyEn:
          'Many people inherit a hollow image of strength that treats tears, fear, or exhaustion as shameful secrets. Yet artificial hardness is brittle: under sustained strain it either collapses suddenly or curdles into anger toward loved ones. Real strength begins by naming limits honestly without losing dignity.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'واقعية القرآن في وصف الضعف البشري',
        headingEn: 'Quranic Realism Regarding Human Vulnerability',
        epistemicTag: 'Q',
        bodyAr:
          'لا يخاطب القرآن الإنسان باعتباره ملاكًا من حجر، بل يقرّر ضعفه بوضوح رحيم: ﴿وَخُلِقَ الْإِنسَانُ ضَعِيفًا﴾ (سورة النساء: 28). والاعتراف بهذا الضعف ليس إذلالًا ولا تسويغًا للاستسلام، بل هو أساس الرحمة الإلهية والتخفيف التشريعي، ومقدمة لأن يستعين الإنسان بربه ويعمل على قدر استطاعته. فمن عرف محدوديته أحسن التدرج، ولم ينتحر نفسيًا تحت مطرقة الكمال الخيالي.',
        bodyEn:
          'Rather than demanding robotic perfection, the Quran names human fragility plainly and compassionately: "and humankind was created weak" (Surah al-Nisa, 4:28). Acknowledging frailty is not defeat—it grounds divine mercy, eases legal burdens, and invites steady growth instead of crushing perfectionism.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'الفروسية الحقيقية في ضوء التراث التزكوي',
        headingEn: 'Noble Strength in Classical Self-Examination',
        epistemicTag: 'T',
        bodyAr:
          'في تأملات ابن الجوزي في «صيد الخاطر»، ومعالجات ابن القيم في «إغاثة اللهفان»، يظهر فهم ناضج للنفس البشرية: فهي تُصاب بالملل والقلق والفتور، وتحتاج إلى تدرج ورفق ومعالجة لأسباب اضطرابها لا إلى تعنيف أعمى. ومن هنا يتحدد معنى الفروسية في هذه الموسوعة: ليس الفارس من يزعم أنه لا يهاب ولا يخطئ، بل من يعترف بحدوده، ويعتذر بصدق إذا أساء، ويمدّ يده لطلب المشورة أو العلاج الطبي والنفسي حين يعجز عن حمل العبء وحده.',
        bodyEn:
          'Both Ibn al-Jawzi in Sayd al-Khatir and Ibn al-Qayyim in Ighathat al-Lahfan portray the human soul realistically as prone to weariness, restlessness, and seasonal dips—requiring patience and measured care rather than blind self-violence. True chivalry means owning one’s boundaries, apologizing cleanly when wrong, and seeking wise counsel or clinical support when burdens grow too heavy to carry alone.',
        citationIds: ['REF-T-007', 'REF-T-016', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل طلب المساعدة النفسية أو الطبية علامة ضعف في الإيمان أو الشخصية؟',
        a: 'على العكس؛ هو علامة صدق ووعي وأمانة تجاه النفس التي اؤتمن الإنسان عليها، ومن تمام الأخذ بالأسباب المشروعة.',
      },
      {
        q: 'كيف أوازن بين قبول ضعفي وبين السعي لتطوير نفسي؟',
        a: 'اقبل ضعفك البشري باعتباره نقطة انطلاق واقعية بلا خجل، ثم ضع خطة متدرجة وهادئة لتحسين ما تستطيع تغييره دون استعجال.',
      },
    ],
    faqsEn: [
      {
        q: 'Does seeking psychological or medical help show weak faith?',
        a: 'No. It demonstrates honesty, wisdom, and active stewardship over a soul entrusted to one’s care.',
      },
      {
        q: 'How can one accept vulnerability without giving up on growth?',
        a: 'Accept human limits without shame as an honest starting point, then pursue calm, steady improvement within realistic reach.',
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن المؤمن القوي لا يمر بفترات حزن أو خوف أو إرهاق.',
      'تفسير القوة النفسية بالقسوة والكتمان ورفض الاعتذار.',
      'رؤية الراحة وطلب الدعم الاجتماعي باعتبارهما تقصيرًا في الواجب.',
    ],
    misconceptionsEn: [
      'Believing devout believers never experience sadness, fear, or exhaustion.',
      'Confusing emotional strength with harshness, suppression, or refusing to apologize.',
      'Viewing rest or social support as failures of duty.',
    ],
    refIds: ['REF-Q-001', 'REF-T-007', 'REF-T-016', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A07': {
    articleId: 'M01.B02.C01.S01.A07',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-015'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة حول معنى الابتلاء بالخير والشر والفرق بينه وبين العقاب الحتمي.',
    editorialNoteEn: 'Phase 9 finalization deepening exploring trials (ibtila) in both prosperity and hardship.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية لتجنب الخلط بين الابتلاء ولوم المتألم'],
    openVerificationItemsEn: ['Human Sharia review safeguarding against victim-blaming'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تصحيح الصورة الضيقة للابتلاء',
        headingEn: 'Widening a Narrow View of Trial',
        epistemicTag: 'I',
        bodyAr:
          'ينصرف ذهن كثيرين عند سماع كلمة «الابتلاء» إلى الفقد والمرض والفقر وحده، كأن أيام العافية واليسر خارجة عن الاختبار. وهذا التصور الضيق يورث خطأين خطيرين معًا: الغفلة والتكبر حين تتوافر النعم، واليأس أو الشعور بالذل والذنب حين تنزل الشدة. استعادة المعنى القرآني الواسع للابتلاء تعيد التوازن إلى نظرة الإنسان لنفسه ولمن يتألمون من حوله.',
        bodyEn:
          'When people hear the word "trial," they often picture only illness, grief, or poverty—assuming comfort stands outside moral testing. That narrow lens produces two quiet distortions: complacency during prosperity, and shame during hardship.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'سُنّة الابتلاء في النعماء والضراء',
        headingEn: 'Trial Encompasses Both Ease and Hardship',
        epistemicTag: 'Q',
        bodyAr:
          'يقرّر القرآن الكريم أن الحياة كلها ساحة اختبار تُقاس بجودة العمل وصدقه، كما في قوله تعالى: ﴿الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا﴾ (سورة الملك: 2)، ثم يصرح بشمول الاختبار للخير والشر معًا: ﴿وَنَبْلُوكُم بِالشَّرِّ وَالْخَيْرِ فِتْنَةً﴾ (سورة الأنبياء: 35). وعندما يتحدث عن مشقات الخوف والجوع والفقد يقرنها بالبشارة لا باللوم: ﴿وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ﴾ (سورة البقرة: 155). ففي الثراء يُختبر العدل والتواضع والشكر، وفي الشدة يُختبر الصبر والثبات وعدم اليأس.',
        bodyEn:
          'The Quran frames all of life as a field tested by integrity of action (Surah al-Mulk, 67:2), explicitly placing both hardship and prosperity inside the test (Surah al-Anbiya, 21:35). And when addressing fear, hunger, and loss, it responds with hope and glad tidings for the patient rather than accusation (Surah al-Baqarah, 2:155).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'editorial',
        headingAr: 'رفض قسوة لوم المتألم وحماية الرحمة',
        headingEn: 'Rejecting Victim-Blaming and Preserving Mercy',
        epistemicTag: 'I',
        bodyAr:
          'يقع أذى نفسي وروحي جسيم حين يتسرّع بعض الواعظين أو الأقارب إلى تفسير مرض الإنسان أو اكتئابه أو خسارته بأنه «عقاب إلهي» أو علامة ضعف إيمان. هذا الحكم القاسي يناقض سيرة الأنبياء والصالحين الذين ذاقوا أشد الابتلاءات مع علوّ منزلتهم، كما يُثقل قلب المصاب بالخجل بدل أن يعينه على الصبر والشفاء. في منهج هذه الموسوعة يمضي الزهد والرحمة متلازمين: ففي العافية يثمر الزهد إنصافًا وإنفاقًا وتواضعًا فلا يُفسد المال صاحبه، وفي الشدة تثمر الرحمة احتواءً ودعمًا وتوجيهًا صادقًا نحو العلاج والدعاء معًا دون اتهام.',
        bodyEn:
          'Real emotional and spiritual harm occurs when bystanders interpret someone’s illness, depression, or loss as divine punishment or weak faith. Such judgments contradict the lived history of prophets and upright people, adding cruel shame atop real pain. Mercy meets suffering with companionship, prayer, and practical care—while zuhd guards prosperity with humility and generosity.',
        citationIds: ['REF-Q-002', 'REF-T-008', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل السعي لإزالة الضرر والمرض يتنافى مع الرضا بالابتلاء؟',
        a: 'لا؛ الأخذ بالأسباب المشروعة والتداوي ودفع الظلم وطلب السكينة من تمام الصبر والعمل المأمور به، ولا يناقض الرضا بقدر الله.',
      },
      {
        q: 'كيف نواسي من يمرّ بأزمة نفسية أو فقدٍ دون أن نؤلمه بكلامنا؟',
        a: 'بالإنصات الصادق، وتصديق ألمه، والبقاء بقربه، والدعاء له، وتجنب التفسيرات الجازمة لسبب مصيبته أو مطالبته بالتماسك الفوري.',
      },
    ],
    faqsEn: [
      {
        q: 'Does seeking relief or treatment conflict with accepting trials?',
        a: 'Never. Seeking lawful remedy, safety, and justice fulfills stewardship and complements patience.',
      },
      {
        q: 'How can we comfort someone in grief or crisis without causing harm?',
        a: 'Offer quiet presence, honest listening, and gentle prayers while avoiding sweeping verdicts on why hardship occurred or demanding instant composure.',
      },
    ],
    misconceptionsAr: [
      'قصر مفهوم الابتلاء على المرض والفقر والغفلة عن ابتلاء المال والسلطة والشهرة.',
      'وصم المتألم أو المريض النفسي بأنه «مقصر دينيًا» أو «معاقب».',
      'مطالبة المفجوع بإخفاء حزنه الطبيعي بدعوى الصبر.',
    ],
    misconceptionsEn: [
      'Limiting trial strictly to hardship while ignoring tests of wealth and power.',
      'Shaming distressed or ill individuals as lacking faith.',
      'Expecting grieving people to suppress natural sorrow in the name of patience.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-008', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A01': {
    articleId: 'M01.B02.C02.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-009', 'WRK-035'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة حول تكامل الجسد والنفس والعقل وحدود الاختزال المادي.',
    editorialNoteEn: 'Phase 9 finalization deepening on mind-body integration without reductive materialism.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الطبية والنفسية والشرعية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة طبية/أعصاب بشرية للعلاقة بين الجسد والمزاج'],
    openVerificationItemsEn: ['Human medical/neuroscience review of mind-body interplay'],
    sections: [
      {
        key: 'intro',
        headingAr: 'وحدة الإنسان لا تعني اختزاله في عضو واحد',
        headingEn: 'Unity Without Reducing the Person to a Single Organ',
        epistemicTag: 'I',
        bodyAr:
          'يتأرجح تعامل الناس مع اضطرابات المزاج والإرهاق بين خطأين متقابلين: أن يُعالج كل تعبٍ نفسي بالوعظ وحده متجاهلًا النوم والغذاء والهرمونات، أو أن يُختزل الإنسان بأكمله في تفاعلات دماغية وكيميائية لا صلة لها بالقيم والمعنى والعلاقات. الفهم المتزن يرى الجسد والنفس والعقل أبعادًا متفاعلة لا تعادي إحداها الأخرى، ولا تلغي إحداها خصوصية الأخرى.',
        bodyEn:
          'Public conversations about fatigue and mood often swing between ignoring bodily health completely in favor of sermons, or reducing the entire human person to brain chemistry devoid of values and meaning. A wiser reading honors body, psyche, and intellect as deeply interconnected without collapsing one into another.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'heritage',
        headingAr: 'تكامل البدن والنفس في التراث الطبي الإسلامي',
        headingEn: 'Mind-Body Integration in Classical Islamic Medicine',
        epistemicTag: 'T',
        bodyAr:
          'لم يعامل أعلام التراث الطبي الإسلامي الجسد والنفس كخصمين متصارعين. فقد خصّص أبو زيد البلخي كتابه «مصالح الأبدان والأنفس» لتوضيح الأثر المتبادل بينهما: كيف يغيّر الأرق أو الجوع أو الحمى صفاء التفكير وشدة الانفعال، وكيف ينهك الغضب الممتد والهمّ المقيم صحة الجسد ومناعته. وبحث ابن سينا في «كتاب النفس» صلة القوى الإدراكية والانفعالية بالبنية البدنية ضمن لغة عصره الطبية والفلسفية، مما كرّس احترام الرعاية الجسدية باعتبارها حافظة لتوازن النفس.',
        bodyEn:
          'Classical Islamic physicians never treated mind and body as rivals. Al-Balkhi built Masalih al-Abdan wa al-Anfus on how sleep loss, hunger, and physical illness alter emotion—and how lingering grief burdens bodily health. Ibn Sina likewise examined embodied perception within the medical framework of his era.',
        citationIds: ['REF-T-002', 'REF-T-013'],
      },
      {
        key: 'modern',
        headingAr: 'ما تثبته علوم الأعصاب الحديثة وحدودها',
        headingEn: 'What Neuroscience Confirms—and Where Its Limits Lie',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث علم الأعصاب المعرفي والطب الحديث أن جودة النوم والنشاط البدني واضطرابات الغدة الدرقية والالتهابات المزمنة ونقص بعض العناصر الغذائية والأدوية تؤثر بوضوح في الانتباه والمزاج والتنظيم الانفعالي. ولذلك تُعدّ استشارة الطبيب وفحص الجسد واستعمال الدواء النفسي عند الحاجة أمانةً مشروعة تمامًا. لكن من المهم أيضًا التمييز بين «ارتباط» التجربة الشعورية بالدماغ وبين «اختزال» معنى الحياة والضمير والكرامة في كيمياء عابرة؛ فالعلم يشرح الأدوات والوسائط الجسدية، ولا يصادر أسئلة الغاية والأخلاق والمسؤولية.',
        bodyEn:
          'Cognitive neuroscience and modern medicine clearly verify how sleep, movement, endocrine balance, chronic inflammation, nutrition, and medication shape attention and emotional regulation. Seeking medical evaluation or psychiatric medication when warranted fulfills responsible care—yet mapping neural correlates never reduces human dignity, conscience, or meaning to blind chemistry.',
        citationIds: ['REF-P-005', 'REF-S-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل استخدام الدواء النفسي لتعديل خلل جسدي أو عصبي يناقض الإيمان؟',
        a: 'قطعًا لا؛ الدواء من جملة التداوي المشروع الذي أرشد إليه النبي صلى الله عليه وسلم، وهو يعالج وسيطًا جسديًا متعبًا كما يُعالج سائر الأعضاء.',
      },
      {
        q: 'ما أول خطوة جسدية هادئة تساعد في استقرار المزاج اليومي؟',
        a: 'انتظام النوم، والتعرّض للضوء الطبيعي، والمشي المنتظم، والغذاء المتوازن، وإجراء فحوص طبية أساسية عند استمرار الخمول أو الضيق.',
      },
    ],
    faqsEn: [
      {
        q: 'Does psychiatric medication contradict faith?',
        a: 'No. Medication belongs to lawful medical care encouraged in Prophetic guidance, caring for a weary physical organ just like any other.',
      },
      {
        q: 'What quiet bodily habits most reliably support emotional steadiness?',
        a: 'Consistent sleep, morning daylight, regular walking, balanced meals, and routine medical checks when fatigue or distress persists.',
      },
    ],
    misconceptionsAr: [
      'اعتبار كل ضيق نفسي قضية روحية بحتة وإهمال فحوص النوم والغدة الدرقية والفيتامينات والعلاج الطبي.',
      'اختزال الإنسان بأكمله في دماغه وإلغاء المعنى والأخلاق.',
      'معاملة الجسد باعتباره عدوًا للروح لا أمانةً يجب رعايتها برفق.',
    ],
    misconceptionsEn: [
      'Treating every mood disturbance as purely spiritual while skipping medical checks.',
      'Reducing the entire human person to neural tissue without moral meaning.',
      'Viewing the body as an enemy of the soul rather than a trust worthy of gentle care.',
    ],
    refIds: ['REF-S-001', 'REF-T-002', 'REF-T-013', 'REF-P-005', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A02': {
    articleId: 'M01.B02.C02.S01.A02',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-040', 'WRK-041'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة يربط الكرامة الأصيلة بحفظ الحقوق الأساسية والسرية وعدم الإيذاء.',
    editorialNoteEn: 'Phase 9 finalization deepening connecting intrinsic dignity to core rights, privacy, and non-harm.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والقانونية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية وحقوقية بشرية'],
    openVerificationItemsEn: ['Human Sharia and human-rights review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'الكرامة حين تُختبر في الحقوق اليومية',
        headingEn: 'Dignity Tested Through Everyday Rights',
        epistemicTag: 'I',
        bodyAr:
          'يسهل الحديث عن كرامة الإنسان في الخطب العامة، لكن المحكّ الحقيقي لها يظهر في الأماكن الصغيرة: كيف نعامل من نختلف معه، وكيف نحفظ سرّ مريض أو طالب، وهل نمنع التشهير حين ينشط الغضب على شبكات التواصل؟ الكرامة في الفكر الإسلامي ليست شعارًا بلا حماية، بل إطار عملي يُلزم الأفراد والمؤسسات بصيانة الإنسان من الإهانة والانتهاك.',
        bodyEn:
          'It is easy to celebrate human dignity in speeches; the real test appears in quiet corners—how we treat those who disagree with us, whether we guard a patient’s secret, and whether we refuse public shaming during moments of online anger. Dignity only holds when translated into concrete protections.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'foundation',
        headingAr: 'المقاصد الكلية وحرمة الحقوق الأساسية',
        headingEn: 'Universal Objectives Protecting Life, Mind & Honor',
        epistemicTag: 'T',
        bodyAr:
          'يتصل نص التكريم العام في سورة الإسراء مباشرةً بالبناء المقاصدي الذي حرّره الإمام الشاطبي في «الموافقات»: حفظ الدين، والنفس، والعقل، والنسل، والمال. وحين تُترجم هذه الكليات الخمس إلى واقع نفسي واجتماعي، تظهر على هيئة حقوق راسخة لا تُعطى مِنّةً ولا تُسحب بمزاج الأغلبية: الأمان الجسدي والمعنوي من العنف، وحرمة العرض والخصوصية، ورفض الوصم والتشهير، وضمان سبل التعلّم والعلاج والرعاية للضعفاء.',
        bodyEn:
          'Universal dignity in Surah al-Isra anchors the five core objectives elaborated by al-Shatibi in al-Muwafaqat: safeguarding faith, life, intellect, family lineage, and property. Translated into lived reality, they become firm protections—safety from harm, privacy, freedom from shaming, and access to learning and care.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'mercy',
        headingAr: 'السرية وعدم الإيذاء في الصحة النفسية والفضاء الرقمي',
        headingEn: 'Confidentiality & Non-Harm in Care and Digital Life',
        epistemicTag: 'I',
        bodyAr:
          'تتلاقى القيم الإسلامية في الرحمة والستر وحفظ الأمانة مع أخلاقيات الرعاية الطبية المعاصرة وإرشادات السلامة العالمية في الصحة النفسية: فالمريض النفسي، والطفل، والمرأة، والمسنّ، وذوو الإعاقة لا ينقص قدرهم شيئًا بسبب هشاشتهم أو حاجتهم للعون. ويُعدّ إفشاء الأسرار العلاجية أو تصوير معاناة المتألمين أو تحويل التشخيص الطبي إلى تهمة أخلاقية اعتداءً صريحًا على الكرامة الإنسانية لا يبرّره فضول ولا حجة الوعظ.',
        bodyEn:
          'Islamic ethics of mercy, confidentiality, and trust converge with global healthcare standards and safe-messaging guidance: illness, age, disability, or vulnerability never diminish human worth. Exposing private suffering, breaching clinical confidentiality, or weaponizing diagnoses as moral verdicts directly violates dignity.',
        citationIds: ['REF-P-002', 'REF-E-002', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل تشمل الكرامة حماية خصوصية الإنسان في العالم الرقمي؟',
        a: 'نعم بقوة مضاعفة؛ إذ يتيح العالم الرقمي سرعة الانتشار وبقاء الأثر، مما يجعل التثبت والستر والامتناع عن التشهير واجبًا أخلاقيًا أشد.',
      },
      {
        q: 'هل يسقط حق الإنسان في الاحترام إذا أخطأ أو اختلف معنا؟',
        a: 'يجوز نقد الفكرة أو محاسبة السلوك المضر بعدل وإنصاف، لكن لا يجوز سحق كرامة الشخص أو التشهير بخصوصياته.',
      },
    ],
    faqsEn: [
      {
        q: 'Does dignity protect digital privacy?',
        a: 'Yes—even more urgently, given the speed and permanence of online sharing, making verification, discretion, and restraint from shaming essential duties.',
      },
      {
        q: 'Does someone forfeit basic respect when they err or disagree?',
        a: 'Ideas can be examined and harmful actions addressed justly, without crushing the person’s dignity or exposing private life.',
      },
    ],
    misconceptionsAr: [
      'إفشاء أسرار المتألمين أو نشر قصصهم الحساسة بدعوى «العبرة والموعظة».',
      'ربط حقوق الإنسان الأساسية بدرجة تقواه أو موافقته على رأي الأغلبية.',
      'التهاون في الإساءة اللفظية أو السخرية الرقمية كأنها بلا أثر نفسي.',
    ],
    misconceptionsEn: [
      'Exposing private suffering online under the pretext of teaching lessons.',
      'Making basic human rights contingent on social conformity or status.',
      'Dismissing verbal humiliation or online mockery as harmless.',
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-002', 'REF-E-002', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A03': {
    articleId: 'M01.B02.C02.S01.A03',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-004', 'WRK-011'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة حول معنى الاستخلاف وعمارة الأرض بلا طغيان أو إهدار.',
    editorialNoteEn: 'Phase 9 finalization deepening on stewardship and constructive work without exploitation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة شرعية وبيئية بشرية'],
    openVerificationItemsEn: ['Human Sharia and environmental ethics review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'حين يضيق معنى الوجود إلى مجرد البقاء',
        headingEn: 'When Existence Shrinks to Mere Survival',
        epistemicTag: 'I',
        bodyAr:
          'من أشد أسباب الفراغ النفسي في المدن الحديثة أن يتحول العمل اليومي إلى تكرار آلي يهدف فقط لدفع الفواتير أو ملاحقة الوجاهة. يستعيد مفهوم الاستخلاف للعمل والإتقان والرعاية معناها الواسع: أن الإنسان لم يُوضع في الأرض عبثًا ولا لتدميرها، بل ليترك فيها أثرًا صالحًا وعادلًا في محيطه.',
        bodyEn:
          'A quiet driver of modern alienation is work reduced to mechanical survival or status chasing. Stewardship restores deeper purpose to daily craft and care: human life is placed on earth neither by accident nor to dominate recklessly, but to leave behind honest, beneficial work.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'الاستخلاف أمانة بناء لا رخصة استغلال',
        headingEn: 'Stewardship as Building Trust, Not Domination',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم منذ أول مشهد لخلق الإنسان بين التكليف بالاستخلاف: ﴿إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً﴾ (سورة البقرة: 30)، وبين التحذير الصريح من الطغيان والإفساد: ﴿وَلَا تَبْغِ الْفَسَادَ فِي الْأَرْضِ ۖ إِنَّ اللَّهَ لَا يُحِبُّ الْمُفْسِدِينَ﴾ (سورة القصص: 77). ويؤكد المفسرون وأهل اللغة، ومنهم ابن كثير والراغب الأصفهاني، أن الإعمار الحقيقي يتجاوز المباني والطرق ليشمل إصلاح النفس، وعدل المؤسسات، وصيانة الموارد والبيئة، وتيسير الحياة للناس دون إهدار أو استنزاف.',
        bodyEn:
          'Stewardship (Surah al-Baqarah, 2:30) is paired inseparably with prohibiting corruption upon the earth (Surah al-Qasas, 28:77). Classical exegetes and lexicographers stress that cultivation encompasses not merely buildings and roads, but inner integrity, just institutions, sustainable resources, and life-giving service.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'mercy_zuhd',
        headingAr: 'الزهد والرحمة بوصفهما ضابطًا للإعمار',
        headingEn: 'Zuhd & Mercy Governing Earthly Construction',
        epistemicTag: 'I',
        bodyAr:
          'عندما يفقد البناء ضابطه الأخلاقي يتحول إلى جشع واستهلاك مدمر للمناخ وكرامة العاملين. هنا يؤدي الزهد دورًا حاسمًا لا يعني الكسل أو الانسحاب من الدنيا، بل يعلّم صاحبه الكفاية والشكر وإتقان العمل دون عبودية التكاثر. وتمتد الرحمة بدورها لتشمل الإنسان والحيوان والبيئة، فتُضفي على المهنة والتربية والعناية بالبيت معنى عباديًا هادئًا يحمي القلب من الاغتراب.',
        bodyEn:
          'Without ethical restraint, construction easily hardens into greed that exhausts ecosystems and workers alike. Zuhd protects vocation—not through withdrawal or laziness, but by pairing mastery with gratitude and sufficiency—while mercy extends care to people, animals, and living landscapes.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل ينسجم الإتقان في العمل الدنيوي وبناء المؤسسات مع الزهد؟',
        a: 'نعم تمامًا؛ فالزهد محله القلب من جهة عدم تعلقه الجشع بالدنيا، أما اليد فمأمورة بالإتقان والعمل النافع وبذل الخير للناس.',
      },
      {
        q: 'هل تشمل عمارة الأرض الأعمال الهادئة داخل الأسرة؟',
        a: 'بكل يقين؛ رعاية الأطفال وتعليمهم وبرّ الوالدين وإشاعة السكينة في البيت من أعظم صور الاستخلاف وأدومها أثرًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Is professional excellence compatible with zuhd?',
        a: 'Yes. Zuhd governs restless attachment inside the heart while encouraging mastery, integrity, and useful work.',
      },
      {
        q: 'Does stewardship include quiet caregiving inside the home?',
        a: 'Deeply so. Raising children with mercy, honoring elders, and cultivating a calm home rank among its most enduring forms.',
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن الاستخلاف يبرّر الاستهلاك المفرط وتخريب البيئة باسم «تسخير الطبيعة».',
      'ربط التقوى بالانسحاب السلبي من الإنتاج والعمل العام.',
      'حصر الإعمار في المشروعات المادية الضخمة وتبخيس أثر التربية والرعاية اليومية.',
    ],
    misconceptionsEn: [
      'Claiming stewardship justifies environmental destruction.',
      'Equating piety with passive withdrawal from productive work.',
      'Reducing cultivation to grand infrastructure while overlooking daily caregiving.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-Q-002', 'REF-T-010', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A04': {
    articleId: 'M01.B02.C02.S01.A04',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-029'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة حول معنى الفلاح والسعادة بين الزهد والعمل.',
    editorialNoteEn: 'Phase 9 finalization deepening examining falah and well-being between zuhd and purposeful work.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Human Sharia and psychology review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'السعادة التي لا تختفي بانطفاء الأضواء',
        headingEn: 'A Serenity That Survives When Applause Fades',
        epistemicTag: 'I',
        bodyAr:
          'يتكاثر الحديث اليوم عن السعادة في قالب صاخب يربطها بالرحلات الفاخرة والإنجازات الاستعراضية ورضا المتابعين، غير أن كثيرين يكتشفون بعد بلوغ تلك الأهداف أن الطمأنينة ما زالت بعيدة. السبب أن المتعة العابرة تمنح نشوة مؤقتة ثم يرتفع سقف التوقع من جديد، بينما يحتاج القلب إلى معنى أرسخ يظل ثابتًا في أيام الهدوء وأيام التعب معًا.',
        bodyEn:
          'Modern culture often sells happiness in a loud register—luxury, display, and constant applause—yet many discover that reaching those markers leaves quiet peace untouched. Fleeting pleasure raises the bar endlessly, whereas the heart hungers for something steady enough to hold through both calm and weary seasons.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'دلالة الفلاح في القرآن واللغة',
        headingEn: 'The Root Meaning of Falah',
        epistemicTag: 'Q',
        bodyAr:
          'لا يستخدم القرآن لغة الوفرة المادية مقياسًا وحيدًا للنجاح، بل يستعمل لفظ «الفلاح» ويربطه مباشرةً بتزكية النفس واستقامتها: ﴿قَدْ أَفْلَحَ مَن تَزَكَّىٰ﴾ (سورة الأعلى: 14)، و﴿قَدْ أَفْلَحَ مَن زَكَّاهَا﴾ (سورة الشمس: 9). ويوضح الراغب الأصفهاني في «المفردات» أن أصل الفلاح في اللغة يدلّ على الشق والزرع والظفر بالخير الباقي الذي يؤتي ثمرةً مستمرة. فالمفلح هو من ينمو داخله صدقًا ورحمةً وتوازنًا، لا من يبدو ناجحًا من الخارج بينما يتآكل قلبه بالقلق والحسد.',
        bodyEn:
          'Rather than measuring success solely by accumulation, the Quran anchors falah in inner purification and integrity (Surah al-A’la, 87:14; Surah al-Shams, 91:9). Lexicographer al-Raghib al-Asfahani notes that the root evokes breaking ground and cultivating lasting fruit—growth of honesty, mercy, and steadiness rather than brittle outward show.',
        citationIds: ['REF-Q-001', 'REF-T-010'],
      },
      {
        key: 'balance',
        headingAr: 'السكينة الهادئة مقابل استنزاف المقارنات',
        headingEn: 'Calm Well-Being vs. Exhausting Comparison',
        epistemicTag: 'P',
        bodyAr:
          'عند التأمل في أدبيات علم النفس حول الدافعية وتحقيق الذات، ومقارنتها بمنازل الرضا والطمأنينة في «مدارج السالكين» لابن القيم، يظهر قاسم واضح: الرفاهية النفسية القابلة للدوام تقوم على المعنى، والعلاقات الصادقة، والشعور بالكفاءة والخدمة، والرضا بحدود الطاقة البشرية. وهنا يجتمع الزهد والعمل في صورة واحدة متصالحة: إتقان في المهنة وجودة في المعيشة، مع خفة في القلب تحفظه من عبودية المقارنة والاستعراض.',
        bodyEn:
          'Reading motivation research alongside Ibn al-Qayyim’s reflections on contentment in Madarij al-Salikin reveals clear shared ground: enduring well-being grows from meaning, honest relationships, purposeful contribution, and acceptance of human limits. Zuhd unites skilled work with inner lightness, freeing the heart from exhausting comparison.',
        citationIds: ['REF-T-008', 'REF-P-015', 'REF-S-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعني الزهد كراهية الغنى أو رفض النجاح المهني؟',
        a: 'لا؛ الغنى الحلال المصحوب بالإتقان والإنفاق والتواضع والعدل نعمة طيبة، ما بقي المال في اليد وسيلةً للنفع لا سيدًا في القلب.',
      },
      {
        q: 'كيف أتعافى من مقارنة نفسي بحياة الآخرين؟',
        a: 'بتقليل التعرّض للمحتوى الاستعراضي، والتركيز على مسؤوليات يومك الحقيقية، وحمد النعم الصغيرة الحاضرة، وتذكّر أن ما يُعرض ليس كامل الحكاية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does zuhd reject wealth or career success?',
        a: 'No. Lawful wealth paired with mastery, generosity, and humility is a blessing so long as it serves the heart rather than ruling it.',
      },
      {
        q: 'How can one step away from exhausting social comparison?',
        a: 'Limit exposure to curated display feeds, anchor attention on today’s honest duties, practice quiet gratitude, and remember appearances never hold the full story.',
      },
    ],
    misconceptionsAr: [
      'الخلط بين السعادة العميقة وبين النشوة اللحظية أو الإعجاب الرقمي.',
      'تصوير الكسل أو إهمال الكسب الحلال على أنه زهد وورع.',
      'افتراض أن النجاح الخارجي وحده يشفي القلق أو فراغ المعنى.',
    ],
    misconceptionsEn: [
      'Confusing lasting serenity with fleeting excitement or online applause.',
      'Disguising laziness or neglect of lawful work as zuhd.',
      'Assuming outward success automatically resolves anxiety or emptiness.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-T-010', 'REF-P-015', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A05': {
    articleId: 'M01.B02.C02.S01.A05',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-017', 'WRK-026', 'WRK-027', 'WRK-031', 'WRK-032'],
    editorialNoteAr: 'تعميق تحريري ضمن استكمال المرحلة التاسعة حول تفاعل الفطرة مع البيئة والتربية والخبرة.',
    editorialNoteEn: 'Phase 9 finalization deepening on fitrah interacting with environment, upbringing, and experience.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة التربوية والنفسية والشرعية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة تربوية ونفسية بشرية'],
    openVerificationItemsEn: ['Human educational and psychological review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'كيف تشكّلنا البيوت والمجتمعات دون أن تلغينا؟',
        headingEn: 'How Homes and Cultures Shape Us Without Erasing Us',
        epistemicTag: 'I',
        bodyAr:
          'لا ينشأ الإنسان في فراغ، بل يتنفس منذ طفولته لغة أهله، ونبرة الغضب والرحمة داخل بيته، وما يكافئه المجتمع وما يعاقبه عليه. وإدراك هذا الأثر يمنحنا عينًا أكثر رحمة عند قراءة تعثرات الآخرين وتعقيدات أنفسنا؛ غير أنه لا ينبغي أن يتحوّل إلى حكم نهائي يمنع الإنسان من المراجعة والتجديد بعد أن يبلغ سن الوعي.',
        bodyEn:
          'No one grows up in a vacuum. From earliest childhood we absorb family language, emotional tone, and what our surroundings reward or shame. Recognizing that influence fosters gentler judgment toward ourselves and others—without turning upbringing into a lifelong sentence that blocks later renewal.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'heritage',
        headingAr: 'تفاعل الفطرة والتربية في السنة والتراث',
        headingEn: 'Fitrah and Upbringing in Sunnah & Classical Thought',
        epistemicTag: 'T',
        bodyAr:
          'يرسم حديث الفطرة المشهور (صحيح البخاري، رقم 1358) صورة دقيقة لاجتماع الاستعداد الخَلْقي الأصلي مع التوجيه الأسري والبيئي المبكر. وقد فصّل ابن مسكويه في «تهذيب الأخلاق» أثر العادة والقدوة والمجالسة في ترسيخ الفضائل أو إضعافها. كما نبّه ابن خلدون في «المقدمة» إلى ملاحظة نفسية وتربوية بالغة الدقة: أن القسوة والشدة المفرطة في التعليم والتأديب تكسر همة المتعلّم وتدفعه إلى الخوف والكذب والتصنّع، وتُضعف فيه الصراحة والمروءة. فرحمة المربي ليست تساهلًا أعمى، بل حماية لشجاعة الطفل الأخلاقية.',
        bodyEn:
          'The well-known narration on fitrah (Sahih al-Bukhari, #1358) pairs innate readiness directly with early family influence. Ibn Miskawayh highlighted habit, example, and companionship in shaping character, while Ibn Khaldun observed in al-Muqaddimah that harsh discipline breeds fear, deceit, and timidity—eroding moral courage. Gentle pedagogy is not weakness; it protects honesty and dignity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-014'],
      },
      {
        key: 'modern',
        headingAr: 'ما تضيفه أبحاث النمو والتعلّم الاجتماعي',
        headingEn: 'Insights from Developmental & Social Learning Science',
        epistemicTag: 'P',
        bodyAr:
          'وسّع علم نفس النمو فهمنا لهذه العملية عبر محاور متكاملة: فأوضح جان بياجيه تدرج القدرات الذهنية عبر مراحل الطفولة، وأبرز ليف فيغوتسكي دور اللغة والسياق الثقافي والحوار في بناء التفكير، وبيّن ألبرت باندورا قوة التعلّم بالملاحظة والقدوة الصامتة، وركّز جون بولبي على أثر الأمان العاطفي المبكر في بناء الثقة وتنظيم المشاعر. وتجمع موسوعة الزاهد هذه الروافد تحت قاعدة إنصاف واضحة: للبيئة والأسرة والإعلام أثر بالغ يجب تحمّل مسؤوليته، لكن باب الشفاء وإعادة بناء العادات يبقى مفتوحًا للإنسان متى وجد الوعي والدعم والرفقة الصالحة.',
        bodyEn:
          'Developmental research adds vital clarity: Piaget mapped evolving cognitive stages, Vygotsky illuminated language and cultural scaffolding, Bandura traced observational learning through lived example, and Bowlby established how secure attachment fosters emotional regulation. Zahed holds a steady balance: family, school, and media bear deep responsibility, yet the door to healing, unlearning, and growth remains open across adulthood.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-017', 'REF-E-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعني أثر البيئة أن الإنسان ضحية مطلقة لتربيته؟',
        a: 'لا؛ تفيد معرفة الجذور في الرحمة وفهم أنماط الاستجابة المبكرة، وتبقى فرص الإصلاح وإعادة بناء العادات مفتوحة عبر مراحل العمر بالوعي والدعم.',
      },
      {
        q: 'ما أقوى وسيلة تربوية تؤثر في الطفل بعد الأمان العاطفي؟',
        a: 'القدوة الهادئة الصادقة؛ إذ يتعلّم الطفل من سلوك الكبار في لحظات الغضب والخطأ أكثر بكثير مما يتعلّمه من النصائح المتكررة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does environmental influence make people helpless victims?',
        a: 'No. Understanding roots fosters mercy while leaving genuine room for intentional growth and repair across adulthood.',
      },
      {
        q: 'After emotional safety, what most shapes a child’s character?',
        a: 'Quiet, consistent example—children absorb how adults handle anger, mistakes, and honesty far more deeply than repeated lectures.',
      },
    ],
    misconceptionsAr: [
      'الاعتماد الحصري على الوراثة أو الحظ وتجاهل مسؤولية الأسرة والمدرسة والإعلام.',
      'الجزم بأن كل من مر بطفولة صعبة لن يستطيع بناء حياة نفسية صحية.',
      'الاعتقاد بأن النصيحة اللفظية تغني عن القدوة اليومية وبيئة الأمان.',
    ],
    misconceptionsEn: [
      'Blaming genetics alone while ignoring family, school, and media environments.',
      'Assuming a painful childhood permanently blocks psychological resilience.',
      'Expecting verbal advice to replace safe emotional environment and daily example.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-P-013', 'REF-P-014', 'REF-P-017', 'REF-E-001', 'REF-I-001'],
  },
};
