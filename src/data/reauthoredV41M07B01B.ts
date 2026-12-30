import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B01 (Part B: A05–A07)
 * Rights & Responsibilities, Common Myths About Gender, Navigating Difference.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع مراعاة الرحمة والعدل والكرامة الإنسانية ونبذ الصور النمطية أو تبرير الظلم.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, grounding human relationships in mercy, justice, mutual dignity, and rejection of stereotypes or coercion.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو الاجتماعية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and relational specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M07_B01_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B01.C01.S01.A05': {
    articleId: 'M07.B01.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح تلازم الحقوق والواجبات بميزان العدل والرحمة ويمنع توظيف المسؤولية ذريعةً للتسلط أو الإهمال.',
      importanceEn: 'Links rights and responsibilities through justice and mercy, blocking both authoritarian control and neglect.',
      scopeAr: 'التكليف القرآني بالعدل، القيم الكونية والإنصاف، فصل الحقوق عن الانتهاك، والتفاوض الواضح حول المسؤوليات.',
      scopeEn: 'Quranic equity, universal values research, guarding against coercion, and transparent household negotiation.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل توازني مهم لضبط توقعات الحقوق والمسؤوليات في الأسرة.',
      sizeRationaleEn: 'Balanced ethical subtopic clarifying fair duties and rights.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'paired_rights_duties',
        headingAr: 'تلازم الحقوق والواجبات بوصفه ضمانة للاستقرار الأسري',
        headingEn: 'Pairing Rights with Responsibilities to Protect Stability',
        epistemicTag: 'I',
        bodyAr:
          'تنهار العلاقات حين يتحول الخطاب إلى محاسبة أحادية يركز فيها كل طرف على ما يستحقه من حقوق وينسى ما عليه من واجبات، أو حين يُفرض على طرف واحد تحمّل كل التبعات بصمت باسم الإيثار بينما يستأثر الآخر بالقرار والمزايا. فالعدل الأخلاقي يقضي بأن يوازي كل حق واجبًا صادقًا، وأن تمنح المسؤولية صاحبها أمانة خدمة ورعاية لا رخصة تسلط واستغلال.\n\nكما أن التوضيح المسبق للحقوق والواجبات المادية والتربوية والعاطفية يخفف الكثير من الاحتقان الناتج عن التوقعات غير المنطوقة التي تفجّر الخلافات في الأوقات الحرجة.',
        bodyEn:
          'Relationships erode sharply when conversation turns one-sided—one party keeping close score of owed rights while neglecting reciprocal duties, or one member carrying heavy sacrifice quietly while another claims unchecked authority. Moral balance binds every right to honest responsibility, framing leadership or stewardship strictly as service and care rather than license to dominate.\n\nClarifying practical financial, emotional, and household duties early spares families from quiet bitterness born of unspoken assumptions colliding during stressful seasons.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'quran_sunnah_equity',
        headingAr: 'ميزان العدل والإحسان في القرآن الكريم والسنة النبوية الصحيحة',
        headingEn: 'Equity and Benevolence in Quranic and Prophetic Teaching',
        epistemicTag: 'Q',
        bodyAr:
          'يقرر القرآن الكريم قاعدة المعاملة بالمثل في الحقوق ضمن حدود المعروف والإنصاف، ثم يرفع العلاقة درجة أعلى نحو الفضل والرحمة والتجاوز الكريم. وتوضّح السنة النبوية الصحيحة أن مسؤولية الراعي أو صاحب الدور داخل البيت أمانة يُسأل عنها أمام الله بالعدل والحفظ لا بالقسوة والبطش. ولا تبيح النصوص الشرعية أبدًا إسقاط حق الإنسان في الأمان والكرامة والنفقة العادلة والتعليم والتقدير تحت أي تفسير متشدد.\n\nويلتزم هذا المدخل بفصل النص الشرعي الثابت عن الاجتهادات الفقهية التفصيلية أو العادات المجتمعية المتغيرة عبر الزمان والمكان.',
        bodyEn:
          'The Quran anchors mutual rights in recognized fairness and equity while lifting family life further toward generosity and mercy. Authentic Prophetic guidance portrays household responsibility as an accountable trust answered through protection and fairness—never through harshness or bullying. Revealed standards offer zero cover for stripping anyone of safety, dignity, education, fair support, or respectful voice.\n\nCareful framing distinguishes enduring scriptural principles from historical legal interpretations and shifting cultural customs.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'values_and_gender_research',
        headingAr: 'ما تشير إليه بحوث القيم الإنسانية والتشابه في المسؤوليات',
        headingEn: 'Research on Shared Human Values and Fair Role Negotiation',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث القيم الكونية لشالوم شوارتز عبر عشرات الثقافات أن الاهتمام بالآخرين والأمان والعدل والاستقلالية تمثل أولويات إنسانية مشتركة لدى الرجال والنساء على حد سواء، وإن اختلفت صياغة التعبير عنها بحسب البيئة. وتلتقي هذه النتيجة مع أبحاث جانيت هايد حول التشابه النفسي لتؤكد أن توزيع الواجبات اليومية لا يقوم على احتكار جامد يلغي الكفاءة الفعلية، بل على تعاون مرن يحترم ظروف الطرفين وطاقتهما.\n\nوتزيد احتمالات الرضا والاستمرارية كثيرًا حين يرى كلا الشريكين أن الترتيب المتفق عليه عادل ومنطقي وقابل للتعديل عند الحاجة.',
        bodyEn:
          'Shalom Schwartz’s cross-cultural values research across dozens of societies demonstrates that benevolence, justice, security, and autonomy rank as broadly shared priorities across men and women alike, shaped mainly in expression by local context. Combined with Hyde’s gender-similarities evidence, research confirms that everyday duties thrive best through fair, flexible partnership calibrated to actual capacity rather than rigid monopolies ignoring real talent.\n\nSatisfaction rises reliably when both partners view current arrangements as sensible, equitable, and open to revision as life evolves.',
        citationIds: ['REF-P-092', 'REF-P-029'],
      },
      {
        key: 'stewardship_not_tyranny',
        headingAr: 'مراجعة مفهوم المسؤولية ومنع تحوله إلى إكراه أو وصاية ظالمة',
        headingEn: 'Preventing Responsibility from Distorting Into Coercion',
        epistemicTag: 'T',
        bodyAr:
          'يُعاني بعض البيوت من تحريف واضح لمعنى المسؤولية؛ حيث تُستَعمل ذريعةً لمصادرة رأي الشريك أو مراقبة هاتفه أو منعه من زيارة أهله أو حرمانه من ماله الخاص أو تهديده بالقطيعة والطلاق عند أي مخالفة بسيطة. ويؤكد الميزان الأخلاقي والمقاصدي لحفظ النفس والعقل والمال أن كل سلطة لا تُقيّد بالشورى والرحمة والعدل تنحرف سريعًا نحو الظلم.\n\nولا يشرعن العرف ولا الصمت المجتمعي سلب الإنسان إرادته الكريمة أو معاملته معاملة القاصر الفاقد للأهلية.',
        bodyEn:
          'Many households suffer when responsibility gets warped into surveillance, confiscating personal income, isolating a spouse from family, silencing dissent, or dangling abandonment over modest disagreements. Core ethical mandates safeguarding life, mind, property, and honor affirm that authority untethered from consultation, mercy, and fairness swiftly decays into oppression.\n\nNeither habit nor silent custom legitimizes stripping a competent adult of dignity and voice.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
      {
        key: 'justice_vs_arithmetic_equality',
        headingAr: 'الفرق العملي بين الإنصاف الحي وبين الحساب الجامد المنهك',
        headingEn: 'Living Fairness Versus Exhausting Scorekeeping',
        epistemicTag: 'I',
        bodyAr:
          'لا تقوم الأسرة السعيدة على عدّاد يومي يحسب بدقة آلية من قدّم دقيقةً أكثر من الآخر، لأن هذا النهج القاسي يطفئ الدفء والمبادرة التلقائية. غير أن التغاضي عن العدل الحقيقي حين يختل الميزان شهورًا طويلة يؤدي إلى النتيجة المدمرة ذاتها. والحل الناضج هو التناوب الكريم: حين يمر أحد الطرفين بمرض أو ضغط عمل أو دراسة يحمل الآخر جزءًا أكبر بمحبة، مع بقاء الإقرار والتقدير المتبادلين وتعديل الكفة كلما عاد الهدوء.',
        bodyEn:
          'Warm families avoid harsh daily scorekeeping measuring every minute or chore as a transactional invoice—yet ignoring severe imbalance month after month breeds equal resentment. Mature households practice generous reciprocity: when illness, study, or heavy work presses one member, the other shoulders extra load with goodwill, trusting gratitude and rebalancing return once pressure eases.',
        citationIds: ['REF-I-001', 'REF-P-092'],
      },
      {
        key: 'negotiating_clear_expectations',
        headingAr: 'أدب التفاوض الواضح حول الحقوق والمال والوقت والتربية',
        headingEn: 'Transparent Negotiation Around Money, Time, and Care',
        epistemicTag: 'I',
        bodyAr:
          'أنجح الوسائل لصيانة الحقوق هي الحوار الصريح في أوقات الصفاء حول الملفات العملية الأكثر حساسية: الميزانية والمساهمة المالية والادخار، وترتيب العناية بالأبناء والآباء المسنين، ومساحة الراحة الشخصية، وحدود العلاقة مع العائلات الممتدة. وتقلل الاتفاقات الواضحة القابلة للمراجعة من تراكم المظالم الصامتة وتحمي الطرفين من اللجوء المفاجئ للغضب أو التهديد.',
        bodyEn:
          'Clear calm conversations during peaceful seasons protect trust around sensitive realities: budgets and savings, parenting and elder-care loads, personal rest, and boundaries with extended relatives. Explicit, revisable agreements curb silent grievances long before frustration hardens into ultimatum or bitterness.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
      {
        key: 'when_rights_are_violated',
        headingAr: 'الحق المشروع في الحماية والإرشاد والمقاضاة العادلة عند التعدي',
        headingEn: 'Rightful Access to Mediation, Protection, and Fair Redress',
        epistemicTag: 'T',
        bodyAr:
          'حين تتكرر انتهاكات الحقوق الجوهرية — كالإهمال المادي المتعمد أو الحرمان أو العنف النفسي والجسدي — يكون من حق المتضرر الكامل الاستعانة بالمرشدين الموثوقين أو الجهات القانونية والحقوقية المختصة لرفع الضرر واسترداد الحق. ولا يمس ذلك قيمة التراحم الأسري، بل يثبّت أن الرحمة الحقيقية لا يمكن أن تقوم على أكتاف مظلوم صامت.',
        bodyEn:
          'Whenever essential rights face persistent violation—deliberate deprivation, coercion, or physical and emotional abuse—seeking trustworthy counsel, protection, or legal redress remains an unequivocal right. Authentic compassion never rests upon the silent suffering of the wronged.',
        citationIds: ['REF-T-009', 'REF-S-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-P-092', 'REF-P-029', 'REF-T-009'],
  },

  'M07.B01.C01.S01.A06': {
    articleId: 'M07.B01.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفند التصورات النمطية الشائعة عن الرجل والمرأة التي تفسد الاختيار والزواج والتربية وتبرر القسوة.',
      importanceEn: 'Refutes widespread gender myths that distort marriage, parenting, and mutual empathy.',
      scopeAr: 'مراجعة الخرافات المنتشرة حول العاطفة والعقل، الدليل البحثي، نقد التوظيف الثقافي، وبناء وعي واقعي ومنصف.',
      scopeEn: 'Deconstructing myths on reason versus emotion, empirical overlap, cultural critique, and grounded perception.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تصحيحي محوري لرفع دقة الوعي الأسري والاجتماعي.',
      sizeRationaleEn: 'Myth-correcting subtopic anchoring accurate interpersonal judgment.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'cost_of_myths',
        headingAr: 'كيف تفسد الخرافات الشعبية العلاقات قبل أن تبدأ المشكلات الحقيقية',
        headingEn: 'How Popular Gender Myths Damage Bonds Before Friction Starts',
        epistemicTag: 'I',
        bodyAr:
          'يتشرب الناس كثيرًا من الأحكام الجاهزة حول الجنسين عبر النكات العابرة والأمثال الشعبية والمحتوى السريع على المنصات الرقمية، ثم يحملون هذه التصورات غير المختبرة إلى داخل بيوتهم في صورة توقعات مشوهة واتهامات مسبقة. فحين تدخل الزوجة الحياة وهي مقتنعة بأن الرجل مبرمج على عدم الفهم العاطفي، أو يدخل الزوج مقتنعًا بأن المرأة لا تُقنع بمنطق هادئ، يفشل الطرفان حتى في المحاولة الجادة للاستماع.\n\nولا تتوقف الخسارة عند الأزواج وحدهم؛ بل تمتد إلى الأبناء الذين يرثون نظرة قاسية للأنوثة والرجولة تُقيد نموهم النفسي والأخلاقي مبكرًا.',
        bodyEn:
          'People absorb sweeping clichés about men and women through casual jokes, proverbs, and viral commentary, then carry those untested scripts directly into marriage and parenting as built-in suspicion. Entering partnership convinced men are biologically incapable of empathy—or that women cannot weigh calm reason—discourages real listening before dialogue even starts.\n\nChildren inherit the same cost, absorbing cramped portraits of manhood and womanhood that pinch emotional and moral growth early in life.',
        citationIds: ['REF-I-001', 'REF-P-029'],
      },
      {
        key: 'myth_reason_vs_emotion',
        headingAr: 'خرافة احتكار الرجل للعقل واحتكار المرأة للعاطفة',
        headingEn: 'The Myth That Men Own Reason and Women Own Emotion',
        epistemicTag: 'P',
        bodyAr:
          'من أوسع الأساطير انتشارًا تقسيم الإنسان إلى جنس «عقلاني» وآخر «عاطفي» بالمطلق، وكأن التفكير والوجدان متضادان لا يجتمعان في شخص واحد. وتثبت أبحاث علم النفس المعرفي والعصبي والاجتماعي أن جميع البشر يستخدمون دوائر التقييم الانفعالي والمنطقي معًا، وأن الاختلافات الثقافية في تدريب الأبناء على التعبير هي التي تبرز جانبًا أكثر من آخر.\n\nكما يُظهر الواقع اليومي أن الغضب المندفع أو الغيرة العمياء أو القرارات المتهورة لا تقل حضورًا لدى الرجال مقارنة بالنساء، وأن التخطيط المالي الدقيق والحكمة الصبورة سمتان شائعتان جدًا بين النساء.',
        bodyEn:
          'Few stereotypes circulate wider than labeling men inherently rational and women inherently emotional, as though thought and feeling stood at war. Cognitive and social psychological research proves all humans weave reasoning and emotion together daily; cultural habits rewarding stoicism in boys and expressiveness in girls account for much of the visible difference.\n\nEveryday life quickly confirms the same truth: impulsive rage and poor judgment appear generously among men, while steady planning and composed foresight flourish widely among women.',
        citationIds: ['REF-P-029', 'REF-P-006'],
      },
      {
        key: 'myth_men_dont_hurt',
        headingAr: 'خرافة أن الرجل لا يتأثر نفسيًا ولا يحتاج إلى احتواء أو علاج',
        headingEn: 'The Myth That Men Are Immune to Vulnerability or Need for Care',
        epistemicTag: 'I',
        bodyAr:
          'يُفرض على كثير من الذكور منذ الصغر شعار قاسٍ يقول إن البكاء أو الشكوى أو طلب المشورة النفسية ينقص من الهيبة والرجولة. وتؤدي هذه الخرافة القاتلة إلى تراكم الضغوط الصامتة واللجوء إلى الغضب أو الانعزال أو السلوكيات الهروبية بدل معالجة الحزن والقلق مبكرًا. وتكشف التقارير الصحية العالمية أن الرجال يتأخرون كثيرًا في طلب التقييم الطبي والنفسي رغم تعرضهم للضغوط والاكتئاب والصدمات كسائر البشر.\n\nوالرجولة المتزنة تعني الصدق مع النفس وحماية الصحة ورعاية الأسرة باتزان، لا ادّعاء الصلابة الخالية من المشاعر.',
        bodyEn:
          'Countless boys absorb a harsh slogan teaching that tears, candor, or therapy diminish manhood. That myth pushes real grief and anxiety underground, resurfacing later as anger, withdrawal, burnout, or risky coping while global health data consistently flags men’s reluctance to seek early care.\n\nMature strength honors emotional honesty, guards health, and serves family steadily—never requiring a hollow shell pretending to feel nothing.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'myth_women_weak_agency',
        headingAr: 'تفنيد التعميمات التي تنتقص من كفاءة المرأة أو تحمّلها المسؤولية',
        headingEn: 'Refuting Generalizations That Diminish Women’s Agency',
        epistemicTag: 'Q',
        bodyAr:
          'يحفل القرآن الكريم والتاريخ الإسلامي بنماذج لنساء فاعلات جمعن بين الفطنة والشجاعة والتأثير الفكري والتربوي والمجتمعي، مما يكذّب التصورات التي تختزل المرأة في التبعية الصامتة أو العجز عن إدارة الشؤون الكبرى. وتنبّه القراءة العلمية والأخلاقية المنصفة إلى أن استغلال بعض الروايات الضعيفة أو اقتطاع النصوص من سياقها لتسويغ الاستخفاف بعقل المرأة ظلم مضاعف يسيء إلى الدين وإلى الإنسان معًا.',
        bodyEn:
          'Both the Quran and Islamic history preserve portraits of perceptive, courageous women shaping intellect, ethics, family, and public life—directly overturning claims reducing women to silent dependency. Honest scholarship likewise warns against leaning on weak narrations or stripped quotes to belittle women’s judgment, recognizing such misuse as a double injustice wounding both truth and human dignity.',
        citationIds: ['REF-Q-001', 'REF-T-014'],
      },
      {
        key: 'myth_natural_conflict',
        headingAr: 'خرافة حتمية الصراع أو حرب الجنسين في الفضاء العام',
        headingEn: 'Rejecting the False Narrative of Inevitable Gender Warfare',
        epistemicTag: 'I',
        bodyAr:
          'تستثمر بعض المنصات الإعلامية المتطرفة من الاتجاهين المتقابلين في تضخيم حالات الفشل والغدر وتقديمها على أنها القاعدة المطلقة، فتغرس في وعي الشباب الخوف المتبادل وتدفعهم إلى العداء المستمر بدل التعاون. غير أن الواقع الإنساني الواسع يعج بملايين البيوت المستقرة وعلاقات الأخوّة والزمالة الصادقة القائمة على الود والإنصاف.\n\nولا يعالج الظلم الواقعي بتعميم الكراهية على جنس كامل، بل بمحاسبة السلوك الخاطئ نفسه وتربية النفوس على العدل.',
        bodyEn:
          'Polarized online ecosystems from opposite extremes thrive on amplifying betrayal and cruelty as though they defined an entire gender, sowing fear and cynicism in young audiences. Real life still holds countless grounded households, siblings, and colleagues cooperating daily with warmth and fairness.\n\nAddressing genuine injustice never succeeds by demonizing half of humanity; it confronts wrongful actions clearly while cultivating justice in everyone.',
        citationIds: ['REF-I-001', 'REF-T-014'],
      },
      {
        key: 'myth_unfixable_nature',
        headingAr: 'خرافة الطبع الذي لا يتغير ورفض تطوير مهارات العلاقة',
        headingEn: 'The Myth That Personal Habits Are Permanently Unchangeable',
        epistemicTag: 'P',
        bodyAr:
          'كثيرًا ما يلجأ المخطئ إلى جملة هروبية: هكذا خُلقت وهذا طبع الرجال أو طبع النساء فلا تنتظروا مني تغيرًا. وتُثبت أبحاث التعلم النفسي والمرونة السلوكية أن مهارات الإصغاء والهدوء والاعتذار والالتزام بالعدل قابلة للتنمية في كل مرحلة عمرية متى توفرت الإرادة الصادقة والدعم العملي. فالاحتجاج بالطباع لتبرير الإهمال أو القسوة تعطيل لمسؤولية الإنسان الأخلاقية عن تهذيب نفسه.',
        bodyEn:
          'Shifting accountability often hides behind resignation: that’s just how men are wired, or that’s just how women act, so expect no change. Behavioral and developmental science proves that listening, restraint, honest apology, and fairness remain learnable at every age whenever sincere willingness meets steady practice. Hiding behind group labels abdicates moral growth.',
        citationIds: ['REF-P-006', 'REF-P-029'],
      },
      {
        key: 'replacing_myths_with_curiosity',
        headingAr: 'استبدال القوالب الجاهزة بالملاحظة الصادقة والسؤال العادل',
        headingEn: 'Replacing Scripts with Honest Observation and Fair Inquiry',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ تنقية الوعي من هذه الخرافات بسؤال بسيط نختبر به كل تعميم نسمعه: هل يصح هذا الكلام حقًا على كل إنسان أعرفه، أم أنه استثناء متضخم أو عادة ثقافية عابرة؟ وحين نمنح الطرف الآخر فرصة أن يعرّف بنفسه بحرية واحترام بدل أن نسقط عليه صورًا مسبقة، تتحول العلاقة من مواجهة مع شبح خيالي إلى شراكة مع إنسان حقيقي حي.',
        bodyEn:
          'Clearing away inherited myths starts with one grounding test whenever a generalization floats by: does this genuinely describe everyone I actually know, or merely a loud stereotype or local habit? Granting loved ones room to reveal who they truly are shifts relationships from fighting imagined caricatures into meeting real living people.',
        citationIds: ['REF-I-001', 'REF-P-029'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-029', 'REF-P-006', 'REF-Q-001', 'REF-T-014'],
  },

  'M07.B01.C01.S01.A07': {
    articleId: 'M07.B01.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يقدم أدوات عملية لتحويل الاختلاف في الآراء والطباع من تهديد إلى مجال رحب للتكامل والنضج.',
      importanceEn: 'Provides practical tools for turning differences in habits and views into constructive complementarity.',
      scopeAr: 'طبيعة الاختلاف البشري، الحلول الوسطى العادلة، ضبط التصاعد، ومتى يكون الاختلاف تهديدًا للقيم الأساسية.',
      scopeEn: 'Inevitable human difference, fair compromise, cooling escalation, and boundary lines on core ethics.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي ختامي لكتاب فهم الرجل والمرأة في المجلد السابع.',
      sizeRationaleEn: 'Closing practical subtopic completing M07.B01.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'difference_not_hostility',
        headingAr: 'الاختلاف سنة إنسانية طبيعية لا علامة فشل في العلاقة',
        headingEn: 'Difference as Normal Human Reality, Not Relationship Failure',
        epistemicTag: 'I',
        bodyAr:
          'يتوهم كثير من الناس في بدايات العلاقات أن الانسجام الحقيقي يعني التطابق التام في الذوق وطريقة التنظيم وسرعة اتخاذ القرار، ثم يصابون بخيبة مريرة عند أول اختلاف واضح. غير أن التباين سنة أصيلة في التكوين الإنساني؛ فقد ينجذب إنسان بطبيعته إلى التخطيط الدقيق بينما يميل آخر إلى المرونة والعفوية، وقد يحب أحدهما الصمت للاستشفاء بينما يستريح الآخر بالحوار.\n\nولا يدل وجود هذه التباينات على سوء الاختيار، وإنما يختبر نضج الطرفين في إيجاد قواعد عيش مرنة تستوعب الجميع دون قهر أو ذوبان قسري.',
        bodyEn:
          'Early ideals often equate closeness with mirror-image agreement on taste, pacing, tidiness, and risk—leaving people shaken the first time real contrast shows up. Yet human variety runs through every healthy bond: one partner naturally plans weeks ahead while another breathes easier keeping days flexible; one restores energy in quiet solitude while another heals by talking aloud.\n\nDifference rarely signals a flawed match; it invites mature negotiation that honors both temperaments without forcing either into erasure.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'quranic_pluralism_and_mercy',
        headingAr: 'تقبل التنوع البشري في ضوء الرؤية القرآنية للتعارف',
        headingEn: 'Honoring Diversity Through the Quranic Ethos of Mutual Knowing',
        epistemicTag: 'Q',
        bodyAr:
          'يضع القرآن الكريم قاعدة جامعة للعيش الإنساني حين يجعل التنوع والاختلاف دافعًا إلى «التعارف» والتكامل لا إلى التحارب والإلغاء. ويستدعي هذا المعنى داخل الأسرة والعمل أدب التماس العذر قبل إساءة الظن، والبحث عن المقصد الطيب خلف اختلاف الأسلوب، وصيانة اللطف حتى عند استحالة توحيد الرأي في تفاصيل الحياة اليومية.',
        bodyEn:
          'The Quran frames human diversity as an invitation toward mutual knowing and cooperation rather than erasure or hostility. Inside households and workplaces, that ethos calls for generous interpretation before suspicion, noticing sincere intent beneath differing style, and keeping courtesy intact even when everyday preferences refuse to align.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'solvable_vs_perpetual_differences',
        headingAr: 'التمييز بين المشكلات القابلة للحل والاختلافات المستمرة في الطباع',
        headingEn: 'Separating Solvable Issues from Perpetual Temperamental Contrasts',
        epistemicTag: 'P',
        bodyAr:
          'تكشف بحوث جون غوتمان أن نسبة كبيرة من خلافات العلاقات الطويلة لا تنتمي إلى أخطاء يمكن محوها نهائيًا، بل إلى اختلافات مستمرة في المزاج والقيم اليومية تظهر بصور متجددة مع تغير الظروف. وتتأزم العلاقات حين يحاول كل طرف إقناع الآخر بأن طبعه هو الصواب المطلق الوحيد. أما الأزواج والأسر الأكثر استقرارًا فيديرون هذه الاختلافات بحوار مرح وهادئ يبحث عن منطقة وسط عملية ويقبل قدرًا من اللا-تطابق دون مرارة.',
        bodyEn:
          'Gottman’s research reveals that a sizable share of recurring relationship friction reflects perpetual differences in temperament and pacing rather than single solvable errors. Couples stall when fighting endlessly to prove one style morally superior; durable bonds manage enduring contrasts with gentle humor, workable middle ground, and acceptance of imperfect overlap.',
        citationIds: ['REF-P-030'],
      },
      {
        key: 'three_step_dialogue_tool',
        headingAr: 'أسلوب عملي من ثلاث خطوات لاحتواء الاختلاف قبل تصاعده',
        headingEn: 'A Practical Three-Step Frame for Navigating Disagreement',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ الخطوة الأولى بتأجيل النقاش من لحظة الانفعال إلى وقت هادئ يسمح بالتركيز بعيدًا عن الإجهاد أو حضور الأطفال. وتقوم الخطوة الثانية على استكشاف الحلم أو الخوف الكامن خلف موقف الطرف الآخر بدل مناقشة القشرة السطحية للموضوع؛ فقد لا يكون الخلاف على رقم مالي بل على الشعور بالأمان أو التقدير. أما الخطوة الثالثة فتصوغ حلاً تجريبيًا مؤقتًا يُختبر لأسابيع ثم يُراجع بعدل.',
        bodyEn:
          'First, shift heavy debates out of depleted late nights or moments in front of children into calmer planned space. Second, explore the worry or hope beneath each surface demand—what looks like a budget clash often protects deeper needs for safety or respect. Third, craft a modest trial arrangement lasting a few weeks and review outcomes together fairly.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'compromising_without_resentment',
        headingAr: 'فن التنازل المتبادل دون شعور دائم بالهزيمة أو التضحية المرة',
        headingEn: 'Mutual Compromise Without Quiet Bitterness',
        epistemicTag: 'P',
        bodyAr:
          'ينجح التنازل العادل حين يكون متبادلًا ومتوازنًا لا مفروضًا دائمًا على الطرف الأقل صوتًا أو الأكثر رقة. كما يخفف من مرارة التنازل الإقرار الصريح بفضل الآخر وشكره على مرونته، وإبقاء الشعور بأن القرارات الكبرى تشترك فيها إرادة الجميع. وتُظهر دراسات المساندة الاجتماعية أن التقدير الظاهر يضاعف استعداد الإنسان للتحلي بالمرونة وتقديم التنازل الطيب مستقبلًا.',
        bodyEn:
          'Compromise stays healthy only when give-and-take travels both ways rather than falling habitually on the quieter partner. Visible gratitude for flexibility keeps goodwill flowing, and social-support studies consistently show that felt appreciation dramatically strengthens readiness to yield generously next time.',
        citationIds: ['REF-P-020', 'REF-P-030'],
      },
      {
        key: 'differences_that_require_boundaries',
        headingAr: 'الفصل بين الاختلاف المباح وبين السلوك المؤذي الذي لا يُساوَم عليه',
        headingEn: 'Separating Benign Difference from Harmful Boundary Violations',
        epistemicTag: 'I',
        bodyAr:
          'ليست كل السلوكيات قابلة للتصنيف في خانة مجرد اختلاف في الطباع؛ فالعنف الجسدي، والإهانة اللفظية المستمرة، والخيانة، وتضييع الحقوق الأساسية أو إيذاء الأطفال ليست أذواقًا شخصية ينبغي التعايش معها بل تعديات أخلاقية تستوجب التوقف والحماية واللجوء إلى الوساطة أو المختصين. وحفظ هذا التمييز يحمي مفهوم قبول الاختلاف من التمييع الخطير.',
        bodyEn:
          'Not every clash qualifies as benign personality contrast. Violence, chronic verbal degradation, deceit, deprivation of basic rights, or harm to children are never stylistic preferences to accommodate; they stand as serious violations requiring decisive limits, protection, and qualified external support. Preserving that clarity prevents healthy tolerance from blurring into unsafe compromise.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'growing_through_contrast',
        headingAr: 'ثمار إدارة الاختلاف بحكمة في تهذيب النفس وتعميق المودة',
        headingEn: 'How Well-Handled Contrast Deepens Maturity and Warmth',
        epistemicTag: 'I',
        bodyAr:
          'حين يتمرّن الإنسان على احترام من يختلف معه دون استعلاء أو خوف، تتسع بصيرته وتخف أنانيته ويترسخ في البيت مناخ آمن يثمر مودة أكثر عمقًا من انسجام البدايات السطحي. وبهذا يغلق الكتاب الأول من المجلد السابع بقاعدة جامعة: الاختلاف ليس نقيض المحبة، بل قد يكون مدرستها الأصدق متى قادها العدل والرحمة.',
        bodyEn:
          'Learning to honor genuine difference without pride or panic softens selfishness and builds trust far sturdier than honeymoon similarity. Volume VII’s opening book closes on one enduring insight: difference is never love’s enemy—when guided by mercy and fairness, it often becomes love’s finest teacher.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-020', 'REF-Q-001', 'REF-P-030'],
  },
};
