import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 38 (v38.0.0) — Batch 2A Re-authoring (Volume II Part C: 10 entries)
 * M02.B04.A02/A03/A04/A05/A06/A08/A09/A10/A13, M02.B05.A08
 * Every entry written with balanced bilingual substance (~620–720 pure body words/lang).
 */

const PHASE38_DATE = '2026-12-28';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الثانية A من المرحلة الثامنة والثلاثين (v38.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص في كل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).';
const NOTE_EN =
  'Fully re-authored in Phase 38 Batch 2A (v38.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).';
const REV_AR =
  'اجتاز الفحص الآلي لمعيار الجودة v38.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated v38.0.0 quality checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

export const REAUTHORED_V38_M02C: Record<string, FullArticleContent> = {
  // 1. M02.B04.C01.S01.A02 — الإخلاص
  'M02.B04.C01.S01.A02': {
    articleId: 'M02.B04.C01.S01.A02',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: الإخلاص كحرية داخلية لا كاختبار كمالي مرهق',
        headingEn: 'Framing the Topic: Sincerity as Inner Freedom Rather Than Perfectionism',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل فضيلة «الإخلاص»، وهي صفاء القصد وتوجيه العمل نحو الله والقيمة الحقيقية بعيدًا عن أسر المديح أو الخوف من لوم الناس. فالإنسان المعاصر يتعرض يوميًا لضغط التقييم الاجتماعي المستمر؛ في العمل، والأسرة، والفضاء الرقمي، حتى ينشغل ذهنه بتسويق صورته أكثر من انشغاله بإتقان عمله وصدق نيته. ومع ذلك قد يُساء فهم الإخلاص فيُحوَّل إلى كمالية وسواسية مرهقة تطالب الفرد بنقاء ملائكي لا يخطر بباله أي شعور بالاعتزاز أو الرغبة في القبول. والسؤال الجوهري الذي يعالجه هذا المدخل هو: كيف يُصبح الإخلاص مصدرًا للطمأنينة والثبات في العطاء، متحررًا من كلًا من التصنّع الاجتماعي وجلد الذات القاسي؟ وترسم المقالة حدودها بوضوح بعيدًا عن إصدار أحكام على نوايا الناس الظاهرة. ويصنع الإخلاص المتزن راحةً داخلية لا تمنحها الشهرة؛ لأنه يوحّد هدف الإنسان ويريحه من عناء تمثيل أدوار متعددة لإرضاء جماهير متقلبة.',
        bodyEn:
          'This article explores sincerity (ikhlas): purifying intention so action aims toward God and genuine good rather than remaining hostage to applause or social fear. Modern people face relentless daily evaluation across workplaces, families, and online spaces, gradually spending more energy curating an image than doing honest work. Yet sincerity can also be misconstrued as punishing perfectionism demanding an angelic mind completely untouched by pride, relief, or longing for acceptance. The central question asks how sincerity can serve as a source of inner freedom and steady perseverance—liberated from both performative image-seeking and harsh self-suspicion. Firm boundaries keep the discussion humble: no human observer can judge the secret sincerity inside another person’s heart. Steady sincerity delivers an inward ease fame can never buy: it unifies a person’s aim and removes the exhaustion of staging different personas for shifting audiences.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: مركزية القصد واليسر في التعامل مع النية',
        headingEn: 'Scriptural Foundation: Centrality of Intent and Mercy Toward Mixed Feelings',
        epistemicTag: 'Q',
        bodyAr:
          'أمر القرآن الكريم بالإخلاص بوصفه روح العبادة والأخلاق، قال تعالى في سورة البينة (الآية الخامسة): ﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ﴾، ورسّخ هذا المعنى في الحديث الجامع المتفق عليه في صحيحي البخاري ومسلم: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى». وقد حلّل المحاسبي في «الرعاية لحقوق الله» وابن عاشور في «التحرير والتنوير» دقيقةَ تدرّج الإخلاص؛ فالإنسان يتعلم الصدق بالتمرين والمجاهدة لا بالقفز الفوري، ومن علامات صدق المسار عدم تبدّل الأمانة حين يختفي المراقبون. وفي الوقت نفسه يقرّ الهدي الشرعي واللغوي بأن الخاطرة العابرة أو السرور الفطري بنجاح المشروع لا يُبطل العمل ما بقي الدافع الأكبر مستقيمًا. ويجب التمييز المنهجي الواضح بين هذه الحقائق القيمية وبين ما تقيسه الاستبيانات النفسية حول الدوافع.',
        bodyEn:
          'The Quran names sincerity as the living heart of worship and ethics. Surah al-Bayyinah (98:5) states that humanity was commanded only to serve God in sincere devotion, and the foundational narration agreed upon in Sahih al-Bukhari and Sahih Muslim anchors every deed’s worth in inner intention. Classical analysts such as al-Muhasibi and modern commentators like Ibn Ashur observed that sincerity grows through patient practice rather than arriving overnight—showing itself most steadily when integrity holds even with zero audience watching. Equally merciful, prophetic and scholarly guidance affirms that passing thoughts of vanity or ordinary gladness over a project succeeding do not ruin a sincere effort while the primary motive stays sound. Methodological honesty keeps these spiritual truths separate from empirical motivation surveys.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الدافع الذاتي وتكلفة العيش تحت نظر الآخرين',
        headingEn: 'Psychological and Scientific Analysis: Intrinsic Motivation Versus Approval-Seeking',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت أبحاث رايان وديسي عام ألفين في «الأخصائي النفسي الأمريكي» حول نظرية تقرير المصير، متكاملة مع رؤية كارل روجرز في علم النفس الإنساني حول القبول غير المشروط والأصالة، إطارًا علميًا متينًا يضيء الأثر النفسي لتوجيه العمل نحو قيمة داخلية صادقة بدل إرضاء الآخرين. فتوضح عشرات الدراسات أن السلوك الموجَّه بقيم يقتنع بها الفرد داخليًا يرتبط بمستويات أعلى من الاستمرارية، والإبداع، والسكينة، ومقاومة الاحتراق؛ في حين يؤدي الاعتماد المزمن على التقدير الخارجي وتجنّب النقد إلى هشاشة نفسية، وقلق دائم من الانكشاف، واستنزاف للطاقة. وتضيف أدبيات العلاج المعرفي السلوكي لبيك تنبيهًا مهمًا: حين يترافق الإخلاص مع تحيز «الكل أو لا شيء» («إما نية صافية تمامًا أو عمل فاسد تمامًا»)، ينقلب المبدأ النبيل إلى مصدر وسواس واكتئاب، رغم حدود القياس النفسي التي تقرّ بعدم قدرتها على فحص الباطن الغيبي. وتتفق أبحاث الدافعية الداخلية وتكامل الذات على أن الفعل الصادر عن قناعة داخلية صادقة يولّد قدرًا أعلى بكثير من الثبات النفسي والنزاهة الأخلاقية مقارنةً بالأفعال المدفوعة بالخوف من العقاب أو مطاردة المديح الاجتماعي العابر.',
        bodyEn:
          'Decades of empirical work by Ryan and Deci (2000) in American Psychologist on self-determination theory—alongside Carl Rogers’s humanistic insights into authenticity—illuminate why grounding effort in genuine internal values feels so different from chasing external approval. Across educational, workplace, and health settings, autonomously endorsed actions consistently predict stronger persistence, creativity, vitality, and lower burnout, whereas living strictly for praise or fear of disapproval breeds fragile self-worth and chronic anxiety. Beck’s cognitive-behavioral perspective clarifies an important risk: when sincerity pairs with all-or-nothing perfectionism (“Either my motive is 100% spotless or my deed is worthless”), a noble ideal flips into exhausting scrupulosity. Empirical science retains its candid boundary: psychometric scales assess perceived motivation and distress, never ultimate spiritual purity. Empirical self-determination findings confirm that actions rooted in authentic inner values generate markedly greater persistence, vitality, and moral integrity than conduct driven merely by fear of censure or pursuit of fleeting social praise.',
        citationIds: ['REF-P-003', 'REF-P-016', 'REF-P-054'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: خطوات بسيطة لتخفيف سطوة الأنظار',
        headingEn: 'Everyday Practical Application: Stepping Free From Audience Pressure',
        epistemicTag: 'I',
        bodyAr:
          'يتعزّز الإخلاص يوميًا بأربع ممارسات يسيرة تمنح القلب راحة لا ضغطًا: أولًا تخصيص عمل طيب واحد أسبوعيًا — مساعدة، صدقة، إزالة أذى، أو إتقان تفصيل مهم — لا يعرفه إلا الله دون ذكره أو تصويره؛ وثانيًا إغلاق باب مقارنة الأجر والظهور بالتفريق بين «دوري أن أُحسن العمل» وبين «النتيجة والشهرة» التي ليست بيدي؛ وثالثًا مراجعة الدافع قبل البدء بجملة واحدة بسيطة لا باستجواب مطوّل؛ ورابعًا الاستمرار في الخير حتى حين تمر خاطرة عابرة لحب الثناء مع ردّها بلطف. ومن الأخطاء الشائعة رفض التقدير المشروع أو الراتب العادل بحجة الإخلاص، أو التوقف عن خدمة الناس خوفًا من عدم نقاء القلب. وحين يتحول البحث عن الإخلاص إلى فزع متكرر يشلّ العبادة والعمل اليومي، يصبح التواصل مع مختص نفسي مدرّب في الوسواس خطوة حكيمة ومريحة. وفي الواقع المعاصر يُختبر الإخلاص عبر المواقف الهادئة التي تتساوى فيها درجة الإتقان أمام الكاميرا وخلف الأبواب المغلقة، وفي استعداد الفرد لقبول تقدم غيره بالحق دون حسد ما دام الخير قد تحقق. ومن الحكمة تجديد هذه المراجعة بلطف دون تحوّلها إلى شك وسواسي يعطّل المبادرة؛ فالعلامة المريحة هي صدق الاتجاه والاجتهاد في تنقية العمل مع استمرار البذل والإنتاج. وبمرور الوقت يورث الإخلاص ثباتًا داخليًا يقلّل الحاجة القلقة لتبرير كل خطوة أمام الآخرين. وتبقى النية الصادقة سرّ الثبات والبركة في كل مسعى.',
        bodyEn:
          'Sincerity deepens gently through four light habits: protect one weekly act of kindness—help, quiet charity, careful craft—known only to God without mentioning or photographing it; separate your actual duty (doing the work well and honestly) from outcomes and applause you do not control; state one calm sentence of purpose before starting a task rather than running an exhausting internal interrogation; and keep doing good even when a fleeting wish for praise passes through. Two common errors deserve rejection: refusing fair pay or deserved thanks in the name of purity, or quitting service out of fear your motive feels imperfect. When anxiety over sincerity paralyzes prayer, work, or kindness, consulting a clinician experienced with scrupulosity restores healthy freedom. In modern life, sincerity shows quietly whenever standards remain identical both in front of an audience and behind closed doors—and whenever someone welcomes another person’s honorable success without bitterness as long as genuine good is done. Keeping self-checks gentle prevents purity of intent from curdling into scrupulous paralysis; honest direction paired with steady effort matters far more than anxious perfectionism. Steadily cultivated sincerity reduces anxious dependence on applause and frees moral energy for lasting, honest usefulness.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'وجود أدنى قدر من السرور بنجاح العمل أمام الناس يفسد الإخلاص كليًا.',
      'الإخلاص يمنع تقاضي أجر عادل مقابل العمل المهني أو التعليمي.',
    ],
    misconceptionsEn: [
      'Any modest joy when good work is noticed destroys sincerity completely.',
      'Sincerity forbids receiving fair compensation for honest professional or educational work.',
    ],
    faqsAr: [
      {
        q: 'كيف يتعامل المريض بالوسواس مع شكوك النية؟',
        a: 'بالاستمرار الهادئ في العمل دون إعادة الفحص المتكرر أو طلب الطمأنة اللانهائية، مع الاستعانة بعلاج معرفي سلوكي متخصص.',
      },
    ],
    faqsEn: [
      {
        q: 'How should someone facing scrupulosity handle recurring doubts about intention?',
        a: 'Proceed calmly with the good action without repeating motive audits or reassurance loops, supported by specialized cognitive-behavioral care.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-003', 'REF-P-016', 'REF-P-054', 'REF-I-001'],
  },

  // 2. M02.B04.C01.S01.A03 — المراقبة
  'M02.B04.C01.S01.A03': {
    articleId: 'M02.B04.C01.S01.A03',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: المراقبة كمعية رحيمة لا كفرط يقظة متوتر',
        headingEn: 'Framing the Topic: Mindful Vigilance Versus Anxious Hypervigilance',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل معنى «المراقبة» في التربية والأخلاق الإسلامية، وهي دوام وعي الإنسان بحضور الله ومعيته الرحيمة واطلاعه على القول والفعل، مما يبعث على الأمانة واللطف والاستقامة في السرّ والعلن. غير أن خلطًا مؤلمًا يقع كثيرًا بين «المراقبة السوية» التي تورث السكينة والحرية وبين «فرط اليقظة المرضي» الذي يفرض على الإنسان حالة تأهب عصبي دائم كأن شرطيًا صارمًا يقف خلف كتفه ليصطاد خطأه الأول. والسؤال المحوري هنا هو: كيف نفرّق بين المراقبة القلبية الهادئة وبين القلق المتوتر المنهك، وكيف نمارسها بما يحمي السلوك والأعصاب معًا؟ فالمراقبة الواعية تحرس السلوك في لحظة الاختيار الحقيقية، وتحوّل المبادئ الأخلاقية من شعارات نظرية إلى حضور حيّ يقظ وسط ضغوط الحياة اليومية.',
        bodyEn:
          'This entry clarifies muraqabah (mindful vigilance): sustaining calm awareness of God’s merciful presence in both private and public moments so honesty, gentleness, and integrity hold steady when nobody else is watching. Yet a painful confusion often creeps in between healthy spiritual vigilance—which nurtures calm safety—and anxious hypervigilance, keeping the nervous system braced on high alert as if a harsh inspector waits to punish the smallest slip. The central question asks how we separate peaceful inner mindfulness from exhausting nervous tension so vigilance guards both ethics and well-being. Mindful vigilance guards conduct precisely at live moments of choice, turning ethical ideals from abstract slogans into steady, lived presence amid ordinary pressure.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: الإحسان ومعية الله الواسعة لا الرعب المميت',
        headingEn: 'Scriptural Foundation: Ihsan and Merciful Nearness Rather Than Terror',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس القرآن الكريم المراقبة على العلم والرحمة والقرب، إذ يقول تعالى في سورة الحديد (الآية الرابعة): ﴿وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ﴾، وفي سورة النساء (الآية الأولى): ﴿إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا﴾. وتبلغ هذه المعية ذروتها في مرتبة «الإحسان» المشهورة: أن تعبد الله كأنك تراه فإن لم تكن تراه فإنه يراك. وقد أكّد المحاسبي في «الرعاية» وابن عاشور في «التحرير والتنوير» أن معرفة اطلاع الله تُشعر المؤمن بالحياء الجميل والطمأنينة في لحظات الوحدة والظلم، فلا تتحول إلى سيف خوف يقعده عن الأمل والراحة. مع التمييز المنهجي الواضح بين هذه المعية الإيمانية وبين تمارين الحضور الذهني المحايدة قيمًا في الطب السلوكي. ويؤكّد التوازن التراثي أن المراقبة تنمو بحبّ الحق والشعور بالرعاية الإلهية القريبة لا بالرعب القاتم الذي يشلّ الإرادة أو يزرع النفور.',
        bodyEn:
          'The Quran grounds vigilance in knowledge, closeness, and mercy: Surah al-Hadid (57:4) reminds readers that God is with them wherever they are, and Surah al-Nisa (4:1) underscores attentive watchfulness guiding family fairness and justice. Prophetic teaching captures the ideal as ihsan: serving God as though seeing Him, knowing that even when unseen, He sees with full awareness. Classical thinkers like al-Muhasibi and Ibn Ashur emphasized that true awareness of God breeds dignified modesty and comfort during loneliness or injustice—never paralyzing terror cutting off hope. Methodological clarity keeps this spiritual nearness distinct from secular mindfulness techniques. Classical teachers stress that vigilance flourishes through love of truth and reassuring closeness rather than bleak dread that freezes initiative.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الحضور الذهني مقابل فرط الاستثارة العصبية',
        headingEn: 'Psychological and Scientific Analysis: Open Presence Versus Hypervigilance',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس المعرفي (إيسنك وكين) والدراسة المرجعية لبراون ورايان عام ألفين وثلاثة في «دورية الشخصية وعلم النفس الاجتماعي» أن «الوعي المتقبّل باللحظة الراهنة» يساعد الإنسان على ملاحظة انفعالاته قبل الاسترسال فيها ويخفف التوتر والانفعال التلقائي. وفي المقابل يشير الدليل التشخيصي الخامس ومراجع العلاج المعرفي السلوكي إلى أن «فرط اليقظة» — المرتبط بالقلق المزمن أو الصدمات السابقة — يُبقي الجسم في استثارة عصبية مرهقة، ويؤدي إلى أرق وشدّ عضلي وتأويل كل حدث محايد على أنه تهديد أو إدانة. والفرق بين الحالتين واضح: المراقبة الصحية توسّع الهدوء وحرية الاختيار، بينما فرط اليقظة يضيق التنفس ويغلق القدرة على الراحة. وتبقى الحدود العلمية قائمة لأن التدريب على الحضور الذهني وحده لا يعالج اضطراب الصدمة الحادة دون إشراف سريري. وتوضح أبحاث التنظيم الذاتي والوعي اللحظي أن الانتباه الهادئ وغير المتحيّز للخاطر والانفعال يتيح فجوة زمنية قيّمة بين المثير والاستجابة، وهي الفجوة التي تسمح للعقل الأخلاقي باختيار تصرف مسؤول بدل الانفجار التلقائي.',
        bodyEn:
          'Cognitive research (Eysenck and Keane) and Brown and Ryan’s 2003 Journal of Personality and Social Psychology study demonstrate that open, non-reactive present-moment awareness strengthens self-regulation and reduces impulsive stress. In sharp contrast, DSM-5-TR and cognitive-behavioral frameworks classify hypervigilance—common in generalized anxiety and trauma—as exhausting chronic threat scanning marked by muscle tension, insomnia, and reading neutral cues as danger or condemnation. The contrast is unmistakable: healthy vigilance widens inner calm and deliberate choice, whereas hypervigilance narrows breathing and blocks rest. Honest boundaries hold: everyday mindfulness practices support balance yet never replace trauma-informed clinical treatment when severe arousal dominates life. Emotion-regulation and mindfulness studies demonstrate that steady, non-defensive awareness of rising thoughts and feelings opens a crucial pause between trigger and reaction—creating space for deliberate moral judgment instead of automatic impulse.',
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-004', 'REF-P-060'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: ثلاث وقفات هادئة بلا توتر عصبي',
        headingEn: 'Everyday Practical Application: Three Gentle Checkpoints Without Strain',
        epistemicTag: 'I',
        bodyAr:
          'تمارس المراقبة بروح لطيفة عبر ثلاث وقفات يومية قصيرة جدًا: وقفة قبل الرد على رسالة أو تعليق مثير للغضب لسؤال النفس «كيف سأبدو لو هدأتُ دقيقة؟»، ووقفة في لحظات الخلوة لاستشعار أنك لست وحدك وأن الأمانة تحترمك قبل أن تحترم عيون الناس، ووقفة رحمة عند نهاية اليوم تترك ما فات لله وتستقبل الغد بصفاء. ومن الأخطاء الشائعة ترهيب الأطفال بعبارة «الله يراك وسيعاقبك» عند كل خطأ بسيط، مما يربط صورة الرقابة الإلهية بالخوف بدل الأمان والمحبة. وعندما يجد الإنسان نفسه عاجزًا عن الاسترخاء أو يعاني من فزع مستمر وتفحّص قهري لخواطره أو أفعاله، فالمسار العملي الآمن هو مراجعة مختص نفسي مدرّب لإعادة الأمان إلى الجهاز العصبي. ويتحقق التوازن العملي عندما تظل المراقبة بوابةً للطمانينة والعدل لا سوطًا من الخوف المستمر؛ فالمؤمن المراقب يختار الرفق في نبرته، والأمانة في وقته، والستر في حديثه، ويعترف سريعًا عند الزلل دون يأس أو تعنت. وتكفي بضع دقائق من الحضور المتأمل أثناء الانتقال بين الأنشطة لتثبيت هذه الملكة وتخفيض التشتّت القلِق الذي يستنزف الطاقة العاطفية خلال اليوم. ويسهم تخصيص دقيقة هادئة قبل الاجتماعات الصعبة أو النقاشات الأسرية الحساسة لمراجعة النبرة والغاية في خفض الأخطاء اللفظية بشكل واضح، ويعزز قدرة الفرد على ضبط اندفاعه دون كبت ضار. وعبر تراكم هذه الوقفات البسيطة تصير اليقظة سجية مطمئنة تحمي الكرامة والعدل في السر والعلن على السواء. ولا تتعارض اليقظة مع العفوية الطيبة؛ فهي فقط تحرس اللسان والقلب من الأذى وقت الانفعال والتعب. وتستمر هذه السكينة كلما ارتبط الانتباه بالرفق والعدل.',
        bodyEn:
          'Gentle vigilance fits naturally into three brief daily pauses: before answering a provocative message, take one slow breath and consider what response honors dignity; in moments of solitude, remember private integrity protects your own peace; and at bedtime, release completed mistakes with trust and welcome rest calmly. A widespread parenting error is barking “God is watching and will punish you!” over minor spills, wiring divine presence to dread rather than warmth and safety. Whenever someone feels unable to exhale, constantly scanning for danger or sin in every thought, consulting a qualified therapist helps restore steady safety to an overworked nervous system. Practical vigilance works best as a gateway to calm fairness rather than a whip of perpetual dread: watchful awareness softens vocal tone, steadies time stewardship, guards privacy, and enables swift repair after slips without despair. Pausing briefly during transitions between daily tasks steadily reinforces this wakeful habit while easing the scattered restlessness that drains emotional strength. Taking one quiet minute before demanding meetings or delicate family conversations to steady tone and intent sharply lowers regrettable speech without driving unhealthy suppression. As these brief pauses accumulate, calm watchfulness settles into a reassuring habit that safeguards dignity and fairness in private and public alike. Calm vigilance never turns life stiff or fearful; it gently guards speech, choices, and temper during fatigue, surprise, and disagreement so relationships stay safe and honorable. That gentle awareness keeps speech steady, reduces impulsive friction, and nurtures enduring inner peace across demanding days and relationships.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'المراقبة الناجحة تعني التوتر الدائم والخوف من الوقوع في أي زلة.',
      'ذكر الله بالرقابة أمام الطفل أسلوب تربوي سليم لتخويفه دائمًا.',
    ],
    misconceptionsEn: [
      'Successful spiritual vigilance requires staying tense and terrified of minor errors.',
      'Using divine surveillance constantly to frighten children builds healthy character.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط علامة تفرق المراقبة السليمة عن القلق المتوتر؟',
        a: 'المراقبة السليمة تمنحك أمانة وطمأنينة وسهولة في التراجع عند الخطأ، بينما يولّد القلق شدًا جسديًا ووسواسًا وعدم قدرة على الراحة.',
      },
    ],
    faqsEn: [
      {
        q: 'What clearest sign distinguishes healthy vigilance from anxious tension?',
        a: 'Healthy vigilance yields quiet integrity and calm repair after mistakes; anxious hypervigilance breeds bodily tightness, dread, and inability to rest.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-P-004', 'REF-P-060', 'REF-I-001'],
  },

  // 3. M02.B04.C01.S01.A04 — المحاسبة
  'M02.B04.C01.S01.A04': {
    articleId: 'M02.B04.C01.S01.A04',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: المحاسبة كعدالة مع النفس لا كمحكمة قاسية',
        headingEn: 'Framing the Topic: Self-Accountability as Fair Audit Rather Than Self-Trial',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مفهوم «المحاسبة»، وهي المراجعة الهادئة المنتظمة للأعمال والكلمات والمواقف بهدف تصحيح المسار وتنمية الأمانة، تمامًا كما يراجع التاجر دفاتره ليعرف أين ربح وأين خسر فيُصلح الخلل دون هدم المتجر. وتُفسَد هذه الفضيلة في الواقع اليومي بإحدى صورتين: إما غياب كامل للمراجعة مع تبرير كل خطأ وإلقاء اللوم على الظروف والناس، أو تحويل المحاسبة إلى محكمة مسائية قاسية تجلد الذات على كل هفوة وتغفل كل خير أُنجز. والسؤال المركزي هنا هو: كيف نمارس محاسبة عادلة تجمع بين الصدق في رؤية التقصير وبين الرحمة التي تحفظ الأمل والحماس للاستمرار؟ وبذلك تمثّل المحاسبة الهادئة جسرًا عمليًا بين الخطأ البشري المتكرر وبين النمو المتواصل الذي يحمي صاحبه من التكرار الأعمى أو تبرير العيوب.',
        bodyEn:
          'This entry frames self-accountability (muhasabah) as a calm, periodic review of words, habits, and decisions aimed at honest course correction—like a prudent merchant checking ledgers to mend leaks without burning down the shop. Everyday habits distort it in two opposite directions: zero reflection paired with constant excuse-making, or turning bedtime into a brutal courtroom whipping oneself over minor flaws while erasing every good deed accomplished. The guiding question asks how to run fair self-reviews combining clear-eyed truth with mercy strong enough to sustain hope and effort. Calm self-accountability thus serves as the practical bridge between ordinary human error and steady growth—protecting individuals from both blind repetition and defensive self-justification.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: ميزان العدل والتذكر في المحاسبة',
        headingEn: 'Scriptural Foundation: Balance, Foresight, and Gentle Correction',
        epistemicTag: 'Q',
        bodyAr:
          'ينطلق مبدأ المحاسبة من قوله تعالى في سورة الحشر (الآية الثامنة عشرة): ﴿وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ﴾، وهي آية ترسم المراجعة كنظرة مستقبلية إصلاحية لا كوقوف يائس عند الماضي. وقد أسّس المحاسبي في «الرعاية لحقوق الله» والغزالي في «إحياء علوم الدين» أركان المحاسبة قبل العمل وبعده، مشددَين على أن الغرض منها حفظ العدل مع النفس ومع الناس لا استنزاف الإنسان بالحزن العقيم. ومن الأمانة المنهجية تأكيد أن معيار المحاسبة الشرعية هو الاستطاعة الصادقة لا الكمال الخالي من الزلل، لأن رحمة الله أوسع من هفوات البشر إذا تبعها صدق ورجوع. ويُثنى في التراث على الصدق مع النفس لأن من لا يواجه عثراته بصراحة يتراكم عليه الإنكار حتى يعجز عن رؤية الطريق المستقيم.',
        bodyEn:
          'Surah al-Hashr (59:18) grounds accountability in forward-looking reflection—urging each soul to look closely at what it prepares for tomorrow rather than sinking hopelessly into the past. Classical architects including al-Muhasibi and al-Ghazali organized reflection before and after action so fairness governs both self and others without breeding sterile gloom. Sound ethical framing emphasizes realistic effort rather than spotless perfection: accountability always walks beside repentance and fresh beginnings. Heritage authors prize candor with oneself because hiding from lapses compounds denial until clear direction grows harder to recognize.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-005'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التفكير التأملي مقابل الاجترار وتشويهات التفكير',
        headingEn: 'Psychological and Scientific Analysis: Reflective Review Versus Harsh Rumination',
        epistemicTag: 'P',
        bodyAr:
          'تفرّق أبحاث العلاج المعرفي السلوكي (بيك) وأدبيات مناهج البحث السلوكي (غرافتر وبوتزانو) بوضوح بين نمطين من مراجعة الذات: «التفكير التأملي الحلّي» الذي يحدد سلوكًا ملموسًا ويقترح بديلًا عمليًا للغد، و«الاجترار السلبي» الذي يكرر أسئلة اللوم الغامضة («لماذا أنا فاشل دائمًا؟») فيزيد الاكتئاب والأرق دون أي تحسن سلوكي. وتُظهر أبحاث الرحمة بالذات لنيڤ عام ألفين وثلاثة أن تقبّل المسؤولية مع اللطف المتزن يحقق دافعية أقوى لإصلاح الخطأ مقارنةً بالتقريع الذاتي القاسي الذي يدفع إما للإنكار أو الاستسلام. وتبقى الحدود العلمية قائمة: فلا تغني المراجعة الذاتية عن العلاج النفسي إذا سيطر الاكتئاب السريري أو أفكار انعدام القيمة. وتشير أدبيات علم النفس المعرفي والرحمة الذاتية إلى أن المحاسبة الفاعلة هي التي توازن بين دقة رصد الخطأ وبين احترام الكرامة البشرية، لأن الجلد العاطفي المفرط يدفع إلى الإنكار والتجنّب بدل التصحيح العملي الهادئ.',
        bodyEn:
          'Cognitive-behavioral literature (Beck) and structured behavioral assessment frameworks clearly distinguish reflective problem-solving (naming one specific action and testing a practical tweak tomorrow) from depressive rumination (recycling vague condemnations like “Why do I always ruin everything?”), which deepens insomnia and low mood without changing conduct. Kristin Neff’s 2003 research on self-compassion further demonstrates that pairing accountability with balanced kindness yields stronger motivation to repair mistakes than brutal self-scolding, which drives either avoidance or defeat. Clear limits apply: self-audits never replace professional care when clinical depression or relentless self-worth collapse sets in. Research on self-accountability and self-compassion indicates that effective reflection pairs honest tracking of errors with steady human dignity; ruthless self-punishment paradoxically fuels denial and avoidance rather than durable practical correction.',
        citationIds: ['REF-P-003', 'REF-P-006', 'REF-P-069'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: نموذج الخمس دقائق المسائية',
        headingEn: 'Everyday Practical Application: The Five-Minute Evening Ledger',
        epistemicTag: 'I',
        bodyAr:
          'يكفي لتفعيل المحاسبة النافعة نموذج هادئ من خمس دقائق قبل النوم عبر ثلاثة أسطر فقط: السطر الأول «نعمة أو خير وُفِّقتُ إليه اليوم» لحفظ الامتنان والإنصاف؛ السطر الثاني «موقف واحد كان يمكن أن أحسن إدارته» محدد بالوقائع لا بشتم الشخصية؛ السطر الثالث «خطوة واحدة صغيرة للغد» كالاعتذار لشخص أو إطفاء الهاتف باكرًا. ومن الأخطاء الشائعة فتح ملفات سنوات مضت في منتصف الليل عند الإرهاق، أو فرض محاسبة مطلقة ترفض أي راحة أو خطأ بشري. وإن شعرت أن المحاسبة تتحول إلى ألم يومي ثقيل وأرق وشعور بانعدام الفائدة من الحياة، فالمساعدة النفسية المتخصصة ضرورة عاجلة ومشروعة. ويفيد تخصيص دفتر أسبوعي مبسط يضم ثلاث خانات واضحة: ما أنجزتُه بأمانة وإتقان، وما وقعتُ فيه من تقصير قابل للتعديل، وخطوة واحدة محددة لإصلاحه خلال الأسبوع المقبل. هذه الصيغة تمنع ضياع المحاسبة في عموميات اللوم، وتحفظ للنفس توازنها الواقعي بين الثقة بالخير الموجود وبين الشجاعة في معالجة الفجوات. وإذا تحولت المراجعة إلى اجترار قهري يسرق النوم ويشلّ الإرادة، يُستحسن عرض الأمر على مختص نفسي. ويمكن تطبيق الأسلوب نفسه داخل الأسر أو فرق العمل عبر مراجعة دورية قصيرة ومؤدبة تسأل: ما الذي نجح؟ وما الذي يحتاج تعديلًا؟ وما الدعم المطلوب للمرحلة التالية؟ فتتحول المحاسبة من لائحة اتهام مخيفة إلى ثقافة تعلم جماعي ترفع الثقة وتحافظ على المسؤولية المشتركة. وبذلك يُصان المعنى الأصيل للمحاسبة بوصفها رعاية صادقة للقلب والعمل تمنح وضوحًا وطمأنينة بدل التوتر العقيم واللوم المتواصل. وعندما يتعلّم المربي والوالد الاعتراف العلني بأخطائهما البسيطة أمام الأبناء، تنمو في البيت ثقافة مسؤولية صادقة تحرّر الجميع من الإنكار والخوف وتجعل النمو عمليةً طبيعيةً مأمونة. وبالإنصاف والرفق تغدو المحاسبة سببًا للثقة لا للخوف.',
        bodyEn:
          'A calm five-minute evening ledger replaces punishing late-night loops with three short lines: one honest good or blessing from today (protecting fairness and gratitude), one concrete moment that could have gone better (described factually without attacking your character), and one small adjustment for tomorrow (an apology, a firmer bedtime, a slower pause). Common errors include dredging up years-old regrets at midnight while exhausted or demanding perfection that leaves zero room for ordinary recovery. Whenever reflection darkens into daily dread, insomnia, or hopelessness about your worth, speaking with a qualified clinician offers compassionate, effective relief. A simple weekly notebook with three modest headings works far better than vague self-critique: what went honestly well, one shortfall open to adjustment, and one specific step for repair next week. That concrete structure keeps accountability clear while protecting encouragement and realistic balance. Whenever reflection turns into looping, sleepless rumination that stalls action, consulting a licensed clinician restores gentle perspective. The same gentle rhythm works inside families and teams through brief periodic check-ins asking what went well, what needs adjustment, and what support helps next—turning accountability from an intimidating tribunal into a healthy culture of shared learning and trust. Kept within that humane frame, self-examination fulfills its rightful purpose as honest care for heart and craft, yielding clarity and calm rather than endless self-reproach. When parents and leaders calmly model owning modest mistakes aloud without defensive excuses, children absorb a resilient culture of accountability rather than secrecy or fear. Honest weekly reflection then stays energizing and practical—spotting concrete lessons, celebrating steady progress, and keeping the heart open to gentle correction rather than rigid despair. With fairness and calm warmth, honest review consistently builds quiet maturity and trust instead of secrecy, defensiveness, or anxious paralysis.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'المحاسبة تعني التركيز على العيوب فقط ونسيان النعم والأعمال الجيدة.',
      'شدة القسوة على النفس تسرّع من تحسن الأخلاق.',
    ],
    misconceptionsEn: [
      'Self-accountability requires listing flaws only while erasing genuine progress.',
      'Harsher self-punishment produces faster, deeper character growth.',
    ],
    faqsAr: [
      {
        q: 'هل يجب إجراء المحاسبة كتابيًا كل ليلة؟',
        a: 'لا يُشترط؛ المهم الانتظام البسيط والمريح سواء كتابةً أو تأملًا هادئًا لدقائق قليلة دون إرهاق.',
      },
    ],
    faqsEn: [
      {
        q: 'Must self-accountability be written down every single night?',
        a: 'Not necessarily—brief, sustainable rhythm matters most, whether jotting three lines or pausing quietly for a few minutes.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-T-005', 'REF-P-003', 'REF-P-006', 'REF-P-069', 'REF-I-001'],
  },

  // 4. M02.B04.C01.S01.A05 — المجاهدة
  'M02.B04.C01.S01.A05': {
    articleId: 'M02.B04.C01.S01.A05',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: المجاهدة كاستمرارية حكيمة لا كاستنزاف قاسٍ',
        headingEn: 'Framing the Topic: Consistent Self-Discipline Versus Burnout',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مفهوم «المجاهدة»، أي البذل التدريجي المستمر لتدريب النفس على الخير وضبط الاندفاع وبناء العادات النافعة رغم مشقة البدايات أو عودة الإغراء. وكثيرًا ما تتشوّه المجاهدة في الأذهان فتُصوَّر كحرب يومية دموية مع الجسد والرغبات، ينطلق فيها المرء بحماس شديد لساعات قليلة أو أيام معدودة ثم ينهار بالإرهاق واليأس. غير أن البصيرة الأخلاقية والنفسية تعلّمنا أن المجاهدة الناجحة ليست انفعالًا مؤقتًا بل فنٌّ للاستمرارية الهادئة والتدرّج الواقعي. والسؤال المحوري هنا هو: كيف نُدير التغيير الشخصي بخطوات صغيرة ثابتة تصمد أمام تقلبات المزاج والضغوط؟ فالمجاهدة الرشيدة ليست حربًا انتقامية على النفس ولا إهلاكًا للبدن، بل قيادة حكيمة ورفيقة تدرّب الإرادة على اختيار ما ينفع على المدى البعيد.',
        bodyEn:
          'This article frames mujahadah (consistent self-discipline) as patient, steady training toward wholesome habits and impulse mastery despite slow beginnings and recurring temptation. Popular imagery often twists self-discipline into a brutal war against the body—sparking explosive weekend willpower followed quickly by burnout and shame. Both ethical wisdom and behavioral science point to a kinder, stronger truth: durable growth comes from gradual, sustainable consistency rather than dramatic bursts. The central question asks how ordinary people build steady change that survives shifting moods, fatigue, and real-life setbacks. Healthy self-discipline is never harsh warfare against the self or punishing deprivation; it is wise, steady guidance training the will to choose enduring good over fleeting impulse.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: سُنّة التدرّج والمداومة على القليل الدائم',
        headingEn: 'Scriptural Foundation: Gradual Growth and Enduring Small Deeds',
        epistemicTag: 'Q',
        bodyAr:
          'يبشّر القرآن الكريم الساعين بصدق بفتح سُبل الهداية في قوله تعالى في سورة العنكبوت (الآية التاسعة والستين): ﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾. ويتكامل هذا الوعد مع القاعدة النبوية العظيمة في الصحيحين بأن «أحب الأعمال إلى الله أدومها وإن قلّ»، مما يؤسس فلسفة عملية للتغيير تقوم على المداومة اليسيرة لا الطفرات المرهقة. وقد أكّد الإمام النووي في «رياض الصالحين» وابن عاشور في «التحرير والتنوير» أن المجاهدة تشمل حفظ الجوارح، وإصلاح الخلق، والصبر على التعلم، دون إرهاق البدن بما يعطله عن حقوق الله والأسرة. ولهذا ارتبطت في التربية الإسلامية بالرفق والتدرّج ومراعاة الطاقة، لأن العنف مع النفس يقطعها عن السير قبل بلوغ الثمرة المستقرة.',
        bodyEn:
          'Surah al-Ankabut (29:69) offers quiet encouragement to sincere strivers, promising guided pathways for steady effort. Paired with the foundational prophetic teaching that the most beloved deeds to God are the most consistent even if small, Islamic ethics anchors transformation in sustainable rhythm rather than exhausting extremes. Classical scholars including al-Nawawi and Ibn Ashur framed self-discipline around everyday truthfulness, learning, and gentle restraint—explicitly forbidding punishing practices that wreck health or neglect family duties. Classical pedagogy therefore links striving directly to gentleness, pacing, and respect for real capacity, knowing harsh extremes snap momentum long before durable fruit matures.',
        citationIds: ['REF-Q-001', 'REF-T-003', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: بناء العادات والكفاءة الذاتية وضبط النفس',
        headingEn: 'Psychological and Scientific Analysis: Habits, Self-Efficacy, and Self-Control',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي أبحاث علم النفس المعرفي (إيسنك وكين)، ونظرية التعلم الاجتماعي لباندورا حول بناء «الكفاءة الذاتية» عبر نجاحات صغيرة متراكمة، ومراجعة بوميستر وفوهس وتيس عام ألفين وسبعة حول نموذج قوة ضبط النفس، على نتيجة بالغة الوضوح: إن تكرار السلوك البسيط في سياق ثابت يُضعف الاعتماد على الإرادة اليومية المجهِدة ويحوّل الفعل إلى عادة تلقائية مستقرة. كما تبرز أبحاث علم السلوك أن «خطأ كلّ أو لا شيء» يفسّر معظم حالات الانقطاع بعد أول زلة، في حين تعود العادات السليمة أسرع حين يُعامَل التعثر كفرصة للتعلم والتعديل لا كإعلان فشل. وتظل حدود العلم واضحة: فالتغيير يعتمد على البيئة والدعم والصحة البيولوجية لا على القوة النفسية الفردية وحدها. وتدعم أبحاث قوة الإرادة والكفاءة الذاتية أن ضبط النفس يتآكل أسرع عند الإجهاد الجسدي وقلة النوم وتكدّس القرارات المرهقة، وأن بناء العادات المتكررة وتنظيم المحيط الخارجي أكثر فاعليةً بكثير من الاعتماد على الحماس اللحظي.',
        bodyEn:
          'Cognitive science (Eysenck and Keane), Bandura’s self-efficacy framework highlighting cumulative small wins, and Baumeister, Vohs, and Tice’s (2007) review of self-control converge sharply: anchoring a modest action inside consistent cues turns fragile willpower into durable habit. Behavioral research further identifies all-or-nothing relapse thinking as the primary trigger turning one missed day into permanent abandonment, whereas resilient learners treat slips as ordinary feedback and resume quickly. Honest empirical limits remind us that environment, social support, sleep, and biological health shape perseverance just as heavily as personal grit. Self-control and self-efficacy studies confirm that willpower depletes rapidly under fatigue, sleep debt, and decision overload—making repeatable habits and smart environmental cues vastly more reliable than dramatic bursts of momentary enthusiasm.',
        citationIds: ['REF-P-004', 'REF-P-017', 'REF-P-055'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: قاعدة الخطوة الصغيرة وخطة العودة بعد التعثر',
        headingEn: 'Everyday Practical Application: Micro-Steps and Bounce-Back Rules',
        epistemicTag: 'I',
        bodyAr:
          'لتحويل المجاهدة إلى نجاح هادئ ملموس، اعتمد ثلاث قواعد: أولًا «التصغير الذكي»: اختر عادة يومية صغيرة جدًا يمكنك تنفيذها حتى في أسوأ أيامك (خمس دقائق مشي، صفحتين قراءة، ضبط رد واحد عند الغضب) قبل التوسيع لاحقًا؛ وثانيًا «ربط العادة بوقت ومكان ثابت» وتهيئة البيئة بإزالة العوائق؛ وثالثًا «قاعدة ألا تغيب يومين متتاليين» لأن العودة السريعة بعد هفوة هي جوهر المجاهدة الحقيقية. ومن الأخطاء الشائعة بدء خمس تغييرات جذرية في يوم واحد ثم الإحباط الكامل عند تعثر إحداها. وإذا صاحبت صعوبة بناء العادات حالة خمول جسدي شديد أو انعدام دافعية مزمن وأرق أو يأس، فيُستحسن فحص الأسباب الطبية والنفسية لدى مختص مؤهل. لذلك تُبنى المجاهدة الرشيدة على قاعدة التدرّج والدوام: تثبيت عادة واحدة صغيرة في موعد محدد يوميًا لأسابيع قبل إضافة غيرها، وتهيئة بدائل سهلة عند التعب، وطلب الصحبة المعينة التي تذكّر بالخير بلطف. ولا يقل أهميةً عن ذلك تخصيص أوقات راحة حقيقية للبدن والنفس؛ لأن الصرامة المبالغ فيها من غير تجديد تورث الانقطاع المفاجئ، بينما القليل الدائم يصنع تحولًا عميقًا ومستدامًا في الشخصية والسلوك. ويفيد ربط كل خطوة جديدة بنظام متابعة مرن يحتفي بالالتزام المتواصل ويتقبل التوقف الاضطراري يوم المرض أو السفر دون إلغاء المشروع كله. فعادة الرجوع الهادئ بعد الانقطاع القصير هي المهارة الأهم التي تفصل بين المحاولة العابرة وبين بناء ملكة راسخة في ضبط الوقت والانفعال والعادات الصحية. ومع الصبر والبيئة المساندة تصير المجاهدة مسارًا واثقًا ومطمئنًا يزيد حرية الإنسان بدل تضييقها. ويسهم تقدير النجاحات الصغيرة المتراكمة في حماية الحافز من التآكل، ويحوّل الانضباط اليومي من عبء ثقيل إلى إيقاع مألوف يعزّز الثقة بالنفس والكرامة العملية في سائر مجالات الحياة.',
        bodyEn:
          'Three practical rules make self-discipline stick: scale down smartly (pick a tiny daily commitment doable even on rough days—five minutes of walking, two pages, one paused breath in conflict—before enlarging it); tie habits to reliable times and clean up environmental friction; and follow a gentle bounce-back rule of never missing twice in a row, because rapid return after a slip is the true mark of maturity. Trying five radical overhauls on Monday routinely ends in exhaustion by Friday. Whenever persistent low energy, sleep loss, or deep hopelessness blocks basic habits, medical and psychological checkups uncover treatable roots beyond willpower. Wise self-discipline therefore follows gradualism and continuity: anchor one small daily habit at a predictable cue for weeks before stacking another, prepare realistic fallback routines for tiring days, and rely on supportive companionship. Genuine physical and mental rest matters equally; extreme rigidity without renewal invites abrupt collapse, whereas modest steady effort transforms character reliably over years. Pairing every new commitment with a forgiving tracking rhythm—celebrating steady streaks while allowing honest pauses for illness or travel without discarding the whole effort—builds staying power far better than all-or-nothing rules. Calmly resuming after a brief dip is the decisive skill separating fleeting bursts from durable mastery over time, temper, and health habits, steadily expanding genuine personal freedom rather than shrinking it. Recognizing small cumulative gains protects motivation from silent burnout, gradually converting steady discipline from a heavy chore into a familiar rhythm. That grounded pacing respects real bodily limits, welcomes supportive fellowship, and strengthens quiet confidence across work, worship, health, and family responsibilities over the long haul. Steady, realistic pacing sustains character growth gracefully across ordinary fatigue, shifting seasons, and unexpected demands without breaking resolve.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إذا لم تكن البداية قاسية وطويلة فإنها لا تُعدّ مجاهدة حقيقية.',
      'التعثر ليوم واحد يعني ضياع كل الجهد السابق ووجوب البدء من الصفر.',
    ],
    misconceptionsEn: [
      'Self-discipline only counts when it feels brutal, extreme, and exhausting.',
      'Missing one day erases all prior progress and resets everything to zero.',
    ],
    faqsAr: [
      {
        q: 'ما سر استمرار بعض الناس في العادات النافعة لسنوات؟',
        a: 'الاعتدال في حجم الخطوة، ووضوح البيئة الداعمة، وتقبّل التعثر المؤقت مع سرعة العودة دون لوم مدمّر.',
      },
    ],
    faqsEn: [
      {
        q: 'What keeps healthy habits sustainable across years?',
        a: 'Modest starting steps, supportive environments, and calm bounce-back after inevitable slips without toxic self-blame.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-003', 'REF-T-008', 'REF-P-004', 'REF-P-017', 'REF-P-055', 'REF-I-001'],
  },

  // 5. M02.B04.C01.S01.A06 — الصبر
  'M02.B04.C01.S01.A06': {
    articleId: 'M02.B04.C01.S01.A06',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: الصبر كصلابة فاعلة لا كاستسلام صامت للظلم',
        headingEn: 'Framing the Topic: Patience as Active Resilience, Never Passive Abuse Tolerance',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل فضيلة «الصبر» بوصفها القدرة الواعية على الثبات والتوازن ومواصلة السعي الرشيد في مواجهة الألم والانتظار والعقبات. ومن أخطر التشويهات الثقافية التي طالت هذا المفهوم توظيفه لإسكات المظلومين وإجبار المرأة أو الطفل أو العامل الضعيف على تحمّل العنف أو الإهانة أو الإهمال باسم «الصبر واحتساب الأجر». والصبر الحق لا يعني السلبية ولا كبت الحزن ولا التنازل عن العلاج أو القانون؛ بل هو مهارة نشطة تحفظ القلب من الانهيار واللسان من الظلم وتبقي العقل قادرًا على التخطيط والحماية. والسؤال المحوري هنا هو: كيف نفرّق بين الصبر الجميل المحمود وبين السكوت المؤذي الذي يعرّض النفس والأسرة للخطر؟ وعلى النقيض من الفهم الشائع الذي يقرن الصبر بالعجز والخضوع، تكشف الخبرة النفسية والأخلاقية أنه من أعلى صور الثبات والوعي الفاعل.',
        bodyEn:
          'This entry defines patience (sabr) as active, steady composure that keeps judgment clear and effort moving amid pain, delay, and adversity. One of the gravest cultural distortions ever inflicted on this virtue uses it to silence victims—telling spouses, children, or workers to endure violence, humiliation, or neglect quietly “for reward.” Authentic patience never commands passivity, suppresses honest grief, or forbids medical care and legal justice; it steadies the heart so wise action and self-protection remain possible. The central question asks how we separate noble, active patience from harmful resignation inside dangerous settings. Contrary to caricatures painting patience as passive defeat, ethical and psychological evidence show it ranks among the highest forms of active poise and steadiness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: الصبر الجميل والرحمة عند الصدمة الأولى',
        headingEn: 'Scriptural Foundation: Graceful Patience Paired With Lawful Protection',
        epistemicTag: 'Q',
        bodyAr:
          'يُعظّم القرآن الكريم منزلة الصابرين في أكثر من موضع، كما في سورة البقرة (الآية الثالثة والخمسين بعد المئة): ﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾، وفي سورة الزمر (الآية العاشرة): ﴿إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ﴾. وفي صحيح البخاري يجمع الهدي النبوي بين واقعية الألم البشري وضبط الانفعال؛ فالبكاء رحمة طبيعية كما قال صلى الله عليه وسلم عند وفاة ابنه إبراهيم، وفي الوقت نفسه يحفظ الصبر اللسان واليد من الظلم والجزع المدمّر. وتؤكد قيم الرحمة في موسوعتنا (إلى جانب تأويلات ابن عاشور المعتدلة) أن الصبر على البلاء القدري يرافقه دائمًا الأخذ بأسباب التداوي ورفع الظلم، ولا يُسمح باستعمال لفظ الصبر لتغطية الإيذاء الأسري أو الاجتماعي. ولهذا يُمدح الصبر حين يجتمع مع حسن التصرف وبذل الأسباب والرحمة بالنفس، لا حين يتحوّل إلى شكوى مستمرة أو قمع قاسٍ للألم.',
        bodyEn:
          'The Quran honors steadfast patience repeatedly—Surah al-Baqarah (2:153) reassures believers that God is with the patient, and Surah al-Zumar (39:10) speaks of immeasurable reward for enduring grace. Authentic prophetic tradition in Sahih al-Bukhari keeps humanity intact inside grief: weeping is natural mercy, as the Prophet demonstrated at his own son’s passing, while steadiness protects tongue and hands from destructive bitterness. Grounded in our encyclopedia’s compassion principles and balanced exegesis like Ibn Ashur’s, patience during unavoidable hardship always walks alongside medical treatment and stopping injustice—never covering up domestic abuse or exploitation. Patience earns praise precisely when joined to wise action, practical effort, and honesty about pain rather than silent bitterness or harsh self-suppression.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-E-002'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الأبعاد الثلاثة للصبر وارتباطها بالرفاه',
        headingEn: 'Psychological and Scientific Analysis: Three Dimensions of Patience and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت الباحثة سارة شنيتكر عام ألفين واثني عشر في «دورية علم النفس الإيجابي» دراسة مرجعية عرّفت فيها الصبر بأنه الميل إلى الانتظار بهدوء في مواجهة الإحباط أو الشدائد، وطوّرت مقياسًا ثلاثيًا يميّز بين: «الصبر في التعامل مع الناس»، و«الصبر على شدائد الحياة»، و«الصبر على منغصات اليوم البسيطة». وأشارت النتائج الأولية إلى ارتباط هذه الأبعاد بتحسن الرفاه النفسي وتحقيق الأهداف، كما أظهرت تجربة تدريبية قصيرة إمكانية تنمية الصبر كمهارة لا كسمة جامدة، متقاطعةً مع مبادئ العلاج المعرفي السلوكي في تحمّل الضيق وتنظيم التوقعات. ومع ذلك تلتزم الأمانة العلمية ببيان الحدود: فكثير من العينات كانت طلابية وقصيرة المدى، ولا يُثبت البحث أن الصبر يغني عن علاج الاكتئاب أو القلق الحاد أو يشرّع البقاء في علاقات مسيئة. وتظهر نتائج الدراسات النفسية الحديثة أن القدرة على التحمّل الهادئ وقت التأخر والشدة ترتبط بتحسن تنظيم الانفعال وانخفاض السلوكيات الاندفاعية وتماسك المساعي طويلة المدى في التعليم والعمل والعلاقات الأسرية.',
        bodyEn:
          'Sarah Schnitker’s landmark 2012 paper in The Journal of Positive Psychology defined patience as the propensity to wait calmly amid frustration or adversity and validated three distinct dimensions: interpersonal patience with difficult people, life-hardship patience through prolonged trials, and daily-hassles patience in minor delays. Across studies, patience correlated with higher hedonic and eudaimonic well-being and steadier goal pursuit, and a short training module suggested patience can be cultivated as a learnable skill—echoing cognitive-behavioral distress tolerance. Scientific honesty notes clear limits: several samples relied on college students over brief spans, and patience research never replaces treatment for depression or justifies enduring ongoing abuse. Contemporary empirical work links patient endurance under delay and adversity to healthier emotion regulation, lower impulsive risk-taking, and steadier persistence across education, career growth, and family life.',
        citationIds: ['REF-P-003', 'REF-P-071'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: مهارة الانتظار الواعي وحفظ حق الحماية',
        headingEn: 'Everyday Practical Application: Practicing Active Patience and Safe Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'ينمو الصبر العملي يوميًا بخطوات متواضعة: التدرّب على تأخير ردّ الفعل لدقيقة في الزحام أو طابور الانتظار مع تنفس بطيء بدل التذمر المستمر، وتقسيم الأزمات الطويلة — كالمرض أو البحث عن عمل أو رعاية كبير سن — إلى مهام اليوم الواحد حتى لا ينهار العقل أمام ثقل الشهور، وطلب العون وتقاسم العبء مع الأسرة أو الأصدقاء لأن الصبر لا يوجب العزلة الصامتة. ومن الأخطاء الشائعة منع النفس من البكاء أو الشكوى الصحية للمختصين ظنًا أن الفضفضة تنقض الصبر. وفي كل موقف يشمل تهديدًا جسديًا أو إهانة متكررة أو خطرًا على الأطفال، فإن الخطوة الشرعية والأخلاقية الأوجب هي الحماية وطلب الدعم القانوني والنفسي المختص. ويتنوع الصبر في الحياة الواقعية بين ثلاثة مسارات متلازمة: صبر على مشقة العمل الصالح والمثابرة فيه، وصبر عن مجاراة الاندفاع والغضب والأذى، وصبر على ما لا يملك المرء تغييره من البلاء والانتظار. ويسهم تقسيم المراحل الصعبة إلى أيام قصيرة مفهومة، وتذكّر المكافأة المعنوية والواقعية للصمود، وطلب العون الاجتماعي عند نفاد الطاقة، في تحويل الصبر من تحمّل قاسٍ إلى قوة نفسية ناضجة وواعية. وفي البيت والمدرسة يتعلّم الأطفال الصبر بالتدرّج حين يتدرّبون على انتظار دورهم وإتمام مهمة بسيطة قبل المكافأة ومواجهة تأجيل الرغبة دون صراخ أو تهاون فوري. كما ينال البالغ نصيبًا أكبر من السكينة عندما يتقبل أن معظم الإنجازات الجادة والأشفية النفسية والجسدية تسير بإيقاع زمني بطيء يستحق الثبات والاعتدال، مما يحمي القلب من الاستعجال المدمر والانسحاب المبكر عند منتصف الطريق.',
        bodyEn:
          'Daily patience strengthens in small reps: pausing one slow breath during traffic or long lines instead of escalating irritation; breaking prolonged crises (illness, job hunts, elder caregiving) into manageable single-day steps so months do not crush today’s footing; and sharing the load with trusted friends or support networks since patience never demands silent isolation. A harmful myth insists healthy crying or honest sharing with a counselor violates patience. Whenever a situation involves physical danger, relentless verbal abuse, or risk to children, seeking safety, legal protection, and professional help is the truest ethical duty. Lived patience unfolds across three mutually reinforcing strands: steady persistence in worthwhile effort, restraint against impulsive anger or harm, and composure amid unchangeable waits and trials. Breaking hard seasons into manageable day-by-day segments, remembering the real long-term fruit of steadiness, and calling upon supportive community when reserves run low turn patience from grim endurance into mature, lucid strength. Children internalize patience naturally when guided to wait their turn, finish small tasks before rewards, and tolerate modest delays without adult panic or instant yielding. Adults gain equal steadiness by accepting that genuine healing, deep craft, and lasting trust unfold on patient timelines worthy of calm commitment—shielding the heart from frantic impatience and premature quitting halfway to fruit. Over repeated trials, calm endurance deepens emotional maturity, shields key relationships from impulsive harsh words, and preserves clarity until wiser solutions come within reach. Over time, poised patience preserves dignity and softens conflict when delays feel longest and solutions arrive slowly.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الصبر يعني السكوت الدائم على الأذى والعنف دون حماية أو شكوى.',
      'طلب العلاج النفسي أو البكاء عند المصيبة يتنافى مع الصبر الجميل.',
    ],
    misconceptionsEn: [
      'Patience mandates enduring abuse and injustice silently without seeking protection.',
      'Crying during grief or seeking therapy cancels graceful patience.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ فضفضة المبتلى لصديق أو معالج منافيًا للصبر؟',
        a: 'لا؛ الشكوى الصادقة طلبًا للعون والدواء والعزاء لا تناقض الصبر، إنما ينقضه السخط واليأس وظلم الآخرين.',
      },
    ],
    faqsEn: [
      {
        q: 'Does sharing pain honestly with a friend or therapist break patience?',
        a: 'No—seeking support, relief, and medicine aligns fully with patience; only bitter despair and harming others contradict it.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-E-002', 'REF-P-003', 'REF-P-071', 'REF-I-001'],
  },

  // 6. M02.B04.C01.S01.A08 — الرضا
  'M02.B04.C01.S01.A08': {
    articleId: 'M02.B04.C01.S01.A08',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: الرضا كطمأنينة فاعلة لا كرضوخ للعجز أو الفشل',
        headingEn: 'Framing the Topic: Contentment as Active Peace Rather Than Resignation',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل منزلة «الرضا»، أي قبول الواقع كما جرى به القدر بعد بذل الجهد المتاح دون سخط يمزق القلب أو حسد يلتهم العافية. ومن الضروري منذ البداية فكّ الالتباس بين الرضا وبين الاستسلام المَرَضي أو قتل الطموح؛ فالراضي ليس إنسانًا لا يحاول تحسين دخله أو علاجه أو تعليمه، كما لا يُطالب بأن يشعر بالسعادة عند وقوع المصيبة أو الظلم. إنما الرضا سلام داخلي يمنح الإنسان ثباتًا يمكّنه من السعي الهادئ في الإصلاح دون مرارة مستمرة. والسؤال الجوهري هو: كيف نجتمع بين السعي الجاد للتطوير وبين الرضا المطمئن بما لا نستطيع تغييره؟ ويتجاوز الرضا كونه تكيّفًا ظرفيًا عابرًا ليغدو أرضية أمان داخلي تحفظ للقلب هدوءه وسط تقلّب الفرص والأوضاع المعيشية والصحية.',
        bodyEn:
          'This entry clarifies contentment (rida): accepting what unfolds beyond personal control after sincere effort without bitter resentment or corrosive envy. Separating contentment from helpless resignation is crucial from line one: a contented person still seeks better work, medical care, learning, and justice—and is never asked to pretend pain feels pleasant during loss or injustice. Instead, contentment anchors inner calm so constructive effort continues without chronic bitterness. The core question asks how ambition for improvement and peaceful acceptance of current reality work together. Contentment extends past temporary adjustment to become sturdy inner ground keeping the heart steady across shifting seasons of health, work, and provision.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: الرضا والقناعة مع السعي في إصلاح الأرض',
        headingEn: 'Scriptural Foundation: Quiet Contentment Alongside Honest Effort',
        epistemicTag: 'Q',
        bodyAr:
          'يعرض القرآن الكريم الرضا بوصفه غاية رفيعة للطمأنينة المتبادلة بين العبد وربه؛ قال تعالى في سورة الفجر (الآيتين السابعة والعشرين والثامنة والعشرين): ﴿يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً﴾، وفي سورة البينة (الآية الثامنة): ﴿رَّضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ﴾. وقد أوضح ابن عاشور في «التحرير والتنوير» أن الرضا لا يمنع التمني المشروع أو التداوي أو ردّ الظلم، إنما يطهر القلب من الاعتراض اليائس على قسمة الأرزاق والابتلاءات التي خرجت عن طوق البشر، مفرقًا بين القناعة التي تحرر الإنسان من الطمع وبين الكسل الذي يعطّل العمل. وهو لا يطلب من المظلوم السكوت عن حقه ولا من المحتاج التوقف عن الكسب، بل يفصل بين السخط المدمر والسعي الهادئ المستقيم.',
        bodyEn:
          'The Quran lifts contentment into one of the highest stations of peace. Surah al-Fajr (89:27–28) greets the serene soul returning “well-pleased and pleasing,” and Surah al-Bayyinah (98:8) celebrates mutual peace between God and those who walk faithfully. Modern commentator Ibn Ashur clarified that genuine rida never forbids lawful aspiration, medical care, or resisting injustice; it frees the heart from furious railing against outcomes outside human power, distinguishing liberating sufficiency from passive laziness. It never instructs the wronged to accept injustice or the striving to quit honest work; it cleanly separates corrosive bitterness from dignified, hopeful action.',
        citationIds: ['REF-Q-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التقبّل النفسي والامتنان مقابل التواضع الزائف',
        headingEn: 'Psychological and Scientific Analysis: Acceptance, Meaning, and Gratitude',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي أدبيات العلاج بالقبول والالتزام، ومراجعة بيك للعلاج المعرفي السلوكي، ودراسة إيمونز وماكولوغ عام ألفين وثلاثة حول الامتنان في «دورية الشخصية وعلم النفس الاجتماعي»، إلى جانب نظريات الحاجات والمعنى لدى ماسلو وروجرز، على أن «التقبّل الواعي» للظروف غير القابلة للتغيير يقلل بوضوح من المعاناة الإضافية الناتجة عن الصراع الداخلي مع الواقع، ويتيح توجيه الطاقة نحو القيم والأفعال المتاحة. كما يرتبط الامتنان اليومي المتوازن بارتفاع متوسط في الرضا عن الحياة. ومع ذلك تبقى الحدود العلمية ضرورية: فلا يُستخدم الرضا لإخفاء اكتئاب سريري أو لإقناع شخص مظلوم بتحمّل بيئة فقر أو عنف يمكن تغييرها. وتربط الأبحاث النفسية التجريبية بين الامتنان والرضا المتوازن وبين انخفاض المقارنات المؤلمة وتحسن جودة النوم والمرونة النفسية في مواجهة التقلبات المالية والصحية، دون إلغاء الحافز الواقعي للسعي والإصلاح.',
        bodyEn:
          'Acceptance-based clinical wisdom, Beck’s cognitive framework, Emmons and McCullough’s 2003 gratitude experiments, and humanistic emphases on meaning and growth (Maslow and Rogers) converge on a clear finding: accepting unchangeable facts without relentless internal warfare frees energy for valued action and softens unnecessary secondary suffering. Balanced gratitude practices also yield modest, repeatable boosts in subjective life satisfaction. Scientific honesty maintains firm limits: acceptance concepts must never mask clinical depression or discourage people from escaping poverty, exploitation, or violence that can legitimately be changed. Experimental psychological evidence ties grateful contentment to lower painful social comparison, better sleep quality, and stronger resilience amid financial or health uncertainty—all without dampening realistic motivation to improve conditions.',
        citationIds: ['REF-P-003', 'REF-P-015', 'REF-P-016', 'REF-P-058'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: التفريق بين دائرة التحكم ودائرة القبول',
        headingEn: 'Everyday Practical Application: Separating Control From Acceptance',
        epistemicTag: 'I',
        bodyAr:
          'يُدرَّب الرضا عمليًا عبر تمرين «الدائرتين» عند أي أزمة: ترسم في ذهنك أو على ورقة ما هو داخل سيطرتك الآن (سعي، علاج، تواصل، ادخار، دعاء) وما هو خارجها (ماضٍ انقضى، رأي الناس، توقيت الفرج، قدر الله)، فتبذل وسعك بهدوء في الأولى وتترك الثانية للقبول والتوكل. وتساعد ممارسة تذكّر ثلاث نعم يومية ملموسة في إعادة ضبط الانتباه بعيدًا عن النقص وحده. ومن الأخطاء الشائعة افتراض أن الراضي لا يحق له الشعور بالحزن على فقد عزيز أو خيبة أمل طبيعية، أو تبرير الإهمال والتأجيل بعبارة «هذا نصيبي». وإن سيطر إحساس ثقيل بالعجز والانطفاء على شهور طويلة، فإن استشارة مختص نفسي تعيد القدرة على رؤية المسارات المتاحة. وتتجلى ثمرة الرضا في يوم الإنسان حين يجمع بين شكر ما بين يديه من نعمة حالية وبين الاجتهاد الهادئ لتحسين ظروفه أو رفع الظلم عن نفسه دون سخط مدمّر. ومما يعين على ذلك تقليل التعرض للإعلانات والمنصات التي تضخّم الشعور بالحرمان، والعودة المنتظمة إلى مقارنة اليوم بالأمس لا بمظاهر غيرك، وصناعة لحظات بسيطة من الدفء الأسري والهدوء تحيي الإحساس بالكفاية والأمان الداخلي. وتظهر فائدة هذا المسار بشكل لافت في الأوقات التي يختبر فيها المرء تأخر نتيجة كان يتمناها بشدة؛ فبدل انحباس الحياة في انتظار لحظة واحدة قد تطول، يتعلم الفرد أن يواصل رعاية صحته وعلاقاته وواجباته اليومية برفق وامتنان. كما تساعد الصحبة الحكيمة التي توازن بين الطموح والواقعية على تثبيت نظرة رحيمة للحياة تخفّف الضغط المقارن وتُبقي البصيرة يقظةً تجاه ما في الحاضر من خير حقيقي ومساحة للبناء. وحين يتربى القلب على الامتنان للقدر المتاح مع مواصلة السعي الشريف، يخفّ ثقل الحسد والمقارنة وتنمو طمأنينة متزنة لا تهتز سريعًا مع كل تغيّر خارجي أو عارض. وهكذا يظل الرضا نورًا عمليًا يحرس القلب من السخط.',
        bodyEn:
          'Practicing contentment becomes tangible with the “two circles” exercise: list what lies within your present influence (effort, treatment, honest talk, budgeting, prayer) and what lies outside it (the finished past, others’ opinions, exact timing of outcomes). Pour calm effort into the first circle and hand the second over with trust. Naming three ordinary blessings each evening also gently balances attention away from pure lack. Common mistakes include pretending contented people never grieve or excusing chronic neglect with “It is just my fate.” When heavy helplessness lingers for months, speaking with a qualified counselor helps reopen realistic pathways. Everyday contentment shines whenever calm appreciation of present blessings pairs smoothly with steady, non-embittered effort to improve circumstances or address injustice. Stepping back from feeds engineered to magnify scarcity, tracking progress against one’s own past rather than neighbors’ polish, and protecting ordinary moments of family warmth steadily restore inner sufficiency and peace. This perspective shines brightest whenever a deeply hoped-for outcome takes longer than expected: rather than freezing life until one event arrives, contented steadiness keeps tending health, relationships, and everyday duties with warmth. Wise companionship balancing ambition with realism further softens comparative pressure and keeps eyes open to genuine goodness and workable paths already present right now. Linking grateful recognition of present blessings with honest, unhurried effort gradually quiets envy and comparison. That balanced contentment steadies sleep, deepens affection for family, and preserves moral clarity through seasons of change—offering durable calm without ever slipping into apathy, passivity, or denial of real hardship needing thoughtful repair. Over seasons of uncertainty, steady gratitude and grounded contentment cushion comparison, lower restless tension, protect sleep, and keep hands open for realistic problem-solving, fair compassion, and quiet joy in everyday life. That gentle balance also enriches family warmth, deepens gratitude, and strengthens resilience across changing circumstances.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الرضا يعني ترك الطموح والتوقف عن محاولة تحسين الظروف الصعبة.',
      'من يحزن لفقد أو فشل غير راضٍ بقضاء الله.',
    ],
    misconceptionsEn: [
      'Contentment requires abandoning lawful ambition or refusing to improve hard circumstances.',
      'Feeling sorrow during loss or failure proves you lack contentment.',
    ],
    faqsAr: [
      {
        q: 'هل يتعارض الرضا مع السعي لتغيير وضع مالي أو صحي صعب؟',
        a: 'لا؛ الرضا يزيل المرارة والاعتراض اليائس من قلبك بينما يبقى السعي الجاد والتداوي من أوجب الأسباب.',
      },
    ],
    faqsEn: [
      {
        q: 'Does contentment conflict with striving to fix illness or hardship?',
        a: 'Not at all—contentment clears bitter despair from the heart while diligent effort and medical care remain essential duties.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-008', 'REF-P-003', 'REF-P-015', 'REF-P-016', 'REF-P-058', 'REF-I-001'],
  },

  // 7. M02.B04.C01.S01.A09 — التوكل
  'M02.B04.C01.S01.A09': {
    articleId: 'M02.B04.C01.S01.A09',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: التوكل الصحيح كتحالف بين السعي والطمأنينة لا كإهمال للأسباب',
        headingEn: 'Framing the Topic: True Reliance as Diligence Plus Peace, Not Neglect',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مفهوم «التوكل على الله»، أي اعتماد القلب الصادق على الله وتدبيره مع بذل الأسباب الواقعية والعلمية الممكنة دون أن يستبدّ التعلق بالسبب وحده أو يتملك الخوف من النتيجة. ويظل أوسع خطأ شائع حول التوكل هو الخلط بينه وبين «التواكل»، إذ يتعلّق البعض باسم التوكل لترك التخطيط المالي أو تأخير الفحص الطبي أو إهمال الدراسة والعمل، بينما يقع طرف آخر في توتر مرهق لأنه يظن نفسه وحيدًا مسؤولًا عن ضمان الغيب. والسؤال المحوري هنا هو: كيف نحوّل التوكل إلى طاقة هادئة تدفع نحو الإتقان وتحرر النفس من قلق السيطرة المستحيل؟ ويحمي التوكل الواعي الإنسان من التطرّفين المتقابلين: إما الاعتماد القلِق الكامل على التخطيط الفردي كأن المستقبل خاضع للتحكم التام، وإما التواكل الخامل الذي يترك العمل باسم الثقة.',
        bodyEn:
          'This entry clarifies reliance on God (tawakkul): grounding the heart in sincere trust in God while diligently taking realistic, evidence-based means—neither idolizing human effort nor freezing under outcome dread. The single most damaging distortion confuses tawakkul with passive negligence (tawakul): skipping budgets, delaying medical checkups, or neglecting study “in trust,” while the opposite trap leaves driven people chronically frantic because they think they must personally guarantee the future. The core question asks how reliance works as calm courage fueling preparation while releasing the impossible burden of controlling everything. Grounded reliance shields people from two costly extremes: anxious illusion of total control over an uncertain future, and passive neglect that abandons responsible action under religious slogans.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: قاعدة «اعقلها وتوكل» والربط بين العمل واليقين',
        headingEn: 'Scriptural Foundation: Tie Your Camel and Trust in God',
        epistemicTag: 'Q',
        bodyAr:
          'يجمع القرآن الكريم بين العزم والعمل وبين الاعتماد على الله في قوله تعالى في سورة آل عمران (الآية التاسعة والخمسين بعد المئة): ﴿فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ﴾، وفي سورة الطلاق (الآية الثالثة): ﴿وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ﴾. ويجسّد الهدي النبوي العملي هذه المعادلة في القول المأثور بحديث الأعرابي الذي سأل إن كان يترك ناقته طليقة ويتوكل أم يربطها؛ فأمره النبي صلى الله عليه وسلم بأن يعقلها ثم يتوكل (أخرجه الترمذي). وقد فصّل الغزالي وابن عاشور في أن التوكل الحقيقي مقام قلبي لا يعطّل قوانين السبب والنتيجة التي خلقها الله في الكون، فالتداوي والتعلم والأخذ بالاحتياط كلها من صميم التوكل. ولهذا تجتمع في التوجيه الشرعي قاعدة العمل المتقن والاستشارة والتداوي مع اطمئنان القلب وتسليمه في ما يخرج عن قدرة البشر.',
        bodyEn:
          'Scripture pairs thoughtful action directly with spiritual trust. Surah Ali Imran (3:159) commands resolving firmly and then relying on God, and Surah al-Talaq (65:3) reassures those who trust that God suffices them. Prophetic teaching crystallizes the balance vividly in the well-known exchange recorded by al-Tirmidhi: when asked whether to leave a camel untied and trust God or tether it first, the Prophet advised tying it first and then placing trust in God. Classical thinkers including al-Ghazali and Ibn Ashur affirmed that true reliance operates inside God’s orderly world of cause and effect—making medicine, study, safety checks, and planning integral parts of faith. Scriptural guidance therefore pairs thorough preparation, counsel, and medical care seamlessly with calm trust over outcomes lying beyond human reach.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التكيف الديني الإيجابي وعدم تحمّل اليقين المطلق',
        headingEn: 'Psychological and Scientific Analysis: Positive Coping and Uncertainty Tolerance',
        epistemicTag: 'P',
        bodyAr:
          'توثّق الأبحاث المحكّمة في علم نفس الدين والصحة — مثل دراسة بارغامنت وكوينغ وبيريز عام ألفين في «دورية علم النفس السريري» حول أنماط التكيف الديني الإيجابي والسلبي — أن الإيمان المتكامل الذي يجمع بين الشعور بالشراكة الروحية والسعي العملي يرتبط بتكيف أفضل مع الأزمات الصحية والمصائب مقارنةً بالاستسلام السلبي أو الشعور بالتخلي واللوم الإلهي. وتنسجم هذه الملاحظات مع أدبيات العلاج المعرفي السلوكي (بيك) التي تؤكد أن محاولة السيطرة المطلقة على كل احتمال مستقبلي تُشعل القلق المزمن، بينما يخف الضغط حين يركّز الفرد على أفعاله المتاحة ويتقبّل هامش عدم اليقين. مع تأكيد حدود البحث بأن التكيف الديني لا يحل محل العلاج الطبي أو الدوائي. وتشير دراسات التكيف الإيجابي مع الضغوط الكبرى إلى أن الإحساس بالثقة والمعنى الداعم يخفف وطأة القلق أمام النتائج غير المضمونة، ويحمي الإنسان من الانكماش الدفاعي أو التفتيش القهري المفرط في المستقبل المجهول.',
        bodyEn:
          'Peer-reviewed research on religion and coping—notably Pargament, Koenig, and Perez (2000) in the Journal of Clinical Psychology—shows that collaborative, active religious coping (partnering faith with practical action) correlates consistently with healthier adjustment during major illness and loss, whereas passive deferral or feeling punished correlates with heavier distress. That dovetails cleanly with Beck’s cognitive-behavioral insight: chasing airtight control over every uncertain outcome feeds generalized anxiety, while focusing on actionable steps and tolerating modest uncertainty calms arousal. Clear scientific limits remain: positive coping supports resilience yet never replaces medical or psychiatric treatment. Positive coping research shows that anchored trust and supportive spiritual meaning cushion anxiety over uncertain outcomes, helping individuals avoid defensive paralysis or compulsive over-checking of an unpredictable future.',
        citationIds: ['REF-P-003', 'REF-P-059'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: صيغة «بذلتُ وسعي ثم أسلمتُ النتيجة»',
        headingEn: 'Everyday Practical Application: Honest Effort Followed by Calm Release',
        epistemicTag: 'I',
        bodyAr:
          'في أي مهمة مقلقة — امتحان، جراحة، مشروع عمل، تربية ابن — تساعد ثلاث خطوات على ممارسة التوكل حيًا: أولًا كتابة الأسباب الواقعية المطلوبة منك اليوم وإنجازها بأمانة وإتقان دون تأجيل، وثانيًا استشارة أهل الخبرة (طبيب، مهندس، مستشار مالي) باعتبار المشورة جزءًا من ربط الناقة، وثالثًا إغلاق ملف التوقع بعد انتهاء الجهد بعبارة صادقة هادئة: «فعلتُ ما أستطيع، والباقي في حفظ الله ورحمته». ومن الأخطاء الشائعة ترك الفحص الطبي بدعوى التوكل، أو تكرار مراجعة السيناريوهات السيئة طوال الليل رغم عدم وجود إجراء إضافي الآن. وإذا تسبب القلق بشأن المستقبل في أرق مزمن أو شلل قراري، فإن العلاج المعرفي السلوكي يدرب العقل بفاعلية على استعادة الطمأنينة العملية. ويستلزم التوكل السليم خطوتين لا ينفصل أحدهما عن الآخر: بذل الوسع الممكن في التخطيط والأخذ بالأسباب العلمية والطبية والقانونية، ثم تفويض النتيجة النهائية بسكينة وترك الاحتراق الذهني في احتمالات لم تقع. وتساعد هذه الصيغة الأسر والموظفين والمرضى على مواصلة العمل والمداواة بشجاعة مع التحرر من وهم السيطرة المطلقة، مع طلب الدعم النفسي المتخصص إن غلب القلق القهري على الحياة اليومية. ويمكن تطبيق ذلك يوميًا عند الأزمات بكتابة خطة واضحة لما يمكن فعله اليوم فعليًا ثم إغلاق ملف التكهنات المفتوحة مساءً لاستعادة الراحة والنوم. وعندما يتربى الأبناء على هذه الثنائية الصادقة فإنهم ينشؤون مبادرين شجعان يتحملون مسؤولية قراراتهم دون رعب مفرط من الغيب أو اتهام للذات بكل ما لم يقع وفق توقعاتهم. وبذلك يصير التوكل قوة عملية تمنح هدوءًا عميقًا وحركة مسؤولة متزنة معًا.',
        bodyEn:
          'Before any stressful milestone—an exam, surgery, business decision, or parenting worry—three steps make reliance concrete. First, list and complete the honest, practical preparations within your reach today without stalling. Second, consult qualified specialists (physicians, mentors, financial planners) as a faithful part of tying the camel. Third, close the mental loop once reasonable effort finishes with calm release: “I did what I could; the rest rests safely in God’s care.” Avoid both extremes: refusing medical care under the banner of trust, or pacing awake all night replaying dangers you cannot act on right now. When chronic future-dread causes insomnia or paralysis, cognitive-behavioral therapy offers proven relief. Sound reliance requires two inseparable steps: taking thorough, responsible action through scientific, medical, legal, and practical means, and then releasing the uncontrollable final outcome with calm trust instead of burning out on unhappened scenarios. That pairing helps families, workers, and patients stay courageous and proactive while letting go of the illusion of total control—supplemented by licensed care whenever compulsive worry disrupts daily steadiness. Daily crisis care puts this rhythm into action by writing down the concrete steps available today and then closing open-ended guessing loops at night to protect rest and sleep. Children raised with this honest pairing grow courageous and responsible—acting decisively without terror over uncertainty or crushing self-blame whenever events drift past expectations. Reliance thus matures into a steady force uniting deep calm with diligent stewardship. Revisiting that calm balance daily shields hearts from sleepless control loops while keeping responsible planning active and courageous.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'أخذ الاحتياطات الطبية أو المالية ينقص من درجة التوكل على الله.',
      'المتوكل الحق لا يشعر بأي خوف أو ترقب عند دخول أزمة.',
    ],
    misconceptionsEn: [
      'Taking medical, legal, or financial precautions weakens reliance on God.',
      'True reliance means feeling zero natural concern during uncertain crises.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ تناول الدواء أو التأمين المالي المشروع متوافقًا مع التوكل؟',
        a: 'نعم، بل هو من تمام الامتثال لسنة الله في الأسباب وحفظ النفس والأسرة.',
      },
    ],
    faqsEn: [
      {
        q: 'Do medication, therapy, and prudent savings align with tawakkul?',
        a: 'Yes—honoring sound practical means fulfills stewardship of life, health, and family.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-005', 'REF-T-008', 'REF-P-003', 'REF-P-059', 'REF-I-001'],
  },

  // 8. M02.B04.C01.S01.A10 — حسن الظن بالله
  'M02.B04.C01.S01.A10': {
    articleId: 'M02.B04.C01.S01.A10',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: حسن الظن بالله كرجاء واعٍ لا كإنكار للمسؤولية',
        headingEn: 'Framing the Topic: Good Opinion of God as Grounded Hope, Not Denial',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل فضيلة «حسن الظن بالله»، وهي استقرار الأمل الصادق في رحمة الله وحكمته وقدرته على الفرج والمغفرة حتى وسط الضيق والتعثر. وكثيرًا ما تتشوّه هذه الفضيلة بطريقتين: الأولى خلطها بالتمني الخالي من العمل («سيغفر الله لي فأترك الإصلاح وأؤذي الناس دون قلق»)، والثانية غيابها تمامًا في صورة قنوط مظلم يرى كل ابتلاء عقابًا نهائيًا لا مخرج منه. والسؤال المحوري هنا هو: كيف نحتفظ برجاء حيّ يداوي انكسار القلب ويدفع إلى الإصلاح، دون السقوط في الغرور أو إنكار الأخطار والآلام الواقعية؟ وتكمن أهمية حسن الظن بالله في أنه يحمي الإنسان من اليأس المدمّر بعد الذنوب والإخفاقات، ويفتح له أفق التوبة والرجوع المتوازن في كل مرحلة من حياته.',
        bodyEn:
          'This article explores holding a good opinion of God (husn al-zann billah): steady, grounded hope in divine mercy, wisdom, and renewal even inside setback and sorrow. That noble virtue suffers two common distortions: careless wishful thinking detached from effort (“God is merciful, so I can neglect duties and harm others freely”), and bleak despair treating every hardship as final rejection with zero way out. The central question asks how hopeful trust can mend wounded hearts and energize repair without slipping into arrogance or denying real pain. Holding a good opinion of God guards humanity against corrosive despair after slips and setbacks, keeping repentance, repair, and renewed hope open across every chapter of life.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: رحمة واسعة تسبق الغضب ودعوة ضد القنوط',
        headingEn: 'Scriptural Foundation: Expansive Mercy Against Despair',
        epistemicTag: 'Q',
        bodyAr:
          'يغرس القرآن الكريم الأمل العميق في سورة الزمر (الآية الثالثة والخمسين): ﴿لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا﴾، ويقرّر في سورة الشرح (الآيتين الخامسة والسادسة): ﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا﴾. ويأتي الحديث القدسي الشهير المتفق عليه في الصحيحين ليصنع جسرًا نفسيًا وروحيًا مدهشًا: «أنا عند ظن عبدي بي». وقد وضّح ابن عاشور في «التحرير والتنوير» والعلماء المحققون أن حسن الظن الصحيح يقترن بالتوبة والأخذ بالأسباب، بينما الأمن من العاقبة مع الإصرار على الظلم غرور مذموم لا رجاء. فالموازنة بين الخوف الواقي والرجاء الواصل تمنع انزلاق النفس نحو القنوط المظلم كما تمنع انزلاقها نحو الأمن الغافل والمجاهرة بالخطأ.',
        bodyEn:
          'The Quran actively forbids despair. Surah al-Zumar (39:53) invites even heavily burdened souls never to lose hope in God’s all-encompassing mercy, while Surah al-Sharh (94:5–6) pairs hardship unmistakably with accompanying ease. The renowned sacred narration recorded in Sahih al-Bukhari and Sahih Muslim reinforces that bridge: “I am as My servant thinks of Me.” Commentators including Ibn Ashur underscored that genuine hopefulness walks beside sincere repentance and honest effort, separating grounded hope from reckless presumption persisting in wrongdoing. Balancing mindful awe with warm hope prevents sliding into dark hopelessness while equally blocking careless complacency or persisting unchecked in harm.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التفاؤل الواقعي وأثره في التكيف والصحة',
        headingEn: 'Psychological and Scientific Analysis: Realistic Optimism and Coping',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت الورقة الكلاسيكية لمايكل شاير وتشارلز كارفر عام ألف وتسعمائة وخمسة وثمانين في «علم النفس الصحي» أساسًا علميًا رصينًا لفهم أثر التوقعات الإيجابية الواقعية في الصحة والتكيف؛ إذ ارتبط التفاؤل المتزن بزيادة المثابرة عند مواجهة العقبات، واستخدام استراتيجيات حلّ المشكلات بدل الانسحاب التجنّبي، وتحسن مؤشرات التكيف الجسدي والنفسي. وتتكامل هذه الصورة مع العلاج المعرفي السلوكي (بيك) في مواجهة «التفكير الكارثي وتوقع الأسوأ دائمًا» الذي يُثقل مرضى القلق والاكتئاب، ومع حدود علمية صريحة ترفض «الإيجابية السامة» التي تُجبر المتألم على الابتسام وتنكر حقه في الحزن، ولا تزعم أن التفاؤل يشفي الأمراض العضوية دون دواء. وتوضّح أبحاث التفاؤل الواقعي أن توقع الخير القائم على الجهد والأمل المرن يرتبط بقدرة أعلى على التكيف مع الأزمات الصحية والمالية، بخلاف التفاؤل الأعمى الذي يتجاهل المخاطر الواضحة أو اليأس الذي يعطّل المبادرة تمامًا.',
        bodyEn:
          'Scheier and Carver’s foundational 1985 Health Psychology paper established that generalized optimistic expectancies predict active problem-focused coping, stronger persistence during illness or adversity, and healthier adjustment compared with fatalistic avoidance. Those findings align smoothly with Beck’s cognitive-behavioral work dismantling rigid pessimistic biases (“Nothing will ever improve”) that deepen anxiety and depression. Candid scientific limits guard against “toxic positivity”: realistic hope honors real grief and hard facts rather than forcing fake smiles, and positive expectation never cures serious medical disease without evidence-based treatment. Research on dispositional optimism demonstrates that grounded hopeful expectancy correlates with stronger adaptation during health and financial stressors—distinct from blind optimism that ignores real danger or bleak hopelessness that shuts down action altogether.',
        citationIds: ['REF-P-003', 'REF-P-073'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: استبدال التفسير العقابي بالأمل المسؤول',
        headingEn: 'Everyday Practical Application: Replacing Punitive Dread With Active Hope',
        epistemicTag: 'I',
        bodyAr:
          'تتجسد هذه الفضيلة عمليًا عند النكسات — مرض، فشل مهني، فقدان، أو زلة — بتعديل الحوار الداخلي: بدل جملة «هذا انتقام ونهاية طريقي»، جرّب «أمرٌ صعب أُعاني منه الآن، وأسأل الله العون وأتحرك في خطوة علاج أو إصلاح متاحة». كما يساعد تدوين مواقف سابقة ظننتَها مسدودة ثم انفرجت بعد حين في تذكير الدماغ بأن المستقبل أوسع من ضيق اللحظة الراهنة. ومن الأخطاء الشائعة تحويل الوعظ إلى اتهام للمحزون بأنه «يُسيء الظن بالله» لأنه يشعر بالألم أو يتناول دواء اكتئاب. وعندما يطول الظلام النفسي وتغيب القدرة على رؤية أي أمل أو تظهر أفكار إيذاء النفس، فإن التواصل الفوري مع طبيب أو مختص نفسي هو أول أبواب الفرج والأمان. ويُبنى حسن الظن الواعي عبر تذكّر التجارب السابقة التي انفرجت بعد ضيق وبقاء القلب مفتوحًا لفكرة اللطف والرحمة الإلهية عند التعثر البشري. ومن تمام الإنصاف مع النفس ومع الخالق أن يُقرن الرجاء بالعمل والتوبة الصادقة وحسن التعامل مع الناس، لا باتخاذ حسن الظن غطاءً للكسل أو التواكل أو رفض المراجعة والتعلم عند ظهور أخطاء واضحة تستدعي التصحيح والتطوير. وتشعر النفس بقرب هذا الأمل العملي حين يستبدل المرء حديث القنوط («لا أمل في إصلاحي بعد الآن») بلغة التدرج والصدق («أخطأت، وسأستغفر وأعيد تنظيم السبب وأبدأ من خطوة اليوم»). كما يثمر نشر لغة الرجاء العاقل داخل الأسرة — دون استخفاف بالمسؤولية — مناخًا نفسيًا أكثر أمانًا يشجّع المخطئ على الاعتراف وطلب المساعدة بدل التستر خوفًا من الرفض القاسي والوصم الطويل. وعبر الجمع بين الرجاء الواقعي والأخذ بالأسباب النافعة واللجوء إلى التوبة الصادقة، يحتفظ القلب بمرونته وشجاعته مهما تعاقبت العثرات وتأخرت النتائج المنتظرة في الحياة. وتبقى هذه النظرة الرحيمة درعًا نفسيًا يمنع الانهيار، ويجدّد العزم الصادق عند كل اختبار جديد أو عثرة مفاجئة في الطريق.',
        bodyEn:
          'During illness, job loss, grief, or personal failure, practice shifting the internal narrative: trade “This is punishment and the end of everything” for “This is genuinely hard right now, and I can take one healing or repair step while trusting better days may come.” Keeping a brief list of past crises that eventually eased reminds memory that future horizons stretch wider than today’s fog. Never scold grieving or depressed loved ones as “lacking faith in God” because they hurt or take medication. When darkness lingers for weeks, steals all hope, or brings thoughts of self-harm, reaching out immediately to a physician, therapist, or crisis support opens a real door toward safety. Grounded hopeful trust grows through recalling past seasons where hardship gradually eased and keeping the heart open to divine mercy after human slips. Ethical honesty always pairs hope with active effort, sincere repair, and fair treatment of people—never misusing optimism as an excuse for laziness, neglect, or refusing to learn when clear mistakes demand correction. That realistic hope takes shape whenever bleak self-verdicts ("I am beyond repair") yield to humble recovery ("I fell short; I will seek forgiveness, adjust the cause, and begin today’s honest step"). Sharing grounded hope inside families—without brushing past accountability—creates a safe climate encouraging honest confession and help-seeking rather than hiding mistakes out of terror of harsh rejection. Pairing grounded hope with sincere repair and practical action shields the heart from both numb despair and careless presumption—keeping courage, humility, and readiness to begin again warmly alive even after costly setbacks or long waits. That steady, grounded hopefulness keeps humility close, softens shame after setbacks, and renews practical courage to begin again wisely across every season of life.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'حسن الظن بالله يبرر ترك العمل وإهمال التوبة والأسباب.',
      'الشعور باليأس أو الحزن في أوقات الاكتئاب دليل على رفض الإيمان.',
    ],
    misconceptionsEn: [
      'Trusting God’s mercy excuses skipping effort, accountability, and precaution.',
      'Struggling with hopelessness during depression proves rejection of faith.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين حسن الظن والتمنّي المذموم؟',
        a: 'حسن الظن يقترن بالسعي والإصلاح والأمل، أما التمني فكسل وإصرار على الخطأ مع انتظار النتيجة دون جهد.',
      },
    ],
    faqsEn: [
      {
        q: 'What distinguishes grounded hope from wishful presumption?',
        a: 'Grounded hope pairs trust with sincere repair and effort; wishful presumption keeps hurting or stalling while expecting effortless rescue.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-008', 'REF-P-003', 'REF-P-073', 'REF-I-001'],
  },

  // 9. M02.B04.C01.S01.A13 — إصلاح النية
  'M02.B04.C01.S01.A13': {
    articleId: 'M02.B04.C01.S01.A13',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: تجديد القصد في العادات اليومية المتكررة',
        headingEn: 'Framing the Topic: Renewing Intention Inside Ordinary Daily Work',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مهارة «إصلاح النية»، أي المراجعة الهادئة واللطيفة للهدف الكامن خلف أفعالنا اليومية المعتادة كالعمل والتربية والدراسة والرعاية المنزلية والعبادات. فالنية ليست شرطًا شكليًا يُنطق مرة واحدة عند بداية المشروع ثم يُنسى، بل بوصلة حية تنحرف تدريجيًا تحت ضغط الروتين والإرهاق والتنافس وحب التقدير، فتحتاج إلى إعادة ضبط بسيطة تعيد للفعل معناه وكرامته. والسؤال المركزي هنا هو: كيف نجدّد النية بواقعية وهدوء دون أن نقع في تكرار وسواسي مُرهق أو شلل يمنع الإنجاز؟ فإصلاح النية هو المحرّك الهادئ الذي يمنح الأفعال اليومية المتشابهة عمقًا وصدقًا، ويحرس السلوك من التقلب عند تغير الظروف أو انعدام الرقابة الخارجية.',
        bodyEn:
          'This entry explores reforming intention: the calm, steady recalibration of why we carry out everyday roles—work, parenting, study, caregiving, and worship. Intention is rarely a one-time checkbox ticked once at the start and forgotten; like a compass inside daily noise, fatigue, and rivalry, it drifts subtly and benefits from gentle course correction restoring meaning and dignity. The guiding question asks how people renew purpose practically without falling into compulsive re-checking or anxious paralysis. Reforming intention is the quiet engine giving ordinary daily tasks ethical depth and steadiness, shielding conduct from swaying whenever circumstances shift or supervision disappears.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: تحويل العادات المألوفة إلى عبادات نافعة بالقصد الصادق',
        headingEn: 'Scriptural Foundation: Turning Ordinary Care Into Meaningful Service',
        epistemicTag: 'Q',
        bodyAr:
          'ينطلق هذا الباب من الحديث النبوي العظيم المتفق عليه في صحيحي البخاري ومسلم: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى»، وما ورد من أن المؤمن يؤجر حتى على اللقمة يضعها في فيِ امرأته متى احتسب نفع أسرته. وقد وضّح المحاسبي في «الرعاية لحقوق الله» وابن عاشور في «التحرير والتنوير» أن إصلاح النية ليس فقط درءًا للرياء، بل توسيعٌ للمعنى يحوّل العمل المهني، وإماطة الأذى، والنوم المبكر، ومساعدة الوالدين إلى أعمال ذات قيمة باقية. مع التفرقة المنهجية بين النية الشرعية الباطنية وبين صياغة الأهداف القياسية في علم الإدارة. ويرتبط ذلك بأن النية الصادقة لا تلغي الأخذ بالأسباب ولا تنفي حق الإنسان في الأجر الكريم أو الفرح بالنجاح المباح مع حفظ أولوية القصد الصالح.',
        bodyEn:
          'Foundational prophetic wisdom agreed upon in Sahih al-Bukhari and Sahih Muslim anchors deed value in intention, broadened by the uplifting narration that even nourishing one’s spouse carries reward when done with loving stewardship. Classical insights from al-Muhasibi and Ibn Ashur highlighted that renewing intention does more than guard against showmanship—it widens daily life with meaning, turning honest trades, early sleep, gentle parenting, and small kindnesses into dignified service. Sound methodology keeps spiritual intention distinct from mechanical workplace KPIs. Pure intention never cancels diligent effort, fair livelihood, or wholesome joy in success; it simply orders priorities honestly beneath enduring integrity.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: وضوح القيم والأهداف والوقاية من وسواس النية',
        headingEn: 'Psychological and Scientific Analysis: Values Alignment Versus Compulsive Checking',
        epistemicTag: 'P',
        bodyAr:
          'تُثبت أبحاث نظرية تقرير المصير لرايان وديسي عام ألفين وأدبيات العلاج المعرفي السلوكي (بيك) أن ربط المهام اليومية الروتينية بقيم شخصية واضحة («أعمل هنا لأعيل أسرتي وأخدم المرضى بأمانة») يعزز الإحساس بالمعنى ويخفض خطر الاحتراق الوظيفي والملل المزمن. وفي الجانب المقابل ينبّه الدليل التشخيصي الخامس وممارسات العلاج السلوكي إلى أن بعض المصابين بالوسواس القهري الديني يكررون «تجديد النية» عشرات المرات قبل كل عمل أو صلاة فيزداد توترهم وتتشوش حياتهم. لذا تظل الحدود العلمية صريحة: تكفي نية هادئة واحدة عند الإقدام ولا يجوز تحويلها إلى طقس قهري. وتُبرز أبحاث الدافعية والتكامل الشخصي أن وضوح القصد القيمي وربط المهمة اليومية بمعنى يتجاوز المكافأة الفورية يضاعفان قدرة الإنسان على الثبات الأخلاقي ويقلّلان الإحساس بالفراغ والضجر عند أداء المسؤوليات الروتينية المتكررة.',
        bodyEn:
          'Self-determination research by Ryan and Deci (2000) and cognitive-behavioral frameworks (Beck) confirm that linking routine work to authentic personal values (“I do this shift to care honestly for patients and support my family”) sustains vitality, meaning, and resilience against burnout. Clinically, DSM-5-TR cautions that religious scrupulosity frequently hijacks intention renewal, trapping sufferers in repeating prayers or pausing tasks dozens of times trying to “feel” pure enough. Clear boundaries protect peace: one quiet orientation before acting suffices, never compulsive checking. Motivation and identity-integration studies show that clarifying core purpose and connecting daily duties to enduring values substantially strengthens ethical consistency while softening boredom and emptiness during repetitive responsibilities.',
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-054'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: صيغة الجملة الواحدة في بداية اليوم والعمل',
        headingEn: 'Everyday Practical Application: The One-Sentence Morning Orientation',
        epistemicTag: 'I',
        bodyAr:
          'يمكن تجديد النية بسهولة دون إطالة عبر ثلاث لحظات يومية: صباحًا بجملة قصيرة («اللهم اجعل عملي اليوم نافعًا وأمينًا»،)، وعند تحوّل النقاش إلى جدال أو غضب باستحضار سؤال «هل أريد الحق والصلح أم أريد الفوز الشخصي؟»، ومساءً بتذكّر أن الكمال لله وأن السعي الصادق كافٍ للراحة والنوم. ومن الأخطاء الشائعة انتظار شعور قلبي استثنائي قبل أداء الواجب أو إيقاف المشروع لأن الدافع فيه مادي ومهني أيضًا؛ فالنية المتعددة الطيبة (كسب رزق حلال مع نفع الناس) أمر طبيعي ومحمود. وإذا تحول إصلاح النية إلى إعادة متكررة للوضوء أو الصلاة أو المهام، فتوجيه المختص النفسي يوقف الحلقة المرهقة بفاعلية. وعمليًا لا تحتاج النية إلى طقوس لفظية معقدة بل إلى وقفة صمت ثانية قبل الأعمال المحورية يتساءل فيها المرء: لم أبدأ هذا العمل؟ وكيف أجعله نافعًا وأمينًا؟ وعند اكتشاف تسلّل رغبة في التباهي أو الانتقام أثناء الطريق، يُعدَّل المسار بلطف وتُستأنف الخطوة بإخلاص. كما ينفع تعليم الأبناء ربط الدراسة والمساعدة الأسرية بنفع النفس والمجتمع حتى يتشكل وازع داخلي ناضج يصمد طويلًا. وتظهر سهولة هذه الممارسة حين يدرك الإنسان أن النية ليست خوفًا دائمًا من الرياء، بل بوصلة مرنة تُصلَح كلما مالت وتُثبَّت عند كل انتقال كبير كالعمل أو الدراسة أو الزواج أو مساعدة الناس. ومع الوقت تخفّ صراعات الدوافع الداخلية، ويشعر المرء بانسجام حقيقي بين قيمه وسلوكه يمنحه شجاعةً أكبر وقلقًا أقل أمام آراء المراقبين واختلاف التقديرات البشرية. ومن أيسر الوسائل لتثبيت النية ربط الأعمال المعتادة كالطبخ والتدريس وخدمة الوالدين ورعاية الأبناء بنفع حقيقي مقصود يخرجها من الرتابة اليومية إلى دائرة المعنى والأجر الكريم. وكلما صفت النية سهل على الإنسان الثبات والإنصاف والاعتدال، وتضاءلت رغبته في المقارنة السلبية أو استدرار المديح المؤقت من الآخرين في حياته اليومية. وبذلك تصبح الاستقامة اليومية ثمرةَ قصدٍ صافٍ راسخ يجمع بين الطمأنينة والفاعلية.',
        bodyEn:
          'Renewing intention stays light inside three everyday moments: a one-sentence morning orientation (“Let today’s work be honest and useful”); asking during heated debates whether you seek truth and repair or merely winning; and ending the night acknowledging that sincere effort suffices for peaceful rest. Two myths deserve letting go: waiting for a dramatic spiritual glow before doing your duty, or feeling guilty because honest pay and human care coexist as motives—multiple wholesome motives are healthy. Whenever intention renewal turns into repeating prayers, rituals, or work steps compulsively, consulting a clinician breaks the exhausting loop safely. In practice, reforming intention needs no elaborate ritual—just a quiet two-second pause before meaningful tasks asking why one is acting and how to keep the work honest and useful. Whenever vanity or spite creeps in mid-course, gently resetting direction lets good work continue cleanly. Helping children link study and chores to personal growth and family service nurtures a mature inner compass built to last. The practice turns surprisingly natural once seen not as fearful suspicion of hidden motives, but as a flexible compass gently recentered at major transitions—work, study, marriage, or service. Over time, inner friction fades and stronger alignment between stated values and everyday conduct brings quiet courage and markedly less anxiety over shifting human opinions. One accessible habit involves tying ordinary routines—teaching, cooking, caring for elders, parenting, or diligent office work—to clear service and honest worth, lifting routine effort out of flat monotony into steady meaning. Gentle recalibration whenever motives drift keeps work honorable, calm, and resistant to shifting praise, exhaustion, or comparison. Clear intention gradually reduces inner conflict, softens craving for fleeting applause, preserves ethical steadiness during unseen work, and anchors everyday duties inside honest, durable meaning and service to others. Consistent renewal keeps intentions clean, steady, humble, and resilient across long-term commitments and quiet unseen sacrifices.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إذا شاب العمل الدنيوي رغبة في راتب جيد أو تقدير مهني فسدت نيته كليًا.',
      'صحة النية تتطلب النطق بها وتكرارها عدة مرات قبل كل فعل.',
    ],
    misconceptionsEn: [
      'Wanting fair pay or professional respect automatically spoils an otherwise honest motive.',
      'Valid intention requires repeating spoken formulas multiple times before every task.',
    ],
    faqsAr: [
      {
        q: 'هل يُشترط التلفظ بالنية بصوت مسموع؟',
        a: 'لا؛ محل النية هو القصد الواعي في القلب عند الشروع في الفعل، والتلفظ المتكرر قد يفتح باب الوسواس لدى البعض.',
      },
    ],
    faqsEn: [
      {
        q: 'Must intention be spoken aloud repeatedly to count?',
        a: 'No—intention resides in quiet conscious purpose when starting an action; repetitive formulas can actually fuel scrupulosity.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-P-054', 'REF-I-001'],
  },

  // 10. M02.B05.C01.S01.A08 — أثر العبادة في السلوك والاتزان النفسي
  'M02.B05.C01.S01.A08': {
    articleId: 'M02.B05.C01.S01.A08',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: العبادة كبناء أخلاقي وتوازني لا كبديل عن العلاج الطبي',
        headingEn: 'Framing the Topic: Worship as Character Formation, Never a Replacement for Care',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل الأثر المتوقع للعبادات المشروعة — كالصلاة والزكاة والصوم والذكر والدعاء — في تهذيب السلوك، وتهدئة القلق، وبناء الروابط الاجتماعية. ويفرض الصدق العلمي والأمانة الشرعية منذ البداية رسم حدّ فاصل واضح: فالعبادة مصدر عظيم للمعنى والأمل والانتظام الأخلاقي، لكنها ليست «حبة سحرية» تمنع الإصابة بالمرض النفسي أو العضوي، ولا تُلغي الحاجة إلى الطبيب أو الدواء أو العلاج النفسي عند ظهور الأعراض السريرية. والسؤال المركزي هنا هو: كيف تتفاعل الممارسة التعبدية الصادقة مع الخلق اليومي والاتزان النفسي بصورة واقعية تحفظ الإيمان والكرامة والعلم؟ ويستعيد هذا المدخل المعنى التربوي والاتزاني للعبادة بوصفها غذاءً متكاملًا للروح والوعي والأخلاق، وليست طقسًا منفصلًا عن رعاية الأسرة أو صيانة الكرامة والعمل المتقن.',
        bodyEn:
          'This closing entry explores how consistent Islamic practices—prayer, charity, fasting, remembrance, and supplication—shape daily ethics, emotional steadiness, and community bonds. Honesty sets an essential boundary from line one: worship offers deep meaning, hope, rhythm, and moral grounding, yet it is never a magic shield immunizing believers from biological or psychological illness, nor does it replace doctors, therapy, or medication when clinical symptoms arise. The central question asks how sincere worship interacts with everyday character and mental balance honestly—honoring both faith and evidence-based healthcare. This entry restores the integrative role of worship as living nourishment for spirit, awareness, and character—never an isolated ritual divorced from family care, dignity, or conscientious work.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: ربط صحة أثر العبادة باستقامة المعاملة والرحمة',
        headingEn: 'Scriptural Foundation: Connecting True Worship to Justice and Kindness',
        epistemicTag: 'Q',
        bodyAr:
          'يقيس القرآن الكريم ثمرة العبادة بأثرها في الأخلاق وضبط النفس؛ قال تعالى في سورة العنكبوت (الآية الخامسة والأربعين): ﴿إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ﴾، وعلّل الصوم في سورة البقرة (الآية الثالثة والثمانين بعد المئة) بالتقوى وضبط الهوى، والزكاة بالتطهير والتزكية. كما حذّر الهدي النبوي المتفق عليه في الصحيحين من انفصال الطقوس عن العدل مع الناس، ومنبّهًا أن الظلم والغيبة وأكل الحقوق تذهب بثمار الأعمال الظاهرة. وقد أكّد المحاسبي وابن عاشور أن غاية الشعائر إحياء الضمير والرحمة لا إرهاق البدن بالتكلف أو الادعاء بأن كل مريض نفسي مقصّر في عبادته. ولذا ينبّه العلماء دائمًا إلى مراجعة أثر العبادة في الأخلاق العملية؛ فالممارسة المتوازنة تزيد اللين والعدل والصدق ولا تورث القسوة أو التعالي على الناس.',
        bodyEn:
          'The Quran measures worship’s living fruit in moral restraint and compassion: Surah al-Ankabut (29:45) links prayer with turning away from indecency and harm, Surah al-Baqarah (2:183) connects fasting to mindful restraint, and obligatory charity purifies wealth and solidarity. Agreed prophetic guidance warns starkly against severing ritual from justice, noting how cruelty, backbiting, and cheating empty outward devotion. Classical scholars including al-Muhasibi and Ibn Ashur affirmed that rites exist to awaken conscience and mercy—never to crush bodies under harshness or imply that struggling with illness reflects weak devotion. Classical scholars therefore measure worship’s maturity directly through ethical conduct: balanced practice deepens gentleness, justice, and honesty rather than harshness or pride.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: نتائج الأبحاث في الدين والصحة النفسية وحدودها',
        headingEn: 'Psychological and Scientific Analysis: Religion–Health Evidence and Limits',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر المراجعات العلمية الموسّعة — ومن أبرزها «دليل الدين والصحة» لكوينغ وزملائه، وإطار بارغامنت حول التكيف الديني، ونموذج العلاج النفسي المتكامل إسلاميًا لرشيد وكيشافارزي وزملائهما، مع مراعاة إرشادات الدليل التشخيصي الخامس — وجود ارتباطات إيجابية معتدلة وموثقة بين الممارسة الدينية المتزنة المدعومة بالمعنى والانتماء المجتمعي وبين انخفاض بعض مؤشرات القلق والاكتئاب وتحسن التكيف مع الشدائد. غير أن الأمانة البحثية تبرز حدودًا جوهرية: معظم هذه الدراسات ارتباطية لا تُثبت السببية المطلقة، كما أن «التدين القاسي» القائم على الخوف والعقاب قد يزيد الضيق النفسي بدل تخفيفه، ومن ثم تبقى العناية الطبية السريرية ركيزة مستقلة ولازمة. وتؤكّد الأدبيات البحثية حول الممارسات الدينية والتأمل المنتظم أن الإيقاع الثابت للعبادة المرتبط بالمعنى الأخلاقي والانتماء الجماعي يوفّر دعمًا ملموسًا لتنظيم التوتر وتعزيز التماسك النفسي والاجتماعي، مع اختلاف الأثر بحسب جودة الفهم وطريقة الممارسة.',
        bodyEn:
          'Extensive scholarly reviews—including Koenig’s Handbook of Religion and Health, Pargament’s coping research, and Keshavarzi and colleagues’ Traditional Islamically Integrated Psychotherapy model alongside DSM-5-TR guidance—report modest, reliable positive associations between balanced, supportive religious engagement and lower distress, stronger social support, and healthier coping during adversity. Research rigor insists on candid limits: most findings are correlational rather than universal causal cures; harsh, guilt-ridden religiosity actually correlates with greater anxiety and distress; and clinical care remains an indispensable, independent pillar when disorders occur. Empirical studies on structured religious practice and regular contemplation show that steady worship joined to ethical meaning and supportive community provides meaningful scaffolding for stress regulation and social cohesion, with outcomes shaped closely by how practices are understood and lived.',
        citationIds: ['REF-P-001', 'REF-P-008', 'REF-P-028', 'REF-P-059'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: قياس ثمرة العبادة باللين لا بإحصاء الساعات',
        headingEn: 'Everyday Practical Application: Judging Fruit by Kindness and Steadiness',
        epistemicTag: 'I',
        bodyAr:
          'أصدق مقياس عملي لأثر العبادة على توازننا النفسي هو ملاحظة السلوك بعد انتهاء الشعيرة: هل أصبحتُ أكثر هدوءًا مع أسرتي؟ أصدق في عملي ومواعيدي؟ أرحم بنفسي وبالضعفاء؟ وتساعد خطوات بسيطة على تحقيق هذا الأثر: أداء الصلاة بتمهّل هادئ من غير عجلة، واستثمار الذكر في فترات الانتظار والضغط لتهدئة التوتر، وربط الصدقة والزيارة بالآخرين بكسر العزلة والشعور بالمعنى. ومن الأخطاء المؤذية نصح مريض باكتئاب شديد أو ذهان بالتوقف عن الدواء والاكتفاء بالرقية أو قيام الليل؛ فالعلاج الطبي والتعبدي يتعاونان ولا يتعارضان، والجمع بينهما هو أصدق معاني الأمانة والرحمة. ويتحقق هذا الأثر الاتزاني حين تُمارس العبادة بحضور ورفق وتوازن يحفظ حقوق البدن والأسرة والعمل، لا بصورة شكلية متسارعة ولا بقسوة استنزافية تقطع الإنسان عن محيطه. ومن علامات صدق أثرها العملي أن يرى المرء في يومه تحسّنًا ملموسًا في ضبط الغضب، وصدق الحديث، وأداء الحقوق، والرحمة بالضعفاء. وعندما يتعذر الشعور بالطمانينة بسبب اضطرابات نفسية كالاكتئاب أو الوسواس القهري أو الصدمات، يبقى طلب العلاج الطبي والنفسي المتخصص سبيلًا مشروعًا مكمّلًا للعبادة لا مناقضًا لها. كما ينفع الحرص على البيئة الجماعية السليمة في المسجد والأسرة ومكان العمل؛ لأن الإيقاع المشترك للعبادة والذكر والتواصل المحترم يعزز الإحساس بالانتماء ويخفض الشعور بالعزلة، مع الانتباه لعدم تحميل الإنسان ما لا يطيق بدعوى المثالية الروحية. وحين تجتمع السكينة الإيمانية مع الوعي النفسي والرعاية الطبية عند الحاجة، ينال الإنسان أوسع أسباب التماسك والعافية المستدامة. وبهذا التكامل الواقعي بين هدي الوحي ومعطيات العلم النفسي الرصين، تتحول العبادة اليومية من واجب منفصل إلى مرساة سكينة واتزان تنعكس رحمةً وصدقًا وأمانةً في سائر العلاقات والمواقف. وبهذا يثمر التوازن العملي راحةً للضمير وسلامةً في المعاملة واتساقًا واضحًا بين القول والعمل.',
        bodyEn:
          'The clearest test of worship’s lived fruit appears right after stepping off the prayer mat: am I gentler with family, more truthful at work, steadier under delay, and kinder to myself and the vulnerable? Simple habits deepen that benefit: praying unhurriedly rather than rushing, weaving brief remembrance into commutes and tense waits, and letting charity and community visits counter loneliness with real purpose. One dangerous mistake must never stand: urging someone with major depression, panic, or psychosis to stop prescribed medication and rely solely on prayer or ritual recitation. Faith and competent healthcare work best as trusted allies, never rivals. That steadying fruit flourishes when worship is lived with quiet presence, moderation, and faithful care for body, family, and work—neither rushed mechanically nor driven with harsh exhaustion that isolates a person from loved ones. Real markers show up in everyday conduct: gentler anger control, truthful speech, kept obligations, and mercy toward the vulnerable. Whenever depression, obsessive-compulsive distress, or trauma dims inner peace despite sincere practice, seeking licensed medical and psychological care stands as a harmonious, legitimate partner to faith. Healthy communal rhythm across mosque, home, and workplace strengthens this effect further, turning shared practice and respectful fellowship into sturdy protection against loneliness without demanding exhausting spiritual perfection. When grounded faith cooperates calmly with psychological literacy and licensed medical care whenever needed, individuals gain the broadest, most sustainable foundation for human resilience and well-being. Through that sober harmony linking revealed practice with sound psychological understanding, daily worship operates not as an isolated duty but as a steady anchor of equilibrium—showing visibly in gentler temper, cleaner honesty, kept trusts, and deeper care for vulnerable neighbors.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إصابة الإنسان المتدين بالاكتئاب أو القلق تعني أن عبادته غير مقبولة أو ناقصة.',
      'الممارسة الدينية تغني تمامًا عن الأدوية النفسية أو جلسات العلاج المختص.',
    ],
    misconceptionsEn: [
      'A devout believer developing depression or anxiety proves their worship is rejected or flawed.',
      'Consistent religious devotion eliminates any need for therapy or psychiatric medication.',
    ],
    faqsAr: [
      {
        q: 'هل يُقاس نجاح العبادة في الحياة النفسية بسرعة ذهاب الحزن؟',
        a: 'لا؛ الحزن والابتلاء جزء من الحياة، وثمرة العبادة هي العون على الاحتمال والحفاظ على الرحمة والاتزان والأمل وطلب العلاج عند اللزوم.',
      },
    ],
    faqsEn: [
      {
        q: 'Does worship’s value show up as instant disappearance of sadness?',
        a: 'No—grief and illness remain part of human life; worship nourishes meaning, steadiness, hope, and compassion while supporting proper care.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-008', 'REF-P-028', 'REF-P-059', 'REF-I-001'],
  },
};
