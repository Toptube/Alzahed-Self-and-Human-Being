import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B02 (Part A: A01, A03, A04, A05)
 * Flexible quality standard: major (800-1200), subtopic (600-900).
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

export const REAUTHORED_V40_M03_B02_A: Record<string, FullArticleContent> = {
  'M03.B02.C01.S01.A01': {
    articleId: 'M03.B02.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يفتتح كتاب أنماط التفكير ويحرر التفكير المتوازن من ثنائية التشاؤم الساحق والتفاؤل الوهمي.',
      importanceEn: 'Opens the Book of Thinking Patterns, freeing balanced thought from despair and illusory positivity.',
      scopeAr: 'مفهوم التفكير المتوازن، التفاؤل الواقعي عند شاير وكارفر، مخاطر الإيجابية المفرطة والعدمية، وضبط الظن والرجاء في التراث.',
      scopeEn: 'Balanced vs. extreme thinking, dispositional optimism research, risks of naive positivity vs. fatalism, and Islamic hope balanced with realism.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي فاتح للكتاب يؤسس للمقاربة المعرفية المتزنة.',
      sizeRationaleEn: 'Major book-opening entry anchoring balanced cognitive evaluation across Volume III.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'ما بعد التفاؤل الساذج والتشاؤم القاتل: منزلة التفكير المتوازن',
        headingEn: 'Beyond Naive Positivity and Despair: Balanced Thinking',
        epistemicTag: 'I',
        bodyAr:
          'يتأرجح الخطاب العام حول التفكير بين قطبين كلاهما مخلّ بالواقع والصحة النفسية: قطب التشاؤم المزمن الذي يتوقع الأسوأ دائمًا ويبخس الإنسان موارد صبره وعمله، وقطب «الإيجابية المطلقة» التي تزعم أن مجرد ترديد الشعارات المتفائلة يكفي لإزالة المخاطر والفقر والمرض، وتُشعر المتألم بالذنب إن شعر بحزن أو خوف. أما المعيار المعرفي الرصين الذي تعتمده هذه الموسوعة فهو «التفكير الواقعي المتوازن»: وهو قدرة العقل على رؤية المعطيات الصعبة دون تجميل زائف، مع إبقاء الباب مفتوحًا أمام الحلول الممكنة والفرص المتاحة والرحمة بالنفس والآخرين.\n\nولا يعني التوازن البرود العاطفي أو التشكيك في كل خير؛ بل يعني أن يستند الرجاء إلى سبب وعمل ومعالجة رشيدة، وأن يستند الحذر إلى تقدير متناسب للخطر لا إلى شلل وتهويل. فالجراح الناجح والمتدرب الحاذق والوالد الحكيم كلهم يمارسون هذا الوسط الرفيع: يقرأون المخاطر بعيون مفتوحة، ويحتفظون في الوقت ذاته بشجاعة التخطيط والمبادرة.',
        bodyEn:
          'Popular advice about thinking frequently oscillates between two equally distorting poles: chronic pessimism expecting inevitable collapse while discounting human agency, and relentless positivity insisting slogans alone banish hardship while shaming anyone experiencing grief or fear. The disciplined standard adopted here is realistic, balanced thinking—seeing hard facts clearly without cosmetic denial while keeping genuine room open for workable options, support, and patient hope.\n\nBalance never implies coldness or cynicism. It pairs hope with concrete effort and practical stewardship, and pairs caution with proportionate risk assessment rather than paralysis. Skilled physicians, thoughtful parents, and steady leaders all live in this disciplined center: naming risks openly while preserving the courage to act.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'empirical_psychology',
        headingAr: 'أدلة التفاؤل الواقعي والنموذج المعرفي للأخطاء التفكيرية',
        headingEn: 'Research on Realistic Optimism and Cognitive Balance',
        epistemicTag: 'P',
        bodyAr:
          'قدّم مايكل شاير وتشارلز كارفر في أبحاثهما المرجعية مفهوم التفاؤل التوقعي المعتدل بوصفه نزعة عامة إلى توقع إمكانية بلوغ نتائج طيبة مع الاستمرار في السعي، مبيّنَين ارتباطه في عدة دراسات بتكيف أفضل ومثابرة أوضح في مواجهة الضغوط الصحية والمهنية. كما أوضحت باربرا فريدريكسون في نظرية التوسع والبناء أن الانفعالات الإيجابية الصادقة — مثل الامتنان والطمأنينة والرجاء المتزن — تساعد على توسيع نطاق الانتباه وتوليد حلول بديلة، على خلاف الانقباض التهديدي المزمن الذي يحصر العقل في دائرة ضيقة.\n\nفي المقابل، يشدد التراث البحثي للعلاج المعرفي السلوكي الذي راجعته هوفمان وزملاؤه وآرون بيك على أن غاية التعديل المعرفي ليست استبدال فكرة سوداء قسرية بفكرة وردية غير صحيحة، بل الوصول إلى تقييم أدق وأكثر عدلًا للأدلة. فالتطرف الإيجابي قد يدفع إلى الاستهانة بالمخاطر الطبية أو المالية أو تجاهل إشارات الأذى في العلاقات، تمامًا كما يدفع التطرف السلبي إلى الانسحاب واليأس وفقدان المبادرة.',
        bodyEn:
          'Michael Scheier and Charles Carver’s foundational work on dispositional optimism documented how expecting workable outcomes tends to sustain active coping and persistence through medical and life stressors. Barbara Fredrickson’s broaden-and-build research further shows that genuine positive emotions—gratitude, calm hope, and quiet curiosity—widen attentional flexibility and support creative problem-solving, unlike chronic threat narrowing that traps thought in rigid tunnels.\n\nAt the same time, cognitive-behavioral frameworks rooted in Aaron Beck and reviewed meta-analytically by Hofmann and colleagues stress that healthy restructuring never swaps a harsh distortion for an untrue rosy slogan. Its goal is fairer, evidence-grounded appraisal. Excessive optimism can lead people to dismiss real financial, medical, or relational warning signs, just as extreme pessimism induces avoidance, helplessness, and missed recovery opportunities.',
        citationIds: ['REF-P-073', 'REF-P-067', 'REF-P-003', 'REF-P-024'],
      },
      {
        key: 'islamic_grounding',
        headingAr: 'الميزان النبوي والقرآني بين الخوف والرجاء والتدبير',
        headingEn: 'Prophetic and Quranic Balance Between Caution, Hope, and Action',
        epistemicTag: 'T',
        bodyAr:
          'يرسّخ الإسلام أرقى صور التفكير المتوازن عبر الجمع الدائم بين جناحي الخوف والرجاء، وبين الأخذ بالأسباب وحسن التوكل، وبين الإقرار بواقعية الابتلاء واليقين بفرج الله القريب. فقول الله تعالى إن مع العسر يسرًا يجمع في الآية الواحدة بين الاعتراف بوجود العسر وبين تأكيد حضور اليسر، دون أن ينفي المشقة أو يسلّم باليأس. وفي الوصية النبوية الجامعة «احرص على ما ينفعك واستعن بالله ولا تعجز» منهج عملي واضح يعالج الخمول والانهزام معًا، ويحول الرجاء إلى حركة نافعة. وقد فصّل ابن قيم الجوزية في مدارج السالكين خطورة انفراد الخوف حتى يوقع في القنوط، أو انفراد الرجاء حتى يوقع في الأمن المذموم والغفلة، مبينًا أن كمال السير النفسي والإيماني يقوم على اعتدالهما.',
        bodyEn:
          'Islamic ethics frames balanced thought through the enduring pair of mindful caution and grounded hope, uniting practical preparation with trust in God. The Quranic promise that with hardship comes ease honors the weight of real difficulty while refusing despair. Similarly, the Prophetic counsel to pursue what benefits, seek God’s help, and refuse helplessness turns hope directly into steady initiative. In Madarij al-Salikin, Ibn Qayyim al-Jawziyyah warned that unchecked fear collapses into despair while unchecked optimism slides into careless complacency, locating inner steadiness squarely in their balance.',
        citationIds: ['REF-Q-001', 'REF-S-002', 'REF-T-008'],
      },
      {
        key: 'practice',
        headingAr: 'أسئلة التوازن عند مواجهة فكرة متطرفة',
        headingEn: 'Practical Questions for Balancing Extreme Thoughts',
        epistemicTag: 'I',
        bodyAr:
          'كلما حضرت فكرة شديدة السواد مثل «انتهى كل شيء»، أو فكرة شديدة الوردية مثل «لا داعي لأي خطة احتياطية»، يفيد اختبارها بثلاث خطوات سريعة: ما الدليل الفعلي القابل للملاحظة على هذا الحكم؟ ما الاحتمال الوسط الأكثر واقعية بين أسوأ سيناريو وأفضل سيناريو؟ وما الخطوة الصغيرة الحكيمة التي تقع داخل وسعي اليوم؟ هذا الميزان الهادئ يعصم العقل من الخدر ومن الانهيار معًا.',
        bodyEn:
          'Whenever an extreme claim arrives—whether "everything is ruined" or "nothing can possibly go wrong"—test it calmly with three steps: what observable evidence supports this verdict; what middle scenario sits more realistically between worst and best cases; and what small, wise action actually lies within reach today? That simple discipline shields the mind from both numbness and panic.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن التفكير الإيجابي يقتضي إنكار المشاعر المؤلمة أو تجاهل المخاطر الواقعية.',
      'تفسير التوقع الحذر المتزن على أنه تشاؤم أو ضعف ثقة بالنفس أو بالله.',
      'اعتبار القلق المزمن أو جلد الذات دليلًا على النضج والذكاء.',
    ],
    misconceptionsEn: [
      'Assuming positive thinking requires denying painful emotions or real-world risks.',
      'Dismissing sober, prudent planning as pessimism or weak faith.',
      'Equating chronic rumination or harsh self-criticism with maturity or intelligence.',
    ],
    faqsAr: [
      {
        q: 'هل التفكير المتوازن يمنع التميّز والطموح العالي؟',
        a: 'بالعكس؛ فالطموح المسنود بتخطيط واقعي ومراجعة صادقة للمخاطر أقدر على الاستمرار والإنجاز من الاندفاع غير المحسوب.',
      },
      {
        q: 'كيف أتعامل مع شخص يضغط عليّ بقول: فقط فكّر بإيجابية؟',
        a: 'يمكن شكره بلطف مع التوضيح بأن تقبّل المشاعر الواقعية وفهم المشكلة خطوة صحية لازمة للوصول إلى حل فعلي بدل دفن الألم.',
      },
    ],
    faqsEn: [
      {
        q: 'Does balanced thinking stifle high ambition?',
        a: 'Quite the opposite: ambition paired with realistic planning and honest risk review sustains achievement far better than reckless optimism.',
      },
      {
        q: 'How should I respond to pressure to "just think positive"?',
        a: 'Acknowledge the goodwill gently while clarifying that naming real feelings and constraints is the healthy foundation for real solutions.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-003', 'REF-P-024', 'REF-P-067', 'REF-P-073', 'REF-Q-001', 'REF-S-002', 'REF-T-008'],
  },

  'M03.B02.C01.S01.A03': {
    articleId: 'M03.B02.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'أداة محورية لتقويم الحكم العقلي ومقاومة التضليل وسوء الظن في العلم والحياة اليومية.',
      importanceEn: 'Core mental hygiene entry countering reasoning shortcuts, prejudice, and misinformation.',
      scopeAr: 'الاستدلالات السريعة والتحيزات (التأكيد، التوافر، التثبيت، الهالة)، أصول التثبت القرآني، والتواضع المعرفي والضوابط المؤسسية.',
      scopeEn: 'Heuristics and biases (confirmation, availability, anchoring, halo), Quranic verification norms, and epistemic humility safeguards.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي أساسي لكتاب أنماط التفكير وتقويم القرار.',
      sizeRationaleEn: 'Major cornerstone entry supporting sound judgment and decision-making.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'التحيزات المعرفية: اختصارات طبيعية قد تنحرف بنا عن الحقيقة',
        headingEn: 'Cognitive Biases: Useful Shortcuts That Can Mislead Judgment',
        epistemicTag: 'I',
        bodyAr:
          'لا يعالج العقل البشري كل معلومة يومية عبر حساب احتمالات مطوّل؛ بل يعتمد على اختصارات ذهنية سريعة تساعده على اتخاذ آلاف القرارات الصغيرة بكفاءة عالية. غير أن هذه الاختصارات نفسها تتحول إلى تحيزات معرفية منهجية حين نُفرط في الثقة بها داخل قرارات معقدة أو حين تتدخل انفعالاتنا ومصالحنا وهويتنا الجماعية في ترجيح الأدلة. ومن أبرز مظاهرها التحيز التأكيدي الذي يميل بالمرء إلى البحث عن الشواهد الموافقة لقناعته وتجاهل المعارض، وتحيز التوافر الذي يجعل الحوادث المثيرة إعلاميًا تبدو أكثر تكرارًا من حقيقتها، وتحيز التثبيت عند أول رقم أو انطباع يُسمع، وأثر الهالة الذي يعمّم النجاح أو الجاذبية في مجال واحد على سائر الصفات والأحكام.\n\nولا يقتصر التحيز على قليلي المعرفة أو ضعاف التعليم؛ بل يصيب الخبراء والمتخصصين والباحثين أنفسهم متى غاب التواضع المعرفي وآليات المراجعة المستقلة. لذا لا يتمثل النضج في الزعم بأنني «محايد تمامًا بلا تحيز»، بل في الاعتراف بقابلية النفس للانحياز وبناء حواجز عملية تقلل أثره.',
        bodyEn:
          'The human mind cannot evaluate every daily choice through exhaustive probability calculations; it relies on rapid heuristics that normally save time and effort. Those same shortcuts turn into systematic cognitive biases when trusted blindly in high-stakes settings or pulled by strong emotion, self-interest, and group identity. Common examples include confirmation bias—seeking evidence supporting prior views while dismissing counterevidence; the availability heuristic—judging vivid, heavily publicized events as far more common than base rates warrant; anchoring onto the first number or impression heard; and the halo effect—generalizing excellence in one domain across unrelated character traits.\n\nCrucially, bias does not spare educated minds or seasoned specialists; expertise without humility and independent review remains vulnerable to motivated blind spots. Maturity never lies in claiming total immunity to bias, but in accepting human fallibility and building practical safeguards that catch distortion early.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'research_base',
        headingAr: 'إرث تفرسكي وكانمان في دراسة الحكم تحت عدم اليقين',
        headingEn: 'The Tversky and Kahneman Program on Judgment Under Uncertainty',
        epistemicTag: 'P',
        bodyAr:
          'أرسى عاموس تفرسكي ودانيال كانمان في دراستهما الكلاسيكية المنشورة في دورية ساينس عام أربعة وسبعين التحليل التجريبي للاستدلالات السريعة والتحيزات الناتجة عنها عند تقدير الاحتمالات واتخاذ القرارات تحت عدم اليقين. وأظهرت تجاربهما المتكررة أن البشر يفرّطون في تقدير الأنماط المألوفة والأمثلة الحاضرة في الذاكرة، ويهملون المعدلات الأساسية الإحصائية حتى عند معرفتها نظريًا. كما توسّعت أبحاث آيزنك وكين في علم النفس المعرفي المعاصر في تحليل دور حدود الذاكرة العاملة والضغط الزمني والحمل الانفعالي في تعزيز هذه الانحرافات.\n\nومع أهمية هذه النتائج، يُنبّه فلاسفة العلم ومنهجيات البحث مثل غودفري-سميث وغرافيتر إلى ضرورة التمييز المتوازن في عرض التحيزات؛ فليست كل استجابة سريعة خطأ مطلقًا، بل تكون في بيئات كثيرة مفيدة وموفّرة للطاقة، كما أن بعض التجارب المخبرية تبالغ في عزلة السؤال عن سياق الخبرة الواقعية. والقاعدة المنهجية السليمة هي معرفة متى تكفي البصيرة السريعة ومتى يلزم التروي والفحص المنهجي للبيانات.',
        bodyEn:
          'Amos Tversky and Daniel Kahneman’s landmark 1974 Science article inaugurated rigorous empirical study of heuristics and systematic judgment errors under uncertainty. Across repeated experiments, people overweighted vivid, easily recalled examples and neglected statistical base rates even when explicitly stated. Contemporary cognitive psychology syntheses by Eysenck and Keane further trace how working-memory load, time pressure, and emotional arousal amplify these distortions.\n\nBalanced scholarship, echoing philosophy-of-science and methods reviews by Godfrey-Smith and Gravetter, also notes important limits: rapid heuristics are often adaptive in familiar environments rather than universally broken, and contrived laboratory puzzles can sometimes exaggerate real-world error rates. Disciplined judgment learns when quick intuition suffices and when slow, structured verification is indispensable.',
        citationIds: ['REF-P-075', 'REF-P-004', 'REF-P-009', 'REF-P-006'],
      },
      {
        key: 'islamic_ethics',
        headingAr: 'أخلاقيات التثبت والعدل وإنصاف الخصوم في الإسلام',
        headingEn: 'Verification, Justice, and Fair Hearing in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يتضمن الخطاب القرآني حصانة معرفية وأخلاقية رفيعة في مواجهة التحيز والهوى؛ فالتوجيه الصريح إلى التبيّن والتثبت قبل الحكم، والنهي عن اتباع الظن وحده حين يتعارض مع العلم، والأمر بالعدل حتى مع الخصوم، كلها ضوابط عملية لكبح التحيز التأكيدي والانحياز الجماعي. كما يدرك التراث النقدي الإسلامي خطورة الإعجاب بالنفس والانخداع بالمظهر؛ وقد اهتم ابن تيمية وابن القيم والمحاسبي بتمييز الحجة الموضوعية عن ميل الهوى الشخصي، وشددوا على قبول الحق ممن جاء به دون احتقار لقائله أو تقديس لشخص بعينه.',
        bodyEn:
          'Quranic ethics provides powerful cognitive safeguards against bias and partisan distortion: commanding verification before passing judgment, warning against relying on bare conjecture against sound evidence, and insisting on justice even toward adversaries directly counter confirmation and ingroup biases. Classical Islamic thinkers—including al-Muhasibi, Ibn Taymiyyah, and Ibn Qayyim—likewise treated ego-driven preference as a subtle threat to truth-seeking, stressing acceptance of sound evidence regardless of who speaks it and resisting blind reverence for personalities.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-008', 'REF-T-017'],
      },
      {
        key: 'practice',
        headingAr: 'أربع قواعد عملية لتخفيف أثر التحيز اليومي',
        headingEn: 'Four Practical Habits for Reducing Everyday Bias',
        epistemicTag: 'I',
        bodyAr:
          'أولًا، اطلب أقوى حجة تخالف رأيك قبل أن تعتمد حكمك في مسألة مهمة. ثانيًا، افحص المعدلات الأساسية بدل الاكتفاء بقصة واحدة مؤثرة أو مقطع منتشر على منصات التواصل. ثالثًا، افصل بين جودة الفكرة وبين محبتك أو بغضك لصاحبها. رابعًا، اعتمد المشورة مع شخص أمين مستقل لا يوافقك على كل ما تقوله؛ فالمراجعة الجماعية الصادقة هي أقدر أدوات الإنسان على رصد البقع العمياء في تفكيره.',
        bodyEn:
          'First, actively seek the strongest counterargument before locking in an important judgment. Second, check broader base rates rather than reacting to one dramatic story or viral clip. Third, separate the strength of an idea from affection or dislike for its speaker. Fourth, invite honest counsel from a trustworthy friend willing to disagree—independent perspective remains one of humanity’s strongest tools against blind spots.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد الشخص الذكي أو المتعلم أنه محصّن تلقائيًا ضد التحيزات المعرفية.',
      'تفسير كل انحياز إدراكي بأنه كذب متعمد أو خبث أخلاقي.',
      'استعمال مصطلحات التحيزات المعرفية لإسكات الحوار واتهام المخالف دون فحص حجته.',
    ],
    misconceptionsEn: [
      'Assuming high intelligence or education confers automatic immunity from cognitive bias.',
      'Equating every unconscious reasoning error with deliberate lying or bad faith.',
      'Weaponizing bias labels to dismiss opponents without examining their actual evidence.',
    ],
    faqsAr: [
      {
        q: 'ما أكثر تحيز يفسد الحوار الأسري والمجتمعي؟',
        a: 'التحيز التأكيدي مصحوبًا بأثر الهالة؛ إذ يفسّر الشخص كل كلمة من المختلف معه بتأويل سلبي ويجمع الشواهد ضدها ويتغاضى عن سائر حسناته.',
      },
      {
        q: 'هل يمكن التخلص تمامًا من التحيزات المعرفية؟',
        a: 'لا يمكن محوها بالكامل لأنها متصلة بطريقة عمل الذهن السريع، لكن يمكن خفض أثرها كثيرًا عبر الوعي والتأني والفحص بالأدلة والمشورة المستقلة.',
      },
    ],
    faqsEn: [
      {
        q: 'Which bias most frequently damages family and community dialogue?',
        a: 'Confirmation bias paired with negative halo effects—interpreting every remark from a critic through the harshest lens while overlooking fair context.',
      },
      {
        q: 'Can cognitive biases ever be eliminated completely?',
        a: 'Not entirely, because they arise from fast everyday mental processing—but awareness, slowing down, evidence checks, and honest counsel sharply reduce their harm.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-P-075', 'REF-Q-001', 'REF-T-001', 'REF-T-008', 'REF-T-017'],
  },

  'M03.B02.C01.S01.A04': {
    articleId: 'M03.B02.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يكشف الخطأ الشائع المتمثل في تحويل الشعور الداخلي العابر إلى دليل قاطع على الحقيقة الخارجية.',
      importanceEn: 'Exposes the widespread habit of treating momentary feelings as definitive proof of external truth.',
      scopeAr: 'تعريف التفكير الانفعالي، التفريق بين صدق الشعور وصدق الحكم، تنظيم الانفعال وإعادة التقييم المعرفي، وضبط الظنون والخواطر.',
      scopeEn: 'Defining emotional reasoning, separating valid feelings from verified claims, cognitive reappraisal, and classical scrutiny of fleeting impressions.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد النطاق ضمن أنماط التشوه المعرفي اليومية.',
      sizeRationaleEn: 'Focused subtopic detailing one common everyday cognitive distortion.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'حين يتحول الإحساس إلى حكم قضائي: «أنا أشعر إذن هو صحيح»',
        headingEn: 'When Feeling Becomes Verdict: "I Feel It, Therefore It Is True"',
        epistemicTag: 'I',
        bodyAr:
          'التفكير الانفعالي نمط إدراكي شائع يرفع فيه الإنسان شعوره الداخلي الراهن إلى مرتبة البرهان القاطع على الواقع الخارجي. فيقول لنفسه: «أشعر بالذنب إذن لا بد أنني إنسان سيئ»، أو «أشعر بقلق شديد إذن هناك كارثة وشيكة»، أو «أشعر بأنني غير مرغوب فيّ إذن الجميع يكرهونني». وتكمن دقته الخادعة في أن الشعور ذاته حقيقي تمامًا ومؤلم فعلًا؛ لكن كون الشعور حقيقيًا بوصفه تجربة داخلية لا يثبت أبدًا أن التفسير الخارجي الذي بنيناه عليه صحيح بالضرورة. فالمشاعر إشارات ومعلومات أولية تحتاج إلى قراءة وتمحيص، لا أحكام نهائية غير قابلة للاستئناف.',
        bodyEn:
          'Emotional reasoning is the everyday habit of elevating an immediate inner feeling into decisive proof of external reality: "I feel guilty, so I must be a terrible person," "I feel intense dread, so catastrophe is imminent," or "I feel unwanted, so everyone rejects me." Its persuasive trap lies in the realness of the emotion itself—the feeling genuinely hurts. Yet authentic inner distress does not guarantee that the outward conclusion attached to it is factually true. Emotions serve as valuable signals deserving careful reading, not final verdicts beyond appeal.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'العلاج المعرفي وإعادة التقييم الانفعالي',
        headingEn: 'Cognitive Appraisal and Emotion Regulation Research',
        epistemicTag: 'P',
        bodyAr:
          'صنّف آرون بيك التفكير الانفعالي ضمن أبرز التشوهات المعرفية التي تغذّي دوائر القلق والاكتئاب وتُبقي الإنذار العصبي مشتعلًا حتى بعد زوال الخطر. وتؤكد مراجعات جيمس غروس حول تنظيم الانفعال أن استراتيجية «إعادة التقييم المعرفي» — أي التريث لتفحص المعنى البديل للموقف قبل اشتداد الانفعال أو التصرف على أساسه — تقلل الضغط الانفعالي وتحسّن وضوح القرار، بخلاف الكبت الذي يُسكت الشعور ظاهريًا دون معالجة الفكرة المغذّية له. فحين نتوقف لنسأل عن الدليل الخارجي، يتسع الهامش بين الإحساس والتصرف فلا ننهار أمام كل موجة شعورية.',
        bodyEn:
          'Aaron Beck classified emotional reasoning among core cognitive distortions maintaining anxiety and low mood by keeping threat alarms active even without real danger. James Gross’s integrative work on emotion regulation further highlights cognitive reappraisal—pausing to test alternative meanings before reacting—as a healthier strategy than rigid suppression, lowering distress while preserving clearer judgment. Creating brief space between sensation and conclusion prevents passing emotional storms from hijacking major decisions.',
        citationIds: ['REF-P-003', 'REF-P-083'],
      },
      {
        key: 'heritage',
        headingAr: 'التحذير التراثي من استعجال الخواطر واتباع الظن',
        headingEn: 'Classical Caution Against Hastily Following Fleeting Impressions',
        epistemicTag: 'T',
        bodyAr:
          'يتلاقى هذا الفهم النفسي مع أصل قرآني ومنهجي دقيق ينهى عن بناء الأحكام والقطائع على محض الظنون التي لا تسندها بينة. وقد فصّل ابن القيم وابن الجوزي خطورة الانسياق التلقائي خلف الخواطر الأولى والانطباعات الانفعالية قبل عرضها على ميزان العقل والشرع والواقع؛ فإذا هجم على النفس شعور بالغضب أو الخوف أو الاتهام، كان التثبت والتأني والرجوع إلى الحقيقة الموثقة سدًا حصينًا يمنع الندم وإفساد العلاقات.',
        bodyEn:
          'This insight aligns harmoniously with enduring Islamic caution against passing judgments or severing ties on bare conjecture lacking evidence. Classical scholars such as Ibn Qayyim and Ibn al-Jawzi warned against automatically obeying raw first impressions before testing them against reason, scripture, and observable fact. When anger, dread, or suspicion surges, pausing to verify becomes a strong shield preventing regret and fractured relationships.',
        citationIds: ['REF-Q-001', 'REF-T-008', 'REF-T-016'],
      },
      {
        key: 'practice',
        headingAr: 'تدريب عملي: الفصل اللغوي بين الشعور والاستنتاج',
        headingEn: 'Practical Exercise: Separating Feeling Language from Conclusion',
        epistemicTag: 'I',
        bodyAr:
          'استبدل عبارة الحكم الجازم بعبارة وصفية دقيقة: قل «أشعر الآن بخوف من الفشل في هذا العرض»، لا «سأفشل حتمًا». ثم لاحظ العوامل الجسدية التي تضخّم المشاعر مثل قلة النوم أو الجوع أو الإرهاق المزمن، وافصل بين ما يقتضي رعاية وتهدئة داخلية وبين ما يقتضي فعلًا عمليًا خارجيًا. وفي العلاقات، عبّر عن شعورك بصدق دون اتهام نوايا الآخرين بناءً على إحساسك فقط.',
        bodyEn:
          'Practice replacing absolute verdicts with accurate descriptive phrasing: say "I feel anxious about this presentation" rather than "I will definitely fail." Notice bodily amplifiers such as sleep debt, hunger, or prolonged fatigue, and distinguish what calls for quiet self-soothing from what calls for outward action. In relationships, share feelings honestly without treating them as proof of the other person’s hidden motives.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار فصل الشعور عن الحكم إنكارًا للمشاعر أو قسوة على النفس.',
      'الظن بأن شدة الإحساس بالخطر تتناسب دائمًا مع حجم الخطر الحقيقي.',
      'تصديق كل خواطر الذنب أو القلق كأنها صوت ضمير معصوم.',
    ],
    misconceptionsEn: [
      'Assuming separating feeling from fact denies or invalidates emotion.',
      'Believing the intensity of dread always matches actual external danger.',
      'Treating every anxious or guilty feeling as an infallible verdict of conscience.',
    ],
    faqsAr: [
      {
        q: 'كيف أفرّق بين الحدس السليم والتفكير الانفعالي؟',
        a: 'الحدس المتزن يتسم بالهدوء ويستند عادة إلى خبرة متراكمة ويمكن مراجعته بالأدلة، بينما التفكير الانفعالي يندفع باستعجال وخوف أو غضب ويرفض الفحص.',
      },
      {
        q: 'هل يصح تجاهل الشعور تمامًا ما دام ليس دليلًا قاطعًا؟',
        a: 'لا؛ فالشعور يستحق الإصغاء والاحترام كرسالة تدل على حاجة أو تعب أو قيمة مهددة، ثم يُفحص التفسير الخارجي بموضوعية.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I tell sober intuition apart from emotional reasoning?',
        a: 'Calm intuition rests on accumulated experience and stays open to checking evidence, whereas emotional reasoning urges haste from fear or anger and resists scrutiny.',
      },
      {
        q: 'Should feelings be ignored simply because they are not proof?',
        a: 'No. Feelings merit respectful listening as signals of unmet needs, fatigue, or perceived threat—while outward conclusions are tested objectively.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-003', 'REF-P-083', 'REF-Q-001', 'REF-T-008', 'REF-T-016'],
  },

  'M03.B02.C01.S01.A05': {
    articleId: 'M03.B02.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج ميل العقل إلى اختزال سلسلة أحداث أو جماعة كاملة في واقعة واحدة عابرة.',
      importanceEn: 'Addresses the cognitive error of expanding a single setback into a permanent universal rule.',
      scopeAr: 'تعريف التعميم المفرط، صوره اللفظية («دائمًا/أبدًا»)، أثره في العلاقات وتقدير الذات، وتقييد الأحكام في المنهج العلمي والشرعي.',
      scopeEn: 'Defining overgeneralization, absolutist phrasing, relational and self-esteem impact, and disciplined qualification in science and ethics.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي واضح ومحدد داخل أنماط التفكير المشوَّه.',
      sizeRationaleEn: 'Focused subtopic analyzing overgeneralization and corrective precision.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'من واقعة محددة إلى قاعدة أبدية: فخ التعميم المفرط',
        headingEn: 'From One Event to a Universal Rule: The Trap of Overgeneralization',
        epistemicTag: 'I',
        bodyAr:
          'يتسلل التعميم المفرط إلى حديث النفس والناس من خلال كلمات مطلقة مألوفة مثل «دائمًا» و«أبدًا» و«كلهم» و«مستحيل». فيكفي إخفاق واحد في اختبار أو مقابلة عمل ليصدر العقل حكمًا شاملًا: «أنا أفشل في كل شيء». ويكفي خلاف واحد في البيت ليسمع الشريك عبارة: «أنت لا تهتم بمشاعري أبدًا». وبذلك يحوّل العقل حالة جزئية محدودة بالزمان والمكان والظرف إلى هوية ثابتة أو تهمة شاملة تطمس كل الشواهد المعاكسة وتغلق باب الإصلاح والمرونة.',
        bodyEn:
          'Overgeneralization slips quietly into self-talk and relationships through absolute words like "always," "never," "everyone," and "nothing." A single failed interview expands into "I fail at everything." One tense evening becomes "You never listen to me." A bounded incident anchored to a specific moment, fatigue, or context gets inflated into an unchanging verdict erasing contrary evidence and closing off repair.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'cognitive_research',
        headingAr: 'التعميم وأثره في اليأس والعلاقات وتصحيح التفكير',
        headingEn: 'Overgeneralization in Cognitive Research and Relational Strain',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر أبحاث آرون بيك ومراجعات فعالية العلاج المعرفي السلوكي لهوفمان وزملائه أن التعميم المفرط يعمل بوصفه مسرّعًا رئيسيًا لليأس وتدني تقدير الذات والانسحاب الاجتماعي؛ إذ حين يظن الفرد أن سبب التعثر «عام وثابت وشامل» بدل أن يكون «محددًا ومؤقتًا وقابلًا للتغيير»، تنهار دافعيته للمحاولة الثانية. وعلى صعيد التواصل الأسري والزوجي، أوضحت دراسات غوتمان وليفنسون أن الصياغات الاتهامية الشاملة التي تهاجم شخصية الشريك بدل وصف سلوك محدد تُشعل الدفاعية والازدراء وتُصعّب حل الخلافات البسيطة.',
        bodyEn:
          'Research pioneered by Aaron Beck and summarized across cognitive-behavioral trials by Hofmann and colleagues shows overgeneralization accelerates hopelessness, deflated self-esteem, and withdrawal: framing a setback as global and permanent erodes motivation to try again. In close relationships, Gottman and Levenson documented how sweeping character accusations—attacking who a partner "always" is rather than naming a concrete behavior—provoke defensiveness and contempt, turning solvable friction into entrenched conflict.',
        citationIds: ['REF-P-003', 'REF-P-024', 'REF-P-030'],
      },
      {
        key: 'heritage_and_science',
        headingAr: 'دقة التخصيص والعدل اللغوي في القرآن ومنهج البحث',
        headingEn: 'Precision of Qualification in Quranic Language and Science',
        epistemicTag: 'T',
        bodyAr:
          'يتسم الخطاب القرآني بدقة بالغة في التخصيص ورفع التعميم الظالم؛ إذ تتكرر عبارات التفريق مثل «ليسوا سواء» و«إلا الذين» و«منهم» ليحاسب كل فرد بعمله دون أخذ جماعة كاملة بجريرة بعضها. كما يشترك هذا العدل الأخلاقي مع أصول المنهج العلمي كما يعرضها غرافيتر وفورزانو، حيث يُعدّ تعميم نتيجة عينة صغيرة أو حالة فردية خارج شروطها خطأً استدلاليًا فادحًا. والتواضع العلمي والشرعي معًا يفرض تقييد العبارات بحدودها الفعلية.',
        bodyEn:
          'Quranic discourse models scrupulous fairness in refusing sweeping generalizations, repeatedly distinguishing upright exceptions with careful qualifiers so no community is condemned wholesale for the wrongs of some. Empirical methodology, as outlined by Gravetter and Forzano, demands the same discipline: extrapolating one anecdote or narrow sample beyond its conditions invalidates inference. Both ethics and science honor precise boundaries.',
        citationIds: ['REF-Q-001', 'REF-P-006'],
      },
      {
        key: 'practice',
        headingAr: 'إعادة صياغة العبارات المطلقة إلى وصف محدد عادل',
        headingEn: 'Translating Absolute Statements into Specific Fair Language',
        epistemicTag: 'I',
        bodyAr:
          'درّب نفسك على استبدال لغة الإطلاق بلغة التوقيت والموقف: بدل «أنت لا تساعدني أبدًا»، قل «في هذا الأسبوع احتجت لمساندتك في ترتيب الوقت ولم أجدها». وبدل «أنا فاشل دائمًا»، قل «تعثرْتُ في هذه الخطوة لضعف الاستعداد أو ضغط الظرف، ويمكنني تحسينها». هذا التعديل اللغوي البسيط يخفف الاحتقان ويبقي المشكلة في حجمها الحقيقي القابل للحل.',
        bodyEn:
          'Train the ear to replace universal absolutes with time-and-context phrasing: instead of "You never help me," say "This week I felt overwhelmed and needed more help with planning." Instead of "I always mess up," say "I stumbled in this step because preparation fell short, and I can adjust." Simple linguistic precision restores calm proportion and keeps challenges solvable.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن استخدام كلمات التهويل والتعميم مثل «دائمًا» يجعل الشكوى أوضح أو أسرع حلًا.',
      'تفسير التعميم على الشعوب والأسر والجماعات بأنه نوع من الفطنة وسرعة البديهة.',
      'تجاهل الأمثلة المعاكسة القليلة بحجة أنها لا تغيّر القاعدة المتخيلة.',
    ],
    misconceptionsEn: [
      'Assuming sweeping words like "always" make complaints clearer or faster to fix.',
      'Mistaking broad stereotyping of families or peoples for sharp discernment.',
      'Dismissing clear counterexamples merely to preserve an exaggerated rule.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين رصد نمط متكرر فعليًا وبين التعميم المفرط؟',
        a: 'رصد النمط يستند إلى وقائع محددة ومؤرخة وموثقة مع إبقاء الباب مفتوحًا للاستثناء والتغيير، أما التعميم المفرط فيقفز من حادثة أو اثنتين إلى حكم أبدي شامل.',
      },
      {
        q: 'كيف يساعد تقييد العبارة في خفض القلق؟',
        a: 'لأنه يعيد للمشكلة حدودها القابلة للمعالجة بدل تحويلها إلى تهديد شامل يطارد سائر جوانب الحياة.',
      },
    ],
    faqsEn: [
      {
        q: 'How does noting a real recurring pattern differ from overgeneralization?',
        a: 'Recognizing a genuine pattern cites specific dated examples while staying open to exceptions and change; overgeneralization leaps from one or two incidents to an absolute permanent claim.',
      },
      {
        q: 'Why does precise wording lower anxiety?',
        a: 'It shrinks an overwhelming global threat back into a bounded, solvable situation.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-003', 'REF-P-006', 'REF-P-024', 'REF-P-030', 'REF-Q-001'],
  },
};
