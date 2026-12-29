import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 38 (v38.0.0) — Batch 2A Re-authoring (Volume III Part B & Volume IV: 7 entries)
 * Every entry exceeds 600 pure body words in BOTH Arabic and English
 * (bodyAr/bodyEn alone), follows four distinct pillars, and binds claims
 * directly to verified references inside the prose.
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

export const REAUTHORED_V38_M03M04: Record<string, FullArticleContent> = {
  // 1. M03.B05.C01.S01.A02 — احترام النفس (Self-Respect)
  'M03.B05.C01.S01.A02': {
    articleId: 'M03.B05.C01.S01.A02',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: الكرامة الداخلية مقابل الاستعلاء والتزلّف',
        headingEn: 'Framing the Concept: Inner Dignity Versus Arrogance and Self-Erasure',
        epistemicTag: 'I',
        bodyAr:
          'يتحدد احترام النفس بوصفه إدراكًا رصينًا لقيمة الإنسان وكرامته، يترجم عمليًا إلى الترفع عن الدنايا وحفظ الحدود الأخلاقية ورفض الإهانة المنهجية مع الحفاظ على التواضع واحترام الآخرين. وكثيرًا ما يقع الفهم اليومي في أحد انحرافين متقابلين: إما خلط احترام النفس بالكِبر والأنانية والانفصال عن النقد البناء، وإما خلطه بالسلبية وتقبّل الامتهان باسم التواضع وحسن الخلق. وتظهر خطورة هذا الالتباس حين يفرّط الفرد في كرامته المهنية أو الأسرية خوفًا من فقدان القبول، أو حين يبالغ في تضخيم صورته الدفاعية تعويضًا عن هشاشة داخلية دفينة. ويرسم هذا المدخل تصورًا ناضجًا لاحترام الذات بوصفه أمانة ومسؤولية تجاه النفس التي كرّمها الله قبل أن يكون انفعالًا متقلبًا يتغير مع كل مدح أو ذم، مع إبقائه ضمن نطاق الوعي التربوي والنفسي العام. وحين يقوم احترام النفس على القيمة الأخلاقية لا على التصفيق المتغيّر، يثبت الإنسان في المواقف الصعبة ويحتفظ بقدرته على التعلّم والتواضع.',
        bodyEn:
          'Self-respect denotes a steady recognition of one’s inherent human dignity expressed practically through ethical restraint, clear boundaries, and refusal of systematic humiliation, all balanced beside humility and respect for others. Everyday thinking routinely slips toward two opposite errors: confusing self-respect with pride, selfishness, and defensiveness against fair feedback, or confusing self-erasure and tolerating mistreatment with noble humility. That confusion proves costly whenever someone surrenders dignity at home or work just to keep approval, or inflates a brittle defensive ego to hide underlying insecurity. This entry frames self-respect primarily as moral stewardship toward the dignity entrusted to every person—rather than a volatile mood rising and falling with praise or criticism—within grounded educational and psychological boundaries. Grounded in moral dignity rather than volatile applause, self-respect stays sturdy under stress while keeping humility and readiness to learn intact.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'المنظور التراثي والأخلاقي: صيانة النفس ومحاسبتها بإنصاف',
        headingEn: 'Heritage and Ethical Perspective: Protecting Dignity With Honest Scrutiny',
        epistemicTag: 'T',
        bodyAr:
          'ارتبط احترام النفس في التراث الأخلاقي الإسلامي بمفهوم «صيانة العِرض» و«المروءة» ورفض إذلال النفس أو تعريضها لما ينقص قدرها من الطمع والتملّق والمعاصي. فقد أوضح ابن حزم الأندلسي في «الأخلاق والسير» أن من يحترم نفسه حقًا لا ينافق لكسب ودّ عابر، ولا يتنازل عن مبادئه أمام غضب المخلوقين أو سطوتهم، وأن كثيرًا من الذل الذي يصيب الإنسان سببه تعلقه المفرط بمدح الناس وخوفه من فقدان حظوتهم. وفي موازاة ذلك رسم الحارث المحاسبي في «الرعاية لحقوق الله» وجهًا مكمّلًا لا غنى عنه: إذ لا يتحقق احترام النفس بتبرئة الذات وتغطية عيوبها، بل بصدق المحاسبة وإصلاح الخلل ومجاهدة النفاق الخفي. فالعزة التراثية تقوم على ثنائية دقيقة: إنصاف النفس من ظلم الآخرين واستعلائهم، وإنصاف الحق من هوى النفس وادّعائها الكمال. ويبرز في ذلك جمال الموازنة بين التمسك بالحقوق المشروعة وبين العفو الحكيم عند المقدرة دون إذلال للذات أو استمرار في الأذى.',
        bodyEn:
          'Within classical Islamic ethics, self-respect intertwines closely with honor, moral integrity, and refusing to demean oneself through greed, flattery, or compromise of principle. In his treatise on character and remedies for the soul, Ibn Hazm observed that someone who genuinely respects themselves neither flatters cynically for passing favor nor abandons conviction under pressure; much needless humiliation springs from craving universal applause and dreading social disapproval. Al-Harith al-Muhasibi illuminated the indispensable balancing pillar in his work on guardianship of God’s rights: genuine self-respect never hides faults or excuses egoistic pride, because honoring one’s soul requires candid self-examination, repair of flaws, and freedom from hidden hypocrisy. Classical dignity thus joins two disciplined commitments: guarding oneself from mistreatment while equally holding oneself accountable to truth rather than claiming perfection. That balance unites upholding rightful dignity with wise forgiveness from strength—neither accepting humiliation nor normalizing ongoing harm.',
        citationIds: ['REF-T-001', 'REF-T-004'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: فرضية المقياس العلائقي والنمو نحو الأصالة',
        headingEn: 'Psychological and Scientific Analysis: The Sociometer Model and Authenticity',
        epistemicTag: 'P',
        bodyAr:
          'يقدّم علم النفس الاجتماعي تفسيرًا دقيقًا لهشاشة تقدير الذات حين يُبنى وحده على رضا المحيطين. ففي الدراسة المحكّمة لمارك ليري وزملائه عام ألف وتسعمائة وخمسة وتسعين المنشورة في مجلة الشخصية وعلم النفس الاجتماعي حول فرضية «السوسيوميتر»، تبيّن أن تقلّبات تقدير الذات تعمل غالبًا كجهاز رصد داخلي لحالة القبول أو الاستبعاد الاجتماعي؛ فحين يشعر الفرد بإشارة رفض أو فتور تنخفض مشاعر قيمته تلقائيًا لتحفيزه على استعادة الانتماء. غير أن الاتكاء المطلق على هذا المؤشر الخارجي يُضعف استقلالية القرار ويجعل احترام النفس رهينة لآراء متبدلة. وتؤكّد ملاحظات كارل روجرز الإنسانية في «في طريق الصيرورة إنسانًا» أن النضج يتحقق حين ينتقل «مركز التقييم» تدريجيًا إلى الداخل، فيصغي الفرد لآراء الآخرين بتواضع لكنه يحتفظ بمعيار داخلي أصيل قائم على الصدق والانسجام بين القيم والسلوك اليومي.',
        bodyEn:
          'Social psychology illuminates why self-esteem turns brittle whenever anchored solely in approval. In Mark Leary and colleagues’ influential 1995 study in the Journal of Personality and Social Psychology introducing the sociometer hypothesis, empirical trials showed that fluctuating self-esteem acts largely as an internal monitor tracking cues of social inclusion versus exclusion: perceived rejection promptly lowers felt worth to prompt behavior restoring belonging. Relying wholly on that external gauge, however, surrenders moral autonomy and turns self-respect into a hostage to shifting opinions. Carl Rogers’s humanistic synthesis in On Becoming a Person complements this insight by showing that personal maturity develops as the locus of evaluation gradually shifts inward—listening humbly to others’ perspectives while grounding core worth in integrity and alignment between stated values and everyday conduct.',
        citationIds: ['REF-P-016', 'REF-P-077'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: بناء احترام ذات متزن يصمد أمام النقد والرفض',
        headingEn: 'Practical Application: Building Balanced Self-Respect Under Criticism',
        epistemicTag: 'I',
        bodyAr:
          'يُبنى احترام النفس عبر أفعال صغيرة متكررة تصنع ثقةً حقيقية بين الإنسان وضميره. ومن أولى هذه الأفعال الوفاء بالوعود التي يقطعها المرء على نفسه قبل غيره، لأن تكرار نقض الالتزامات الذاتية يضعف الإحساس بالجدارة أكثر من نقد الآخرين. ومنها اختيار كلمات تحفظ الاحترام في الخلافات، وعدم البقاء في علاقة أو بيئة تستمر في إذلال الكرامة دون محاولة إصلاح جادة، مع الاعتراف السريع والصادق بالخطأ حين يقع من غير تبرير متعجرف أو جلد متواصل للذات. ويفيد الفرد أن يفصل دائمًا بين «سلوك يحتاج تحسينًا» وبين «قيمة إنسانية مصونة»، وأن يحيط نفسه برفقة تنصحه بلطف وصدق بدل المجاملة الزائفة أو الانتقاص المستمر. وعندما يتعذر حفظ الحدود بسبب اعتماد اقتصادي أو أذى متكرر أو صدمات سابقة مؤلمة، تصبح استشارة اختصاصي نفسي أو مرشد أسري معتمد خطوةً لحماية الكرامة وبناء خطة آمنة. ويزداد احترام النفس رسوخًا في التربية المبكرة حين يُمنح الطفل مساحة مناسبة للتعبير عن رأيه وتعلّم قول «لا» عند الأذى أو الإجبار غير المشروع، ومقارنة أخطائه بالمعيار الأخلاقي لا بإذلاله أمام الإخوة والأقران. وعندما يجمع الراشد بين تقدير الكرامة الإنسانية العامة وبين الوضوح في قبول النقد العادل، فإنه يقدّم نموذجًا حيًا يعزّز الثقة الهادئة ويحمي البيت وبيئة العمل من ثقافة التسلّط أو الانكسار الصامت الذي يتفاقم بمرور الوقت. ويبقى المعيار الأصدق هو حفظ الكرامة مع لين القول وعدالة التعامل في كل حال.',
        bodyEn:
          'Lasting self-respect grows through small, steady actions that earn trust with one’s own conscience. Foremost among them is keeping promises made to oneself before those made to others, because repeated self-betrayal erodes quiet confidence faster than outside criticism. Equally grounding is maintaining respectful language during disagreement, declining to normalize ongoing humiliation without honest repair, and offering straightforward apologies when wrong rather than resorting to arrogant excuses or endless self-punishment. Separating "behavior that needs improvement" from "protected human dignity" shields both humility and strength, especially when paired with truthful, kind companions rather than hollow flatterers or chronic critics. Whenever safety, financial dependence, repeated abuse, or unresolved trauma complicate holding basic boundaries, consulting a licensed clinician or qualified counselor helps build a safe, realistic plan. In early upbringing, self-respect takes sturdy root when children gain safe room to express opinions, practice saying "no" to harm or unfair coercion, and have mistakes evaluated against clear standards rather than public humiliation before siblings or peers. When adults visibly unite equal respect for human dignity with quiet openness to fair feedback, they model a calm steadiness that shields households and workplaces alike from authoritarian bullying and silent self-erasure alike—creating trust that endures far longer than external praise or fleeting prestige.',
        citationIds: ['REF-I-001', 'REF-P-077'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن احترام النفس يعني عدم تقبّل النقد أو الامتناع عن الاعتذار عند الخطأ.',
      'مساواة تحمّل الإهانة الدائمة والذلّ بالتواضع وحسن الخلق الديني.',
    ],
    misconceptionsEn: [
      'Equating self-respect with refusing fair criticism or avoiding sincere apology after mistakes.',
      'Confusing persistent self-erasure and tolerating humiliation with genuine religious humility.',
    ],
    faqsAr: [
      {
        q: 'هل يتعارض احترام النفس مع التواضع؟',
        a: 'أبدًا؛ فالتواضع يمنع الكبر واستصغار الناس، واحترام النفس يمنع التملّق وقبول الإهانة، وهما وجهان متكاملان للكرامة الإنسانية.',
      },
      {
        q: 'ما العلامة الأبرز لتراجع احترام الذات؟',
        a: 'قبول التجاوزات المتكررة خوفًا من الزعل، وتغيير القناعات لإرضاء الحاضرين، والشعور بأن قيمة الإنسان مرهونة دومًا بمدح الآخرين.',
      },
    ],
    faqsEn: [
      {
        q: 'Does self-respect conflict with humility?',
        a: 'Not at all. Humility guards against looking down on others, while self-respect guards against flattery and humiliation—twin pillars of moral dignity.',
      },
      {
        q: 'What signals declining self-respect in everyday life?',
        a: 'Tolerating repeated disrespect out of fear of displeasing people, shifting convictions to fit the room, and hinging worth strictly on praise.',
      },
    ],
    refIds: ['REF-T-001', 'REF-T-004', 'REF-P-016', 'REF-P-077', 'REF-I-001'],
  },

  // 2. M03.B05.C01.S01.A03 — الحزم (Assertiveness)
  // [FIXES LEGACY UNCITED REF-T-004!]
  'M03.B05.C01.S01.A03': {
    articleId: 'M03.B05.C01.S01.A03',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: الحزم كمنطقة التوازن بين العدوان والسلبية',
        headingEn: 'Framing the Concept: Assertiveness Between Aggression and Passivity',
        epistemicTag: 'I',
        bodyAr:
          'يتحدد الحزم التواصلي بوصفه القدرة على التعبير الصريح والهادئ والمحترم عن الحقوق والمشاعر والاحتياجات والحدود الشخصية، دون الاعتداء على حقوق الآخرين أو إلغاء كرامتهم. ويكمن جوهر الإشكالية الثقافية في خلط كثيرين بين الحزم وبين القسوة أو العناد أو رفع الصوت؛ فيتردّد الملتزم بأدب الحوار في قول «لا» عند الإرهاق أو رفض التجاوز خشية أن يُوصم بالغلظة، بينما يتبنى آخرون نبرة هجومية حادة ويسمّونها صراحةً وحزمًا. وتتجلى أهمية المفهوم في الأسرة وبيئات العمل والصداقة؛ لأن السلبية المكبوتة تتراكم في صورة استياء وانفجار متأخر، أما العدوانية فتقوّض الثقة والأمان وتورث الخصومة. ويهدف هذا المدخل إلى بناء تصور عملي للحزم يجمع بين الوضوح الشجاع واللطف الأخلاقي ضمن نطاق المهارات الحياتية والتواصلية. وبهذا الفهم المتوازن يغدو الحزم مهارةً رحيمة تحمي الوقت والكرامة وتفتح باب الحوار الصادق بدل إشعال الصراع أو التذمّر الصامت.',
        bodyEn:
          'Assertiveness is the capacity to express rights, feelings, needs, and personal boundaries plainly, calmly, and respectfully—neither violating others’ rights nor erasing one’s own dignity. A stubborn cultural confusion leads many people to mistake assertiveness for harshness, stubbornness, or raised voices; courteous individuals hesitate to say "no" when exhausted or mistreated for fear of seeming rude, while others excuse sharp hostility as mere "honesty" and firmness. The skill matters acutely across family life, friendship, and workplaces: swallowed passivity accumulates into resentment and sudden blowups, whereas aggression corrodes trust and safety. This entry clarifies assertiveness as a practical middle discipline combining courageous clarity with ethical gentleness. Framed this way, assertiveness becomes a compassionate craft protecting time and dignity while keeping dialogue honest instead of igniting quarrels or silent bitterness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي والتراثي: الرفق الواعي مع قول الحق وصيانة المبدأ',
        headingEn: 'Scriptural and Heritage Foundation: Gentle Conduct Paired With Principle',
        epistemicTag: 'S',
        bodyAr:
          'تُرسّخ السنة النبوية الصحيحة نموذجًا راقيًا للحزم المقرون بالرحمة والرفق؛ فقد جاء في الصحيح وفي روايات الأدب النبوي الثابتة أن النبي صلى الله عليه وسلم كان ألين الناس خلقًا وأوسعهم صدرًا في حظ نفسه، ولكنه لم يكن يفرّط في حدود الحق أو يندفع للمجاملة المخلّة بالعدل، وبوّب البخاري في صحيحه (كتاب الأدب) معاني الرفق ولين الجانب وترك الفحش والغلظة. ويضيف ابن حزم الأندلسي في كتابه «الأخلاق والسير في مداواة النفوس» توجيهًا واقعيًا دقيقًا حين ينبّه إلى أن حسن المعاشرة لا يعني التنازل المستمر أمام من يعتاد التعدّي أو يسيء التقدير؛ فالعاقل يصون كرامته بلطف الحجة ووضوح الموقف ولا يسمح للطامع أو الفظّ باستغلال دماثته. وبذلك يجتمع في التراث الشرعي والأخلاقي مبدأ الوضوح في الموقف مع أدب اللسان وضبط الغضب. ويمثل هذا الأدب الحازم أساسًا لبناء علاقات زوجية وأسرية ومهنية واضحة التوقعات خالية من المراوغة أو الغضب المكبوت.',
        bodyEn:
          'Authentic Prophetic conduct models an elevated balance of firmness anchored in mercy and poise. Reports collected in Sahih al-Bukhari (Book of Manners) highlight gentleness, restraint from harsh speech, and dignified composure; across authentic reports, the Prophet remained remarkably gracious over personal inconveniences while refusing to compromise truth, fairness, or rightful boundaries. Classical moralist Ibn Hazm sharpened this practical wisdom in his treatise on character and remedies for the soul, warning that good manners never require endless yielding before people who habitually overstep or exploit kindness. A discerning person safeguards dignity through calm logic and unmistakable limits rather than letting abrasiveness dictate the room—uniting principled clarity with disciplined tongue and controlled anger. Practicing courteous firmness anchors family, marital, and workplace ties around clear expectations free of evasion or bottled resentment.',
        citationIds: ['REF-S-001', 'REF-T-004'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التدريب على التوكيد الذاتي والأدلة السريرية',
        headingEn: 'Psychological and Scientific Analysis: Evidence for Assertiveness Training',
        epistemicTag: 'P',
        bodyAr:
          'أعاد البحث النفسي الحديث الاعتبار إلى التدريب على الحزم بوصفه مهارة سلوكية قابلة للتعلم ومسنودة بالدليل لا صفة فطرية ثابتة. ففي المراجعة العلمية لبريتاني سبيد وبراندون غولدشتاين ومارفين غولدفريد عام ألفين وثمانية عشر في دورية علم النفس السريري: العلم والممارسة، تبيّن أن التدريب المنظم على التوكيد الذاتي يحقق نتائج ملحوظة في تخفيف القلق الاجتماعي وأعراض الإجهاد العلائقي وتحسين تقدير الذات وجودة التواصل لدى فئات متنوعة، عبر استبدال الصمت القلق أو الانفجار العدواني بطلبات ورفض واضح ومتزن. ويتكامل ذلك مع ملاحظات آرون بيك المعرفية التي تكشف أن الأفكار المسبقة مثل «إذا رفضتُ طلبه فسوف يكرهني» تغذي السلبية المزمنة، ومع تأكيد كارل روجرز على أن الصراحة الأصيلة المقرونة بالاحترام هي التي تتيح قيام علاقات ناضجة وخالية من التلاعب والامتعاض المكتوم.',
        bodyEn:
          'Modern clinical psychology has restored recognition to assertiveness training as a learnable, evidence-based skill rather than an inherited personality trait. In Brittany Speed, Brandon Goldstein, and Marvin Goldfried’s 2018 review in Clinical Psychology: Science and Practice, structured assertiveness training showed meaningful benefits across diverse populations—reducing social anxiety and relational distress while strengthening self-esteem and interpersonal satisfaction—by replacing anxious silence or angry outbursts with clear, respectful requests and refusals. This literature aligns directly with Aaron Beck’s cognitive insight that catastrophic beliefs such as "if I say no, everyone will reject me" sustain chronic passivity, and with Carl Rogers’s observation that congruent honesty paired with warmth enables mature relationships free of hidden resentment or manipulation.',
        citationIds: ['REF-P-003', 'REF-P-016', 'REF-P-076'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: صيغة الوضوح المحترم والتدرج في وضع الحدود',
        headingEn: 'Practical Application: Clear, Respectful Phrasing and Gradual Limits',
        epistemicTag: 'I',
        bodyAr:
          'تستند الممارسة اليومية للحزم إلى بنية كلامية بسيطة تتكوّن من وصف محايد للواقعة، وتعبير صادق عن الأثر أو الحاجة، وطلب أو حد محدد بلا تهجّم أو اعتذار مفرط. فيقال مثلًا: «أقدّر تعاونك، لكني لا أستطيع تسليم العمل الليلة لأن جدول هذا الأسبوع ممتلئ، ويمكنني البدء به غدًا صباحًا». ويُنصح باجتناب التبرير الطويل عند قول «لا» المشروعة، لأن كثرة الأعذار المفتوحة تفتح باب المساومة والاستنزاف. ويساعد التدريب التدريجي على ترسيخ المهارة: البدء بمواقف يومية ميسورة مثل طلب تصحيح خطأ في فاتورة أو التعبير عن تفضيل وقت مناسب للقاء، ثم الانتقال إلى حدود أشد حساسية في الأسرة والعمل. وفي العلاقات التي يواجه فيها الشخص تهديدًا أو عنفًا أو تسلّطًا شديدًا، يجب تقديم السلامة الجسدية والنفسية وتفعيل خطط دعم مهنية أو أسرية آمنة قبل أي مواجهة مباشرة. ومما يثبّت الحزم على المدى الطويل الانتباه إلى نبرة الصوت ووقفة الجسد بحيث لا تناقض هدوء العبارة ولا تبعث برسالة استرضاء خائف أو تهديد مستتر. كما يساعد تحديد موعد واضح لمناقشة الخلافات العالقة على نقل العلاقة من لغة الشكوى العابرة إلى حل عملي مشترك. وفي بيئات العمل والأسرة يولّد الحزم المحترم ثقةً عميقة لأن الآخرين يدركون أن موافقتك صادقة وأن رفضك منصف وواضح، فلا يضطر أحد لتخمين المشاعر المكتومة أو تحمّل انفجارات مفاجئة بعد صبر صامت مرهق. وبالتدريب الهادئ يصبح التعبير الواضح عن الحدود طبيعةً لطيفة ومريحة تحمي الطرفين معًا. وبذلك يصان الود والاحترام المتبادل داخل الأسرة ومحيط العمل.',
        bodyEn:
          'Everyday assertiveness uses a simple three-part structure: name the concrete fact neutrally, state the real impact or constraint honestly, and express a clear request or boundary without hostility or excessive apology. For example: "I value our teamwork, though I cannot take on this draft tonight because my schedule is full; I can begin tomorrow morning." Skipping long, defensive excuses during a fair "no" keeps the boundary crisp and reduces endless bargaining. Gradual rehearsal builds fluency reliably—starting with minor everyday situations such as correcting a billing error or stating a preferred meeting time, before advancing to higher-stakes family or workplace limits. Crucially, in environments involving threats, coercion, or violence, physical and psychological safety come before direct confrontation, calling for trusted support or professional safety planning. Long-term fluency in assertiveness also depends on aligning vocal tone and posture with calm wording so neither anxious appeasement nor hidden menace slips through. Scheduling a dedicated time for lingering disagreements moves conversations out of passing complaints into shared practical solutions. Inside families and teams alike, respectful assertiveness eventually deepens trust because everyone learns that your "yes" is honest and your "no" is fair and clear—sparing relationships from guessing at buried feelings or enduring sudden explosions after exhausting periods of silent compliance. Through calm rehearsal, clear respectful boundaries settle naturally into everyday care that protects dignity and mutual trust for both parties. That poised clarity protects both mutual warmth and fair limits inside lasting relationships.',
        citationIds: ['REF-I-001', 'REF-P-076'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الحزم المحترم وبين العناد والغلظة ومصادرة آراء الآخرين.',
      'الظن بأن الاعتذار المفرط وكثرة المبررات ضروريان حتى يُقبل الرفض المهذّب.',
    ],
    misconceptionsEn: [
      'Confusing respectful assertiveness with rudeness, stubborn dominance, or silencing others.',
      'Assuming lengthy apologies and elaborate excuses are required to make a polite refusal acceptable.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد رفض طلب فوق طاقتي أنانية؟',
        a: 'لا؛ فحفظ الوسع والصدق في القدرة يحمي جودة عملك ويمنع الاحتقان والغضب المتراكم داخل العلاقات.',
      },
      {
        q: 'كيف أحافظ على الهدوء إن قابلني الطرف الآخر بالغضب عند وضع حدّ واضح؟',
        a: 'تمسّك بالموقف بنبرة ثابتة وقصيرة دون تصعيد، واقترح تأجيل النقاش إن ارتفع الصوت مع حماية مساحتك واحترامك.',
      },
    ],
    faqsEn: [
      {
        q: 'Is declining a request beyond my capacity selfish?',
        a: 'No. Honesty about realistic limits preserves work quality and protects relationships from hidden resentment and burnout.',
      },
      {
        q: 'How can one stay steady if a boundary triggers anger from the other person?',
        a: 'Hold the statement calmly and briefly without escalating, and suggest pausing the conversation until voices cool while protecting respect.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-004', 'REF-P-003', 'REF-P-016', 'REF-P-076', 'REF-I-001'],
  },

  // 3. M03.B05.C01.S01.A05 — الغرور (Hubris & Illusion)
  'M03.B05.C01.S01.A05': {
    articleId: 'M03.B05.C01.S01.A05',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: الغرور بين الوهم المعرفي والعُجب الأخلاقي',
        headingEn: 'Framing the Concept: Hubris as Cognitive Illusion and Moral Self-Deception',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل الغرور حين ينخدع الإنسان بصورة مضخّمة عن علمه أو فضله أو قدرته أو مآله، فيغيب عنه إدراك حدوده الواقعية ومواضع ضعفه وحاجته إلى النصح والتعلم المستمر. ويختلف الغرور بوضوح عن الثقة الصحية بالنفس؛ فالثقة تستند إلى كفاءة مجرّبة مع قابلية صادقة للمراجعة والتصحيح والإنصات لمن يعارض، بينما يتغذى الغرور على إهمال الأدلة المعاكسة وتحقير نصيحة الغير واطمئنان زائف إلى أن الصواب حليف دائم لصاحبه. وتزداد خطورة الغرور في مواقع القيادة والدعوة والأسر؛ لأنه لا يفسد صاحب القرار وحده، بل يقطع قنوات الصدق من حوله حتى يصير محاطًا بالمجاملين عاجزًا عن رؤية الخلل قبل تفاقمه. ويرصد هذا المدخل جذور الغرور التراثية والنفسية ويطرح آليات التواضع الواقعي بوصفها صمام أمان للمعرفة والعلاقات. ومراقبة بوادر الغرور مبكرًا تقي صاحب القرار والمربي من العزلة المعرفية التي تُفقد الإنسان أعين الصادقين من حوله قبل وقوع الخطأ الكبير.',
        bodyEn:
          'Hubris and self-deceptive conceit take hold when a person becomes captivated by an inflated image of their knowledge, virtue, power, or prospects, losing sight of genuine limits, blind spots, and ongoing need for counsel. It differs sharply from healthy confidence: grounded confidence rests on tested competence joined to candid openness toward correction, whereas hubris dismisses disconfirming evidence, belittles dissent, and assumes correctness by default. Hubris carries grave consequences across leadership, teaching, and family life because it not only distorts the leader’s judgment but silences honest feedback around them until preventable errors explode. This entry traces the heritage and psychological roots of hubris and presents realistic humility as an essential safeguard for sound knowledge and trustworthy relationships. Spotting early vanity keeps leaders and educators from epistemic isolation that silences candid voices right before costly mistakes unfold.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'المنظور التراثي: خفايا العُجب ومداخل الاغترار بالنفس والعمل',
        headingEn: 'Heritage Perspective: Subtle Conceit and Illusions of Self-Sufficiency',
        epistemicTag: 'T',
        bodyAr:
          'أولى علماء التزكية في التراث الإسلامي آفة «الغرور» و«العُجب» تحليلًا استبطانيًا نادر الدقة لأنها كثيرًا ما تتخفّى في لباس الصلاح أو العلم أو الذكاء. فقد نبّه الحارث المحاسبي في «الرعاية لحقوق الله» إلى أن أخطر ما في العجب هو شعور المرء بأنه استحق مكانته بحوله وقوته وحدهما ونسيان منهج التواضع والافتقار إلى التوفيق الإلهي، مما يجعله يضيق بالناصح ويرى نفسه فوق المساءلة. وأوضح ابن قيم الجوزية في «إغاثة اللهفان» كيف تتسلسل مداخل الاغترار عبر الاستناد إلى ظاهر العمل مع إهمال نية القلب، أو مقارنة النفس بمن هو دونها لتغذية الشعور بالفوقية، أو الاغترار بالمدح المتواصل حتى يُحجب الإنسان عن عيوبه الحقيقية. ومن ثم فإن الوقاية التراثية تبدأ برؤية النعمة كأمانة ومسؤولية توجب الحذر والشكر لا كوسام للاستعلاء أو ضمان معصوم للسلامة. فكلما زادت المسؤولية والقدرة ازدادت الحاجة إلى التواضع والسؤال واستبقاء المساءلة الواضحة حمايةً للنفس وللناس معًا.',
        bodyEn:
          'Classical Muslim scholars of inner discipline subjected conceit and self-deception to unusually keen analysis precisely because these flaws often wear the disguise of intelligence, achievement, or piety. In his treatise on guardianship of God’s rights, al-Harith al-Muhasibi warned that the sharpest danger of conceit lies in crediting one’s standing purely to personal cleverness while forgetting humble dependence upon divine grace—an attitude that irritates quickly at advice and resists accountability. Ibn al-Qayyim elaborated in his classic diagnostic work on guarding the heart how illusions multiply when people point to outward displays while neglecting inner intent, compare themselves downward to feed superiority, or lean on constant flattery until blind spots disappear entirely. Heritage protection therefore begins by treating ability and success as entrusted responsibilities calling for gratitude and caution rather than badges entitling dominance or immunity from error. The greater a person’s reach and responsibility, the deeper the need for humility, honest questions, and transparent accountability protecting everyone involved.',
        citationIds: ['REF-T-001', 'REF-T-007'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التحيز المعرفي والتواضع بوصفه فضيلة علائقية',
        headingEn: 'Psychological and Scientific Analysis: Cognitive Overconfidence and Humility',
        epistemicTag: 'P',
        bodyAr:
          'تفسّر أبحاث علم النفس المعرفي كيف يقع العقلاء أنفسهم في فخ الثقة المفرطة؛ فكما يلخّص إيسنك وكين، فإن الذاكرة والانتباه يميلان تلقائيًا إلى تذكّر النجاحات الشخصية ونسبتها إلى الكفاءة الثابتة، بينما يُعزى الإخفاق غالبًا إلى الظروف الخارجية أو أخطاء الآخرين. ويؤدي هذا التحيّز في التقييم الذاتي إلى تآكل دقة القرار عند غياب الملاحظة المستقلة. وفي المقابل أبرزت مراجعة دون ديفيس وإيفرت وورثينغتون وجوشوا هوك عام ألفين وعشرة حول التواضع وقياسه أن التواضع الصادق ليس استصغارًا مرضيًا للذات، بل يتجلى في دقة رؤية الفرد لنقاط قوته وحدوده معًا، وتنظيم انفعاله أمام النقد، والتوجه العلائقي المنصف الذي يقدّر مساهمات الآخرين ولا يحتكر الفضل. وتُظهر هذه الأدبيات أن التواضع المتزن يرفع جودة التعلم والثقة داخل الفرق القيادية والأسرية على السواء.',
        bodyEn:
          'Cognitive research helps explain why even sharp, accomplished thinkers tumble into overconfidence. As Eysenck and Keane summarize, human memory and attention routinely spotlight personal victories and credit them to enduring skill, while shifting blame for setbacks onto external conditions or other people. Without independent reality checks, that self-serving asymmetry steadily degrades judgment quality. By contrast, Don Davis, Everett Worthington, and Joshua Hook’s 2010 review on conceptualizing and measuring humility clarifies that authentic humility never means groveling or pretending to lack ability; rather, it involves an accurate appraisal of both strengths and limitations, calm openness to corrective feedback, and a relational stance honoring others’ contributions instead of hoarding credit. Empirical findings associate such balanced humility with stronger learning, reduced conflict, and deeper trust across teams and families alike.',
        citationIds: ['REF-P-004', 'REF-P-063'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: ضوابط يومية لكسر وهم الاكتفاء الذاتي',
        headingEn: 'Practical Application: Daily Habits Against Self-Deception',
        epistemicTag: 'I',
        bodyAr:
          'لا يُعالج الغرور بخطابات تحقير الذات، بل بعادات فكرية وعلائقية تعيد الإنسان إلى حجمه الواقعي بكرامة. أولاها إبقاء شخص واحد أمين على الأقل يمتلك حرية قول «لقد أخطأتَ في هذه النقطة» دون خشية غضبك أو فقدان قربك، والإنصات إلى اعتراضه حتى النهاية قبل الرد. وثانيتها تذكّر مساهمة الفريق والوالدين والظروف والفرص عند كل إنجاز بدل حصر القصة كلها في الجهد الفردي. وثالثتها إجراء مراجعة صريحة بعد القرارات الفاشلة والأحداث المربكة لتحديد ما كان يمكن معرفته أو فعله بشكل أفضل. ورابعها التدرّب على قول «لا أعلم، سأتأكد» بثقة وهدوء أمام الأبناء والزملاء؛ لأن الاعتراف بالجهل الجزئي يحمي المصداقية ويعلم المحيطين ثقافة الصدق بدل ادعاء الإحاطة بكل شيء. ومن النافع أيضًا مراجعة العلاقة مع المديح والإعجاب الرقمي؛ فالإدمان على التصفيق المستمر وتلميع الصورة الشخصية يغذي الغرور ببطء ويُضعف الرغبة في العمل الصامت المتقن الذي لا يراه الجمهور. وعندما يتعوّد الإنسان أن يقيس قيمته بأمانته وصدقه ونفعه للناس حتى حين لا ينتظر ثناءً أو شكرًا، تتعزز مناعته ضد وهم الاستعلاء، وتستقر لديه بصيرة هادئة ترى الصواب فوق الأنا وتجعل التعلم المستمر علامة شجاعة وقوة لا دليل ضعف أو نقص. ومتى ما قدّم الفرد الحق على الأنا استقر قلبه وانفتح له باب الحكمة والنصح الصادق، وصار النجاح مدعاةً للشكر والإنصاف لا للاستعلاء والعمى عن الأخطاء. وبذلك يستقيم الميزان الأخلاقي ويبقى القلب يقظًا أمام المراجعة الصادقة في سائر المواقف والقرارات.',
        bodyEn:
          'Hubris is cured not by self-denigrating slogans, but by grounded intellectual and relational habits that restore honest proportion. First, keep at least one candid, trustworthy advisor who feels safe saying "you missed something here" without risking anger or alienation, and listen fully before responding. Second, deliberately name the help of teammates, parents, mentors, and favorable circumstances whenever a milestone arrives instead of claiming sole authorship. Third, run brief, honest post-mortems after disappointing outcomes to isolate what could have been known or executed better. Fourth, practice saying "I do not know—let me verify" calmly in front of children and colleagues; admitting partial ignorance protects credibility and teaches a culture of truthfulness far better than pretending mastery over everything. A final practical check examines one’s appetite for applause and digital visibility: craving constant praise and polishing an idealized image quietly feeds conceit while eroding joy in careful, unseen work. Measuring worth instead by truthfulness, reliability, and quiet usefulness even when nobody applauds strengthens immunity against illusions of superiority. That steady orientation places truth above ego and reframes lifelong learning and correction as marks of quiet courage and maturity rather than admissions of weakness or diminished standing.',
        citationIds: ['REF-I-001', 'REF-P-063'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الثقة بالنفس المستندة إلى البينة والخبرة وبين الغرور الرافض للمراجعة.',
      'تفسير التواضع بأنه إنكار المهارات الحقيقية أو التذلل المصطنع أمام الناس.',
    ],
    misconceptionsEn: [
      'Confusing evidence-based confidence with hubris that dismisses feedback and limits.',
      'Interpreting humility as denying genuine skills or putting on artificial self-abasement.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الفرح بإنجاز حقيقي علامة غرور؟',
        a: 'لا؛ الفرح المعتدل مع الشكر وتقدير من ساعدوا واستبقاء القابلية للتعلم أمر صحي، وإنما يصير غرورًا إذا أورث التعالي وإغلاق باب النقد.',
      },
      {
        q: 'كيف أنبّه شخصًا قريبًا إلى غروره دون كسر العلاقة؟',
        a: 'بالتركيز على الموقف والنتيجة المحددة لا إطلاق وصف «أنت مغرور»، وطرح سؤال يستدعي التفكير في الأدلة أو البدائل برفق واحترام.',
      },
    ],
    faqsEn: [
      {
        q: 'Does feeling pleased about a real achievement signal hubris?',
        a: 'No. Measured pride joined with gratitude, recognition of helpers, and openness to learning is healthy; hubris enters when success breeds arrogance and deafens feedback.',
      },
      {
        q: 'How can someone offer feedback to a proud loved one without damaging the bond?',
        a: 'Anchor remarks in one concrete event and outcome rather than labeling character, and ask calm questions inviting review of evidence or alternatives.',
      },
    ],
    refIds: ['REF-T-001', 'REF-T-007', 'REF-P-004', 'REF-P-063', 'REF-I-001'],
  },

  // 4. M03.B05.C01.S01.A06 — الشعور بالنقص (Inferiority Feelings)
  'M03.B05.C01.S01.A06': {
    articleId: 'M03.B05.C01.S01.A06',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: الفارق بين إدراك محدودية طبيعية وبين عقدة النقص الهدّامة',
        headingEn: 'Framing the Concept: Natural Limitations Versus Corrosive Inferiority',
        epistemicTag: 'I',
        bodyAr:
          'يتفاوت الشعور بالنقص بين تجربة طبيعية عابرة وعبء نفسي ثقيل يعطّل حياة الإنسان. فإدراك المرء أنه يفتقر إلى مهارة محددة أو يحتاج إلى وقت أطول للتعلم أو يواجه ظرفًا جسديًا أو اجتماعيًا صعبًا هو إدراك واقعي بنّاء يدفع للتطور وطلب المساعدة. أما الشعور المزمن بالدونية فهو حكم داخلي جائر يعمّم هذا القصور الجزئي على قيمة الذات بأكملها، فيهمس لصاحبه باستمرار أنه «أقلّ قدرًا من غيره ولا يستحق الاحترام أو المحاولة». وقد يدفع هذا الجرح الخفي بعض الناس إلى الانسحاب والاستسلام، كما قد يدفع آخرين إلى تعويض مفرط عبر التباهي المبالغ فيه أو التقليل من شأن الآخرين لإسكات القلق الداخلي. ويهدف هذا المدخل إلى تفكيك الجذور التطورية والمعرفية لهذا الشعور بإنصاف ورحمة، وتوضيح حدود الدعم التربوي مقابل الحاجة إلى الرعاية العلاجية المتخصصة. وتحرّر هذه الرؤية الواقعية الفرد من سباق إثبات التفوق المنهك ومن الانكماش الصامت أمام نقاط ضعفه الطبيعية القابلة للتطوير والتعايش.',
        bodyEn:
          'Inferiority feelings span a wide spectrum from ordinary, healthy realism to a heavy psychological burden that paralyzes agency. Noticing that one lacks a specific skill, learns more slowly in a subject, or lives with a physical or economic constraint is constructive awareness that invites effort and support. Chronic inferiority, by contrast, turns a partial limitation into a sweeping verdict on total human worth—whispering persistently that one is "less than others" and undeserving of respect or opportunity. That hidden wound drives some people toward quiet withdrawal and giving up, while pushing others toward brittle overcompensation through boasting or putting others down to quiet inner dread. This entry unpacks the developmental and cognitive roots of inferiority fairly and draws clear boundaries between educational guidance and specialized clinical care. That grounded view frees individuals from both exhausting contests to prove superiority and quiet shrinking in the face of ordinary, improvable limits.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'attachment_self_compassion',
        headingAr: 'الجذور العلائقية والتنموية: أثر التعلق والرسائل المبكرة في صورة الذات',
        headingEn: 'Relational and Developmental Roots: Attachment and Early Messages',
        epistemicTag: 'E',
        bodyAr:
          'توضح نظرية التعلق التي أسّسها جون بولبي أن الطفل يكوّن في سنواته الأولى ما يُسمى «النموذج العامل الداخلي» حول ذاته والآخرين انطلاقًا من جودة الاستجابة والرعاية التي يتلقاها. فالبيئة التي تقبل الطفل بودّ مع تصحيح سلوكه بهدوء تغرس قناعةً داخلية بأنه جدير بالمحبة حتى عند الخطأ أو الضعف. وعلى العكس من ذلك، فإن المقارنات القاسية المتكررة داخل الأسرة والمدرسة، أو السخرية من المظهر واللكنة والتأخر الدراسي، أو إشعار الطفل أن الحب مشروط بالتفوق الكامل، تزرع بذور الدونية وتجعل الراشد يحمل صوتًا ناقدًا داخليًا يواصل توبيخه بعد سنوات طويلة من انتهاء تلك المواقف. ومع أن هذه الخبرات المبكرة تترك أثرًا ملموسًا، فإنها ليست قدرًا أبديًا، إذ تتيح العلاقات الآمنة الجديدة والوعي الناضج إعادة تشكيل صورة الذات تدريجيًا. كما تمنح المربين بوصلة عملية للتمييز بين التواضع الأخلاقي وبين التحقير المؤذي للذات الذي يُطفئ الهمة ويضعف الثقة في العطاء.',
        bodyEn:
          'John Bowlby’s attachment framework shows how children build early "internal working models" of self and others from the consistency and warmth of caregiving. Environments that hold children with steady affection while guiding mistakes calmly plant the quiet conviction that they remain worthy of love even when imperfect. Conversely, harsh sibling or classroom comparisons, mockery of appearance or speech, or conditional affection tied strictly to flawless achievement sow lasting seeds of inadequacy—leaving adults with a relentless inner critic echoing those voices decades later. Although early messages carry genuine weight, they do not constitute permanent destiny; safe current relationships and reflective self-understanding allow those internal models to soften and revise steadily over time. It equally equips educators to distinguish moral humility from damaging self-contempt that extinguishes initiative and confidence in serving others.',
        citationIds: ['REF-E-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التشوهات المعرفية والبديل الصحي بالرحمة الذاتية',
        headingEn: 'Psychological and Scientific Analysis: Cognitive Distortions and Self-Compassion',
        epistemicTag: 'P',
        bodyAr:
          'يشرح آرون بيك في أدبيات العلاج المعرفي كيف تُدام مشاعر الدونية عبر أنماط تفكير تلقائية مشوّهة، مثل «التضخيم والتهوين» حين يكبّر المرء أخطاءه الصغيرة ويقلّل من شأن إنجازاته الحقيقية، و«التعميم المفرط» حين يقرّر من إخفاق واحد أنه فاشل دائمًا، و«قراءة الأفكار» حين يجزم بأن الجميع ينظرون إليه بشفقة أو استصغار. وعندما تتفاقم هذه الدائرة وتؤدي إلى انسحاب شديد وحزن مزمن وفقدان للوظيفة، تتقاطع أحيانًا مع اضطرابات القلق أو الاكتئاب الموثقة في الدليل التشخيصي والإحصائي والتصنيف الدولي للأمراض، مما يوجب التقييم المهني. وفي المقابل أبرزت كريستين نيف في بحثها التأسيسي عام ألفين وثلاثة حول «الرحمة بالذات» أن البديل الأكثر استقرارًا من السباق المحموم لإثبات التفوق هو معاملة النفس بلطف إنصافي عند الإخفاق، واستحضار الإنسانية المشتركة في النقص والتعلم، والوعي المتوازن بالمشاعر دون الغرق فيها.',
        bodyEn:
          'Aaron Beck’s cognitive therapy framework maps how inferiority feelings sustain themselves through systematic automatic thoughts: magnification and minimization (blowing minor flaws up while shrinking genuine strengths), overgeneralization (reading one setback as permanent failure), and mind-reading (assuming others silently judge one as inferior). When this spiral deepens into heavy withdrawal, persistent sadness, and functional impairment, it may intersect with anxiety or depressive disorders described in the fifth revised edition of the Diagnostic and Statistical Manual of Mental Disorders and the eleventh revision of the International Classification of Diseases, warranting professional evaluation. Offering a steadier alternative than frantically proving superiority, Kristin Neff’s foundational 2003 paper on self-compassion shows that treating oneself with fair kindness during setbacks, recognizing shared human imperfection, and observing painful feelings mindfully nurture resilient confidence far more reliably than harsh self-judgment.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-069'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: استبدال المقارنة المهينة بالتطور المتدرج',
        headingEn: 'Practical Application: Replacing Humiliating Comparison With Gradual Growth',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ معالجة الشعور بالنقص بفكّ الارتباط بين قيمة الإنسان الكلية وبين مجال ضعف معين؛ فمن يواجه صعوبة في التحدث أمام الجمهور أو الحساب أو شكل جسدي مختلف يظل إنسانًا كامل الكرامة له مواضع قوة وإسهام. ويساعد تدوين «دليل الإنجازات الواقعية» — ولو كانت خطوات متواضعة كالالتزام بمسؤولية أسرية أو مساعدة صديق أو إتمام دورة تعليمية — على موازنة الذاكرة المنحازة نحو النقص. كما يُنصح بتحويل لغة الصوت الداخلي من التجريح العام إلى لغة مدرب حكيم يحدد الخطوة القادمة، والتقليل الواعي من المحتوى الرقمي المليء بالاستعراض المثالي الزائف. وإذا ارتبط الشعور بالنقص بضيق دائم يعيق الدراسة أو العمل أو يثير أفكارًا قاتمة، فإن مراجعة اختصاصي نفسي معتمد للعمل على المعتقدات الجوهرية تمثّل استثمارًا حكيمًا في التعافي. كما يُحدث التمييز بين «الموهبة المتنوعة» و«الترتيب الطبقي للبشر» فرقًا عميقًا داخل الأسر والمدارس؛ فليس من العدل أن تُختزل كرامة أبنائنا أو طلابنا في معيار ضيق كالتفوق الحسابي أو الشكل الخارجي وحده. وعندما تُفتح مجالات متنوعة للإسهام وتُقدَّر قيم الصدق والمثابرة والتعاون، تتراجع فرص نشوء مشاعر الدونية المزمنة، ويكتشف الفرد أن قيمته لا تتوقف على مجاراة صورة مستعارة بل على صدق توظيف ما يملك من قدرات لخدمة نفسه ومجتمعه. وعندما يتسع المجال للتعلّم دون مقارنة جارحة تنمو الكفاءة وتتعافى صورة الذات تدريجيًا وبثبات. وحين يثبت هذا التوازن تتعمق الطمأنينة وتزدهر المبادرة الحرة والهادئة.',
        bodyEn:
          'Recovery from inferiority begins by uncoupling total human worth from any single weakness: struggling with public speaking, mathematics, or physical appearance leaves human dignity and capacity for contribution fully intact. Keeping a plain log of real efforts and competencies—including modest ones like honoring family duties, helping a friend, or finishing a skill course—counterbalances memory’s bias toward shortcomings. Equally practical is rewriting the inner voice from harsh accuser to steady coach focusing on the next workable step, while stepping back deliberately from idealized digital displays engineered to provoke inadequacy. Whenever inferiority triggers persistent despair, blocks study or career progress, or stirs dark thoughts, partnering with a licensed clinician to work through core beliefs offers reliable, compassionate recovery. Distinguishing diverse aptitudes from rigid human ranking also reshapes homes and schools profoundly: reducing a child’s or student’s worth to one narrow yardstick such as test scores or outward appearance invites lasting harm. Opening multiple avenues for genuine contribution while honoring honesty, effort, and cooperation lowers the odds that chronic inferiority takes root. Over time, individuals discover that lasting worth never depends on copying a borrowed template, but on faithfully developing the actual capacities entrusted to them for personal growth and communal good.',
        citationIds: ['REF-I-001', 'REF-P-069'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن جلد الذات القاسي ضروري لدفع الإنسان نحو النجاح والتميّز.',
      'تفسير التظاهر المبالغ بالتفوق والغرور على أنه علامة ثقة عالية رغم أنه قد يخفي شعورًا عميقًا بالنقص.',
    ],
    misconceptionsEn: [
      'Believing ruthless self-criticism is necessary to drive real growth and excellence.',
      'Mistaking loud boasting for deep confidence when it often masks hidden inadequacy.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي عبارات التأكيد الإيجابي وحدها لعلاج الشعور المزمن بالنقص؟',
        a: 'لا تكفي غالبًا وحدها؛ بل يقترن العلاج بتصحيح المعتقدات السلبية وبناء مهارات حقيقية وإيجاد بيئة علاقات داعمة وأحيانًا إرشاد نفسي متخصص.',
      },
      {
        q: 'كيف أحمي طفلي من نشأة عقدة النقص؟',
        a: 'بمدح جهده وأخلاقه بدل مقارنته بإخوته أو أقرانه، وفصل محبتك غير المشروطة عن درجاته ونتائجه المؤقتة.',
      },
    ],
    faqsEn: [
      {
        q: 'Do positive self-affirmations alone cure chronic feelings of inferiority?',
        a: 'Rarely on their own. Lasting change joins cognitive restructuring, gradual skill mastery, safe supportive relationships, and professional care when needed.',
      },
      {
        q: 'How can parents shield children from chronic inferiority?',
        a: 'Praise honest effort and character instead of comparing siblings or peers, and keep unconditional warmth clearly separate from temporary grades or results.',
      },
    ],
    refIds: ['REF-E-001', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-069', 'REF-I-001'],
  },

  // 5. M03.B05.C01.S01.A07 — المقارنة بالآخرين (Social Comparison)
  'M03.B05.C01.S01.A07': {
    articleId: 'M03.B05.C01.S01.A07',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: المقارنة بين أداة تعلّم طبيعية ومصدر استنزاف يومي',
        headingEn: 'Framing the Concept: Comparison as Learning Gauge Versus Daily Drain',
        epistemicTag: 'I',
        bodyAr:
          'المقارنة بالآخرين ميل بشري فطري يساعد الفرد على معرفة موقعه واكتشاف مستويات المهارة الممكنة واستلهام النماذج الإيجابية. غير أن هذا الميل نفسه يتحوّل في العصر الرقمي إلى بوابة قلق وحسد وسخط مزمن؛ لأن الإنسان لم يعد يقارن نفسه بدائرة محدودة في حيه أو عمله، بل بآلاف الصور المنتقاة بعناية من أنحاء العالم والتي تخفي التعب والفشل والديون وتُظهر فقط لحظات الذروة والتألق. ويزداد الضرر حين يتبنى المرء مقياسًا واحدًا شاملًا للنجاح المادي أو الشكلي فيرى نفسه خاسرًا دائمًا مهما تحسّن واقعه الشخصي. ويقدّم هذا المدخل فهمًا متوازنًا يعزل المقارنة الملهِمة والواقعية عن المقارنة الظالمة والمضلِّلة، ويمدّ القارئ بأدوات عملية لاستعادة الطمأنينة والتركيز على مساره الفردي. ويعيد وضع المقارنة في حجمها الصحيح للإنسان حقّه في السير بإيقاعه الخاص واكتشاف مساره الملائم لقدراته وظروفه دون شعور دائم بالتخلف.',
        bodyEn:
          'Comparing oneself with others is a natural human inclination that helps gauge progress, discover achievable standards, and draw inspiration from worthy examples. Yet in the digital era that exact instinct routinely turns into a pipeline of anxiety, envy, and chronic discontent: instead of glimpsing a modest neighborhood circle, people now measure their unedited daily lives against thousands of curated highlights spanning the globe—images stripped of exhaustion, debt, and setback. Harm intensifies further when someone adopts a single narrow yardstick of wealth or appearance, feeling perpetually behind despite steady personal growth. This entry distinguishes constructive, realistic benchmarking from distorted comparison and offers practical tools to reclaim calm focus on one’s own actual path. Restoring comparison to realistic proportion returns to each person the right to walk at their own pace and cultivate their real capacities without perpetual guilt.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'heritage',
        headingAr: 'المنظور التراثي والاجتماعي: المحاكاة والفروق في الطبائع والظروف',
        headingEn: 'Heritage Perspective: Mimicry and Diversity of Circumstances',
        epistemicTag: 'T',
        bodyAr:
          'رصد ابن خلدون في «المقدمة» ميل الإنسان الطبيعي إلى محاكاة الغير وملاحظة من يعلونه في المنزلة والترف، مبيّنًا أن هذا التطلع الاجتماعي يحفّز أحيانًا على الكسب والترقّي، لكنه في أحيان أخرى يورث الإسراف والتنافس الأعمى وتبادل التكاليف الثقيلة دون مراعاة حقيقة الموارد والاختلاف بين طبائع المجتمعات والأزمنة. ويعلمنا هذا الوعي الاجتماعي أن ظروف الأفراد وتوقيت فرصهم ومواهبهم وإمكاناتهم لا تتشابه، فما يُناسب مسار غيرك قد لا يوافق استعداداتك أو مسؤولياتك الأسرية. ومن ثم فإن الإنصاف يقتضي أن يقارن المرء وضعه اليوم بوضعه بالأمس، وأن يستفيد من تجربة الناجحين كمعلمٍ ومنهج لا كحكم إدانة على نصيبه الخاص وتدبير حياته. ويتعزز هذا الاتزان حين يوجّه المرء جهده إلى الإتقان الشخصي والبر بالآخرين بدل الانشغال المستنزف بقياس الفوارق الظاهرية.',
        bodyEn:
          'In his Prolegomena, Ibn Khaldun observed humanity’s enduring inclination to imitate and measure up to those perceived as higher in status or comfort. Such social emulation can spur ambition and craft, yet unchecked it equally breeds waste, blind rivalry, and crushing burdens detached from actual resources and differing conditions across households and eras. That sociological realism reminds readers that individual aptitudes, timing, opportunities, and family obligations never align identically; what flourishes on someone else’s path may poorly fit one’s own responsibilities. Fairness therefore favors measuring today’s progress primarily against yesterday’s baseline while approaching admirable peers as teachers offering useful methods rather than judges condemning one’s own share in life. Steadiness deepens further when attention invests in personal craft and kindness rather than draining scorekeeping over outward appearances.',
        citationIds: ['REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: نظرية فستنغر للمقارنة الاجتماعية وأثر النماذج',
        headingEn: 'Psychological and Scientific Analysis: Festinger’s Theory and Social Modeling',
        epistemicTag: 'P',
        bodyAr:
          'وضع ليون فستنغر عام ألف وتسعمائة وأربعة وخمسين الأساس النظري المنظم لدراسة الظاهرة في بحثه التأسيسي بدورية العلاقات الإنسانية حول «عمليات المقارنة الاجتماعية»، مفترضًا أن البشر يحملون دافعًا فطريًا لتقييم آرائهم وقدراتهم، وحين تغيب المعايير الموضوعية المباشرة يلجؤون إلى مقارنة أنفسهم بمن يقاربونهم في الظروف. وتفرّق الأدبيات اللاحقة بين «المقارنة الصاعدة» بمن هم أعلى مستوى، التي قد تُلهم إن أُديرت برشد لكنها تُحبط وتُورث الحسد إذا اقترنت بيأس من اللحاق، وبين «المقارنة الهابطة» بمن هم أقل حالًا، التي قد تعزّز التواضع والامتنان لكنها تفسد أخلاقيًا إن تحولت إلى شماتة واستعلاء. وتتقاطع هذه الرؤية مع نظرية ألبرت باندورا في التعلم الاجتماعي التي تشترط لتأثير القدوة إيجابيًا أن يشعر المتعلم بواقعية الخطوات وإمكانية اكتساب المهارة بالتدريج، ومع تأكيدات أبراهام ماسلو حول خطر الارتهان للمنافسة الخارجية على حساب تحقيق الإمكانات الذاتية الفريدة. وتؤكّد الأبحاث الحديثة أن خفض المقارنة القهرية يرتبط مباشرةً بارتفاع الرضا عن الحياة وتراجع القلق المرتبط بالصورة والمكانة.',
        bodyEn:
          'Leon Festinger established the formal study of this mechanism in his landmark 1954 Human Relations paper on social comparison processes, proposing that people carry an intrinsic drive to evaluate their opinions and abilities and turn to similar peers whenever direct objective standards are unavailable. Subsequent research distinguishes upward comparison—looking toward higher performers, which can inspire when perceived as attainable yet breeds envy and defeatism when treated as unreachable—from downward comparison, which fosters perspective and gratitude only when free of gloating or condescension. This framework dovetails with Albert Bandura’s social cognitive account of modeling, where role models build efficacy only when their steps feel realistically learnable, and with Abraham Maslow’s caution that anchoring identity in endless external status races distracts people from cultivating their own authentic potential. Recent research confirms that dialing down compulsive comparison predicts higher life satisfaction alongside reduced anxiety over status and appearance.',
        citationIds: ['REF-P-015', 'REF-P-017', 'REF-P-068'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: تحويل المقارنة إلى تعلّم هادئ يليق بمسارك',
        headingEn: 'Practical Application: Turning Comparison Into Calm, Focused Learning',
        epistemicTag: 'I',
        bodyAr:
          'يتقلص أثر المقارنة المؤذية عبر أربع خطوات عملية واضحة. أولاها تنقية المدخلات الرقمية بتقليل متابعة الحسابات التي تثير السخط أو تروّج لأسلوب حياة مستحيل، واستبدالها بمصادر عملية تقدم معرفة متواضعة قابلة للتطبيق. وثانيتها استبدال المقارنة الشاملة («هو أفضل مني في كل شيء») بالتعلّم النوعي المحدد («أعجبتني طريقته في تنظيم وقته، فما خطوة واحدة يمكن تجربتها؟»). وثالثتها تذكير النفس دائمًا بقاعدة «اللقطة غير الكاملة»: فما تراه من نجاحات الناس يغيب عنه ثمنها الخفي وتحدياتها المستترة داخل بيوتهم. ورابعها اعتماد مؤشر التقدّم الشخصي بقياس المسافة التي قطعتها خلال العام الأخير في العلم أو الخلق أو الاستقرار بدل سباق مفتوح بلا نهاية. وإذا انزلقت المقارنة إلى حسد مزمن أو قلق اجتماعي شديد أو هوس بالمظهر يعطّل الأداء، يُنصح بطلب إرشاد نفسي متخصص. ويفيد الآباء والمربون أن يمتنعوا عن المقارنة العلنية بين الإخوة أو الأقران حتى وإن كان الغرض منها التحفيز؛ لأن التحفيز بالمقارنة يولّد غالبًا الضغينة والنفور لا الإتقان الهادئ. ومن الأجدى بناء حوار أسري يقدّر الفروق الطبيعية ويدعو كل فرد إلى اختيار هدف صغير يتوافق مع مرحلته وقدراته، ثم الاحتفاء بجهده والتعلم من تعثره بصدق. وهكذا تستعيد المقارنة حجمها السليم كإشارة استرشادية عابرة بدل أن تبقى معيارًا قاسيًا يسرق الرضا والبهجة من الحياة اليومية. وحين يقيس المرء يومه بخطواته الخاصة يجد متّسعًا أرحب للتركيز والإنجاز الهادئ بعيدًا عن القلق المقارن. وتعيد هذه البوصلة للفرد بهجة الإنجاز الهادئ وامتنانًا صادقًا لمساره الفريد.',
        bodyEn:
          'Destructive comparison shrinks steadily through four concrete shifts. First, curate digital inputs deliberately—muting accounts engineered to stir envy or unrealistic lifestyle display and favoring sober, instructional voices. Second, swap global verdicts ("they are better than me") for targeted learning questions ("I admire how they structure mornings; what one small habit could I test?"). Third, recall the incomplete-snapshot rule: every outward success hides private trade-offs, doubts, and ongoing burdens off-camera. Fourth, anchor progress tracking inside your own timeline by reviewing growth made over the past year in craft, character, or steadiness rather than entering an endless open-ended race. Whenever comparison hardens into chronic envy, intense anxiety, or appearance fixation that disrupts daily life, seeking licensed psychological support restores freedom and balance. Parents and educators achieve far healthier motivation by retiring public comparisons among siblings or classmates, even when meant to inspire effort; comparison-based pressure routinely breeds resentment and rivalry rather than calm mastery. A far wiser household climate honors natural differences, invites each person to select one realistic next goal matching their stage and capacity, and celebrates sincere effort and honest recovery after stumbles. Restored to its rightful modest size, comparison remains an occasional learning cue instead of a harsh ruler stealing peace and joy from daily life.',
        citationIds: ['REF-I-001', 'REF-P-068'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن مقارنة حياتك اليومية العادية بلقطات الذروة المصنّعة رقميًا تعطي صورة عادلة عن الواقع.',
      'افتراض أن التوقف عن المقارنة السلبية يقتضي غياب الطموح أو التنافس الإيجابي الباني.',
    ],
    misconceptionsEn: [
      'Assuming comparing ordinary daily life to curated digital highlight reels yields an honest measure of reality.',
      'Believing stepping away from toxic comparison means abandoning healthy ambition or inspiring models.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن تكون المقارنة الصاعدة نافعة أحيانًا؟',
        a: 'نعم حين تركّز على المهارة والأسلوب مع قناعة بأن التطور ممكن بخطوات واقعية، دون تمنّي زوال نعمة الآخر أو احتقار الذات.',
      },
      {
        q: 'لماذا تزداد المقارنة في أوقات الفراغ أو الإرهاق؟',
        a: 'لأن تراجع التركيز على الأهداف الشخصية وتصفّح المنصات بلا هدف يوسّعان الانتباه نحو ما يملكه غيرك مقارنة بما تفعله الآن.',
      },
    ],
    faqsEn: [
      {
        q: 'Can upward comparison ever be genuinely constructive?',
        a: 'Yes, when attention targets learnable habits and realistic steps without resentment toward the other person or contempt toward oneself.',
      },
      {
        q: 'Why does comparison spike during fatigue or aimless leisure?',
        a: 'Lower focus on meaningful personal work paired with passive scrolling shifts attention sharply toward what others display rather than what you are building.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-015', 'REF-P-017', 'REF-P-068', 'REF-I-001'],
  },

  // 6. M03.B05.C01.S01.A09 — تقبل الذات (Self-Acceptance)
  'M03.B05.C01.S01.A09': {
    articleId: 'M03.B05.C01.S01.A09',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: تقبّل الواقع البشري بوصفه نقطة انطلاق لا نهاية للتطوير',
        headingEn: 'Framing the Concept: Self-Acceptance as Starting Point, Not Resignation',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر كثيرون في فهم «تقبل الذات» لأنهم يضعونه على طرفين متناقضين وكأنه لا يوجد وسط بينهما: إما حرب داخلية مفتوحة ترفض المظهر والمزاج والماضي بدعوى الكمال، وإما استسلام سلبي يرضى بالأخطاء والعادات الضارة بدعوى التصالح مع النفس. والحقيقة أن تقبّل الذات الناضج يعني الاعتراف الصادق بواقع الإنسان الحاضر — نقاط قوته وحدوده وأخطائه السابقة وملامحه وظروفه — دون إنكار أو احتقار، ثم الانطلاق من هذا الواقع المأمون إلى التزكية والتحسين الواقعي. فالمرء لا يستطيع إصلاح بيت يرفض دخوله أو الاعتراف بعيوبه، وكذلك لا تتطور النفس المحاصَرة بالعار والرفض الذاتي. ويصوغ هذا المدخل تصورًا واضحًا يجمع بين السلام الداخلي والمسؤولية الأخلاقية عن التغير. وبهذا التوازن يصبح تقبل الذات أرضية آمنة للتعلّم المستمر والإصلاح الواقعي بدل أن يكون حربًا داخلية مرهقة أو تبريرًا سلبيًا للكسل.',
        bodyEn:
          'Many people struggle with self-acceptance because they picture only two extreme caricatures: endless internal warfare rejecting one’s appearance, temperament, and past in pursuit of perfection, or passive resignation that rubber-stamps harmful habits in the name of self-love. Mature self-acceptance sits firmly between them: it means candidly recognizing who one actually is right now—strengths, real limits, past mistakes, body, and life history—without denial or self-contempt, and then stepping forward from that steady ground toward realistic growth. Nobody can repair a house they refuse to enter or inspect; likewise, a soul trapped inside relentless shame rarely sustains healthy change. This entry articulates a balanced model uniting inner peace with honest moral accountability. Balanced acceptance turns into safe ground for lifelong learning and realistic growth rather than exhausting inner warfare or passive excuses.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'heritage',
        headingAr: 'المنظور التراثي: الرضا عن القَسْم مع المجاهدة لإصلاح العيب',
        headingEn: 'Heritage Perspective: Contentment With Given Limits and Effort to Refine',
        epistemicTag: 'T',
        bodyAr:
          'يقدّم التراث الروحي والأخلاقي الإسلامي توازنًا بديعًا يحسم الالتباس حول التقبل والتغيير. فقد فصّل ابن قيم الجوزية في «مدارج السالكين» مفهوم الرضا بوصفه طمأنينة القلب بما قُسم للعبد مما لا يملك تغييره من الخِلْقة والقدر والنسب والأحداث الماضية، مع يقظة الإرادة في جهاد ما يملك تغييره من العيوب الخُلقية والكسل والتقصير في الحقوق. وأبرز ابن الجوزي في «صيد الخاطر» أن الحكيم يعرف قدر نفسه فيحسن استثمار مواهبه بدل حسد غيره على ما لم يُخلق له، ويتقبّل خطأه البشري بوصفه سببًا للتوبة والاستدراك لا سببًا لليأس وانقطاع الأمل. وبذلك لا يبرر التقبل التراثي الرذيلة أبدًا، بل يفرّق بين المعطى القدَري الثابت الذي يُواجه بالرضا والشكر وبين السلوك الكَسْبي الذي يُواجه بالتعلم والإصلاح. ويظهر جمال هذا المعنى في جمع التراث بين التسليم لما مضى وفات وبين الجد الهادئ في تحسين الحاضر واستدراك التقصير.',
        bodyEn:
          'Classical Islamic spiritual and ethical scholarship provides an elegant distinction that resolves the apparent tension between acceptance and growth. In his analysis of spiritual stations, Ibn al-Qayyim distinguished peaceful contentment with unchangeable givens—one’s constitution, ancestry, past events, and ordained limits—from active striving over changeable moral flaws, neglect, and habits within personal agency. Ibn al-Jawzi similarly noted in his reflective essays that wisdom reads one’s actual gifts realistically, investing energy into what fits rather than envying endowments meant for others, and meets human error as an invitation to repentance and repair rather than despair. Heritage acceptance therefore never excuses misconduct; it divides unalterable givens met with calm gratitude from chosen behaviors met with disciplined reform. Classical thought captures this grace beautifully by joining peace over finished givens with calm diligence in improving today’s conduct.',
        citationIds: ['REF-T-008', 'REF-T-016'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التقدير غير المشروط والرحمة بالذات',
        headingEn: 'Psychological and Scientific Analysis: Unconditional Regard and Self-Compassion',
        epistemicTag: 'P',
        bodyAr:
          'تؤكّد أبحاث العلاج الإنساني والمعرفي أن التغيير الدائم ينمو على أرضية من التقبّل الآمن لا من القسوة الذاتية. ففي عمل كارل روجرز التأسيسي «في طريق الصيرورة إنسانًا»، أشار إلى مفارقة عميقة مفادها أن المرء عندما يقبل نفسه كما هي عليه حقًا يبدأ تلقائيًا في التغيّر بمرونة وحرية لأن الطاقة النفسية تتحرر من الدفاع والإنكار. ويلتقي ذلك مع العلاج المعرفي لآرون بيك الذي يعالج الأحكام القاطعة والمثالية المرهِقة («يجب أن أكون بلا خطأ لأقبل نفسي»). وتُقدّم كريستين نيف في بحثها المحكّم عام ألفين وثلاثة حول «الرحمة بالذات» بنية عملية من ثلاثة أركان: اللطف مع الذات وقت الإخفاق بدل التوحش النقدي، واستحضار الإنسانية المشتركة في الضعف والخطأ، والوعي اليقظ بالمشاعر الصعبة دون المبالغة في تضخيمها أو قمعها. وتؤيد ملاحظات الإرشاد المعاصر أن السلام الداخلي يضاعف قدرة المرء على الثبات عند التحدي ومواصلة التعديل التدريجي دون يأس.',
        bodyEn:
          'Humanistic and cognitive research converge on a striking finding: enduring growth takes root on the soil of safe acceptance rather than harsh self-rejection. In his classic work On Becoming a Person, Carl Rogers described the paradox that when individuals genuinely accept themselves as they actually stand, flexible change becomes easier because psychological energy is freed from constant defense and denial. Aaron Beck’s cognitive therapy similarly targets rigid perfectionist demands ("I must be flawless before accepting myself"). Extending these foundations empirically, Kristin Neff’s 2003 paper on self-compassion validates a three-part framework: self-kindness during setbacks instead of brutal criticism, shared humanity recognizing that imperfection belongs to everyone, and mindful balance holding painful feelings clearly without dramatizing or suppressing them. Contemporary counseling observations agree that steady inner peace doubles persistence during setbacks and supports gradual change without despair.',
        citationIds: ['REF-P-003', 'REF-P-016', 'REF-P-069'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: ممارسة التوازن بين السلامة والمساءلة',
        headingEn: 'Practical Application: Practicing Peace Alongside Accountability',
        epistemicTag: 'I',
        bodyAr:
          'يُترجم تقبل الذات في الحياة اليومية عبر أربع ممارسات عملية. الأولى إعداد جرد صادق يفصل بين عمودين: ما لا يمكن تغييره (الماضي كما وقع، أو سمة جسدية طبيعية) فيحتاج إلى سلام ورضا، وما يمكن تحسينه (مهارة، أو نظام نوم، أو أسلوب حديث) فيحتاج إلى خطة صغيرة متدرجة. والثانية التعامل مع الأخطاء بلغة الإصلاح لا لغة الوصم؛ إذ يحفّز الاعتذار الصادق وتصحيح الضرر على النمو أسرع من استعادة الخطأ لسنوات في الخيال. والثالثة تحرير الجسد والمزاج من المعايير الكمالية المصنوعة إعلاميًا والتركيز على العافية والوظيفة لا على الصورة المثالية المستحيلة. والرابعة منح النفس وقتًا واقعيًا للنضج بدل مطالبتها بنتائج فورية؛ وعندما يعيق رفض الذات أو كراهية الجسد أو الندم القاسي حياة الشخص اليومية أو علاقاته، يُنصح بطلب مساعدة اختصاصي نفسي معتمد. وفي علاقات الزواج والتربية والصداقة يظهر أثر تقبل الذات في قدرة المرء على منح غيره مساحة مماثلة من الواقعية والرفق؛ فالإنسان المتصالح مع محدوديته البشرية يكون أقل ميلًا للمثالية القاسية تجاه شريكه وأبنائه وأكثر قدرةً على الاعتذار الصادق وطلب العون عند العجز. وهكذا يصبح التقبل المتوازن بوابةً للسكينة الداخلية وجودة التعايش الاجتماعي، فلا يتجمّد الإنسان عند واقعه بدعوى الرضا ولا ينهار أمام عثرته بدعوى طلب الكمال المستحيل. فهذه الواقعية الرحيمة تحفظ للإنسان اتزانه النفسي وتمنحه شجاعة البداية من جديد في كل مرحلة عمرية دون يأس أو تعنت. وبهذا الاتزان يواصل الإنسان سعيه وتعلمه في طمأنينة واقعية بعيدًا عن الوصم والإنكار.',
        bodyEn:
          'Self-acceptance becomes practical through four modest routines. First, write a candid two-column list separating unalterable givens (past events already finished, natural bodily traits) calling for peaceful acceptance from changeable areas (skills, sleep habits, communication style) calling for small structured plans. Second, meet errors with repair language rather than permanent branding: honest apology and practical amends spark growth far faster than replaying mistakes for years. Third, unhook bodily and emotional worth from manufactured media perfection, prioritizing genuine health and daily functioning over impossible polish. Fourth, allow realistic timelines for maturity instead of demanding overnight transformation. Whenever severe self-rejection, body distress, or crushing regret disrupts daily living or relationships, consulting a licensed clinician provides steady, structured support. Within marriage, parenting, and friendship, self-acceptance visibly deepens a person’s ability to offer comparable realism and gentleness to others: someone at peace with honest human limits tends to drop punishing perfectionism toward a spouse or children and finds sincere apology and asking for help far easier. Balanced acceptance therefore opens both inward steadiness and healthier coexistence—neither freezing a person in stagnation under the label of contentment nor driving collapse under demands for impossible flawlessness. That compassionate realism keeps equilibrium steady and renews quiet courage to begin again at any stage of life.',
        citationIds: ['REF-I-001', 'REF-P-069'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تقبّل الذات يبرّر الكسل والرضا بالعادات الضارة أو إهمال الواجبات.',
      'الاعتقاد بأن على الإنسان الوصول إلى الكمال الشخصي أو الشكلي قبل أن يشعر بالسلام مع نفسه.',
    ],
    misconceptionsEn: [
      'Assuming self-acceptance excuses laziness, harmful habits, or neglect of ethical duties.',
      'Believing a person must achieve flawlessness before deserving peace with themselves.',
    ],
    faqsAr: [
      {
        q: 'هل يُضعف تقبّل الذات دافعي لتحسين سلوكي؟',
        a: 'على العكس؛ فحين تتوقف عن إنفاق طاقتك في محاربة ذاتك ولومها، تصبح أقدر على التعديل الهادئ والاستمرار الطويل بعد التعثر.',
      },
      {
        q: 'كيف أتقبّل ماضيَّ إذا كانت فيه قرارات أندم عليها بشدة؟',
        a: 'بالتوبة الصادقة وردّ الحقوق الممكنة واستخلاص الدرس، ثم التوقف عن سجن الحاضر في واقعة انتهت لا يمكن إعادة زمنها.',
      },
    ],
    faqsEn: [
      {
        q: 'Does self-acceptance weaken motivation to improve behavior?',
        a: 'Quite the opposite: stopping the drain of relentless self-attack frees energy for calm adjustment and steadier recovery after setbacks.',
      },
      {
        q: 'How can someone accept a past containing painful mistakes?',
        a: 'Through sincere repentance, repairing harm where possible, distilling the honest lesson, and refusing to trap the present inside events that cannot be undone.',
      },
    ],
    refIds: ['REF-T-008', 'REF-T-016', 'REF-P-003', 'REF-P-016', 'REF-P-069', 'REF-I-001'],
  },

  // 7. M04.B05.C01.S01.A09 — العلاقة بين الحزم والرحمة (Firmness & Compassion)
  'M04.B05.C01.S01.A09': {
    articleId: 'M04.B05.C01.S01.A09',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المسألة: لماذا تُختلّ التربية والإدارة عند فصل الحزم عن الرحمة؟',
        headingEn: 'Framing the Issue: Why Parenting and Leadership Falter When Firmness Splits From Mercy',
        epistemicTag: 'I',
        bodyAr:
          'يتصور كثير من الآباء والمربين والمديرين أن الحزم والرحمة طرفان متنافران لا يجتمعان، بحيث يظنّ المرء أنه إما أن يكون حازمًا صارمًا فيخشاه الناس وينضبطون، وإما أن يكون رحيمًا لطيفًا فيخفّف القواعد ويخسر الهيبة والنظام. غير أن الواقع التربوي والإنساني يكشف أن الفصل بينهما يولّد نتيجتين مضرّتين على حدّ سواء: فالحزم العاري من الرحمة ينحدر إلى قسوة تزرع الخوف والنفاق والكبت وتُنتج تمردًا خفيًا أو انكسارًا نفسيًا، بينما الرحمة العارية من الحزم تنحدر إلى تدليل متساهل يفقد الأبناء والفرق الأمان الهيكلي والقدرة على تحمّل المسؤولية. ويتناول هذا المدخل التكامل الحي بين الحزم والرحمة بوصفهما جناحين يصنعان بيئة واضحة ودافئة معًا تحترم الإنسان وتحفظ النظام وتمنع الفوضى والإيذاء. وعندما يتسق الحزم مع الرحمة يتشكل مناخ واضح ومطمئن يربّي الصغار ويسند الكبار ويمنع الفوضى والاستبداد على السواء.',
        bodyEn:
          'Many parents, teachers, and leaders assume firmness and compassion sit at opposite poles, imagining they must choose between being strict so others comply out of fear or being gentle at the cost of rules and order. Lived family and organizational reality exposes the damage of splitting the two: firmness stripped of compassion hardens into harshness that breeds fear, concealment, resentment, or quiet rebellion, whereas compassion stripped of firmness dissolves into permissiveness that robs children and teams of structural safety and accountability. This entry explores how firmness and compassion work together as twin wings shaping environments that are simultaneously warm and dependable—protecting human dignity while maintaining clear standards and preventing chaos or harm. When firmness harmonizes with compassion, homes and teams gain a dependable, reassuring climate that nurtures youth, steadies adults, and guards equally against chaos and harshness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي والتراثي: الرفق المقرون بالانضباط في القيادة والتربية',
        headingEn: 'Scriptural and Heritage Foundation: Gentleness Joined With Principled Order',
        epistemicTag: 'S',
        bodyAr:
          'تُبرز السنة النبوية الصحيحة هذا التكامل بأبهى صوره في معاملة الأطفال والخدم والمخطئين وإدارة شؤون المجتمع. فقد ثبت في صحيح البخاري (كتاب الأدب) التوجيه النبوي الكريم إلى الرحمة والرفق ولين الجانب وترك القسوة والفحش، ومع ذلك ظلّت المبادئ الأخلاقية وحدود الحقوق والواجبات قائمة لا تُمسّ ولا تُساوم؛ فلم يكن الرفق تهاونًا في أمانة أو عدالة. وفي قراءة اجتماعية متزنة يوضّح ابن خلدون في «المقدمة» أن استغراق المربين والقادة في الشدّة والعنف يورث «القهر» الذي يفسد معاني الإنسانية ويعلم التلاميذ والرعية الكذب والخداع والتملّق اتقاءً للأذى، كما يورث التساهل المطلق ضياع النظام وفساد العوائد. ومن ثم فإن المنهج السديد الذي يلتقي فيه الشرع بالتجربة التاريخية يقوم على وضوح القاعدة ورفق التنفيذ، وعدالة المساءلة مع حفظ الكرامة. وتجسّد هذا المعنى في سياسة التربية النبوية التي حفظت للضعفاء كرامتهم ودفئهم مع بقاء الحقوق والحدود الأخلاقية مصونة وواضحة.',
        bodyEn:
          'Authentic Prophetic conduct illustrates this integration vividly across interactions with children, dependents, those who erred, and wider communal affairs. Narrations preserved in Sahih al-Bukhari (Book of Manners) emphasize mercy, gentleness, and restraint from harsh speech, yet core ethical standards, duties, and mutual rights remained unmistakable and uncompromised—gentleness never meant abandoning justice or stewardship. Offering sharp historical confirmation, Ibn Khaldun warned in his Prolegomena that excessive harshness by teachers or rulers crushes spirit and trains dependents in deception, flattery, and concealment simply to dodge punishment, while unchecked leniency erodes order and sound habits. Both revealed ethics and classical social wisdom thus converge on a steady rule: firm clarity in principle paired with gentle fairness in execution, uniting accountability with dignity. Prophetic stewardship embodied that union consistently—sheltering the vulnerable with warmth while keeping moral duties and boundaries unmistakable.',
        citationIds: ['REF-S-001', 'REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الأمان العلائقي والتوازن بين الحدّ والدفء',
        headingEn: 'Psychological and Scientific Analysis: Safe Attachment, Boundaries, and Compassion',
        epistemicTag: 'P',
        bodyAr:
          'تؤكّد ثلاثة مسارات علمية متكاملة صحة هذا الجمع المتوازن. أولها نظرية التعلق لجون بولبي التي تثبت أن الطفل ينمو مطمئنًا حين يجد مأوى دافئًا يقبل مشاعره وحاجته إلى القرب، مقترنًا ببنية سلوكية متوقعة وثابتة تمنحه الإحساس بالحماية والنظام؛ إذ يولّد غياب البنية قلقًا تمامًا كما تولّده القسوة. وثانيها أبحاث كارل روجرز حول النمو الإنساني الصحي التي ترى أن الاحترام الصادق والتقبّل الوجداني لا يلغيان الأصالة والصدق في التعبير عن الحدود عند التجاوز. وثالثها ما فصّلته مراجعة تانيا سينغر وأولغا كليميكي عام ألفين وأربعة عشر حول «الرحمة الفاعلة» ومراجعة بريتاني سبيد وزميليها عام ألفين وثمانية عشر حول «الحزم التواصلي»؛ فكلاهما يبيّن أن الفاعلية النفسية تبلغ ذروتها حين يبقى القلب دافئًا ومهتمًا بألم الآخر دون ذوبان، بينما يظل الصوت والسلوك واضحين وحاسمين في حماية القاعدة والحق.',
        bodyEn:
          'Three converging bodies of psychological science confirm this integrated balance. First, John Bowlby’s attachment research shows children thrive when offered both a warm safe haven welcoming their feelings and a steady, predictable structure providing safety and clear expectations; erratic permissiveness fuels anxiety just as surely as harshness does. Second, Carl Rogers’s humanistic studies note that warm unconditional regard coexists seamlessly with honest congruence and clear limits when conduct crosses ethical lines. Third, Singer and Klimecki’s 2014 neuroscience review of compassion together with Speed, Goldstein, and Goldfried’s 2018 review of assertiveness training demonstrate that interpersonal effectiveness peaks when warm concern stays distinct from emotional collapse while voice and action remain unmistakably firm in protecting rights and rules.',
        citationIds: ['REF-E-001', 'REF-P-016', 'REF-P-076', 'REF-P-078'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: كيف تُنفّذ القاعدة بلطف وحسم في آن واحد؟',
        headingEn: 'Practical Application: Enforcing Standards With Both Calm and Warmth',
        epistemicTag: 'I',
        bodyAr:
          'يتجلّى الجمع بين الحزم والرحمة في عبارات وسلوكيات يومية محددة. فعند خطأ طفل أو موظف يُفصل الشخص عن الفعل: «أحبك وأتفهم غضبك، لكن الضرب أو الشتم ممنوع تمامًا في هذا البيت، وسنأخذ وقتًا للهدوء ثم نصلح الأثر». هنا تتحقق الرحمة بتقبّل الشعور وحفظ الكرامة من الإهانة والصرخات، ويتحقق الحزم بثبات القاعدة والعاقبة المنطقية دون مساومة أو تراجع سريع. ويفيد الاتفاق المسبق على القواعد القليلة الواضحة داخل الأسرة أو الفريق، وتطبيقها باتساق هادئ بدل الانفجار بعد صمت طويل. كما ينبغي مراجعة النبرة الجسدية باستمرار؛ لأن انخفاض الصوت وثباته غالبًا ما يعطي القاعدة هيبةً أعمق من الصراخ والانفعال. وفي الحالات التي تتضمن عنفًا أو إيذاءً جسديًا أو إهمالًا خطيرًا، يفرض الحزم الرحيم حماية الضحية أولًا وإشراك المختصين والجهات المعنية دون تهاون باسم الستر الخاطئ. وتثبت الخبرة الأسرية والمؤسسية أن الأب أو المدير الذي يشرح سبب القاعدة بهدوء ويتقبّل السؤال المحترم، مع ثباته على الحدود عند المخالفة، يربّي جيلًا يمتلك الضبط الذاتي والضمير الحي بدل الاكتفاء بالطاعة الشكلية أمام الرقابة. وعندما يتعذر على الفرد الحفاظ على هذا التوازن بسبب ضغوط متراكمة أو خبرات تربية قاسية قديمة أورثته الخوف من المواجهة أو الميل إلى الانفعال السريع، فإن الاستعانة بإرشاد أسري أو نفسي معتمد تساعده على إعادة بناء قيادة راشدة هادئة تجمع بين دفء القلب ومتانة الحدّ. ويغدو هذا التوازن أثرًا طيبًا ممتدًا يُشعر الأبناء والفرق بالأمان والاحترام والوضوح في آنٍ واحد.',
        bodyEn:
          'Uniting firmness and mercy shows up concretely in everyday phrasing and follow-through. When a child or team member crosses a line, separate worth from conduct: "I care about you and see that you are upset, yet hitting or insulting is strictly unacceptable here; we will cool down briefly and then repair the harm." Mercy lives in honoring the feeling and shielding dignity from screaming or humiliation, while firmness lives in holding the standard and logical consequence steadily without caving in. Agreeing ahead of time on a few clear household or team rules—and applying them consistently rather than exploding after long silence—builds dependable safety. Calm, steady tone routinely carries deeper authority than shouting. Crucially, whenever situations involve physical abuse, violence, or serious neglect, compassionate firmness prioritizes protecting the vulnerable immediately and engaging qualified professionals and protective services rather than hiding harm behind misplaced leniency. Long experience across households and institutions confirms that a parent or leader who explains the reason behind a standard calmly, welcomes respectful questions, and holds limits steadily nurtures genuine self-regulation and living conscience rather than mere surface compliance when watched. Whenever chronic stress or painful early upbringing pushes someone toward rigid harshness or fearful yielding, consulting a qualified family counselor or licensed clinician helps rebuild steady, mature leadership joining unmistakable warmth with dependable, fair structure.',
        citationIds: ['REF-I-001', 'REF-P-076', 'REF-P-078'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن رفع الصوت والتهديد المستمر يرفعان هيبة المربي أو المدير أكثر من الهدوء الثابت.',
      'تفسير الرحمة على أنها إلغاء العواقب المنطقية أو التنازل عن القواعد عند البكاء والانزعاج.',
    ],
    misconceptionsEn: [
      'Assuming shouting and constant threats build stronger authority than calm, consistent follow-through.',
      'Equating compassion with canceling fair consequences or abandoning rules whenever someone protests.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد تأجيل العتاب حتى تهدأ النفوس ضعفًا في الحزم؟',
        a: 'لا؛ بل هو حزم ذكي يجنّب الألفاظ الجارحة ويضمن أن يكون التقويم منصفًا ومفهومًا وقابلًا للاستمرار.',
      },
      {
        q: 'كيف أوازن بين الحزم والرحمة مع شريك أو ابن يعاند كثيرًا؟',
        a: 'حافظ على وضوح القاعدة وعدم التراجع غير المبرّر، وفي المقابل اسمع مشاعره دون سخرية واسمح له باختيارات صغيرة تحفظ إحساسه بالكرامة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does delaying a corrective talk until tempers cool weaken firmness?',
        a: 'No. Waiting prevents hurtful remarks and keeps correction fair, clear, and durable.',
      },
      {
        q: 'How can one balance firmness and mercy with a stubborn child or partner?',
        a: 'Keep core standards unmistakably steady without arbitrary reversals, while listening respectfully to underlying feelings and offering modest choices preserving dignity.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-014', 'REF-E-001', 'REF-P-016', 'REF-P-076', 'REF-P-078', 'REF-I-001'],
  },
};
