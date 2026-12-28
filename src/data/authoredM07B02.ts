import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 32 — Volume VII, Book 2 (M07.B02): الزواج (Marriage)
 *
 * Official live structure verified from BOOK_BY_ID['M07.B02'] (12 entries across 2 chapters):
 *   Chapter 1 (M07.B02.C01.S01 — 11 entries):
 *     - A01 الاستعداد النفسي (Emotional Readiness) [standard]
 *     - A02 الاختيار (Choosing a Spouse) [elevated]
 *     - A03 التوقعات (Expectations) [standard]
 *     - A04 المودة والرحمة (Affection & Mercy) [standard]
 *     - A05 الاحتياجات العاطفية (Emotional Needs) [standard]
 *     - A06 التواصل الزوجي (Marital Communication) [standard]
 *     - A07 الخلافات (Disagreements) [standard]
 *     - A08 إدارة النزاعات (Conflict Resolution) [elevated]
 *     - A09 الثقة والغيرة (Trust & Jealousy) [high_sensitivity]
 *     - A10 الحدود الشخصية (Personal Boundaries) [elevated]
 *     - A11 الانفصال والتعافي (Separation & Recovery) [high_sensitivity]
 *   Chapter 2 (M07.B02.C02.S01 — 1 entry):
 *     - A01 الرحمة بين الزوجين وتوازن المنظورين في الحياة اليومية [elevated]
 *
 * Purity & integrity invariants:
 *   - Independent AR & EN prose (zero Latin in AR, zero Arabic in EN).
 *   - Zero raw technical IDs, zero HTML tags, zero REF-T-006.
 *   - Every refId is cited in sections[].citationIds (and vice versa).
 *   - Never justifies coercion, harm, or abuse under patience, obedience, or qiwamah.
 *   - No fabricated emergency hotlines or unverified links.
 *   - Human specialist review remains strictly NOT STARTED.
 */

const PHASE32_DATE = '2026-12-27';

