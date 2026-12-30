import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B04 Firasah & Discernment (4 articles: A01, A02, A06, C02.A01)
 * Full encyclopedic depth targeting flexible tiers directly on first write.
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

export const REAUTHORED_V40_M03_B04: Record<string, FullArticleContent> = {
  'M03.B04.C01.S01.A01': {
    articleId: 'M03.B04.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'المدخل التأسيسي لكتاب الفراسة والتفريق بين الفطنة المنضبطة والادعاءات الزائفة.',
      importanceEn: 'Foundational entry opening the Book of Discernment (Firasah) with strict epistemic boundaries.',
      scopeAr: 'تأصيل معنى الفراسة في اللغة والقرآن والسنة والتراث، الفرق بين الفراسة الإيمانية والفراسة المكتسبة، وحدود الاستدلال على البواطن.',
      scopeEn: 'Defining firasah across language, Quran, Hadith, and heritage; moral insight vs. practical observation; limits on judging hidden intent.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يفتتح كتابًا حساسًا يكثر حوله الخلط بين البصيرة الشرعية والخرافة.',
      sizeRationaleEn: 'Major entry guarding a popular topic from superstition and overclaiming.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'definition',
        headingAr: 'تحرير معنى الفراسة: بين صفاء البصيرة وخرافة كشف الغيب',
        headingEn: 'Defining Firasah: Lucid Discernment vs. Claiming Unseen Knowledge',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب الحديث عن الفراسة في موسوعة علمية وإسلامية دقيقة تحريرًا لغويًا ومعرفيًا واضحًا منذ السطر الأول؛ لأن اللفظ شاع في الفضاء المعاصر مقرونًا بوعود تجارية غير مسنودة بقراءة القلوب ومعرفة أسرار الناس من نظرة واحدة أو صورة فوتوغرافية. أما في الأصل اللغوي والمعرفي العربي، فتدور الفراسة حول جودة الملاحظة والقدرة على التفرّس في الظواهر والقرائن الحاضرة للوصول إلى تقدير راجح غير قاطع، فهي ظنّ غالب يقبل الخطأ والصواب ويخضع للتمحيص والمراجعة، وليست علمًا بالغيب ولا حكمًا قضائيًا ملزمًا ولا شهادة تزكية أو إدانة.\n\nوتبرز أهمية هذا التوضيح في حماية القارئ من انزلاقين خطيرين: انزلاق التهويل الذي يمنح الإنسان العادي أو المتحدث الكاريزمي سلطة ادعاء الإحاطة بالنوايا والسرائر؛ وانزلاق الإنكار المطلق الذي يلغي قيمة الخبرة الإنسانية واليقظة العملية في قراءة السياقات والسلوكيات الظاهرة. فالمجتمعات السليمة تحتاج إلى فراسة متواضعة ومقيّدة بالأمانة والعدل: تلاحظ المؤشرات بذكاء، وتتحقق بالسؤال والدليل، وتمتنع عن إيذاء الناس بالظنون المطلقة.',
        bodyEn:
          'Speaking rigorously about firasah in an Islamic and scientific encyclopedia demands immediate conceptual precision, because contemporary media frequently markets the term as miraculous mind-reading from a single glance or photograph. In classical Arabic usage and scholarship, firasah denotes keen observation and reasoned reading of visible cues to form a tentative, fallible estimate—never certain knowledge of the unseen, never a judicial verdict, and never binding testimony certifying or condemning another human soul.\n\nClarifying that boundary guards readers against two opposite hazards: inflated credulity that grants charismatic speakers authority to pronounce on hidden intentions, and cynical dismissal that denies genuine practical wisdom gained through attentive living. Healthy communities cultivate humble, accountable discernment—noticing patterns thoughtfully, checking impressions against facts and calm questions, and refusing to injure reputations with unchecked guesses.',
        citationIds: ['REF-I-001', 'REF-T-010'],
      },
      {
        key: 'quran_sunnah',
        headingAr: 'الفراسة في القرآن الكريم والسنة الصحيحة وضبط مروياتها',
        headingEn: 'Firasah in Quranic Context and Verified Hadith Boundaries',
        epistemicTag: 'T',
        bodyAr:
          'يستدل العلماء عادة على أصل الفطنة والتبصّر بمواضع قرآنية تذكر التوسّم ومعرفة السيما بالبصيرة؛ ومن أبرزها قوله تعالى في سياق آل لوط إن في ذلك لآيات للمتوسمين، أي للمتأملين المعتبرين بعلامات العبرة والاعتبار في تاريخ الأمم. وكذلك الإشارة في سورة البقرة إلى علامات التعفف الظاهرة التي تساعد العاقل على تمييز المحتاج المتعفف دون إلزامه بالسؤال، وقوله تعالى في سياق آخر إنك لتعرفهم في لحن القول حيث تكون طريقة الحديث المتكررة وسياق المواقف قرينة مساعدة لا برهانًا وحدها على حكم شرعي فاصل.\n\nأما في باب السنة النبوية، فمن تمام الأمانة العلمية التمييز الدقيق بين ما ثبت في الصحيحين وبين ما تفرّد به غيرهما وتكلّم فيه النقاد. فالحديث المتداول كثيرًا بلفظ اتقوا فراسة المؤمن فإنه ينظر بنور الله يُروى في جامع الترمذي وغيره وقد ضعّفه جمهور من محققي الحديث في إسناده وإن صحّ عند بعضهم معناه العام في صفاء البصيرة إذا لم يُحمّل فوق طاقته. وبناءً على هذا التحقيق المنهجي لا يُبنى عليه حكم عقدي أو تهمة في أعراض الناس أو ادعاء عصمة ظنية. وأما الثابت قطعًا في الصحيحين فهو قاعدة أن القضاء إنما يُحكم فيه بالظاهر والبينات، وأن السرائر موكولة إلى الله وحده.',
        bodyEn:
          'Classical commentators draw grounded insight from Quranic verses referencing careful reflection upon visible signs—such as urging thoughtful observers to read historical lessons carefully, noticing quiet modesty to recognize dignified need without humiliating the poor, and attending to revealing patterns in speech. Across each context, visible clues guide prudent care and reflection rather than granting license to judge private conscience.\n\nScholarly honesty is equally essential when referencing prophetic reports. The widely quoted saying warning people to heed the discernment of the believer who sees by God’s light appears in al-Tirmidhi and later collections, yet major hadith critics graded its transmission weak even when allowing its gentle ethical meaning regarding moral attentiveness. Consequently, it cannot justify claims of infallibility or accusations against others. What stands unequivocally firm in the most authentic collections is the judicial principle that human beings rule strictly upon visible evidence, leaving hidden hearts solely to God.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-005'],
      },
      {
        key: 'heritage_typology',
        headingAr: 'أقسام الفراسة في التراث الإسلامي عند ابن القيم وغيره',
        headingEn: 'Classical Divisions of Discernment in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'ميّز الإمام ابن قيم الجوزية في مدارج السالكين بين ثلاثة أضرب من الفراسة على سبيل التصنيف التراثي: الفراسة الإيمانية التي تنشأ من صفاء النية وطاعة الله وبعد القلب عن الهوى والحسد، فتقلّ معها غشاوة التحيز؛ والفراسة الرياضية أو التدريبية التي تقترن بضبط النفس وخلو البال من التشتت؛ والفراسة الخِلقية أو الطبيعية التي حاول قدماء الأطباء والفلاسفة ربطها بالملامح والأمزجة الجسدية. ومن أوجب واجبات الأمانة العلمية المعاصرة ألا يُخلط هذا التصنيف التراثي بالعلم التجريبي الحديث؛ فالقسم الثالث الذي اعتمد على قراءة تقاسيم الوجه وهيئة الرأس قد تجاوزه العلم المعاصر تمامًا وثبت عدم صلاحيته للاستدلال على الأخلاق أو الكفاءة أو الصدق.\n\nكما نبّه الإمام الغزالي والمحاسبي إلى خطورة الالتباس بين نور البصيرة الهادئ وبين «الوسوسة أو سوء الظن المقنّع بالخشوع»؛ فالنفس البشرية كثيرًا ما تُلبّس تحيزاتها الشخصية وأحقادها الخفية ثوب الفراسة كي تبرر القطيعة أو التشهير. ومن علامات الصدق في البصيرة أن تزيد صاحبها رحمةً وسترًا وتحفظًا من الحكم على الناس، لا استعلاءً وكشفًا للعيوب.',
        bodyEn:
          'In Madarij al-Salikin, Ibn Qayyim mapped classical discussions of firasah into three strands: faith-rooted clarity associated with humility and freedom from grudge; trained attentiveness born of mental stillness and experience; and ancient physiognomic theories linking bodily features to inner temperament. Contemporary scientific integrity requires keeping that third strand firmly inside history: inferring morality, honesty, or competence from facial geometry has been thoroughly discredited by empirical testing and must never be conflated with modern science.\n\nAl-Ghazali and al-Muhasibi likewise cautioned against confusing calm insight with disguised suspicion or ego-driven hostility. People readily wrap personal prejudice inside pious language to rationalize harsh verdicts. Genuine discernment makes a person humbler, gentler, and slower to condemn—never eager to expose others or claim superiority.',
        citationIds: ['REF-T-008', 'REF-T-005', 'REF-T-001'],
      },
      {
        key: 'science_and_limits',
        headingAr: 'قراءة القرائن السلوكية في ميزان العلم النفسي المعاصر',
        headingEn: 'Evaluating Human Cues Through Contemporary Psychological Science',
        epistemicTag: 'P',
        bodyAr:
          'يُظهر علم النفس الاجتماعي والمعرفي أن البشر يمتلكون قدرات حقيقية لكنها محدودة ومتواضعة على التقاط أنماط السلوك والتغير في النبرة والاتساق مع الزمن، لا سيما داخل البيئات المهنية التي يجمع فيها المراقب بيانات متعددة وموثوقة. غير أن التحليل التلوي الشامل الذي أجرته بيلا ديبولو وزملاؤها حول دلائل الخداع أثبت ضعف الدقة الفعلية للمؤشرات غير اللفظية المفردة في كشف الكذب؛ إذ غالبًا لا تتجاوز دقة التمييز العفوي بين الصادق والكاذب نسبة المصادفة قليلًا. وتذكّرنا أبحاث تفرسكي وكانمان حول التحيزات المعرفية بأن الثقة العالية في الحدس الشخصي لا تعني دقته بالضرورة؛ فالإنسان أشد قابلية للانحياز التأكيدي وأثر الهالة حين يكون مقتنعًا بـ «حدة فراسته».',
        bodyEn:
          'Social and cognitive psychology confirm humans hold modest, real skill in noticing behavioral consistency and tonal shifts over time, especially inside structured contexts offering reliable feedback. Yet Bella DePaulo and colleagues’ exhaustive meta-analysis on cues to deception demonstrates how weak isolated nonverbal cues remain in detecting falsehood—with unaided human accuracy hovering barely above chance. Tversky and Kahneman’s research on cognitive bias adds a sobering corollary: high subjective confidence in personal intuition rarely predicts accuracy, and pride in one’s "insight" sharply amplifies confirmation bias and the halo effect.',
        citationIds: ['REF-P-093', 'REF-P-075'],
      },
      {
        key: 'practice',
        headingAr: 'ضوابط استعمال البصيرة في العلاقات واتخاذ القرار',
        headingEn: 'Ethical Guardrails for Applying Discernment in Daily Life',
        epistemicTag: 'I',
        bodyAr:
          'يمكن توظيف الفطنة والملاحظة بأمانة وفق أربع قواعد بسيطة: أولًا، اجعل الانطباع الأول سؤالًا للتحقق لا حكمًا نهائيًا ضد إنسان. ثانيًا، لا تبنِ قرارات التوظيف أو الزواج أو الشراكة أو الاتهام على نظرة عابرة بل على السيرة المتكررة، والمشورة المستقلة، والاختبار العملي المتدرج، والوفاء بالعهود عبر الزمن. ثالثًا، استر ما لم تدعُ مصلحة حماية مشروعة إلى كشفه. رابعًا، تذكّر دائمًا أن التواضع أمام ما نجهله عن قلوب الناس هو أعلى درجات الذكاء الأخلاقي والعلمي معًا.',
        bodyEn:
          'Practical discernment stays trustworthy under four plain guardrails: treat first impressions as questions worth checking rather than finished verdicts; anchor hiring, partnership, and marriage decisions in sustained track records, independent references, and observed reliability over time rather than sudden hunches; protect privacy unless genuine safety requires disclosure; and honor humility before what remains unseen in human hearts—the highest union of scientific and ethical wisdom.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الادعاء بأن الفراسة قدرة قطعية على قراءة الغيب أو الجزم بالنوايا الباطنة.',
      'بناء أحكام قضائية أو اتهامات عائلية خطيرة على مجرد انطباع شخصي أو حديث مضعَّف.',
      'الخلط بين فراسة الملاحظة العملية وبين نظريات قراءة الشخصية من ملامح الوجه.',
    ],
    misconceptionsEn: [
      'Claiming firasah grants certain knowledge of hidden hearts or unseen facts.',
      'Basing serious accusations or family ruptures on personal hunches or weak narrations.',
      'Confusing attentive behavioral observation with discredited face-reading theories.',
    ],
    faqsAr: [
      {
        q: 'هل يُعَدُّ الاعتماد على الانطباع الأول كافيًا لمعرفة صلاح الشخص للزواج أو الشراكة؟',
        a: 'لا؛ فالمعيار السليم يجمع بين السؤال الأمين، وملاحظة السلوك عبر مواقف متعددة وزمن معقول، ومشورة أهل الخبرة والثقة.',
      },
      {
        q: 'لماذا يخطئ كثيرون ممن يثقون بشدة في فراستهم؟',
        a: 'لأن الثقة الزائدة تعطل المراجعة النقدية، وتفتح الباب للتحيز التأكيدي الذي يلتقط كل ما يؤيد الانطباع الأول ويتجاهل ما يخالفه.',
      },
    ],
    faqsEn: [
      {
        q: 'Is a strong first impression enough to evaluate someone for marriage or partnership?',
        a: 'No. Sound judgment pairs honest inquiry with observed consistency over time and trustworthy independent counsel.',
      },
      {
        q: 'Why do people fiercely confident in their intuition still misjudge others?',
        a: 'Overconfidence disables critical self-checking, letting confirmation bias highlight affirming clues while hiding contradictory evidence.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-075', 'REF-P-093', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-005', 'REF-T-001', 'REF-T-005', 'REF-T-008', 'REF-T-010'],
  },

  'M03.B04.C01.S01.A02': {
    articleId: 'M03.B04.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسّم الحدود الأخلاقية والشرعية للبصيرة الإيمانية ويمنع استغلالها في الوصاية أو الاتهام.',
      importanceEn: 'Draws ethical and doctrinal limits around spiritual insight to prevent misuse or moral elitism.',
      scopeAr: 'حقيقة البصيرة القلبية، شروطها الأخلاقية من تواضع ورحمة، عدم حجيتها ضد البينات، ووقاية المجتمع من الادعاء الروحي.',
      scopeEn: 'Nature of heart clarity, humility and mercy safeguards, non-binding evidentiary status, and protecting communities from spiritual overclaiming.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد يكمل المدخل التأسيسي للفراسة بضوابط المساءلة.',
      sizeRationaleEn: 'Focused subtopic detailing accountability boundaries for claimed spiritual insight.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'صفاء البصيرة الأخلاقية: ثمرة تقوى وتواضع لا وسام استعلاء',
        headingEn: 'Moral Clarity: Fruit of Humility, Never a Badge of Superiority',
        epistemicTag: 'I',
        bodyAr:
          'يتصور البعض البصيرة الإيمانية كأنها عدسة خارقة تخترق الجدران والقلوب وتسمح لصاحبها بإصدار أحكام قاطعة على إخلاص الناس أو نفاقهم أو نواياهم الدفينة. غير أن هذا التصور المبالغ فيه يناقض روح التواضع والعدل في الإسلام ويفتح بابًا واسعًا للغرور والإيذاء. فالمعنى الصحيح للبصيرة الروحية هو ذلك الصفاء المعتدل الذي يثمره صدق التوجه إلى الله وتهذيب القلب من الحسد والغضب والأثرة، فيصبح الإنسان أقدر على رؤية عيوب نفسه أولًا، وأكثر انتباهًا إلى المآلات الأخلاقية لقراراته، وأسرع إلى الرحمة والإنصاف في معاملة الخلق. فكلما قلّت غشاوة الهوى اتضح الواقع بموضوعية أكبر، دون ادعاء اطلاع على ما استأثر الله بعلمه.',
        bodyEn:
          'Some imagine spiritual insight as an X-ray lens piercing private hearts, entitling its holder to pronounce verdicts on sincerity, hypocrisy, or secret motives. That inflated image contradicts core Islamic humility and fairness while opening doors to arrogance and reputational harm. Rightly understood, spiritual clarity describes the grounded lucidity cultivated by honesty, prayer, and freeing the heart from grudge and vanity—making a person quicker to see their own blind spots, calmer before moral consequences, and gentler in fairness toward others. When ego dims, judgment clarifies naturally without claiming access to what belongs to God alone.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'limits_and_evidence',
        headingAr: 'عدم حجية البصيرة الذاتية أمام البينة الشرعية والواقعية',
        headingEn: 'Why Subjective Insight Never Overrides Objective Evidence',
        epistemicTag: 'T',
        bodyAr:
          'أرسى علماء الشريعة والأخلاق قاعدة صلبة لا تقبل الاستثناء: لا يترتب على الفراسة أو الإحساس الباطني أي حكم قضائي أو عقوبة أو إسقاط حق أو تكفير أو اتهام في العرض والمال؛ بل تُطلب البينة الواضحة والشهادة العادلة والإقرار الصريح. وفي القرآن الكريم يذكّرنا النهي عن الظن وإساءة الفهم بمسؤولية اللسان والسمع والبصر. كما بيّن ابن تيمية وابن القيم أن أصحاب التجارب الروحية الصادقة أنفسهم غير معصومين من الخطأ في تفسير الخواطر التي تعرض لهم؛ ولذا وجب عرض كل إحساس باطني على ميزان الكتاب والسنة والعقل السليم والواقع الموضوعي، لا أن يُجعَل الإحساس هو الميزان الحاكم على النصوص والأدلة.',
        bodyEn:
          'Classical Islamic jurists and ethicists established an unbreakable safeguard: no subjective impression or claimed spiritual intuition may ever ground a legal ruling, punishment, revoked right, accusation of dishonesty, or reputational harm. Objective evidence, fair testimony, and accountable process govern public affairs. Both Ibn Taymiyyah and Ibn Qayyim stressed that even sincere devout people remain fallible when interpreting inward impressions; every feeling must therefore be weighed against scripture, sound reason, and verifiable fact—never placing inward feeling above truth and evidence.',
        citationIds: ['REF-Q-001', 'REF-T-017', 'REF-T-008', 'REF-S-001'],
      },
      {
        key: 'psychological_safeguard',
        headingAr: 'التمييز النفسي بين الوضوح الهادئ وبين الشك واليقين المفرط',
        headingEn: 'Distinguishing Calm Clarity from Anxiety, Suspicion, and Bias',
        epistemicTag: 'P',
        bodyAr:
          'تكشف أبحاث علم النفس المعرفي أن المشاعر الدينية أو الروحية الصادقة قد تتشابه أحيانًا في حدتها الجسدية مع انفعالات أخرى كالقلق المفرط أو الارتياب أو التحيز التأكيدي الذي وثّقه تفرسكي وكانمان. وفي بعض الحالات السريرية مثل الوسواس القهري الديني أو الحالات الذهانية، قد يعيش الإنسان إحساسًا جازمًا ومربكًا بأنه «يعرف نوايا الآخرين» أو «يتلقى إشارات خاصة»، وهو ما لا يمتّ إلى البصيرة الروحية السليمة بصلة، بل يستدعي تقييمًا طبيًا ونفسيًا رحيمًا وسريًا. وتُبرز أبحاث الديمومة الأخلاقية والتواضع عند ديفيس وزملائه أن النضج الفكري والروحي يتسم بقابلية الاعتراف بالخطأ والاستماع الهادئ للمراجعة.',
        bodyEn:
          'Cognitive psychology shows that intense inward feelings can feel equally vivid whether rooted in calm reflection, heightened anxiety, or confirmation bias as mapped by Tversky and Kahneman. In clinical conditions such as religious scrupulosity or psychotic states, sudden overwhelming certainty about reading others’ thoughts or receiving hidden signs reflects health distress requiring compassionate medical and psychological care—not spiritual insight. Meanwhile, empirical research on humility by Davis, Worthington, and Hook affirms that genuine intellectual and moral maturity stays open to correction and quiet peer review.',
        citationIds: ['REF-P-075', 'REF-P-063', 'REF-P-001'],
      },
      {
        key: 'practice',
        headingAr: 'مقياس الأمانة قبل مشاركة أي انطباع روحي أو شخصي',
        headingEn: 'An Integrity Checklist Before Sharing Any Inward Impression',
        epistemicTag: 'I',
        bodyAr:
          'إذا خطر لك انطباع قوي عن موقف أو شخص، فاعرضه على أربعة أسئلة حاسمة: هل توجد قرينة عملية مستقلة تؤيده؟ هل يدعوني هذا الانطباع إلى الستر والرحمة والتثبت أم إلى الإثارة والاتهام؟ هل أنا مستعد لقبول خطئي إن تبيّن خلاف ذلك دون دفاع عن النفس؟ وهل هذا الموقف يحتاج أصلًا إلى تدخل مني أم إلى حفظ اللسان؟ كما يُحذَّر القارئ من أي مدّعٍ يستخدم لغة البصيرة والكشف لابتزاز المال أو السيطرة العاطفية أو تفريق الأسر؛ فالمشروع الحق يحترم العقل والحدود والمساءلة.',
        bodyEn:
          'Before acting on or repeating a strong inward impression, run four candid checks: is there independent observable evidence supporting it; does it lead toward mercy, discretion, and verification or toward drama and accusation; am I genuinely willing to admit being wrong without ego defense; and is it even my responsibility to intervene? Readers should also stay firmly guarded against anyone claiming spiritual insight to extract money, demand blind obedience, or fracture families—authentic guidance always honors reason, boundaries, and accountability.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الصدق الروحي عصمة من الخطأ في قراءة الأشخاص والمواقف.',
      'استعمال عبارة «أحسست في قلبي» لإلزام الآخرين بقبول تهمة أو قرار بلا دليل.',
      'تفسير التوقعات الملحة المسببة للخوف على أنها إلهام دائم لا يُناقش.',
    ],
    misconceptionsEn: [
      'Equating sincere devotion with infallibility when reading people or events.',
      'Using "I felt it in my heart" to compel others to accept accusations without proof.',
      'Treating anxious intrusive certainty as unquestionable spiritual guidance.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز أن أرفض خطيبًا أو شريكًا بسبب عدم ارتياح قلبي مع عدم وجود دليل سيئ؟',
        a: 'قرار الاختيار الشخصي لكامل حق الإنسان دون إلزام بتبرير، لكن بشرط ألا يتجاوز ذلك إلى اتهام الشخص أو تشويه سمعته بظن غير مثبت.',
      },
      {
        q: 'كيف نحمي أنفسنا من المدّعين في باب الفراسة الروحية؟',
        a: 'برفض كل من يدّعي علم الغيب أو يطلب طاعة عمياء أو مقابلًا ماليًا مقابل «قراءة الأسرار»، والتمسك بالبينة والمشورة العاقلة.',
      },
    ],
    faqsEn: [
      {
        q: 'May someone decline a marriage or business proposal simply from unease?',
        a: 'Yes—personal consent never requires forcing oneself—provided quiet unease never escalates into accusing or defaming the other person without proof.',
      },
      {
        q: 'How can families protect themselves from self-proclaimed mind-readers?',
        a: 'Reject anyone claiming hidden unseen knowledge, demanding blind obedience, or charging money for secret readings; stay grounded in evidence and wise counsel.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-063', 'REF-P-075', 'REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-T-017'],
  },

  'M03.B04.C01.S01.A06': {
    articleId: 'M03.B04.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفكك المبالغات التجارية حول قراءة لغة الجسد ويوضح قيمتها المحدودة كقرينة سياقية.',
      importanceEn: 'Debunks commercial hype around body-language reading while explaining legitimate contextual utility.',
      scopeAr: 'التواصل غير اللفظي، نتائج تحليل ديبولو لكشف الكذب، الفروق الثقافية والعصبية والصحية، وقواعد القراءة السليمة.',
      scopeEn: 'Nonverbal communication basics, DePaulo meta-analysis on deception, cultural and neurodivergent variation, and ethical reading habits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي واضح يعزز الثقافة العلمية ضد التضليل الإعلامي.',
      sizeRationaleEn: 'Focused subtopic strengthening public science literacy around nonverbal cues.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'لغة الجسد: أداة فهم تقريبية لا جهاز كشف كذب سحري',
        headingEn: 'Body Language: Approximate Contextual Clue, Never a Lie Detector',
        epistemicTag: 'I',
        bodyAr:
          'يتواصل البشر فعلًا عبر قنوات تتجاوز الكلمات المنطوقة: نبرة الصوت وسرعته، ووضعية الجلوس، وتواصل العينين، وتوتر الكتفين، والابتسامة العفوية أو المشدودة. ولا شك أن الانتباه اللطيف لهذه المؤشرات يساعد المعلم والطبيب والأب والصديق على استشعار التعب أو الارتباك أو الحاجة إلى راحة أو مساحة آمنة. غير أن صناعة الدورات التجارية والمحتوى المرئي السريع ضخمّت هذه المهارة المتواضعة حتى روّجتها بوصفها «لغة سرية» تفك شفرة العقول وتكشف الكذاب فورًا من حركة ذراع أو نظرة نحو اليسار. والصواب العلمي أن كل إشارة جسدية مفردة متعددة الاحتمالات ولا تملك ترجمة قاموسية واحدة ثابتة تصلح لجميع البشر في كل الظروف.',
        bodyEn:
          'Human beings genuinely communicate beyond spoken words through vocal tone, pace, posture, gaze, shoulder tension, and relaxed or strained expression. Gentle awareness of those signals helps teachers, clinicians, parents, and friends notice fatigue, discomfort, or the need for a pause. Yet commercial courses and viral clips inflated this modest skill into a secret decoder claiming to read minds or expose liars instantly from crossed arms or eye direction. Scientific consensus is unambiguous: isolated body-language gestures are ambiguous and carry no universal dictionary translation across every person and context.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'research_evidence',
        headingAr: 'ما تقوله التحليلات التلوية عن دلائل الخداع وحدود التواصل غير اللفظي',
        headingEn: 'What Meta-Analyses Reveal About Deception Cues and Nonverbal Limits',
        epistemicTag: 'P',
        bodyAr:
          'يُعد التحليل التلوي الواسع الذي قادته بيلا ديبولو وزملاؤها مرجعًا فاصلًا في هذا الباب؛ إذ راجع الفريق مئة وست عشرة دراسة ومئة وثمانية وخمسين مؤشرًا سلوكيًا محتملًا للخداع، وخلُص إلى أن الغالبية العظمى من المؤشرات الشائعة — مثل تجنب النظر أو التململ أو لمس الوجه أو تكتيف الذراعين — لا تمتلك رابطًا قويًا وموثوقًا بالكذب. وحتى المؤشرات الصغيرة التي ظهرت دلالتها إحصائيًا كانت متواضعة للغاية وتتأثر بسهولة بالتوتر والحياء وقوة القصة. كما تؤكد نظرية افتراض الصدق لتيموثي ليفاين أن الحكم السليم على صدق الناس يتعذر بناؤه على الإشارات الجسدية وحدها بمعزل عن مطابقة الوقائع والأدلة المادية والتناقض المنطقي عبر الزمن.',
        bodyEn:
          'Bella DePaulo and colleagues’ landmark meta-analysis provides the decisive benchmark in this field, synthesizing over a hundred studies across more than a hundred fifty candidate cues to deception. The team found that most celebrated tells—averted gaze, fidgeting, face-touching, or crossed arms—bear weak or negligible ties to lying. Even statistically detectable patterns remained subtle and easily mimicked by ordinary anxiety, shyness, or fatigue. Timothy Levine’s Truth-Default Theory further underlines that reliable assessment of honesty depends on checking verifiable facts and contextual consistency over time rather than policing gestures alone.',
        citationIds: ['REF-P-093', 'REF-P-080', 'REF-P-006'],
      },
      {
        key: 'culture_and_neurodiversity',
        headingAr: 'خطر تجاهل الفروق الثقافية والصحية والتنوع العصبي',
        headingEn: 'Harms of Ignoring Culture, Health, and Neurodiversity',
        epistemicTag: 'P',
        bodyAr:
          'يزداد خطر التفسيرات القسرية للغة الجسد حين تُطبَّق على أشخاص من ثقافات مختلفة أو ذوي حالات صحية أو تنوع عصبي. ففي ثقافات عديدة — ومنها آداب عربية وإسلامية معروفة — يُعد خفض النظر احترامًا وحياءً لا مراوغةً ولا كذبًا. وبالمثل قد يجد بعض ذوي طيف التوحد أو القلق الاجتماعي أو اضطرابات الحركة صعوبة في التواصل البصري المباشر أو يجلسون بوضعية مغلقة طلبًا للراحة الحسية دون أدنى علاقة بالعداء أو الخداع. كما أن تكتيف الذراعين في غرفة باردة أو عند ألم الظهر يظل مجرد استجابة جسدية عادية لا «موقفًا دفاعيًا نفسيًا».',
        bodyEn:
          'Rigid body-language formulas inflict real unfairness across cultures, health conditions, and neurodivergence. In many traditions—including well-known Arab and Islamic norms of modesty—lowering one’s gaze expresses respect rather than evasion. Likewise, autistic individuals, people experiencing social anxiety, or those living with chronic pain may avoid sustained eye contact or fold their arms for sensory comfort with zero connection to hostility or deceit. Sometimes crossed arms simply mean a chilly room.',
        citationIds: ['REF-P-001', 'REF-I-001'],
      },
      {
        key: 'practice',
        headingAr: 'كيف نستخدم الملاحظة غير اللفظية بأدب وإنصاف؟',
        headingEn: 'Using Nonverbal Observation Gently and Fairly',
        epistemicTag: 'I',
        bodyAr:
          'استخدم الإشارات الجسدية وفق ثلاث قواعد مهنية وأخلاقية: أولًا، قارن الشخص «بخط أساسه المعتاد» لا بقالب نظري عام. ثانيًا، انظر إلى مجموع القرائن والسياق الزمني لا إلى لقطة واحدة معزولة. ثالثًا، ترجم ملاحظتك إلى سؤال لطيف لا إلى اتهام: «يبدو عليك التعب اليوم، هل نؤجل الحديث لوقت أنسب؟». وبذلك تتحول ملاحظة لغة الجسد من أداة تجسس متكلفة إلى مهارة رفق وإصغاء حقيقي.',
        bodyEn:
          'Follow three humane guidelines: compare someone only against their own relaxed baseline rather than a textbook caricature; read clusters of cues within full context rather than isolating one blink or posture; and turn observations into gentle check-ins rather than accusations—"You look tired today; should we pause and talk tomorrow?" Used humbly, nonverbal literacy becomes a tool of tenderness rather than suspicion.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تجنب التواصل البصري أو لمس الأنف دليل قاطع على الكذب.',
      'تفسير تكتيف الذراعين دائمًا على أنه رفض أو عدوانية دون مراعاة البرد أو الراحة الجسدية.',
      'الاعتماد على دورات «قراءة العقول من لغة الجسد» في التحقيق الأسري أو التوظيف المهني.',
    ],
    misconceptionsEn: [
      'Assuming averted eye contact or nose-touching proves deception.',
      'Interpreting folded arms universally as hostility regardless of room temperature or comfort.',
      'Relying on "mind-reading body language" shortcuts in family disputes or hiring decisions.',
    ],
    faqsAr: [
      {
        q: 'هل يستفيد المحاور الجيد من لغة الجسد رغم محدوديتها؟',
        a: 'نعم؛ لكن لتحسين تعاطفه وانتباهه لحالة المستمع وضبط حضوره الهادئ، لا لممارسة التحقيق أو اتهام النوايا.',
      },
      {
        q: 'ما المعيار الأدق للتحقق من صدق رواية ما؟',
        a: 'فحص الوقائع الخارجية المستقلة، وتطابق التفاصيل مع الزمن والمستندات، لا ملاحقة حركة العينين أو اليدين.',
      },
    ],
    faqsEn: [
      {
        q: 'Can good communicators still benefit from nonverbal awareness?',
        a: 'Yes—to notice discomfort, adjust pacing, and offer calm presence, never to interrogate or claim proof of hidden motives.',
      },
      {
        q: 'What actually verifies whether a story is accurate?',
        a: 'Independent corroborating facts, records, and logical consistency over time—not policing hand movements or eye direction.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-006', 'REF-P-080', 'REF-P-093'],
  },

  'M03.B04.C02.S01.A01': {
    articleId: 'M03.B04.C02.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يفنّد علميًا وأخلاقيًا ادعاءات قراءة الشخصية من ملامح الوجه أو الأسماء أو التواريخ.',
      importanceEn: 'Scientifically and ethically refutes pseudoscientific claims linking faces, names, or birth dates to character.',
      scopeAr: 'نقد الفراسة الشكلية والأنماط المزيفة، الآثار النفسية والاجتماعية للتصنيف الظالم، الموقف الشرعي والأخلاقي من الكهانة والغيب، وبناء التفكير النقدي.',
      scopeEn: 'Critique of physiognomy and name-divination, social harms of facial profiling, Islamic ethics rejecting fortune-telling, and critical literacy.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي رقابي يحمي القارئ من الاستغلال التجاري والتمييز الظالم.',
      sizeRationaleEn: 'Major critical-literacy entry shielding readers from exploitation and unfair profiling.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'لماذا تنتشر مزاعم قراءة الشخصية من الملامح والأسماء رغم سقوطها العلمي؟',
        headingEn: 'Why Facial and Name Character Claims Persist Despite Failed Evidence',
        epistemicTag: 'I',
        bodyAr:
          'تروج على المنصات الرقمية ومجالس التسلية والدورات الربحية دعوات جذابة تعد القارئ بمعرفة طباع الإنسان وأمانته ومستقبل زواجه وميوله الخفية من شكل الأنف أو الجبين أو زاوية الحاجب أو حروف الاسم أو يوم الميلاد. ويعود سر رواج هذه المزاعم إلى عدة عوامل نفسية متشابكة: الرغبة الإنسانية الطبيعية في تقليل غموض التعامل مع الآخرين بسرعة، وأثر الصياغات الفضفاضة التي تنطبق على معظم البشر فيظن كل شخص أنها تصفه بدقة مدهشة، والانجذاب إلى القصص الدرامية السريعة بدل عناء التعارف المتدرج وجمع البينات. غير أن الجاذبية الإعلامية لا تصنع حقيقة علمية، بل تضاعف الحاجة إلى تفكيك هادئ وأمين لهذه الادعاءات.',
        bodyEn:
          'Across social feeds, entertainment circles, and lucrative workshops, seductive claims promise to uncover a stranger’s honesty, temperament, marriage destiny, or secret flaws from nose shape, eyebrow arch, letter count in a name, or birth date. Their enduring appeal rests on familiar human psychology: craving quick shortcuts around interpersonal uncertainty, vague flattering statements that feel eerily personal to almost everyone, and attraction to dramatic certainty over the slower work of getting to know people honestly. Popularity never converts fiction into fact; it only increases the duty to offer calm, rigorous scrutiny.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scientific_refutation',
        headingAr: 'سقوط علم الفراسة الشكلي والتمييز بين التشابه العرضي والسببية',
        headingEn: 'Scientific Rejection of Physiognomy and Spurious Correlation',
        epistemicTag: 'P',
        bodyAr:
          'من زاوية منهج البحث العلمي كما يوضحه غرافيتر وفورزانو وغودفري-سميث، تفتقر مزاعم قراءة الأخلاق والذكاء والوفاء من تقاسيم الوجه أو حروف الاسم إلى أبسط شروط البرهان التجريبي: فهي غير قابلة للتدقيق المحايد المتكرر، وتفشل عند إخضاعها لتجارب معمّاة تُحجب فيها المعلومات الاجتماعية، وتخلط بين انطباعات ثقافية مسبقة وبين واقع الشخصية. وقد وثّقت تاريخيًا مدرسة علم النفس الحديث التي يستعرضها شولتز كيف استخدمت نظريات القياس الشكلي للجمجمة والملامح في القرون الماضية لتبرير التمييز العرقي والطبقي والظلم القضائي قبل أن يرفضها المجتمع العلمي تمامًا لضعف صدقها وثباتها. وحتى عندما تُبرز بعض المنصات مقاطع منتقاة لحالة «وافقت» فيها القراءة الظن، فإنها تقع في تحيز التأكيد وتوافر المثال الذي حلّله تفرسكي وكانمان مع تجاهل مئات الإخفاقات الصامتة.',
        bodyEn:
          'By foundational standards of empirical methodology reviewed by Gravetter, Forzano, and Godfrey-Smith, reading morality, honesty, or loyalty from facial geometry or name spelling fails basic evidentiary tests: claims lack repeatable blind reliability, collapse once social cues are masked, and recycle cultural stereotypes as biology. Histories of psychology summarized by Schultz also record how discredited skull- and face-measuring movements once lent false scientific cover to racial prejudice, class bias, and judicial injustice before science rejected them outright. Viral clips showing an occasional "lucky hit" merely showcase confirmation bias and vivid recall—as analyzed by Tversky and Kahneman—while quietly erasing countless misses.',
        citationIds: ['REF-P-006', 'REF-P-009', 'REF-P-007', 'REF-P-075'],
      },
      {
        key: 'ethical_islamic_verdict',
        headingAr: 'الموقف الأخلاقي والإسلامي: حماية الكرامة ورفض ادعاء الغيب',
        headingEn: 'Islamic Ethics: Protecting Human Dignity and Rejecting False Divination',
        epistemicTag: 'T',
        bodyAr:
          'يناقض الحكم على أخلاق الناس وأقدارهم من ملامحهم أو أسمائهم أصلين عظيمين في الشريعة الإسلامية: الأول أن مفاتيح الغيب والسرائر محصورة بالله وحده، فلا يملك أحد ربط سيرة إنسان بحروف اسمه أو تاريخ ميلاده أو شكل وجهه، وتنزلق بعض صور هذا الترويج إلى دائرة التنجيم والكهانة المحرَّمة. والثاني صون كرامة الإنسان والمساواة العادلة؛ فالإنسان لم يختر شكل أنفه ولا لون عينيه ولا الاسم الذي وُلِد به، ومحاكمته أخلاقيًا على صفة لم يكتسبها ظلم صريح يناقض قاعدة العدل القرآني بأن المعيار الحقيقي هو العمل الصالح والتقوى والأمانة. ومن جهة أخرى، يوصي الأدب النبوي باختيار الأسماء الحسنة تفاؤلًا وذوقًا رفيعًا دون الزعم بأن حروف الاسم تُنتج قدرًا جبريًا أو تحدّد طباع صاحبه قسرًا.',
        bodyEn:
          'Judging character or destiny from faces, names, or birth dates violates two central pillars of Islamic ethics. First, knowledge of unseen hearts and futures belongs solely to God; tying personal fate to letter counts or star alignments slides into discredited divination and fortune-telling. Second, human dignity and justice prohibit punishing people for traits they never chose—facial structure, ancestry, or a name given at birth—holding Quranic accountability strictly to honest choices, mercy, and character. While Prophetic etiquette encourages choosing pleasant, meaningful names out of good taste and optimism, it never claims letters mechanically dictate personality or destiny.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008'],
      },
      {
        key: 'social_harm',
        headingAr: 'الأضرار النفسية والاجتماعية الواقعية لترويج هذه القوالب',
        headingEn: 'Real-World Harm Caused by Facial and Name Profiling',
        epistemicTag: 'I',
        bodyAr:
          'ليست هذه الادعاءات تسلية بريئة كما يظن البعض؛ فهي تنتج آثارًا مؤلمة وملموسة في المجتمع: شاب يُرفض في مقابلة عمل أو مشروع زواج بسبب شكل حاجبيه أو عينيه، وطفل ينمو بشعور دائم بالخجل لأن أحدهم حكم على وجهه بأنه «قاسٍ أو غير موثوق»، وأسرة تُستنزف ماليًا وعاطفيًا لدى بائعي تحليلات الوجه والأسماء، وتعميق العنصرية الجمالية والوصم في حق المرضى أو ذوي الاختلافات الخِلقية. ومن هنا يشكّل رفض هذه المزاعم جزءًا من الأمانة العلمية والرحمة الاجتماعية.',
        bodyEn:
          'Far from harmless amusement, these labels generate tangible harm: applicants or prospective spouses rejected for eye shape or jawline; children growing ashamed after being told their face looks "untrustworthy" or "cruel"; families drained financially by commercial face- and name-reading consultations; and deeper stigma directed toward people with illnesses or congenital facial differences. Pushing back calmly serves both scientific honesty and social mercy.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'practice',
        headingAr: 'معايير سريعة لكشف التحليلات الزائفة وحماية القرار',
        headingEn: 'Practical Questions to Spot Pseudoscientific Character Tests',
        epistemicTag: 'I',
        bodyAr:
          'عند مواجهة أي نظام أو مدرب يزعم كشف الشخصية من الملامح أو الأسماء، اسأل أربعة أسئلة بسيطة: هل نُشر هذا المنهج في دوريات علمية محكّمة مستقلة مع اختبارات معمّاة قابلة للتكرار؟ هل تنطبق أوصافه العامة على معظم البشر لو أُبدلت الأسماء والصور؟ هل يدفعني للاستعلاء على الناس والحكم عليهم قبل معاشرتهم؟ وهل يطلب مقابلًا ماليًا لقاء حكم قطعي على مستقبلي أو زواجي؟ إجابة «لا» على السؤال الأول و«نعم» على الأسئلة التالية تكفي لترك هذا الادعاء بثقة وهدوء، والعودة إلى المقياس العادل: المعاشرة والأمانة والدليل.',
        bodyEn:
          'Whenever confronted by a method claiming to decode character from faces or names, apply four simple checks: has it passed independent, blind peer-reviewed replication; do its flattering or vague statements fit almost anyone if names are swapped; does it tempt premature judgment before real acquaintance; and does it sell definitive verdicts for cash? A "no" to the first question alongside "yes" to the rest warrants walking away calmly—returning to the only fair measure of character: lived honesty, reliability, and evidence.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن ذكر لفظ «الفراسة» على نظرية قراءة الوجوه يمنحها شرعية دينية أو إثباتًا علميًا.',
      'الزعم بأن حروف الاسم أو يوم الميلاد تحدد حظ الإنسان ومزاجه أو نجاح زواجه.',
      'التعامل مع «تجارب شخصية عابرة» مصحوبة بالانبهار كدليل يكفي لإلغاء المنهج العلمي التجريبي.',
    ],
    misconceptionsEn: [
      'Assuming branding face-reading as "firasah" grants religious legitimacy or scientific validation.',
      'Claiming name letters or birth dates determine temperament, luck, or marital outcomes.',
      'Treating vivid personal anecdotes as sufficient proof overturning controlled empirical science.',
    ],
    faqsAr: [
      {
        q: 'هل استخدام الذكاء الاصطناعي لقراءة الأخلاق من الوجه صحيح علميًا؟',
        a: 'لا؛ فقد حذّر علماء الحاسوب والنفس والأخلاقيات من أن الخوارزميات التي تدّعي قياس الإجرام أو الصدق من صور الوجه تعيد إنتاج التحيزات العنصرية والاجتماعية الموجودة في بياناتها دون أساس علمي صالح.',
      },
      {
        q: 'ما المعيار البديل العادل لتقييم من أتعامل معهم؟',
        a: 'الاختبار العملي المتدرج، والوفاء بالمواعيد والأمانة في التعامل، ومشورة من عاشر الشخص مدة طويلة بإنصاف.',
      },
    ],
    faqsEn: [
      {
        q: 'Are AI tools claiming to judge honesty or criminality from face photos valid?',
        a: 'No. Computer scientists, psychologists, and ethicists warn such models lack valid ground truth and mainly recycle cultural and racial bias embedded in training data.',
      },
      {
        q: 'What fair standard replaces facial or name-based judgment?',
        a: 'Gradual real-world interaction, honesty in ordinary commitments, and fair counsel from people who know the person well over time.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-P-007', 'REF-P-009', 'REF-P-075', 'REF-Q-001', 'REF-S-001', 'REF-T-008'],
  },
};
