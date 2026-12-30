import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B03 Emotions (Part B: A06, A07, A14)
 */

const PHASE40_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ج من المرحلة الأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع ربط مباشر للمراجع داخل المتن وتكييف البنية مع طبيعة الموضوع.';
const NOTE_EN =
  'Re-authored in Phase 40 Batch 2C (v40.0.0) under the flexible encyclopedic quality standard established in v39.0.0, with topic-adapted structure and direct in-text citation binding.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 40 quality verification; human Sharia, psychological, and linguistic specialist reviews have not started yet.';
const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V40_M03_B03_B: Record<string, FullArticleContent> = {
  'M03.B03.C01.S01.A06': {
    articleId: 'M03.B03.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفصل بدقة بين الغيرة الطبيعية الواقية، والحسد المذموم، والغيرة المرضية القائمة على التملك.',
      importanceEn: 'Separates protective natural jealousy, destructive envy, and controlling possessiveness.',
      scopeAr: 'الغيرة والحسد والمقارنة الاجتماعية، التمييز النفسي والشرعي، والتحويل العملي إلى غبطة ومروءة.',
      scopeEn: 'Jealousy vs. envy vs. comparison, empirical and Islamic distinctions, and channeling energy into healthy gratitude.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد النطاق يتكامل مع باب الحسد والمقارنات في المجلد الثاني.',
      sizeRationaleEn: 'Focused subtopic complementing earlier envy and social comparison discussions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الغيرة بين فطرة الحماية وشَرَك التملك والحسد',
        headingEn: 'Jealousy Between Protective Care, Possessiveness, and Envy',
        epistemicTag: 'I',
        bodyAr:
          'يُخلط كثيرًا في الكلام اليومي بين ثلاثة معانٍ متقاربة لفظًا مختلفة جذريًا في حقيقتها الأخلاقية والنفسية: «الغيرة الفطرية المتزنة» التي تنبّه الإنسان إلى قيمة علاقة أو حرمة أو كرامة تستحق الصون والعدل؛ و«الحسد» الذي يشتهي زوال نعمة الغير ويؤلم صاحبه تفوق الآخر؛ و«الغيرة التملكية أو المرضية» التي تحاصر الشريك أو الصديق بالشك والمراقبة والتجسس دون بينة وتقضي على الأمان. وحين يغفل الإنسان هذا التفريق، قد يبرر سلوكًا مؤذيًا ومسيطرًا بوصفه «غيرة شريفة»، أو يعاقب نفسه بالذنب لمجرد شعور عابر بعدم الأمان في علاقة مهمة. والفهم الرصين يضع كل معنى في موضعه الصحيح ليحفظ الكرامة ويمنع الظلم.',
        bodyEn:
          'Everyday speech frequently blurs three distinct realities: balanced protective jealousy guarding genuine respect, commitment, or dignity; envy aching over another person’s blessing and wishing it gone; and controlling or pathological jealousy policing a partner or friend through groundless suspicion and surveillance. Collapsing these categories invites real harm—either excusing abusive control as "honorable care," or shaming oneself for a fleeting pang of insecurity inside a cherished relationship. Careful distinction restores moral clarity and emotional fairness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'علم نفس المقارنة الاجتماعية والحسد وخوف الفقد',
        headingEn: 'Research on Social Comparison, Envy, and Attachment Security',
        epistemicTag: 'P',
        bodyAr:
          'أوضحت المراجعة الشاملة لريتشارد سميث وسونغ هي كيم أن الحسد يتغذى أساسًا من مزيج المقارنة الاجتماعية المؤلمة والشعور بالنقص أو بعدم الإنصاف، فيما أوضح ليون فستنغر في نظريته الكلاسيكية ميل الإنسان التلقائي لتقييم نفسه بمقارنتها بالآخرين — وهو ميل تضاعفه منصات التواصل الحديثة بصور منتقاة ومجمَّلة. أما الغيرة العلائقية، فترتبط بدرجة كبيرة بأبحاث التعلق عند هازان وشيفر؛ إذ يشتد القلق والتفتيش المرهق حين يشعر الفرد بهشاشة الأمان أو يحمل جراح خيانة سابقة غير معالَجة. ويبرز البحث النفسي أن المراقبة القهرية لا تولّد طمأنينة أبدًا، بل تدفع الشريك إلى الانكماش وتؤجج حلقة الارتياب.',
        bodyEn:
          'Richard Smith and Sung Hee Kim’s comprehensive review traces envy to painful social comparison paired with perceived inferiority or unfairness, building on Leon Festinger’s classic observation that humans continually benchmark themselves against peers—a reflex intensified dramatically by curated social media feeds. Relational jealousy also connects closely to attachment patterns studied by Hazan and Shaver: vigilance spikes when perceived emotional safety feels fragile or old betrayal remains unhealed. Crucially, research confirms compulsive checking never produces lasting reassurance; it erodes trust and feeds suspicion.',
        citationIds: ['REF-P-066', 'REF-P-068', 'REF-P-084'],
      },
      {
        key: 'heritage',
        headingAr: 'الغيرة المحمودة والنهي عن التجسس والظن السيئ في الإسلام',
        headingEn: 'Dignified Jealousy vs. Forbidden Suspicion in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يميّز التراث النبوي بوضوح قاطع بين غيرة تحفظ الحقوق والحدود بإنصاف ووقار، وبين غيرة مفرطة في غير ريبة وصفها الحديث النبوي بأنها غيرة يبغضها الله لأنها تُفسد المودة وتبث الاتهام بلا برهان. كما جاء القرآن بالنهي الصريح عن التجسس والظن السيئ، فأغلق الباب أمام تحويل الشك الداخلي إلى تفتيش وفضح وأذى. وأما الحسد فيُعالَج بالامتنان والغبطة الطيبة — أي تمني مثل الخير دون تمني زواله عن صاحبه — وباستحضار عدل الله في تقسيم الأرزاق والمواهب، وهو ما يؤصله الغزالي وابن القيم في علاج أدواء القلوب.',
        bodyEn:
          'Authentic Prophetic guidance draws a firm line between dignified jealousy honoring mutual fidelity and groundless suspicion—explicitly warning against jealousy devoid of evidence because it poisons affection and wrongs the innocent. Quranic commands forbidding spying and unjust conjecture likewise block turning inward anxiety into surveillance. Meanwhile, envy is softened by gratitude, generous admiration wishing similar good without depriving others, and trusting God’s fair distribution of gifts—central themes in classical works by al-Ghazali and Ibn Qayyim.',
        citationIds: ['REF-S-001', 'REF-Q-001', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'practice',
        headingAr: 'تحويل وخزة الغيرة إلى حوار صريح وشكر متزن',
        headingEn: 'Transforming Jealousy into Honest Dialogue and Gratitude',
        epistemicTag: 'I',
        bodyAr:
          'عندما تشعر بوخزة غيرة أو مقارنة، لا تتسرع باتهام الآخر أو فحص هاتفه؛ اسأل نفسك أولًا: ما الخوف الحقيقي أو الحاجة غير المشبعة خلف هذا الشعور؟ قد يكون احتياجًا لوقت أطول مع شريكك، أو لمساحة تقدير في عملك، أو لاسترداد عافيتك من مقارنة رقمية مرهقة. شارك الشعور بصدق وهدوء دون توجيه اتهام، ودع الدعاء والامتنان يصنعان طمأنينة أعمق. ومتى وصلت الغيرة إلى مراقبة قهرية أو تهديد أو تقييد للحياة المشروعة، فاستشارة مختص أسري أو نفسي خطوة حماية واجبة للجميع.',
        bodyEn:
          'When jealousy or comparison stings, resist rushing to accuse or inspect someone’s phone; ask quietly which genuine fear or unmet need hides underneath—perhaps a wish for quality time, recognition at work, or relief from draining social media feeds. Voice vulnerability calmly without blame, and practice gratitude to widen inner ease. Whenever jealousy turns into compulsive surveillance, intimidation, or isolating control, professional relational or clinical support protects everyone involved.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الغيرة المرضية ومراقبة الهواتف تثبت عمق الحب والوفاء.',
      'الاعتقاد بأن مجرد خطور مشاعر مقارنة عابرة يجعل صاحبها حسودًا خبيثًا.',
      'عدم التفريق بين حدود العفة والعدل وبين السيطرة والتضييق الظالم.',
    ],
    misconceptionsEn: [
      'Believing controlling surveillance proves deep love and loyalty.',
      'Assuming a brief passing pang of comparison makes someone a malicious person.',
      'Failing to distinguish dignified ethical boundaries from unfair restriction and control.',
    ],
    faqsAr: [
      {
        q: 'كيف أتعامل مع مقارنة نفسي المستمرة بأقراني؟',
        a: 'قلّص التعرض للحسابات التي تغذّي المقارنة، وحوّل تركيزك إلى ثلاث نعم يومية وإلى هدف واحد يتقدم بمستواك الشخصي.',
      },
      {
        q: 'متى تُعد الغيرة علاقة غير آمنة؟',
        a: 'حين تصبح مصحوبة بالتفتيش القهري، أو منع التواصل المشروع مع الأهل، أو التهديد اللفظي والجسدي، أو التشكيك الدائم دون دليل.',
      },
    ],
    faqsEn: [
      {
        q: 'What helps quiet constant comparison with peers?',
        a: 'Trim exposure to feeds fueling comparison, note three honest daily blessings, and track one personal goal measured against your own yesterday.',
      },
      {
        q: 'When does jealousy cross into an unsafe relationship?',
        a: 'When paired with compulsive monitoring, isolating someone from family, verbal or physical intimidation, or relentless groundless accusations.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-066', 'REF-P-068', 'REF-P-084', 'REF-Q-001', 'REF-S-001', 'REF-T-005', 'REF-T-008'],
  },

  'M03.B03.C01.S01.A07': {
    articleId: 'M03.B03.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الفارق الجوهري بين الذنب الأخلاقي البناء والعار المزمن الجالد للذات.',
      importanceEn: 'Clarifies the crucial line between constructive moral guilt and chronic paralyzing shame.',
      scopeAr: 'الذنب مقابل العار، التوبة وجبر الضرر، التعاطف الصحي مع الذات، والتمييز عن الوسواس والذنب الكاذب.',
      scopeEn: 'Guilt vs. shame research, repair and repentance, self-compassion, and distinguishing scrupulosity or false guilt.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد النطاق يعالج أحد أعمق مصادر الألم النفسي الصامت.',
      sizeRationaleEn: 'Focused subtopic addressing a central quiet driver of emotional pain.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الشعور بالذنب: بوصلة ضمير أم سوط عذاب؟',
        headingEn: 'Guilt: A Compass of Conscience or a Whip of Torment?',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ الشعور بالذنب وظيفتين متباعدتين تمامًا في حياة الإنسان؛ فهو في صورته السوية بوصلة ضمير حيّ تنبّهنا حين نخطئ في حق أنفسنا أو غيرنا، وتدفعنا إلى الاعتذار الصادق والإصلاح وتصحيح المسار. لكنه ينحرف إلى عبء ثقيل حين يتحول إلى «عار مزمن» أو «ذنب غير متناسب» يحوّل خطأً محددًا — أو حتى أمرًا خارجًا عن مسؤوليتنا أصلًا — إلى إدانة شاملة لهويتنا كلها. وهنا يشعر الإنسان بأنه «فاسد ولا يستحق الرحمة»، فيتقوقع في الخجل والهرب بدل النهوض والإصلاح. والفهم الواعي يفرّق دومًا بين الخطأ كفعل قابل للتوبة والتصحيح، وبين كرامة الإنسان وقدرته على البدء من جديد.',
        bodyEn:
          'Guilt plays two sharply different roles in human life. In its healthy form, it serves as a living compass alerting us when a word or deed violates conscience or harms another—prompting apology, restitution, and steadier future choices. It turns destructive when sliding into chronic shame or false guilt, converting a specific mistake—or even something outside our control—into a blanket verdict condemning our entire identity as unworthy of mercy. Clear understanding always separates a changeable wrongful act from human worth capable of renewal.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'أبحاث المشاعر الأخلاقية والتفريق بين الذنب والعار والتعاطف مع الذات',
        headingEn: 'Moral Emotions Research: Guilt vs. Shame and Self-Compassion',
        epistemicTag: 'P',
        bodyAr:
          'وثّقت جون برايس تانغني وزملاؤها في مراجعتهم المرجعية حول المشاعر الأخلاقية والسلوك الأخلاقي فارقًا حاسمًا بين «الذنب» و«العار»: فالذنب يركّز على السلوك («فعلتُ أمرًا خطأ») ويقترن غالبًا بالاعتذار والتعاطف وإصلاح الضرر، بينما يركّز العار على الهوية («أنا إنسان سيئ») ويقترن بالانسحاب والإنكار وأحيانًا الغضب الدفاعي. وتضيف أبحاث كريستين نيف عن التعاطف الصحي مع الذات أن معاملة النفس بعد الخطأ بلطف واقعي ومسؤول — لا بتبرير الخطأ ولا بتدمير الذات — تعزّز بالفعل تحمل المسؤولية والمبادرة للتصحيح. وفي سياق القلق والوسواس، يجب الانتباه كذلك إلى أن «الذنب القهري الزائد» قد ينشأ عن اضطراب يحتاج إلى رعاية سريرية متخصصة لا إلى جلد متكرر.',
        bodyEn:
          'Tangney, Stuewig, and Mashek’s landmark review of moral emotions established a decisive contrast between guilt and shame: guilt targets a specific behavior ("I did something wrong") and tends to motivate apology, empathy, and repair, whereas shame attacks core selfhood ("I am bad") and correlates with hiding, denial, or defensive anger. Kristin Neff’s research on self-compassion further demonstrates that meeting failure with honest kindness—neither excusing harm nor crushing oneself—actually strengthens accountability and growth. In anxiety and scrupulosity, excessive repetitive guilt can also reflect clinical obsessional patterns deserving specialized care rather than harsher self-punishment.',
        citationIds: ['REF-P-070', 'REF-P-069', 'REF-P-001'],
      },
      {
        key: 'islamic_grounding',
        headingAr: 'التوبة الصادقة وجبر الحقوق مقابل اليأس المذموم',
        headingEn: 'Sincere Repentance and Restitution Against Hopeless Despair',
        epistemicTag: 'T',
        bodyAr:
          'يجمع الإسلام بين يقظة الضمير في «النفس اللوامة» وبين رحمة واسعة تنهى عن القنوط من رحمة الله مهما عظم الذنب؛ فالتوبة النصوح حركة عملية شريفة تقوم على الندم المتزن والإقلاع وردّ الحقوق والعزم على الاستقامة، ثم إغلاق صفحة القنوط والاستمرار في العمل النافع. وقد نبّه ابن القيم في مدارج السالكين وابن تيمية في أمراض القلوب إلى أن إطالة اليأس واحتقار النفس لا تقرب إلى الله، بل تعطل التقدم وتُضعف الهمة وتستنزف الطاقة التي يجب أن تصرف في الإصلاح والخدمة.',
        bodyEn:
          'Islamic ethics honors the awakening conscience alongside vast mercy prohibiting despair regardless of past error. Sincere repentance is a dignified forward movement uniting honest regret, stopping harm, restoring rights owed, and returning peacefully to beneficial living. Classical scholars including Ibn Qayyim and Ibn Taymiyyah emphasized that prolonged despair and relentless self-hatred never draw a soul closer to God—they paralyze growth and drain energy better invested in repair and service.',
        citationIds: ['REF-Q-001', 'REF-T-008', 'REF-T-018'],
      },
      {
        key: 'practice',
        headingAr: 'اختبار عملي من أربع خطوات عند اشتداد الذنب',
        headingEn: 'A Four-Step Check When Guilt Weighs Heavily',
        epistemicTag: 'I',
        bodyAr:
          'اسأل أولًا: هل أنا مسؤول فعلًا عن هذا الضرر أم أحمل عبء خطأ غيري أو ظرف لا أملكه؟ ثانيًا: حدّد الخطأ بدقة دون تعميمه على كامل شخصيتك. ثالثًا: نفّذ خطوة إصلاح أو اعتذار أو استغفار واحدة ملموسة بدل الدوران الذهني المنهك. رابعًا: إذا أدّيت واجب التصحيح وبقي الذنب يعود بإلحاح ويعطّل نومك وعبادتك، فاستعن بمختص نفسي لمراجعة احتمال الذنب القهري أو الصدمة غير المعالَجة.',
        bodyEn:
          'Ask first: am I genuinely responsible for this harm, or carrying someone else’s mistake or an event beyond my control? Second, name the specific act without condemning your whole character. Third, take one concrete step of repair, apology, or repentance instead of circling in endless rumination. Fourth, once fair repair is complete, if relentless guilt keeps returning and disrupts sleep or daily peace, seek licensed clinical support to address possible scrupulosity or unresolved trauma.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن إطالة جلد الذات لسنوات دليل على التواضع والتقوى.',
      'تحميل النفس ذنب أخطاء الآخرين أو مصائب طبيعية خارجة عن الإرادة.',
      'الخلط بين الشعور بالذنب البناء وبين الوسواس القهري في الضمير والعبادات.',
    ],
    misconceptionsEn: [
      'Assuming prolonged self-punishment for years proves humility or piety.',
      'Taking moral blame for other people’s choices or events outside personal control.',
      'Confusing healthy conscience with obsessional guilt or religious scrupulosity.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي التوبة إذا كان الخطأ متعلقًا بحق شخص آخر؟',
        a: 'مع التوبة إلى الله، يلزم السعي الحكيم لرد الحق المادي أو الاعتذار الكريم بما لا يسبّب ضررًا أكبر للطرف الآخر.',
      },
      {
        q: 'لماذا أشعر بالذنب حتى حين أضع حدودًا صحية لحماية نفسي؟',
        a: 'لأن التعود على إرضاء الجميع يجعل كلمة «لا» تبدو كخيانة رغم أنها حق عادل ومسؤول لحفظ العلاقة والاتزان.',
      },
    ],
    faqsEn: [
      {
        q: 'Does repentance alone suffice when another person was wronged?',
        a: 'Alongside turning to God, honest repentance seeks restitution or a gracious apology whenever doing so does not cause further harm.',
      },
      {
        q: 'Why do I feel guilty when setting a fair healthy boundary?',
        a: 'Long habits of people-pleasing make a dignified "no" feel selfish at first, even when boundaries actually protect fairness and energy.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-069', 'REF-P-070', 'REF-Q-001', 'REF-T-008', 'REF-T-018'],
  },

  'M03.B03.C01.S01.A14': {
    articleId: 'M03.B03.C01.S01.A14',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'المدخل التطبيقي الجامع لكتاب المشاعر؛ يقدم خريطة علمية عملية لإدارة الانفعالات دون كبت ولا انفلات.',
      importanceEn: 'Integrative applied keystone of the Book of Emotions: regulating feelings without suppression or outburst.',
      scopeAr: 'نموذج عمليات تنظيم الانفعال عند غروس، الفارق بين الكبت وإعادة التقييم، النوم والجسد كحواضن انفعالية، والتوسط التزكوي.',
      scopeEn: 'Gross’s process model, suppression vs. reappraisal, sleep/bodily regulation, and classical Islamic moderation.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يربط بين جميع مشاعر المجلد الثالث ويهيئ لمرونة الصحة النفسية.',
      sizeRationaleEn: 'Major capstone entry uniting emotion literacy across Volume III with practical resilience.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'تنظيم الانفعالات: قيادة الموجة لا إيقاف البحر',
        headingEn: 'Emotion Regulation: Steering the Wave Rather Than Stopping the Sea',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني تنظيم الانفعالات أن يصبح الإنسان تمثالًا جامدًا بلا فرح ولا حزن ولا غضب؛ بل يعني امتلاك المرونة الواعية في اختيار كيف نستقبل المشاعر ونفهمها ونتصرف أثناء حضورها. فالمشاعر القوية تشبه أمواج البحر: لا يملك الإنسان منع قدومها كلما تغيرت الرياح، لكنه يملك تعلم التوازن والسباحة حتى لا تغرقه أو تدفعه لإيذاء غيره. وتكشف الحياة اليومية أن معظم الأزمات العائلية والمهنية لا تنفجر بسبب أصل الشعور، بل بسبب العجز عن تنظيم لحظة التعبير عنه — فيقع الإنسان إما في الكبت الصامت الذي يتراكم حتى ينفجر مرضًا أو جفاءً، وإما في الاندفاع الفوري الذي يهدم الثقة بكلمة واحدة.',
        bodyEn:
          'Emotion regulation never means turning into an unfeeling statue immune to joy, grief, or anger. It means flexible stewardship—choosing how we notice, interpret, and act while strong feelings pass through. Intense emotions resemble waves: we cannot forbid every wave from rising when winds shift, yet we can learn balance so a wave neither drowns judgment nor sweeps harm onto loved ones. Most daily ruptures arise not from the feeling itself, but from swinging between silent suppression that builds resentment and raw impulse that fractures trust in a single remark.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'gross_model',
        headingAr: 'نموذج غروس لتنظيم الانفعال وأثر النوم والتقبل',
        headingEn: 'Gross’s Process Model, Sleep Health, and Mindful Acceptance',
        epistemicTag: 'P',
        bodyAr:
          'في مراجعته التأسيسية، قدّم جيمس غروس خريطة زمنية دقيقة لخمس نقاط تدخّل لتنظيم الانفعال: اختيار الموقف الملائم وتجنب الاستفزازات العبثية، وتعديل الموقف، وتوجيه الانتباه بوعي، وإعادة التقييم المعرفي للمعنى، وأخيرًا تعديل الاستجابة الجسدية والسلوكية. وأظهرت الدراسات المقارنة أن «إعادة التقييم المعرفي» والتعامل المرن مع التجربة يرتبطان بعافية نفسية وعلاقات أدق وأصح بكثير من «الكبت التعبيري» المتكرر، الذي يبقي الاستثارة الفسيولوجية عالية ويرهق القلب والذاكرة. كما يؤكد بويس في أبحاث صحة النوم أن اضطراب النوم يضعف مباشرةً قدرة الدماغ على التنظيم الوجداني؛ فالإرهاق الجسدي يجعل الهفوة الصغيرة تبدو كارثة كبرى. وتضيف أبحاث براون ورايان حول الحضور الذهني الواعي قيمة ملاحظة الشعور لحظة بلحظة دون حكم قاسٍ ولا انجراف آلي.',
        bodyEn:
          'James Gross’s integrative process model maps five sequential points for regulating emotion: situation selection, situation modification, attentional deployment, cognitive change through reappraisal, and response modulation. Across empirical comparisons, reappraisal and flexible engagement consistently outperform chronic expressive suppression, which masks the face while keeping bodily stress elevated and straining memory and connection. Daniel Buysse’s sleep-health research reminds us that disrupted sleep sharply undermines emotional regulation, magnifying minor friction into major conflict. Kirk Warren Brown and Richard Ryan’s work on mindful awareness further illuminates how calm present-moment noticing softens automatic reactivity.',
        citationIds: ['REF-P-083', 'REF-P-089', 'REF-P-060'],
      },
      {
        key: 'islamic_balance',
        headingAr: 'الاعتدال والتوسط وإدارة القوى النفسية في التراث الإسلامي',
        headingEn: 'Moderation and Heart Stewardship in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يُبرز التراث الأخلاقي الإسلامي — عند مسكويه والغزالي وابن القيم — أن علاج القوى الانفعالية لا يكون باقتلاعها أو إعدامها، لأن الغضب والشهوة والخوف والحب كلّها طاقات مخلوقة لحفظ الإنسان وحركته؛ بل يكون «بتهذيبها وتعديلها» حتى تأتمر بأمر العقل والشرع والرحمة. فالاعتدال هو أصل الفضيلة بين إفراط يفقد السيطرة وتفريط يورث الخمول والبلادة. ويوفّر الذكر الهادئ والصلاة الخاشعة وتنظيم الأنفاس والصحبة الصالحة بيئة روحية وعملية عالية الأثر في تهدئة الفؤاد وإعادة وصل الإنسان بما يعينه على الصبر والبصيرة.',
        bodyEn:
          'Classical Islamic moral psychology—across Miskawayh, al-Ghazali, and Ibn Qayyim—consistently argued that human drives should never be uprooted or annihilated; anger, desire, fear, and love exist to protect and animate life. True refinement lies in calibrating them under wise reason, ethics, and mercy—striking virtue between reckless excess and lifeless apathy. Unhurried prayer, steady remembrance, restful sleep, and trustworthy companionship further provide a deep spiritual ecosystem grounding patience and clarity.',
        citationIds: ['REF-T-003', 'REF-T-005', 'REF-T-008', 'REF-Q-001'],
      },
      {
        key: 'practice',
        headingAr: 'أداة التنظيم اليومي: لاحظ — سمِّ — هدّئ — اختر',
        headingEn: 'Daily Regulation Cycle: Notice, Name, Ground, Choose',
        epistemicTag: 'I',
        bodyAr:
          'اعتمد أربع خطوات متتابعة في المواقف اليومية المشحونة: لاحظ إشارات الجسد المبكرة (تسارع النفس، انقباض المعدة، حرارة الصوت). سمِّ الشعور بدقة («أنا متوتر ومرهق»، لا «أشعر بالسوء فقط»). هدّئ الاستثارة عبر زفير بطيء أطول من الشهيق، أو كوب ماء، أو تبديل المكان. ثم اختر الاستجابة التي تنسجم مع قيمك وعلاقاتك لا مع انفعال اللحظة. وحين تتكرر نوبات فقدان السيطرة أو الخدر الانفعالي وتؤثر في العمل والبيت، فالتدريب العلاجي المنظم مع مختص مرخّص استثمار كريم في العافية.',
        bodyEn:
          'Apply four simple steps when tension rises: notice early bodily cues (tight chest, shallow breath, hurried tone); name the feeling accurately ("exhausted and anxious" rather than vague frustration); ground physiology with slow extended exhales, a glass of water, or stepping aside briefly; and choose an action aligned with core values rather than momentary heat. Whenever severe emotional swings or numbness repeatedly impair family or work life, structured skill-building with a licensed clinician is a dignified investment in well-being.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار كبت المشاعر والابتسام المصطنع دليلًا على النضج العاطفي.',
      'الظن بأن الإنسان لا يملك أي خيار في سلوكه متى اشتد انفعاله.',
      'إهمال دور النوم والطعام والراحة الجسدية في توازن المزاج والانفعال.',
    ],
    misconceptionsEn: [
      'Equating silent suppression and forced smiles with emotional maturity.',
      'Assuming intense feeling removes all choice over words and actions.',
      'Overlooking sleep, nutrition, and basic rest as anchors of emotional steadiness.',
    ],
    faqsAr: [
      {
        q: 'هل تسمية الشعور بالكلمات تساعد فعلًا على تهدئته؟',
        a: 'نعم؛ التسمية الدقيقة للشعور تنقل العقل من حالة الاندفاع الغامض إلى مساحة ملاحظة أوضح تخفض من شدة الانقباض.',
      },
      {
        q: 'كم يستغرق بناء مهارة تنظيم الانفعال؟',
        a: 'هي مهارة تراكمية تتطور بالتدريب اليومي في المواقف الصغيرة قبل الكبيرة، تمامًا كما تُبنى اللياقة البدنية بالمداومة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does naming a feeling in words genuinely soften intensity?',
        a: 'Yes. Accurate labeling shifts processing away from vague overwhelm toward clearer observation, making calmer responses easier.',
      },
      {
        q: 'How long does emotion regulation take to strengthen?',
        a: 'Like physical fitness, it builds cumulatively through practicing small pauses during ordinary friction rather than waiting for major crises.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-060', 'REF-P-083', 'REF-P-089', 'REF-Q-001', 'REF-T-003', 'REF-T-005', 'REF-T-008'],
  },
};