export const AUTHORED_M07_B02: Record<string, FullArticleContent> = {
  // 1. M07.B02.C01.S01.A01 — الاستعداد النفسي [standard]
  'M07.B02.C01.S01.A01': {
    articleId: 'M07.B02.C01.S01.A01',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين (الكتاب الثاني فقط: الزواج): يتناول النضج الانفعالي والاستقلال وتحمّل المسؤولية قبل الإقدام على الزواج، مع الفصل بين التوجيه الإيماني والبحوث النفسية الطولية دون اختزال النجاح في العمر أو المال وحدهما.',
    editorialNoteEn:
      'Phase 32 authoring (Book 2 only: Marriage): examines emotional maturity, differentiation, and accountability prior to marriage, separating scriptural guidance from longitudinal research without reducing readiness to age or income alone.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'foundations',
        headingAr: 'معنى الاستعداد النفسي وحدوده قبل الزواج',
        headingEn: 'What Emotional Readiness Means Before Marriage',
        epistemicTag: 'P',
        bodyAr:
          'لا يقتصر الاستعداد للزواج على الجاهزية المادية أو التنظيمية، بل يشمل قدرة كل شاب وفتاة على تنظيم الانفعال، وتقبّل المسؤولية اليومية، والاستقلال العاطفي المتزن عن دائرة الضغط الأسري، وطلب المساعدة عند الحاجة. وتُظهر المراجعة الطولية لكارني وبرادبوري حول مسار جودة الزواج واستقراره أن الهشاشات الشخصية السابقة على الزواج، مثل صعوبة ضبط الانفعال أو تاريخ الإيذاء غير المعالَج، تتفاعل مع الضغوط الحياتية لتؤثر في استقرار العلاقة بمرور الوقت. كما يؤكد الإطار النسقي لمينوتشين أهمية التمايز النفسي بحيث يدخل الفرد علاقة الشراكة وهو قادر على التواصل بوصفه شخصًا مستقلًا لا تابعًا أو منفعلًا بردود فعل دائمة.',
        bodyEn:
          'Readiness for marriage extends far beyond financial logistics or wedding preparation. It reflects a person’s capacity to regulate intense emotions, honor daily commitments, maintain healthy emotional differentiation from family pressure, and seek help constructively when overwhelmed. In their landmark longitudinal review of marital quality and stability, Karney and Bradbury demonstrate that enduring vulnerabilities brought into marriage—such as chronic dysregulation or unresolved trauma—interact continuously with stressful events and adaptive processes over time. Similarly, Minuchin’s structural family framework highlights why entering partnership with clear personal differentiation supports flexible, resilient commitment rather than rigid reactivity.',
        citationIds: ['REF-P-031', 'REF-P-020'],
      },
      {
        key: 'sharia_and_ethics',
        headingAr: 'الميزان الشرعي والمقاصدي للجاهزية والاختيار الواعي',
        headingEn: 'Scriptural & Ethical Framing of Readiness',
        epistemicTag: 'Q',
        bodyAr:
          'يصف القرآن الكريم عقد الزواج بأنه «ميثاق غليظ» (سورة النساء: 21)، وبيّن مقصده الأصلي في السكن والمودة والرحمة (سورة الروم: 21). وتؤكد قراءة مقاصد الشريعة عند الشاطبي أن حفظ الدين والنفس والعقل والنسل والمال يقتضي النظر إلى القدرة الواقعية على الوفاء بالمسؤوليات قبل الشروع في التزامات جسيمة. وعليه فإن الزواج ليس وسيلة لإصلاح إنسان يمر بأزمة نفسية حادة غير معالَجة، كما لا يُستخدم ضغطًا اجتماعيًا لإجبار شخص غير مستعد نفسيًا أو رافض للعقد. وتفصل الرؤية التحريرية للزاهد بين النصح بالتهيئة الصادقة وبين إصدار أحكام قطعية تفرض توقيتًا واحدًا على الجميع.',
        bodyEn:
          'The Quran designates the marriage bond a solemn covenant (Surah al-Nisa, 4:21) oriented toward tranquility, affection, and mercy (Surah al-Rum, 30:21). Within al-Shatibi’s purposive jurisprudence, safeguarding faith, life, intellect, lineage, and property calls for assessing realistic capacity to uphold covenantal duties before assuming heavy responsibilities. Consequently, marriage should never be treated as a cure for an acute, untreated crisis, nor should social pressure force an unready or unwilling person into a contract. Zahed’s editorial perspective separates thoughtful preparation from rigid cultural timelines imposed uniformly on everyone.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-I-001'],
      },
      {
        key: 'practical_indicators',
        headingAr: 'مؤشرات عملية للتقييم الذاتي ومتى يستحسن التأني',
        headingEn: 'Practical Self-Reflection Markers & When to Pause',
        epistemicTag: 'I',
        bodyAr:
          'لا توجد قائمة واحدة تضمن نجاح كل زواج، لكن الملاحظة الصادقة لعدد من المؤشرات تساعد على قرار أكثر وعيًا وأمانًا:',
        bodyEn:
          'No checklist guarantees every marriage, yet honest reflection on observable habits supports wiser, safer decisions:',
        bulletsAr: [
          'القدرة على إدارة الغضب والحزن والضغط دون إهانة أو تهديد أو هروب مستمر من الحوار.',
          'الاعتراف بالخطأ والقدرة على الاعتذار وإصلاح الأثر بدل تحميل الآخر المسؤولية كاملة.',
          'التوازن في العلاقة مع الأهل بحيث يبقى البر قائمًا دون تفريط في استقلال القرار الزوجي.',
          'الوعي بوجود جروح أو صدمات سابقة أو اضطرابات نشطة تتطلب استشارة نفسية أو طبية قبل تحمل أعباء الشراكة.',
        ],
        bulletsEn: [
          'Managing anger, sadness, and stress without insults, intimidation, or chronic withdrawal.',
          'Owning mistakes and offering repair rather than shifting all blame outward.',
          'Balancing deep respect for parents with independent space for adult marital decisions.',
          'Recognizing active distress, unresolved trauma, or untreated health conditions that deserve professional care before marriage.',
        ],
        citationIds: ['REF-P-031', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعالج الزواج الاكتئاب أو القلق الحاد تلقائيًا؟',
        a: 'لا. الشراكة المستقرة قد تمثل دعمًا إيجابيًا لاحقًا، لكن الزواج ليس علاجًا طبيًا أو نفسيًا لاضطراب نشط؛ بل قد تضيف مسؤولياته الجديدة عبئًا إذا غاب التقييم والرعاية المختصة.',
      },
      {
        q: 'هل يعني الاستعداد النفسي بلوغ الكمال وخلو الإنسان من العيوب؟',
        a: 'لا. المطلوب هو وعي واقعي بالنفس، وقابلية للتعلم والاعتذار، والقدرة على ضبط السلوك الضار، وليس الخلو التام من نقاط الضعف الإنسانية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does marriage automatically cure clinical depression or severe anxiety?',
        a: 'No. A supportive partnership can be protective over time, yet marriage is never a substitute for licensed diagnosis or treatment; new responsibilities may intensify distress if care is postponed.',
      },
      {
        q: 'Does readiness mean achieving perfection before marrying?',
        a: 'No. Readiness means realistic self-awareness, willingness to learn and repair mistakes, and reliable restraint against harmful behavior—not flawlessness.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن توفر الدخل وحده أو بلوغ سن معين يكفي لضمان النضج والاستعداد للشراكة.',
      'افتراض أن الزواج سيُصلح سلوكًا عدوانيًا أو إهمالًا مزمنًا أو أزمة نفسية غير معالَجة.',
    ],
    misconceptionsEn: [
      'Assuming financial stability or reaching a certain age automatically guarantees emotional readiness.',
      'Believing marriage will repair chronic aggression, neglect, or untreated acute distress on its own.',
    ],
    refIds: ['REF-P-031', 'REF-P-020', 'REF-Q-001', 'REF-T-009', 'REF-I-001'],
  },

  // 2. M07.B02.C01.S01.A02 — الاختيار [elevated]
  'M07.B02.C01.S01.A02': {
    articleId: 'M07.B02.C01.S01.A02',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين (حساسية مرتفعة): يناقش معايير الدين والخلق والتوافق الواقعي والصدق دون إكراه أو إخفاء للحقائق الجوهرية، مع توثيق أرقام أحاديث الصحيحين وسنن الترمذي وبيان حالة السجلات الجزئية بشفافية.',
    editorialNoteEn:
      'Phase 32 authoring (elevated sensitivity): examines faith, character, practical compatibility, and transparent disclosure without coercion or deceptive concealment, distinguishing verified research from partially verified Hadith catalog records.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الفقهية أو الحديثية أو النفسية أو الاجتماعية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human fiqh, Hadith, psychological, and social reviews have not started yet.',
    sections: [
      {
        key: 'scriptural_criteria',
        headingAr: 'المعايير الشرعية للخُلق والدين والرضا الحر',
        headingEn: 'Ethical Criteria of Faith, Character & Free Consent',
        epistemicTag: 'S',
        bodyAr:
          'وجّهت السنة النبوية النظر إلى معيار الدين والخلق عند اختيار شريك الحياة، كما في حديث أبي هريرة رضي الله عنه المتفق عليه: «تنكح المرأة لأربع: لمالها ولحسبها وجمالها ولدينها، فاظفر بذات الدين تربت يداك» (صحيح البخاري، كتاب النكاح: 5090؛ وصحيح مسلم: 1466). وفي الاتجاه المقابل للرجل، جاء في سنن الترمذي (1084): «إذا خطب إليكم من ترضون دينه وخلقه فزوجوه». ويلزم التوضيح التوثيقي بأن سجلات الصحيحين وسنن الترمذي في قاعدة المراجع لا تزال بحالة تحقق جزئي لحين المطابقة البشرية الكاملة للطبعات والأسانيد. كما يُعدّ الرضا الحر شرطًا جوهريًا يصون كرامة الطرفين؛ فلا يصح التزويج بالإكراه أو التهديد أو إخفاء عيوب جسيمة تؤثر في الأمان أو الحقوق.',
        bodyEn:
          'Prophetic guidance anchors spouse selection in lived faith and moral character. In the mutually agreed narration of Abu Hurayrah, selection considers wealth, lineage, beauty, and faith, prioritizing faith (Sahih al-Bukhari 5090; Sahih Muslim 1466). Equally applied to suitors, a widely cited narration in Sunan al-Tirmidhi (1084) advises uniting with those whose faith and character are genuinely trusted. As a documentation safeguard, catalog entries for the Hadith collections remain marked partially verified pending full human edition and chain checks. Genuine, uncoerced consent protects both parties: forced marriage, intimidation, or concealing serious realities affecting safety or core rights violates both ethical trust and dignity.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-005', 'REF-T-009'],
      },
      {
        key: 'psychology_compatibility',
        headingAr: 'التوافق الواقعي وحدود الوعود والمظاهر المؤقتة',
        headingEn: 'Practical Compatibility Beyond Early Impressions',
        epistemicTag: 'P',
        bodyAr:
          'يبيّن علم نفس العلاقات أن الانجذاب الأولي لا يكفي وحده للتنبؤ باستقرار الحياة اليومية. فالتحليل الطولي لكارني وبرادبوري يوضح أهمية اتساق السلوك مع القيم المعلَنة، وكيف ينمو التوافق أو يتآكل عبر طرق الاستجابة للخلاف والضغط. وتنبه منهجية البحث عند غرافيتر وفورزانو إلى خطورة التحيّز التأكيدي حين يركز الإنسان على ما يريد تصديقه فقط ويتجاهل المؤشرات السلوكية المتكررة. ومن جهة أخرى، يظهر أثر البيئة الاجتماعية في تشكل أنماط العيش والتوقعات كما لاحظ ابن خلدون في تحليله للعوائد العمرانية والتربوية.',
        bodyEn:
          'Relationship science consistently shows that initial chemistry alone rarely predicts daily stability. Karney and Bradbury’s longitudinal synthesis demonstrates how enduring traits, everyday stressors, and actual coping behavior jointly shape marital trajectories. Research-methodology literature such as Gravetter and Forzano warns against confirmation bias—hearing only reassuring promises while overlooking repeated behavioral red flags. Classical social analysis, reflected in Ibn Khaldun’s study of upbringing and social custom, likewise reminds families that shared living habits and cultural expectations strongly shape practical harmony.',
        citationIds: ['REF-P-031', 'REF-P-006', 'REF-T-014'],
      },
      {
        key: 'honest_disclosure',
        headingAr: 'أسئلة التعارف العادلة وعلامات الحذر المسؤولة',
        headingEn: 'Fair Pre-Marital Inquiry & Responsible Caution Signs',
        epistemicTag: 'I',
        bodyAr:
          'لا يحق لأي طرف التجسس على خصوصيات الآخر، لكن من حق الطرفين طرح أسئلة صريحة تحمي المستقبل المشترك وتمنع الغش:',
        bodyEn:
          'Neither party may spy on the other’s private life, yet honest, structured conversation protects both futures from avoidable deceit:',
        bulletsAr: [
          'مناقشة القيم الأساسية، وأسلوب إدارة المال، وموقف الطرفين من العمل والتعليم والسكن والتواصل مع الأهل.',
          'ملاحظة اتساق القول مع الفعل في المواقف الصغيرة: كيف يتعامل الطرف مع الغضب، أو التأخر، أو الاختلاف، أو نقد الآخرين؟',
          'الانتباه لعلامات الحذر الجادة مثل الإكراه، أو الكذب المتكرر، أو التقليل المستمر من الكرامة، أو محاولة العزل عن الأسرة والأصدقاء.',
          'الشفافية المسؤولة بشأن الحالات الصحية أو النفسية المزمنة المؤثرة في الحياة الزوجية مع استشارة مختص عند الحاجة.',
        ],
        bulletsEn: [
          'Discussing core values, financial stewardship, work and education plans, living arrangements, and family involvement.',
          'Observing behavioral consistency in small moments: handling delays, anger, disagreement, and how others are spoken about.',
          'Recognizing serious caution signs such as coercion, repeated dishonesty, demeaning speech, or attempts to isolate a partner.',
          'Responsible transparency regarding chronic medical or psychological realities affecting shared life, with specialist input when helpful.',
        ],
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُعد السؤال عن السلوك أو التحفظ بعد التعارف سوء ظن؟',
        a: 'لا. التثبت الهادئ في اختيار شريك العمر احتياط مشروع يحمي الطرفين، بشرط أن يبقى ضمن الأدب والصدق ودون تجسس أو تشهير.',
      },
      {
        q: 'هل يكفي الدين الظاهري وحده إذا صاحبه سوء خلق أو قسوة؟',
        a: 'لا. الدين الصادق يظهر أثره في الأمانة والرحمة وضبط الغضب وحفظ الحقوق؛ ولا يُغني المظهر التعبدي عن حسن العشرة وعدم الإيذاء.',
      },
    ],
    faqsEn: [
      {
        q: 'Is verifying compatibility and stepping back if misaligned considered unfair suspicion?',
        a: 'No. Calm due diligence protects both parties’ future dignity, provided it stays honest, respectful, and free of spying or defamation.',
      },
      {
        q: 'Is outward religious appearance sufficient when accompanied by harshness or dishonesty?',
        a: 'No. Authentic faith manifests in integrity, restraint, kindness, and honoring rights; outward observance never excuses cruelty or harm.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن السؤال الصريح عن الخلافات أو المال أو المسؤوليات يُفسد الرومانسية أو يعيب الطرف الآخر.',
      'تجاهل علامات السيطرة أو الكذب قبل الزواج على أمل أن يتغيّر الشريك تلقائيًا بعد العقد.',
    ],
    misconceptionsEn: [
      'Treating clear questions about finances, boundaries, or conflict habits as unromantic or insulting.',
      'Overlooking clear signs of coercion or deception in the hope that a partner will automatically transform after the wedding.',
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-S-005', 'REF-T-009', 'REF-T-014', 'REF-P-031', 'REF-P-006', 'REF-I-001'],
  },

  // 3. M07.B02.C01.S01.A03 — التوقعات [standard]
  'M07.B02.C01.S01.A03': {
    articleId: 'M07.B02.C01.S01.A03',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين: يفكّك التوقعات المثالية غير الواقعية في الإعلام والثقافة الاجتماعية، ويوضّح كيفية تحويل التمنيات الضمنية إلى اتفاقات واضحة قابلة للتفاوض والتعديل.',
    editorialNoteEn:
      'Phase 32 authoring: unpacks idealized media and cultural expectations, showing how unspoken assumptions become fair, renegotiable agreements.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist review has not started yet.',
    sections: [
      {
        key: 'implicit_vs_explicit',
        headingAr: 'كيف تنشأ التوقعات الضمنية وتتحول إلى مصدر احتكاك؟',
        headingEn: 'How Unspoken Expectations Turn Into Friction',
        epistemicTag: 'P',
        bodyAr:
          'يدخل كثير من الأزواج الحياة المشتركة حاملين خريطة ذهنية غير منطوقة تجمّعت من بيئة الأسرة الأولى والخطاب الإعلامي والمقارنة الاجتماعية. وقد يتوقع أحد الطرفين أن يفهم الآخر احتياجه دون كلام، بينما يرى الثاني أن الوضوح المباشر هو الأصل. وتُبيّن مراجعة كارني وبرادبوري أن الفجوة بين التوقعات الرومانسية الجامدة والواقع اليومي تزيد شدة الإحباط عند ظهور الضغوط الطبيعية كالأعمال والأمور المالية ورعاية الأطفال. ومن منظور غوتمان وليفينسون، فإن تراكم خيبة الأمل الصامتة قد ينقلب لاحقًا إلى انتقاد حاد أو دفاعية متبادلة إذا لم يُفتح حوار مبكر يعيد ضبط الصورة.',
        bodyEn:
          'Many couples enter marriage carrying unspoken blueprints shaped by their families of origin, media portrayals, and social comparison. One spouse may assume true care means anticipating unspoken needs, while the other expects direct requests. Karney and Bradbury’s longitudinal review highlights how rigid idealized expectations collide painfully with ordinary life stressors—workloads, finances, fatigue, and parenting. Drawing on Gottman and Levenson’s observational work, unvoiced disappointment often accumulates into sharp criticism or defensive distance unless couples translate private assumptions into open, workable dialogue.',
        citationIds: ['REF-P-031', 'REF-P-030'],
      },
      {
        key: 'realism_and_justice',
        headingAr: 'الواقعية والوضوح بوصفهما من مقتضيات العدل والصدق',
        headingEn: 'Realism & Clarity as Practical Expressions of Fairness',
        epistemicTag: 'Q',
        bodyAr:
          'يقيم التصور القرآني العلاقة الزوجية على الوضوح والمعاشرة بالمعروف (سورة النساء: 19) وحفظ العقود والمواثيق (سورة المائدة: 1). وتبرز في منهج الزاهد التحريري أهمية التمييز بين «الأمل الحسن» في المودة والنمو المشترك وبين «الوهم» الذي ينكر تفاوت الطباع والأدوار اليومية وتقلّب الظروف. ولا يُعدّ التعديل الهادئ للاتفاق عند تغير ظروف الحياة (مثل المرض أو تغير العمل أو قدوم طفل) نقضًا للميثاق، بل تعبيرًا عن مرونة تحفظ كرامة الطرفين.',
        bodyEn:
          'The Quran grounds marital life in equitable kindness (Surah al-Nisa, 4:19) and honoring explicit commitments (Surah al-Maidah, 5:1). Within Zahed’s editorial lens, healthy hope for warmth and mutual growth differs sharply from fantasy that ignores human limits, shifting energy levels, and life transitions. Calmly renegotiating household routines during illness, career changes, or welcoming a child does not betray a covenant; it expresses mature fairness and adaptability.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'resetting_agreements',
        headingAr: 'تحويل التوقعات إلى تفاهمات يومية واضحة',
        headingEn: 'Translating Assumptions Into Clear Daily Agreements',
        epistemicTag: 'I',
        bodyAr:
          'تساعد أربع خطوات عملية على تقليل خيبات الأمل المتكررة وتخفيف الضغط غير الضروري:',
        bodyEn:
          'Four practical practices lower avoidable friction and unrealistic pressure:',
        bulletsAr: [
          'مراجعة ما ورثه كل طرف من صورة الزواج في بيت أهله دون افتراض أنه النموذج الوحيد الصحيح.',
          'التفريق بين «الحاجة الأساسية» مثل الأمان والاحترام، وبين «التفضيل الشخصي» القابل للمرونة.',
          'الاتفاق الصريح على تفاصيل الإدارة اليومية بدل الاعتماد على التلميح أو انتظار «قراءة الأفكار».',
          'إجراء مراجعة هادئة عند تغير المراحل الحياتية لإعادة توزيع الجهد بعدل وإنصاف.',
        ],
        bulletsEn: [
          'Reflecting openly on family-of-origin models without treating either household as the sole standard.',
          'Separating essential needs—safety and respect—from flexible lifestyle preferences.',
          'Agreeing explicitly on daily responsibilities rather than relying on hints or mind-reading.',
          'Re-evaluating arrangements calmly during major life shifts to keep effort balanced and fair.',
        ],
        citationIds: ['REF-P-031', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يقتل الحديث الصريح عن التوقعات العفوية في الزواج؟',
        a: 'على العكس؛ الوضوح المسبق يخفف سوء الفهم والتوتر الخفي، مما يفتح مساحة أوسع للعفوية والمودة الحقيقية.',
      },
      {
        q: 'ماذا نفعل إذا كانت توقعات الأهل متداخلة مع قرارات الزوجين؟',
        a: 'يُحترم الأهل بلطف وحدود واضحة، وتُتخذ القرارات اليومية بين الزوجين بما يحفظ خصوصية البيت ومصلحته المشتركة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does naming expectations openly kill spontaneity in marriage?',
        a: 'The opposite: clear shared expectations reduce silent tension and resentment, creating safer room for genuine warmth and spontaneity.',
      },
      {
        q: 'How should couples navigate conflicting expectations from extended families?',
        a: 'Honor parents graciously while maintaining gentle, clear boundaries so day-to-day marital decisions remain rooted between the spouses.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الشريك المحب يجب أن يعرف جميع الاحتياجات دون أي تعبير واضح عنها.',
      'قياس استقرار الزواج اليومي بصور لحظية منتقاة من منصات التواصل الاجتماعي.',
    ],
    misconceptionsEn: [
      'Assuming a truly loving spouse should automatically intuit every need without explicit communication.',
      'Measuring ordinary marital health against curated highlights on social media.',
    ],
    refIds: ['REF-P-031', 'REF-P-030', 'REF-Q-001', 'REF-I-001'],
  },

  // 4. M07.B02.C01.S01.A04 — المودة والرحمة [standard]
  'M07.B02.C01.S01.A04': {
    articleId: 'M07.B02.C01.S01.A04',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين: يربط المعنى القرآني للمودة والرحمة والسكن بممارسات يومية ملموسة قابلة للملاحظة دون خطاب وعظي عام، مع الإشارة إلى المدخل المفهومي للرحمة دون تكرار تعريفه.',
    editorialNoteEn:
      'Phase 32 authoring: translates Quranic tranquility, affection, and mercy into concrete daily behaviors rather than abstract slogans, cross-referencing foundational mercy concepts without duplicating them.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia and psychological reviews have not started yet.',
    sections: [
      {
        key: 'quran_sunnah',
        headingAr: 'المودة والرحمة والسكن في التأصيل الشرعي',
        headingEn: 'Tranquility, Affection & Mercy in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'جعل القرآن الكريم السكن والمودة والرحمة آيةً جامعة للرابطة الزوجية: ﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾ (سورة الروم: 21). وتشير كتب التفسير كابن كثير (التي يبقى سجلها في قاعدة المراجع قيد التحقق الجزئي لمطابقة الطبعة) إلى شمول هذه المعاني للألفة والرفق والتعاطف بين الزوجين. وتُترجم السنة النبوية هذا الأصل إلى إنصاف يومي، منها قوله صلى الله عليه وسلم في صحيح مسلم (1469): «لا يفرك مؤمن مؤمنة، إن كره منها خلقًا رضي منها آخر»، وفي سنن الترمذي (3895): «خيركم خيركم لأهله». ولا يُستدل بأي من هذه النصوص لإخفاء الأذى الجسيم أو إلزام المتضرر باحتمال الإهانة.',
        bodyEn:
          'The Quran frames tranquility, affection, and mercy as the defining triad of marriage (Surah al-Rum, 30:21). Classical exegesis such as Ibn Kathir (whose catalog record remains partially verified pending print pagination checks) underscores mutual companionship, gentleness, and care within this bond. Prophetic narrations turn these ideals into daily fairness: encouraging spouses not to despise one another over a single disliked trait while appreciating virtues (Sahih Muslim 1469), and measuring excellence by kindness to one’s family (Sunan al-Tirmidhi 3895). None of these texts justify enduring serious harm, humiliation, or abuse.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-002', 'REF-S-005'],
      },
      {
        key: 'behavioral_science',
        headingAr: 'كيف تُبنى المودة اليومية من منظور علم النفس الزوجي؟',
        headingEn: 'How Daily Warmth Builds Marital Resilience',
        epistemicTag: 'P',
        bodyAr:
          'لا تقتصر المودة على المناسبات الكبرى، بل تتكون من رصيد متراكم من التفاعلات الصغيرة الإيجابية. وقد أوضحت الدراسات الطولية لغوتمان وليفينسون أن التوازن بين التفاعل الإيجابي والتفاعل السلبي أثناء النقاشات يميّز العلاقات المستقرة عن المهددة بالانفصال، وأن اللطف والإنصات والاعتراف بجهد الشريك تمثل عوامل حماية يومية. كما يبرز علم النفس التكاملي المعاصر أهمية جمع القيمة الأخلاقية للرحمة مع مهارات التنظيم العاطفي والتواصل الواضح.',
        bodyEn:
          'Marital warmth rarely rests on grand gestures alone; it grows out of small, steady positive deposits. Gottman and Levenson’s longitudinal research demonstrates how the everyday ratio of constructive warmth to harsh negativity distinguishes resilient partnerships from dissolving ones, highlighting responsiveness, appreciation, and gentle repair as protective factors. Contemporary integrative psychology likewise connects ethical mercy with practical emotional regulation and clear relational habits.',
        citationIds: ['REF-P-030', 'REF-P-008'],
      },
      {
        key: 'daily_expressions',
        headingAr: 'صور عملية للرحمة المتبادلة في الحياة اليومية',
        headingEn: 'Concrete Daily Expressions of Mutual Mercy',
        epistemicTag: 'I',
        bodyAr:
          'تتجسد المودة والرحمة في سلوكيات متقابلة يتحملها الطرفان بإنصاف (ويُرجَع في التأصيل المفاهيمي العام للرحمة إلى مدخلها المخصص ضمن مجلد الأخلاق):',
        bodyEn:
          'Affection and mercy become visible through reciprocal everyday habits (with broader conceptual ethics covered in the dedicated Mercy entry):',
        bulletsAr: [
          'إظهار التقدير اللفظي الصادق للجهد اليومي سواء في العمل خارج البيت أو داخله.',
          'التخفيف العملي عند التعب أو المرض أو الضغط دون منّة أو تأنيب.',
          'حفظ أسرار الشريك وعدم السخرية من عيوبه أو نقل الخلافات العابرة للآخرين.',
          'تجديد اللطف بعد العثرات اليومية والقدرة على جبر الخاطر سريعًا.',
        ],
        bulletsEn: [
          'Voicing genuine gratitude for everyday effort both inside and outside the home.',
          'Offering practical relief during illness, exhaustion, or overload without keeping score.',
          'Protecting a spouse’s privacy and dignity rather than mocking flaws or airing ordinary friction.',
          'Offering timely kindness and emotional repair after minor everyday missteps.',
        ],
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
    ],
    faqsAr: [
      {
        q: 'هل تتطلب المودة والرحمة أن يشعر الزوجان بالشغف ذاته في كل يوم؟',
        a: 'لا. المشاعر بطبيعتها تمر بموجات صعود وهبوط بسبب الإرهاق والضغوط؛ أما الرحمة والاحترام فالتزام سلوكي ثابت يحمي العلاقة في الفترات الهادئة والصعبة.',
      },
      {
        q: 'هل تعني الرحمة التغاضي الدائم عن التقصير المؤذي؟',
        a: 'لا. الرحمة الحقيقية تقترن بالعدل والوضوح والحدود السليمة، ولا تعني التنازل المستمر عن الكرامة أو الأمان.',
      },
    ],
    faqsEn: [
      {
        q: 'Does marital affection require intense romantic passion every single day?',
        a: 'No. Feelings naturally fluctuate with stress and fatigue; steadfast mercy and respect carry a partnership steadily across both bright and demanding seasons.',
      },
      {
        q: 'Does mercy require endlessly overlooking harmful neglect?',
        a: 'No. Healthy mercy pairs compassion with fairness, clarity, and protective boundaries—never silencing dignity or safety.',
      },
    ],
    misconceptionsAr: [
      'قصر المودة والرحمة على الهدايا والمناسبات مع إهمال اللطف اليومي والإنصات.',
      'ربط الرحمة بالصبر السلبي على الأذى بدل اقترانها بالعدل وحفظ الكرامة.',
    ],
    misconceptionsEn: [
      'Restricting affection to occasional gifts while neglecting daily attentiveness and gentle speech.',
      'Equating mercy with passive endurance of harm rather than pairing compassion with fairness and dignity.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-002', 'REF-S-005', 'REF-P-030', 'REF-P-008', 'REF-I-001'],
  },

  // 5. M07.B02.C01.S01.A05 — الاحتياجات العاطفية [standard]
  'M07.B02.C01.S01.A05': {
    articleId: 'M07.B02.C01.S01.A05',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين: يتناول الحضور الذهني والأمان العاطفي والتقدير المتبادل دون تعميم نمطي يختزل احتياجات الرجل في بعد واحد واحتياجات المرأة في بعد آخر.',
    editorialNoteEn:
      'Phase 32 authoring: examines emotional presence, safety, and mutual appreciation without stereotyping men’s or women’s needs into rigid formulas.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist review has not started yet.',
    sections: [
      {
        key: 'attachment_and_similarity',
        headingAr: 'الأمان العاطفي والحضور الذهني بوصفهما حاجة إنسانية مشتركة',
        headingEn: 'Emotional Safety & Presence as Shared Human Needs',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد نظرية التعلق لبولبي (التي يبقى سجلها المرجعي بحالة تحقق جزئي لمطابقة الطبعة الكاملة) أن حاجة الإنسان إلى قاعدة آمنة ومستجيبة لا تنتهي بنهاية الطفولة، بل تمتد بصور ناضجة إلى العلاقات الزوجية. كما تُظهر المراجعة التلوية لجانيت هايد أن التشابه بين الرجال والنساء في الاحتياجات النفسية الأساسية يفوق كثيرًا الصورة النمطية السائدة. فكلا الزوجين يحتاج إلى الشعور بأنه مرئي، ومسموع، ومقدَّر، وآمن من السخرية أو التهديد، وإن تفاوتت طرق التعبير المفضلة من شخص إلى آخر.',
        bodyEn:
          'Bowlby’s attachment framework (whose catalog record remains partially verified pending full edition checks) illustrates that the need for an emotionally responsive safe haven continues across adulthood inside intimate partnership. Janet Hyde’s meta-analytic review likewise reinforces that men and women overlap substantially in core psychological needs. Both spouses need to feel seen, heard, valued, and safe from ridicule or abandonment, even though preferred styles of expressing care vary widely from person to person.',
        citationIds: ['REF-E-001', 'REF-P-029'],
      },
      {
        key: 'avoiding_emotional_neglect',
        headingAr: 'بين الانشغال الطبيعي والإهمال العاطفي المزمن',
        headingEn: 'Distinguishing Ordinary Busyness From Chronic Neglect',
        epistemicTag: 'I',
        bodyAr:
          'يمر كل بيت بمواسم ضغط وإرهاق يقلّ فيها الوقت المتاح، لكن الإشكالية تبدأ حين يصبح الانشغال الرقمي أو المهني جدارًا دائمًا يمنع التواصل والحضور الحقيقي. وفي ميزان العدل الأخلاقي لموسوعة الزاهد، لا يُقبل تحميل طرف واحد عبء الرعاية العاطفية والإنصات طوال الوقت، كما لا يُقبل التقليل من احتياج الطرف الآخر ووصفه بالمبالغة أو الضعف لمجرد طلبه القرب أو التقدير.',
        bodyEn:
          'Every household passes through demanding seasons of limited time. Strain becomes damaging when constant digital distraction or overwork turns into a permanent wall blocking presence and responsiveness. Within Zahed’s ethical balance, neither spouse should carry the entire emotional labor alone, nor should a partner’s honest request for warmth or appreciation be dismissed as oversensitivity or weakness.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'daily_care_practices',
        headingAr: 'طرق بسيطة لتغذية الرصيد العاطفي داخل الأسرة',
        headingEn: 'Simple Habits That Nourish Emotional Security',
        epistemicTag: 'P',
        bodyAr:
          'يساعد التحول من التعميم إلى سؤال الشريك مباشرةً على بناء استجابة أكثر صدقًا وفعالية:',
        bodyEn:
          'Replacing stereotypes with direct curiosity creates far more genuine care:',
        bulletsAr: [
          'تخصيص وقت قصير منتظم للحوار الهادئ بعيدًا عن الشاشات والمشتتات.',
          'طرح سؤال بسيط وصادق: ما الذي يجعلك تشعر بالدعم والتقدير هذا الأسبوع؟',
          'الاعتراف بالمشاعر المتعبة للآخر قبل القفز الفوري إلى تقديم حلول أو نصائح.',
          'إيقاف الاستجابات الجارحة كالصمت العقابي المطوّل أو الاستهزاء بالاحتياج العاطفي.',
        ],
        bulletsEn: [
          'Protecting brief, regular moments for attentive conversation free from screens.',
          'Asking directly: what helps you feel supported and appreciated this week?',
          'Validating a spouse’s fatigue or emotion before jumping straight into problem-solving.',
          'Eliminating hurtful responses such as prolonged punitive silence or mocking emotional needs.',
        ],
        citationIds: ['REF-P-029', 'REF-E-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل تختلف الاحتياجات العاطفية بالضرورة بين الرجل والمرأة بشكل ثابت؟',
        a: 'توجد اختلافات فردية وثقافية واضحة، لكن الأدلة العلمية الحديثة لا تؤيد قوالب جامدة تعمّم حاجة واحدة على كل رجل وأخرى على كل امرأة.',
      },
      {
        q: 'متى يصبح الفتور العاطفي إشارة تستدعي استشارة زوجية متخصصة؟',
        a: 'عندما يتحول إلى تجاهل ممتد أو نفور دائم أو يأس من الحوار، ويعجز الزوجان عن استعادة الأمان والإنصات بمفردهما.',
      },
    ],
    faqsEn: [
      {
        q: 'Are men’s and women’s emotional needs rigidly opposite?',
        a: 'Individual personality and culture create real variety, yet modern evidence does not support rigid templates assigning one fixed need to all men and another to all women.',
      },
      {
        q: 'When does emotional distance warrant professional couples counseling?',
        a: 'When neglect, resentment, or hopelessness become persistent and the couple can no longer restore warmth and safety independently.',
      },
    ],
    misconceptionsAr: [
      'الافتراض بأن توفير الاحتياجات المادية يُغني بالكامل عن الحضور الذهني والتقدير العاطفي.',
      'وصف طلب الأمان العاطفي أو التقدير بأنه ترف أو ضعف لا يليق بالكبار.',
    ],
    misconceptionsEn: [
      'Assuming financial provision completely replaces emotional presence, attentiveness, and respect.',
      'Labeling an adult’s need for reassurance or appreciation as weakness or indulgence.',
    ],
    refIds: ['REF-E-001', 'REF-P-029', 'REF-Q-001', 'REF-I-001'],
  },

  // 6. M07.B02.C01.S01.A06 — التواصل الزوجي [standard]
  'M07.B02.C01.S01.A06': {
    articleId: 'M07.B02.C01.S01.A06',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين: يركّز على التواصل الزوجي اليومي والتعبير عن الحاجة بدل اللوم، دون تكرار التأصيل العام للتواصل بين الجنسين في الكتاب الأول (M07.B01).',
    editorialNoteEn:
      'Phase 32 authoring: focuses on everyday marital dialogue and need-based requests over blame, avoiding duplication of general gender-communication foundations in Book 1.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist review has not started yet.',
    sections: [
      {
        key: 'destructive_patterns',
        headingAr: 'أنماط التواصل الزوجي التي تضعف الأمان والعلاقة',
        headingEn: 'Communication Patterns That Erode Marital Safety',
        epistemicTag: 'P',
        bodyAr:
          'يتجاوز التواصل الزوجي نقل المعلومات اليومية إلى بناء مناخ آمن يسمح بالتقارب وإصلاح سوء الفهم. وقد حددت الدراسة الطولية لغوتمان وليفينسون أنماطًا سلوكية متكررة ترتبط بارتفاع مخاطر تآكل العلاقة الزوجية والانفصال اللاحق، منها الانتقاد الذي يهاجم الشخصية بدل السلوك، والازدراء والسخرية، والموقف الدفاعي الذي يصد كل مسؤولية، والانسحاب الصامت الذي يقطع جسر الحوار. ولا يُفهم هذا البحث بوصفه حكمًا حتميًا بالانفصال، بل بوصفه مؤشر وقاية يدعو إلى تصحيح الأسلوب مبكرًا.',
        bodyEn:
          'Marital communication goes far beyond logistics; it shapes the emotional climate where closeness and repair either flourish or wither. Gottman and Levenson’s longitudinal research identified recurring negative behaviors linked with elevated dissolution risk: character-attacking criticism, contempt and sarcasm, rigid defensiveness, and stonewalling that shuts down contact. These findings are protective warning markers rather than fatalistic predictions, pointing couples toward healthier repair before patterns harden.',
        citationIds: ['REF-P-030', 'REF-P-020'],
      },
      {
        key: 'ethical_speech',
        headingAr: 'أدب الحوار الزوجي في التوجيه القرآني والأخلاقي',
        headingEn: 'Ethical Guidance on Speech Inside Marriage',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم حفظ العلاقات بالكلمة الطيبة والقول السديد والعدل في النطق: ﴿وَقُولُوا لِلنَّاسِ حُسْنًا﴾ (سورة البقرة: 83)، و﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَقُولُوا قَوْلًا سَدِيدًا﴾ (سورة الأحزاب: 70). وإذا كان ذلك واجبًا مع عموم الناس، فهو داخل البيت أشد وجوبًا لحفظ الألفة ومنع الجرح العميق. وتنبّه الرؤية التحريرية للزاهد إلى أن «الصراحة» لا تبرر الفظاظة أو التجريح، كما لا يبرر «تجنب المشكلات» كبت كل حاجة حتى تتفجر لاحقًا.',
        bodyEn:
          'The Quran anchors healthy human ties in gracious, honest speech (Surah al-Baqarah, 2:83; Surah al-Ahzab, 33:70). If fairness and kindness govern public speech, they carry even greater weight inside a shared home. Zahed’s editorial standard separates frankness from harshness: honesty never excuses cruelty, yet conflict avoidance should never silence legitimate needs until resentment erupts.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'constructive_shifts',
        headingAr: 'تحويل اللوم إلى تعبير واضح عن الحاجة',
        headingEn: 'Shifting From Blame to Clear Need-Based Requests',
        epistemicTag: 'I',
        bodyAr:
          'تمثّل أربع مهارات عملية جسرًا مباشرًا لحوار أكثر هدوءًا وإنصافًا:',
        bodyEn:
          'Four practical adjustments foster calmer, fairer daily conversations:',
        bulletsAr: [
          'استبدال الاتهام العام («أنت لا تهتم أبدًا») بوصف موقف محدد وحاجة واضحة.',
          'اختيار التوقيت المناسب للحديث الجاد بعيدًا عن لحظات الإرهاق الشديد أو الغضب أو حضور الأطفال.',
          'إعادة صياغة ما سمعه الطرف الآخر للتأكد من الفهم الصحيح قبل الرد أو الدفاع.',
          'اتفاق الزوجين على إشارة تهدئة مؤقتة عند اشتداد النبرة مع التزام فعلي بالعودة لإكمال الحوار لاحقًا.',
        ],
        bulletsEn: [
          'Replacing sweeping accusations (“you never care”) with a specific situation and a clear request.',
          'Choosing realistic moments for sensitive talks rather than peak exhaustion, anger, or in front of children.',
          'Paraphrasing what you heard to confirm understanding before offering defense or advice.',
          'Using a mutual cool-down pause during escalation paired with a firm time to resume calmly.',
        ],
        citationIds: ['REF-P-030', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'ما الفرق بين الصمت للتهدئة والصمت العقابي؟',
        a: 'الصمت للتهدئة يكون معلَنًا ومحدد المدة وبنية العودة للحوار، أما الصمت العقابي فيُستخدم لإذلال الطرف الآخر وتجاهله بلا أفق للحل.',
      },
      {
        q: 'هل تكفي مهارات التواصل وحدها إذا كان أحد الطرفين يمارس التهديد أو السيطرة؟',
        a: 'لا. مهارات الحوار تنفع عندما يتوفر احترام وأمان متبادلان؛ أما مع التهديد أو الإكراه فالأولوية للحماية والاستشارة المتخصصة.',
      },
    ],
    faqsEn: [
      {
        q: 'What separates a healthy cool-down pause from punitive silent treatment?',
        a: 'A cool-down is communicated clearly, time-limited, and committed to reconnecting; silent treatment uses cold withdrawal to punish or control.',
      },
      {
        q: 'Are communication skills enough when one spouse uses threats or intimidation?',
        a: 'No. Dialogue techniques require mutual safety and good faith; intimidation or coercion calls for protective boundaries and specialist support.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن ارتفاع الصوت أو الفوز بالجدال يثبت قوة الحجة أو يحل المشكلة.',
      'توظيف مهارات التواصل لمطالبة الضحية بمزيد من اللطف مع طرف مستمر في الإهانة أو الإكراه.',
    ],
    misconceptionsEn: [
      'Assuming raised voices or winning an argument solves the underlying concern.',
      'Misusing communication tips to pressure a harmed spouse into gentler speech with an abusive partner.',
    ],
    refIds: ['REF-P-030', 'REF-P-020', 'REF-Q-001', 'REF-I-001'],
  },

  // 7. M07.B02.C01.S01.A07 — الخلافات [standard]
  'M07.B02.C01.S01.A07': {
    articleId: 'M07.B02.C01.S01.A07',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين: يفرّق بين الخلاف الزوجي الطبيعي وبين الخطر أو الإيذاء، ويوضح أن بعض الاختلافات تبقى قابلة للإدارة والتعايش وليست جميعها مشاكل تُحسم نهائيًا.',
    editorialNoteEn:
      'Phase 32 authoring: distinguishes ordinary marital disagreement from harmful abuse, noting that some enduring differences are managed collaboratively rather than permanently erased.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist review has not started yet.',
    sections: [
      {
        key: 'normal_disagreements',
        headingAr: 'لماذا يُعدّ الخلاف المعتاد جزءًا طبيعيًا من الزواج؟',
        headingEn: 'Why Ordinary Disagreement Is Normal in Marriage',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل كل زواج من شخصين يختلفان في الإيقاع الشخصي والذوق وأولويات اليوم. لذا يؤكد باحثو العلاقات، ومنهم كارني وبرادبوري، أن معيار صحة العلاقة ليس غياب الخلاف تمامًا، بل طريقة استجابة الزوجين عند حدوثه ومدى قدرتهما على حماية الود والاحترام رغم التباين. كما يُفرّق علم النفس الزوجي بين «الخلاف القابل للحل» كترتيب موعد أو مهمة، وبين «الخلاف الممتد» المرتبط بسمة شخصية مثل ميل أحدهما للنظام الدقيق والآخر للمرونة، وهو نوع يُدار بالتفاهم والقبول المتبادل لا بالإلغاء.',
        bodyEn:
          'Every marriage brings together two people with distinct tempos, preferences, and daily priorities. Longitudinal researchers such as Karney and Bradbury clarify that marital health is measured not by the total absence of disagreement, but by how couples respond under strain while keeping respect intact. Marital science also distinguishes solvable logistical disputes from enduring personality differences—such as differing preferences for order versus spontaneity—which call for ongoing negotiation and mutual grace rather than one spouse erasing the other.',
        citationIds: ['REF-P-031', 'REF-P-030'],
      },
      {
        key: 'disagreement_vs_abuse',
        headingAr: 'الحد الفاصل بين الخلاف الطبيعي وأنماط الإساءة والسيطرة',
        headingEn: 'The Clear Boundary Between Disagreement & Abuse',
        epistemicTag: 'I',
        bodyAr:
          'تُرسخ موسوعة الزاهد تمييزًا حاسمًا لا يجوز طمسه تحت عنوان «طبيعية الخلافات»: الخلاف الصحي يكون بين طرفين يشعر كلاهما بالأمان في إبداء رأيه والرفض دون خوف من الانتقام أو الإهانة أو الحرمان أو العنف. أما الإهانات المتكررة، أو التهديد، أو التحكم القسري في المال والحركة والعلاقات، أو الاعتداء الجسدي أو النفسي، فليست «خلافات طبيعية» ولا تُعالَج بمجرد الصبر أو التغاضي باسم استمرار الأسرة.',
        bodyEn:
          'Zahed draws an unmistakable boundary: healthy disagreement takes place between two partners who feel safe voicing honest views or saying no without fear of retaliation, humiliation, deprivation, or harm. Repeated insults, intimidation, coercive control over finances or relationships, and physical or emotional abuse are not “normal disagreements” and must never be normalized or silenced in the name of preserving a marriage.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'healthy_attitudes',
        headingAr: 'مواقف متزنة تساعد على احتواء التباين اليومي',
        headingEn: 'Balanced Habits That Keep Routine Friction Manageable',
        epistemicTag: 'P',
        bodyAr:
          'عندما يبقى الخلاف ضمن الإطار الآمن والمحترم، تساعد هذه القواعد في منع تضخيمه:',
        bodyEn:
          'Within a genuinely safe and respectful partnership, three habits keep ordinary differences proportionate:',
        bulletsAr: [
          'تحديد حجم القضية الحقيقي وعدم تحويل خلاف يومي بسيط إلى حكم شامل على العلاقة أو الشريك.',
          'السماح بمساحة للتباين الشخصي غير الضار بدل فرض التطابق التام في كل تفصيل.',
          'استباق النزاع عبر تنظيم القضايا المتكررة (الوقت، المال، الزيارات) باتفاق واضح وعادل.',
        ],
        bulletsEn: [
          'Keeping routine friction proportionate instead of turning minor issues into verdicts on the whole marriage.',
          'Leaving room for harmless personal differences rather than demanding total uniformity.',
          'Preventing repeat clashes by setting clear, fair routines around time, finances, and family visits.',
        ],
        citationIds: ['REF-P-030', 'REF-P-031'],
      },
    ],
    faqsAr: [
      {
        q: 'هل كثرة الاتفاق الصامت تعني دائمًا زواجًا سعيدًا؟',
        a: 'ليس بالضرورة؛ قد يكون الصمت علامة خوف من التعبير أو يأس من التفاهم، لذا فالمعيار هو الأمان والعدل لا مجرد غياب الصوت.',
      },
      {
        q: 'كيف نعرف أن الخلاف تحوّل إلى مشكلة تستدعي تدخلًا خارجيًا؟',
        a: 'عندما يتكرر الموضوع نفسه بلا تقدم، أو يبدأ الاحترام في التآكل، أو يظهر أي تهديد أو خوف من ردة فعل الطرف الآخر.',
      },
    ],
    faqsEn: [
      {
        q: 'Does quiet agreement always signal a thriving marriage?',
        a: 'Not necessarily; silence can reflect fear, resignation, or avoidance. True health is measured by safety, fairness, and freedom to speak honestly.',
      },
      {
        q: 'When does recurring disagreement warrant outside professional support?',
        a: 'When the same cycle repeats with worsening resentment, respect begins eroding, or either partner feels afraid to respond honestly.',
      },
    ],
    misconceptionsAr: [
      'اعتبار أي خلاف طبيعي دليلًا على فشل الاختيار أو نهاية المحبة.',
      'تسمية السيطرة أو الإهانة المتكررة «خلافات بيتية طبيعية» للمطالبة بالصمت عنها.',
    ],
    misconceptionsEn: [
      'Treating every normal disagreement as proof of a failed match or disappearing love.',
      'Labeling ongoing control or humiliation as “ordinary marital friction” to pressure silence.',
    ],
    refIds: ['REF-P-031', 'REF-P-030', 'REF-Q-001', 'REF-I-001'],
  },

  // 8. M07.B02.C01.S01.A08 — إدارة النزاعات [elevated]
  'M07.B02.C01.S01.A08': {
    articleId: 'M07.B02.C01.S01.A08',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين (حساسية مرتفعة): يقدّم قواعد التهدئة والإنصاف وعدم استدعاء الماضي في النزاعات الزوجية الآمنة، مع تنبيه صريح بأن التفاوض والوساطة غير مناسبين عند وجود عنف أو إكراه أو عدم توازن خطير في الأمان.',
    editorialNoteEn:
      'Phase 32 authoring (elevated sensitivity): establishes de-escalation and fairness rules for safe marital conflicts while explicitly warning that joint negotiation or mediation is unsafe during violence, coercion, or acute fear.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة النفسية والأسرية والشرعية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human psychological, family, and Sharia reviews have not started yet.',
    sections: [
      {
        key: 'de_escalation',
        headingAr: 'قواعد التهدئة والإنصاف عند اشتداد النزاع الآمن',
        headingEn: 'De-Escalation & Fairness Rules for Safe Conflicts',
        epistemicTag: 'P',
        bodyAr:
          'عندما يرتفع التوتر النفسي والجسدي يصبح التفكير العقلاني محدودًا ويغلب الدفاع أو الهجوم. وتدعم ملاحظات غوتمان وليفينسون الفسيولوجية والسلوكية أهمية تهدئة التفاعل مبكرًا قبل الانزلاق إلى الإهانة والازدراء. كما يوضح المنظور النسقي لمينوتشين أن النزاع يتعقد حين يتدخل الآخرون بالتحيّز أو حين يُجرّ الأبناء إلى وسط الصراع. ولذلك يقوم حل النزاع الصحي على حصر النقاش في قضية واحدة راهنة، وتجنب استدعاء أخطاء قديمة أُغلقت بالاعتذار، ومنح كل طرف حقه في الشرح دون مقاطعة.',
        bodyEn:
          'During sharp escalation, physiological arousal narrows perspective and triggers defensive or attacking reflexes. Gottman and Levenson’s behavioral and physiological findings highlight the protective value of early de-escalation before anger crosses into contempt. Minuchin’s structural lens likewise shows how conflicts worsen when extended parties take sides aggressively or pull children into the middle. Constructive resolution isolates one current issue, avoids reopening forgiven past mistakes, and grants each partner uninterrupted space to explain their view.',
        citationIds: ['REF-P-030', 'REF-P-020'],
      },
      {
        key: 'unsafe_mediation_warning',
        headingAr: 'متى لا تصلح قواعد إدارة النزاعات أو الجلسات المشتركة؟',
        headingEn: 'When Joint Conflict Negotiation Is Unsafe',
        epistemicTag: 'E',
        bodyAr:
          'لا تصلح مهارات التفاوض أو التهدئة المتبادلة عندما يتعرض أحد الطرفين للعنف الجسدي أو التهديد أو السيطرة القسرية أو الخوف الفعلي على نفسه أو أطفاله. وفي مثل هذه الحالات تُقدَّم السلامة والكرامة وحماية المتضرر على استمرار الحوار المشترك أو الإصلاح العرفي، ويوصى بالتوجه إلى مختصين مستقلين ومرخّصين وجهات الحماية المناسبة داخل كل بلد — دون افتراض أرقام طوارئ موحدة أو روابط غير متحقق منها. كما يؤكد المنهج الشرعي المقاصدي عند الشاطبي أن درء الضرر وحفظ النفس مقصد حاكم لا يُعطَّل باسم الصبر أو التستر.',
        bodyEn:
          'Standard conflict-resolution exercises and joint mediation are inappropriate whenever physical violence, threats, coercive control, or genuine fear for personal or child safety are present. In those situations, actual safety and dignity outweigh joint negotiation or informal reconciliation. Affected individuals need independent, licensed professionals and legitimate local protective services—without this encyclopedia inventing unverified emergency phone numbers or links. Purposive ethics reflected in al-Shatibi’s framework likewise anchor prevention of harm and protection of life as paramount obligations.',
        citationIds: ['REF-E-003', 'REF-T-009', 'REF-I-001'],
      },
      {
        key: 'stepwise_protocol',
        headingAr: 'مسار عملي من أربع خطوات لإدارة النزاعات الآمنة',
        headingEn: 'A Four-Step Sequence for Safe Marital Resolution',
        epistemicTag: 'I',
        bodyAr:
          'في العلاقات الآمنة القائمة على حسن النية، يقلل الالتزام بهذا الترتيب من الخسائر العاطفية:',
        bodyEn:
          'In safe, good-faith partnerships, following a predictable sequence lowers emotional fallout:',
        bulletsAr: [
          'تحديد نقطة خلاف واحدة ومحددة ومنع تجميع ملفات الماضي في جلسة واحدة.',
          'التوقف المؤقت عند تسارع الغضب وإبلاغ الطرف الآخر بالعودة في وقت متفق عليه.',
          'إصدار اعتذار واضح عما بدر من إساءة لفظية أو تقصير مع خطوة عملية لإصلاح الأثر.',
          'الاستعانة بمعالج أسري مرخص ومحايد إذا تكررت الحلقة نفسها رغم المحاولات الصادقة.',
        ],
        bulletsEn: [
          'Naming one concrete issue rather than piling up months of unrelated grievances.',
          'Taking a respectful pause when voices rise and confirming when the conversation will resume.',
          'Offering a plain apology for hurtful speech or neglect paired with a concrete repair step.',
          'Involving a licensed, neutral family therapist when sincere efforts remain stuck in the same loop.',
        ],
        citationIds: ['REF-P-030', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُعد تأجيل النقاش أثناء الغضب تهربًا؟',
        a: 'لا، إذا كان التأجيل معلَنًا ومقرونًا بموعد محدد للعودة؛ بل هو إجراء وقائي يمنع قول كلمات لا يمكن محو أثرها بسهولة.',
      },
      {
        q: 'هل يصح إحضار حكم من الأهل أو وسيط دائمًا لحل كل نزاع؟',
        a: 'النزاعات الصغيرة تُدار داخليًا لحفظ الخصوصية؛ وعند التعثر الشديد في علاقة آمنة يفيد وسيط حكيم محايد أو مختص مرخص، بينما يُمنع إكراه الضحية على الصلح في حالات العنف.',
      },
    ],
    faqsEn: [
      {
        q: 'Is pausing an argument during anger a form of avoidance?',
        a: 'No, when clearly communicated with a scheduled return time; it prevents saying lasting hurtful things during peak escalation.',
      },
      {
        q: 'Should families or mediators be pulled into every marital dispute?',
        a: 'Routine conflicts stay private between spouses; persistent deadlocks in safe relationships may benefit from a fair, neutral counselor, whereas coerced mediation is unsafe during abuse.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن استمرار الجدال حتى منتصف الليل يضمن «عدم النوم على خلاف».',
      'الإصرار على جلسات الصلح المشتركة حتى في ظل تهديد أو اعتداء واضح على أحد الطرفين.',
    ],
    misconceptionsEn: [
      'Insisting on arguing late into the night just to avoid going to sleep upset.',
      'Forcing joint reconciliation sessions despite credible threats, intimidation, or ongoing abuse.',
    ],
    refIds: ['REF-P-030', 'REF-P-020', 'REF-E-003', 'REF-T-009', 'REF-I-001'],
  },

  // 9. M07.B02.C01.S01.A09 — الثقة والغيرة [high_sensitivity]
  'M07.B02.C01.S01.A09': {
    articleId: 'M07.B02.C01.S01.A09',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين (عالي الحساسية): يفعّل صندوق الأمان السريري تلقائيًا؛ يفصل بدقة بين الغيرة الطبيعية والشك القهري أو التجسس والسيطرة القسرية، دون لوم المتضرر أو تبرير الانتهاك باسم الغيرة أو الحب.',
    editorialNoteEn:
      'Phase 32 authoring (high sensitivity): triggers the centralized clinical safety banner automatically; clearly distinguishes ordinary jealousy from compulsive suspicion, spying, and coercive control without blaming targets or excusing violations as love.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ يستلزم مراجعة شرعية ونفسية وحقوقية بشرية مستقلة قبل أي نشر عام.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; requires independent human Sharia, psychological, and protective-rights reviews prior to any public release.',
    sections: [
      {
        key: 'privacy_and_trust',
        headingAr: 'الثقة بوصفها ركيزة الأمان وتحريم التجسس وسوء الظن',
        headingEn: 'Trust as Safety & Ethical Limits Against Spying',
        epistemicTag: 'Q',
        bodyAr:
          'أرسى القرآن الكريم قاعدة واضحة تحمي الكرامة والخصوصية داخل المجتمع والبيت على السواء: ﴿اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ وَلَا تَجَسَّسُوا﴾ (سورة الحجرات: 12). وتقوم الثقة الزوجية على الشفافية المتبادلة وحفظ العهد لا على المراقبة المستمرة أو التفتيش الخفي في الهواتف والرسائل أو نصب الفخاخ. كما لا تعني الثقة السذاجة أو إخفاء الخداع المتكرر، بل بناء بيئة صادقة تقلّل الغموض وتسمح بالتساؤل المحترم عند حدوث أمر غير معتاد.',
        bodyEn:
          'The Quran explicitly protects privacy and emotional dignity by warning against pervasive suspicion and forbidding spying (Surah al-Hujurat, 49:12). Healthy marital trust rests on mutual honesty and kept covenants—not continuous surveillance, covert phone searches, or entrapment. Trust does not mean blind denial of repeated deceit; it creates transparent ground where genuine questions can be addressed respectfully without violating dignity.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-I-001'],
      },
      {
        key: 'jealousy_vs_control',
        headingAr: 'التمييز بين الغيرة الطبيعية والشك المرضي والسيطرة القسرية',
        headingEn: 'Ordinary Jealousy vs. Compulsive Suspicion & Coercive Control',
        epistemicTag: 'P',
        bodyAr:
          'قد تظهر الغيرة العابرة استجابةً طبيعية لشعور عاطفي بالقلق على العلاقة، ويمكن احتواؤها بالحوار الهادئ والشفافية. لكن الغيرة تتحول إلى خطر نفسي وسلوكي حين تأخذ شكل استجواب دائم، أو اتهامات متكررة بلا دليل، أو منع الشريك من التواصل مع أهله، أو تتبع حركته ومصادرة حريته. وتُظهر أدبيات التعلق لبولبي (الجزئية التحقق في قاعدة المراجع) وأدبيات الصدمات والسيطرة لهيرمان أن انعدام الأمان الشديد أو نمط السيطرة القسرية يقوّض السلامة النفسية ولا يُعد دليلًا على «شدة المحبة». وفي حالات الأفكار التسلطية أو الشك القهري الشديد، قد يحتاج الفرد نفسه إلى تقييم نفسي أو طبي متخصص بدل استنزاف الشريك بطقوس طمأنة لا تنتهي.',
        bodyEn:
          'Brief jealousy can emerge as an understandable emotional signal of valuing a bond and settles through calm dialogue and transparency. It becomes harmful and dangerous when it turns into relentless interrogation, baseless accusations, isolating a spouse from family, tracking movements, or stripping away dignity and autonomy. Both Bowlby’s attachment insights (partially verified catalog record) and Herman’s work on trauma and coercive control demonstrate that chronic surveillance and intimidation are never expressions of deep love—they erode psychological safety. Where intrusive jealousy reflects severe compulsive distress or paranoia, licensed clinical evaluation is essential rather than draining a partner with endless reassurance rituals.',
        citationIds: ['REF-E-001', 'REF-P-026'],
      },
      {
        key: 'repair_and_safety',
        headingAr: 'التعامل المسؤول مع اهتزاز الثقة وحماية المتضرر',
        headingEn: 'Responsible Repair After Broken Trust & Safety Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'عند اهتزاز الثقة بسبب خطأ أو إخفاء حقيقي، يحتاج التعافي إلى صدق وشفافية واتساق زمني، وتبقى استعادة الثقة قرارًا تدريجيًا لا يُفرض بالقسر. أما عند وجود مراقبة قهرية أو تهديد أو تفتيش مهين، فالأولوية لحماية الأمان الشخصي وطلب استشارة نفسية وحقوقية متخصصة مستقلة بدل تبرير الانتهاك باسم الغيرة أو تحميل المتضرر مسؤولية تهدئة المعتدي.',
        bodyEn:
          'When trust is genuinely damaged by dishonesty or concealment, repair requires full honesty, steady accountability, and patient consistency—rebuilding trust cannot be demanded overnight. When spying, intimidation, or controlling isolation are present, personal safety takes precedence through independent psychological and protective support rather than excusing violations as jealousy or making the target responsible for appeasing controlling behavior.',
        citationIds: ['REF-P-026', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُعد التفتيش الخفي في هاتف الشريك حقًا مشروعًا بحجة الغيرة أو حفظ البيت؟',
        a: 'لا. التجسس يناقض الأصل الشرعي والأخلاقي لصون الخصوصية ويزرع الارتياب بدل الأمان. الشفافية المتفق عليها بالتراضي تختلف تمامًا عن المراقبة القهرية.',
      },
      {
        q: 'هل تعني شدة الغيرة المقرونة بالمنع والتهديد أن الشريك يحب بصدق؟',
        a: 'لا. المحبة الصحية تحترم الكرامة والأمان ولا تمارس الإهانة أو العزل أو التهديد؛ فهذه علامات سيطرة أو اضطراب يستدعي التدخل المتخصص والحماية.',
      },
    ],
    faqsEn: [
      {
        q: 'Is secretly searching a spouse’s phone justified by jealousy or protecting the home?',
        a: 'No. Covert spying contradicts ethical privacy protections and corrodes trust rather than securing it. Mutually agreed transparency differs completely from coercive surveillance.',
      },
      {
        q: 'Does intense jealousy paired with control and threats prove deep love?',
        a: 'No. Healthy love safeguards dignity and freedom from fear; isolation, threats, and constant tracking are signs of coercive control or serious distress needing specialist help.',
      },
    ],
    misconceptionsAr: [
      'الخلط بين الغيرة الحامية للكرامة وبين الشك المدمّر أو التسلط على خصوصية الشريك.',
      'مطالبة الشريك المستهدَف بالرقابة أن يتنازل عن تواصله الطبيعي مع أهله لإثبات براءته.',
    ],
    misconceptionsEn: [
      'Confusing healthy protective care with destructive suspicion or coercive surveillance.',
      'Pressuring a monitored spouse to cut ties with family simply to prove innocence.',
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-E-001', 'REF-P-026', 'REF-I-001'],
  },

  // 10. M07.B02.C01.S01.A10 — الحدود الشخصية [elevated]
  'M07.B02.C01.S01.A10': {
    articleId: 'M07.B02.C01.S01.A10',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين (حساسية مرتفعة): يوازن بين القرب الزوجي واحترام الخصوصية الفردية وحدود الأهل والأطراف الخارجية، مع التحذير من إساءة استخدام «الطاعة» أو «القوامة» لإلغاء حدود الأمان والكرامة.',
    editorialNoteEn:
      'Phase 32 authoring (elevated sensitivity): balances marital closeness with personal privacy and healthy extended-family boundaries, guarding against misusing obedience or authority to erase dignity and safety.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية والنفسية والاجتماعية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, and social reviews have not started yet.',
    sections: [
      {
        key: 'structural_boundaries',
        headingAr: 'معنى الحدود الصحية في علم الأسرة النسقي',
        headingEn: 'Healthy Boundaries in Family Systems Science',
        epistemicTag: 'P',
        bodyAr:
          'يميّز سلفادور مينوتشين في نموذجه للبناء الأسري بين ثلاثة أشكال للحدود: حدود متشابكة تغيب فيها الخصوصية الفردية وتذوب فيها المسافة، وحدود جامدة تعزل الأفراد وتمنع الدعم المتبادل، وحدود واضحة ومرنة تحفظ القرب والمودة مع احترام استقلالية كل شخص. فالزواج الناضج لا يلغي وجود المساحة الفردية للصلاة والراحة والصداقات السليمة والتعبير عن الرأي، كما يرسم خطًا لطيفًا لكنه واضح أمام التدخلات غير المطلوبة في قرارات البيت.',
        bodyEn:
          'Salvador Minuchin’s structural family therapy identifies three boundary patterns: enmeshed boundaries that erase privacy and personal space, rigid boundaries that isolate members from warmth and support, and clear, flexible boundaries that protect both closeness and individuality. Mature marriage preserves room for personal rest, reflection, healthy friendships, and honest opinions while maintaining gentle yet firm limits around unsolicited interference in household decisions.',
        citationIds: ['REF-P-020', 'REF-P-031'],
      },
      {
        key: 'dignity_and_parents',
        headingAr: 'التوازن بين بر الوالدين واستقلال الأسرة الجديدة',
        headingEn: 'Balancing Filial Honor With New Household Autonomy',
        epistemicTag: 'Q',
        bodyAr:
          'يجمع المنهج الإسلامي بين الإحسان والبر بالوالدين (سورة الإسراء: 23) وبين استقلال ذمة الزوجين وكرامتهما والمعاشرة بالمعروف (سورة النساء: 19). فلا يُلغي الزواج حق الوالدين في البر والمودة، ولا يمنح الأهل حق التحكم في تفاصيل حياة الزوجين أو تأجيج الخلافات بينهما. وتؤكد قواعد العدل والكرامة في موسوعة الزاهد أن الحدود الشخصية ليست تمردًا أو قطيعة، بل سياجٌ يحفظ الود ويمنع استغلال الطيبة أو فرض القرارات بالإكراه.',
        bodyEn:
          'Islamic ethics unite deep honoring of parents (Surah al-Isra, 17:23) with clear dignity and fair companionship inside the marital home (Surah al-Nisa, 4:19). Marriage never cancels filial kindness, yet neither does it authorize extended relatives to micromanage a couple’s private life or inflame tensions. Within Zahed’s dignity rules, healthy boundaries are not defiance or estrangement; they are protective lines that sustain affection while refusing manipulation or coerced compliance.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-I-001'],
      },
      {
        key: 'boundary_habits',
        headingAr: 'أمثلة عملية لتثبيت الحدود بأدب ووضوح',
        headingEn: 'Practical Examples of Clear, Respectful Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'تتضح قيمة الحدود عندما تُعلَن بهدوء وثبات قبل أن تتفاقم الضغوط:',
        bodyEn:
          'Boundaries work best when voiced calmly and consistently before resentment accumulates:',
        bulletsAr: [
          'إبقاء تفاصيل الخلافات الزوجية اليومية داخل دائرة الزوجين بدل نقلها الفوري للأقارب.',
          'تنظيم الزيارات والدعم المادي للأسرة الممتدة باتفاق واضح يحترم إمكانيات البيت.',
          'احترام كلمة «لا» الهادئة في الأمور غير الضارة أو المتعلقة بالخصوصية الشخصية والجسدية.',
          'طلب مساعدة مختصة إذا قابَلَ الطرف الآخر كل حد مشروع بالتهديد أو الابتزاز العاطفي.',
        ],
        bulletsEn: [
          'Keeping routine disagreements private between spouses instead of immediately recruiting relatives.',
          'Coordinating visits and extended-family financial support through agreed household budgets.',
          'Respecting a calm “no” regarding harmless preferences, personal rest, and bodily autonomy.',
          'Seeking independent specialist help when every reasonable boundary triggers threats or emotional blackmail.',
        ],
        citationIds: ['REF-P-020', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعارض وضع حدود مع الأهل أمرَ البر والإحسان؟',
        a: 'لا. البر يعني المودة والاحترام والخدمة بالمعروف، لكنه لا يفرض إفشاء أسرار الزواج أو التضحية باستقرار البيت وأمانه.',
      },
      {
        q: 'هل تعني الحدود الشخصية في الزواج الأنانية أو البرود؟',
        a: 'لا. الحدود السليمة تمنع الاحتراق الداخلي وتسمح للزوجين بمنح الحب والدعم عن قناعة لا عن قهر أو استنزاف.',
      },
    ],
    faqsEn: [
      {
        q: 'Do healthy boundaries with extended family violate filial respect?',
        a: 'No. Honoring parents entails kindness and respect, not surrendering marital privacy or sacrificing the home’s safety and stability.',
      },
      {
        q: 'Are personal boundaries inside marriage a sign of selfishness or coldness?',
        a: 'No. Clear boundaries prevent burnout so affection and generosity flow willingly rather than through resentment or pressure.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن القرب الزوجي يوجب إلغاء كل خصوصية فردية أو استقلالية في التفكير.',
      'استغلال عبارات الطاعة والبر لمنع أي طرف من رفض الإهانة أو التدخل الضار.',
    ],
    misconceptionsEn: [
      'Assuming closeness requires erasing every shred of privacy, rest, or independent thought.',
      'Using obedience or filial-duty rhetoric to silence refusal of humiliation or intrusive control.',
    ],
    refIds: ['REF-P-020', 'REF-P-031', 'REF-Q-001', 'REF-T-009', 'REF-I-001'],
  },

  // 11. M07.B02.C01.S01.A11 — الانفصال والتعافي [high_sensitivity]
  'M07.B02.C01.S01.A11': {
    articleId: 'M07.B02.C01.S01.A11',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين (عالي الحساسية): يفعّل صندوق الأمان السريري تلقائيًا؛ يتناول آداب الفراق بالإحسان والتعافي النفسي العادل بعد الانفصال دون لوم أو وصم ودون تقديم فتاوى قانونية أو أرقام طوارئ مختلقة، ممهِّدًا لمبحث الطلاق المفصل في M07.B05 دون البدء فيه.',
    editorialNoteEn:
      'Phase 32 authoring (high sensitivity): triggers the centralized clinical safety banner automatically; covers honorable separation and equitable psychological recovery without stigma, legal rulings, or fabricated hotlines, pointing ahead to detailed divorce crises without starting M07.B05.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ يستلزم مراجعة شرعية وفقهية وقانونية ونفسية بشرية مستقلة قبل أي نشر عام.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; requires independent human Sharia, legal, and psychological reviews prior to any public release.',
    sections: [
      {
        key: 'scriptural_dignity',
        headingAr: 'الفراق بالإحسان وصون الكرامة عند تعذّر الاستمرار',
        headingEn: 'Honorable Separation & Dignity When Continuation Fails',
        epistemicTag: 'Q',
        bodyAr:
          'لا يجعل الشرع استمرار الزواج غاية مطلقة تهدر الكرامة والأمان؛ بل شرع الفراق عند تعذر الحياة بالمعروف مقرونًا بالإحسان والعدل وعدم العضل أو الأذى: ﴿فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ﴾ (سورة البقرة: 229)، ونهى عن النسيان الجائر للفضل السابق (سورة البقرة: 237). وتختلف الإجراءات التفصيلية للحقوق والنفقة والحضانة باختلاف المذاهب الفقهية والقوانين الوطنية، لذا تُحال القضايا الفردية إلى أهل الفقه والقضاء المختصين في بلد الشخص دون إصدار فتاوى جزئية هنا. ولا يجوز لوم المتضرر أو وصمه لخروجه من علاقة مؤذية أو غير آمنة.',
        bodyEn:
          'Islamic ethics never make marital continuation an absolute idol overriding dignity and safety. When living together equitably becomes untenable, scripture authorizes honorable release guided by fairness and non-harm (Surah al-Baqarah, 2:229, 237). Because detailed legal rulings regarding maintenance, custody, and procedures vary across jurisprudential schools and national laws, individual cases require qualified local scholars and legal counsel rather than generic verdicts here. No person should ever be shamed or blamed for leaving an unsafe or harmful union.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'recovery_research',
        headingAr: 'الآثار النفسية للانفصال ومسارات التكيّف الواقعي',
        headingEn: 'Psychological Adjustment & Evidence on Recovery After Separation',
        epistemicTag: 'P',
        bodyAr:
          'تشير مراجعة بول أماتو العلمية حول آثار الطلاق على الكبار والأطفال إلى تباين واسع في النتائج: فبينما يشكّل الانفصال ضاغطًا عاطفيًا واقتصاديًا واجتماعيًا حقيقيًا لكثيرين، فإنه قد يمثّل في العلاقات عالية الصراع أو المؤذية انتقالًا إلى أمان واستقرار نفسي أفضل، كما يتحسن تكيف الأطفال كثيرًا عندما تتوقف الحرب المزمنة بين الوالدين. ويساعد إطار ووردن لفهم الفقد والتكيف على تقبّل موجات الحزن المختلطة دون تعجيل قسري، في حين تتطلب حالات الخروج من عنف أو صدمات شديدة رعاية متخصصة وفق مبادئ الأمان والاستقرار التدريجي عند هيرمان.',
        bodyEn:
          'Paul Amato’s landmark synthesis on the consequences of divorce demonstrates wide variation in outcomes: although separation brings real emotional, economic, and social strain for many adults and children, leaving chronically high-conflict or abusive marriages can meaningfully improve safety and long-term wellbeing—especially when ongoing parental conflict stops harming children. Worden’s grief-adaptation framework validates processing mixed sorrow and relief without forced deadlines, while recovery from trauma or intimidation requires safety-first clinical support aligned with Herman’s phased stabilization approach.',
        citationIds: ['REF-P-032', 'REF-P-027', 'REF-P-026'],
      },
      {
        key: 'safe_recovery_steps',
        headingAr: 'أولويات التعافي الآمن بعد الانفصال',
        headingEn: 'Core Priorities for Safe Post-Separation Recovery',
        epistemicTag: 'I',
        bodyAr:
          'يستفيد الفرد خلال المرحلة الانتقالية من أربع ركائز تحمي كرامته وتمنع الأذى الممتد (مع تأكيد عدم تقديم أرقام طوارئ غير موثقة):',
        bodyEn:
          'During transition, four grounded priorities protect dignity and reduce lingering harm (without fabricating unverified hotline numbers):',
        bulletsAr: [
          'تأمين السلامة الجسدية والقانونية والمادية أولًا عبر القنوات الرسمية والمختصين المحليين عند وجود أي تهديد.',
          'السماح بمشاعر الفقد أو الغضب أو الارتياح دون وصم النفس أو الاستماع لأحكام اجتماعية قاسية.',
          'إبعاد الأطفال عن صراعات الكبار وتجنب استخدامهم رسلًا أو أدوات ضغط بين الطرفين.',
          'طلب دعم نفسي مهني إذا استمرت أعراض الاكتئاب الشديد أو الأرق المعيق أو أفكار إيذاء النفس.',
        ],
        bulletsEn: [
          'Prioritizing physical, legal, and financial safety first through legitimate local authorities and licensed professionals where any threat exists.',
          'Allowing mixed grief, anger, or relief without self-blame or accepting harsh social stigma.',
          'Shielding children from adult conflict rather than using them as messengers or leverage.',
          'Seeking licensed mental health care if severe depression, persistent insomnia, or self-harm thoughts emerge.',
        ],
        citationIds: ['REF-P-032', 'REF-P-026', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُعد الانفصال فشلًا أخلاقيًا أو دينيًا دائمًا؟',
        a: 'لا. الانفصال قرار إنساني وشرعي مشروع عند تعذّر العشرة بالمعروف أو تحقق الضرر، وتبقى كرامة الطرفين محفوظة ولا يصح وصمهما.',
      },
      {
        q: 'كيف يتأثر الأطفال بالانفصال مقارنةً بالبقاء في بيت مليء بالعنف أو النزاع المزمن؟',
        a: 'توضح الأبحاث أن أشد ما يؤذي الأطفال هو استمرار الصراع العنيف وغير الآمن بين الوالدين؛ ويساعد التعاون المحترم والهدوء وحماية الأطفال على تحسين تكيفهم كثيرًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Is separation always a moral or religious failure?',
        a: 'No. Separation is a legitimate ethical and legal option when fair companionship fails or harm persists; both parties retain full human dignity free of stigma.',
      },
      {
        q: 'How do children fare after separation compared with staying in chronic high-conflict homes?',
        a: 'Research consistently indicates that ongoing hostile conflict and unsafe environments harm children deeply; calm co-parenting, stability, and protection support healthier adaptation.',
      },
    ],
    misconceptionsAr: [
      'الوصم الاجتماعي للمطلّق أو المطلّقة أو تحميل أحدهما وحده مسؤولية فشل الشراكة دون إنصاف.',
      'إجبار المتضرر على تأخير الخروج من خطر حقيقي بحجة انتظار تعافي العلاقة تلقائيًا.',
    ],
    misconceptionsEn: [
      'Socially stigmatizing divorced adults or assigning automatic blame without fair context.',
      'Pressuring an endangered partner to delay seeking safety in the hope that harm will fade automatically.',
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-032', 'REF-P-027', 'REF-P-026', 'REF-I-001'],
  },

  // 12. M07.B02.C02.S01.A01 — الرحمة بين الزوجين وتوازن المنظورين في الحياة اليومية [elevated]
  'M07.B02.C02.S01.A01': {
    articleId: 'M07.B02.C02.S01.A01',
    lastRevisedAt: PHASE32_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والثلاثين (ختام الكتاب الثاني M07.B02 — حساسية مرتفعة): يقدّم قراءة عادلة ومتوازنة لاحتياجات الزوج والزوجة ومخاطر التحميل أحادي الطرف للمسؤولية، ويربط بين مدخل المودة والرحمة ومدخل الرحمة في مجلد الأخلاق دون تكرارهما.',
    editorialNoteEn:
      'Phase 32 authoring (closing M07.B02 — elevated sensitivity): offers a fair, balanced view of both spouses’ perspectives and warns against unilateral burdens, linking cleanly to Affection & Mercy and the Ethics Mercy entry without duplicating either.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية والنفسية والاجتماعية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, and social reviews have not started yet.',
    sections: [
      {
        key: 'balanced_perspectives',
        headingAr: 'قراءة متوازنة لضغوط الزوجين دون تحيّز أو تحميل أحادي',
        headingEn: 'Balancing Both Spouses’ Realities Without One-Sided Blame',
        epistemicTag: 'Q',
        bodyAr:
          'يتقاطع داخل الحياة اليومية عبء العمل والكسب وإدارة البيت ورعاية الأبناء والاحتياجات العاطفية لكل من الزوج والزوجة. ويُرسخ القرآن الكريم قاعدة التناصف والتكامل بقوله تعالى: ﴿وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ﴾ (سورة البقرة: 228)، وبوصية المعاشرة بالمعروف (سورة النساء: 19). كما يجمع حديث صحيح البخاري (3331) وصحيح مسلم (1468) الوصية بالنساء خيرًا، مع تذكير السنة بأن كليهما مسؤول في موقعه بالعدل والرحمة. ومن الإخلال بهذا الميزان تحويل النصح إلى خطاب يلوم الرجل وحده أو المرأة وحدها، أو يُلزم طرفًا واحدًا بكل التنازلات.',
        bodyEn:
          'Daily marriage weaves together financial labor, household management, parenting, and emotional care carried by both partners. The Quran anchors equitable reciprocity—affirming women have rights commensurate with their duties in fairness (Surah al-Baqarah, 2:228) and commanding kind companionship (Surah al-Nisa, 4:19). Prophetic narrations urging care for women (Sahih al-Bukhari 3331; Sahih Muslim 1468) sit alongside accountability for fairness by both spouses. Distorting this balance into discourse that blames only husbands or only wives—or demands endless sacrifice from one side—breaks justice.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'unilateral_burden_risk',
        headingAr: 'مخاطر التحميل أحادي الطرف وإساءة فهم الصبر والتضحية',
        headingEn: 'Risks of Unilateral Responsibility & Burnout',
        epistemicTag: 'P',
        bodyAr:
          'يبيّن علم النفس الزوجي والأسري أن الاستقرار يتآكل بصمت عندما يشعر أحد الزوجين بأنه يحمل وحده العبء المالي أو النفسي أو التنظيمي دون تقدير أو مشاركة. وتشير مراجعة كارني وبرادبوري إلى دور الضغوط الخارجية المستمرة حين لا يقابلها تعاون عادل داخل البيت، بينما تكشف فرضية التشابه لهايد أن التعميمات الجاهزة حول من يتحمل المشقة أكثر لا تصمد أمام واقع الفروق الفردية. فالصبر محمود حين يُصون به الخير المتبادل، لكنه يصبح ضارًا حين يُستخدم لإسكات الإنصاف أو إجبار شخص منهك على تحمل أذى متكرر.',
        bodyEn:
          'Marital and family science shows how stability quietly erodes when either spouse carries financial, emotional, or organizational load unilaterally without recognition or relief. Karney and Bradbury’s longitudinal review illustrates how mounting external stress strains partnerships lacking shared adaptation, while Hyde’s synthesis cautions against assuming rigid sex-based stamina stereotypes over real individual limits. Patience is noble when it shelters mutual goodness—never when misused to silence fairness or demand chronic self-erasure from an exhausted partner.',
        citationIds: ['REF-P-031', 'REF-P-029'],
      },
      {
        key: 'mutual_stewardship',
        headingAr: 'أسس عملية للشراكة الرحيمة وتوزيع الأدوار بالعدل',
        headingEn: 'Practical Pillars of Fair, Merciful Stewardship',
        epistemicTag: 'I',
        bodyAr:
          'ترسخ موسوعة الزاهد أربع قواعد لإدارة التوازن اليومي بين الزوجين (وتُختتم بها موضوعات الكتاب الثاني تمهيدًا لمحور الأسرة والوالدين دون البدء فيه):',
        bodyEn:
          'Four working principles sustain balanced daily partnership (closing Book 2 cleanly ahead of Family & Parents without starting it):',
        bulletsAr: [
          'مراعاة العبء غير المرئي (التخطيط، المتابعة، الرعاية العاطفية) جنبًا إلى جنب مع العمل الظاهر والكسب.',
          'تبادل الاعتراف الصادق بالتعب والضعف البشري بدل مطالبة أي طرف بأداء دور مثالي لا ينهار.',
          'مرونة توزيع المهام حسب مواسم الحياة والمرض وضغط العمل مع مراجعة هادئة ودورية.',
          'رفض تبرير الإهانة أو الإهمال الجسيم أو السيطرة باسم القوامة أو الطاعة أو الحفاظ على الصورة.',
        ],
        bulletsEn: [
          'Acknowledging invisible labor—planning, coordination, and emotional care—alongside visible paid and household work.',
          'Welcoming honest admission of fatigue and limits rather than demanding superhuman endurance from either spouse.',
          'Flexibly adjusting responsibilities across work spikes, illness, and family seasons through calm check-ins.',
          'Rejecting any excuse for humiliation, severe neglect, or coercive control under authority, obedience, or appearances.',
        ],
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعني توازن المنظورين وجوب التطابق الحرفي في كل مهمة بين الزوجين؟',
        a: 'لا. العدل يعني تقاسم العبء والكرامة والتقدير بما يناسب ظروف الزوجين وقدراتهما بالتراضي، لا التطابق الآلي في كل عمل.',
      },
      {
        q: 'هل تمنح القوامة حق التحكم المطلق أو الإهانة أو رفض الحوار؟',
        a: 'لا. القوامة مسؤولية رعاية وإنفاق وحفظ وكرامة مقيدة بالمعروف والرحمة والتشاور؛ ولا تبيح ظلمًا أو عنفًا أو إلغاءً لصوت الزوجة وإنسانيتها.',
      },
    ],
    faqsEn: [
      {
        q: 'Does balancing both perspectives mean identical tasks split mechanically in half?',
        a: 'No. Fairness means equitable load, dignity, and gratitude negotiated around each couple’s capacities and circumstances—not mechanical sameness.',
      },
      {
        q: 'Does leadership or financial responsibility authorize unilateral control or humiliation?',
        a: 'No. Responsibility entails stewardship, care, consultation, and protection governed by kindness and justice—never injustice, harm, or silencing a spouse.',
      },
    ],
    misconceptionsAr: [
      'تحميل الزوج أو الزوجة وحده مسؤولية سعادة البيت كاملة دون تعاون وتفاهم مشترك.',
      'توظيف القيم الدينية لتثبيت ظلم أو إنكار تعب أحد الزوجين في الحياة اليومية.',
    ],
    misconceptionsEn: [
      'Placing sole responsibility for an entire household’s happiness on either the husband or the wife alone.',
      'Misusing religious language to justify unfairness or dismiss a spouse’s genuine exhaustion.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-031', 'REF-P-029', 'REF-I-001'],
  },
};
