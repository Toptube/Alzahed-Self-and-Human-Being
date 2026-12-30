import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B05 (Part A: A01–A05)
 * Moral & Character Education — Example, Dialogue, Values, Conscience, Responsibility.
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

export const REAUTHORED_V40_M04_B05_A: Record<string, FullArticleContent> = {
  'M04.B05.C01.S01.A01': {
    articleId: 'M04.B05.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يؤكد أن السلوك المعاش من الكبار هو أبلغ منهج تربوي يفوق المواعظ اللفظية.',
      importanceEn: 'Confirms that lived adult conduct speaks vastly louder than verbal lectures in moral upbringing.',
      scopeAr: 'مفهوم القدوة الصادقة، الأسوة النبوية والتأصيل الأخلاقي، التعلم الاجتماعي عند باندورا، خطر التناقض، والقدوة الواقعية غير المعصومة.',
      scopeEn: 'Authentic modeling, Prophetic exemplar tradition, Bandura observational learning, harm of hypocrisy, and imperfect honest role models.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'ركيزة محورية في التربية الأخلاقية والوقاية من الازدواجية القيمية.',
      sizeRationaleEn: 'Cornerstone moral-education entry preventing value hypocrisy.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'modeling_power',
        headingAr: 'القدوة أبلغ لغة تربوية لأن الأطفال يتعلمون مما يرون لا مما يُقال',
        headingEn: 'Example as Education Most Persuasive Language',
        epistemicTag: 'I',
        bodyAr:
          'تفوق قوة الفعل المشاهد تأثير مئات المحاضرات الوعظية في تشكيل ضمير الناشئ وشخصيته. فالأب الذي يطلب من ابنه الصدق ثم يأمره أن يرد على الهاتف بأنه غير موجود، أو الأم التي تنهى عن الصراخ بينما تنفجر أمام أي خطأ بسيط، يغرسان درسًا صامتًا متناقضًا يفقد معه القول هيبته وصدقه. وتكمن عظمة التربية بالقدوة في أنها تحول القيم المجردة كالأمانة والرحمة وضبط الغضب إلى مشاهد يومية حية يلمس الطفل أثرها في واقع الحياة فيتشربها بيسر وصدق.',
        bodyEn:
          'Lived actions eclipse hundreds of lectures when shaping a young person conscience. Telling a child to stay honest while asking them to tell a caller you are not home—or preaching calmness while erupting over minor spills—delivers a contradictory silent lesson that drains words of credibility. Leading by example turns abstract ideals like integrity, mercy, and restraint into living daily scenes children witness, respect, and naturally absorb.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'prophetic_exemplar',
        headingAr: 'منهج الأسوة الحسنة والصدق العملي في التراث الإسلامي',
        headingEn: 'The Prophetic Exemplar and Moral Integrity in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'جاء الإسلام ليؤصل مفهوم القدوة العملية في أسمى صورها؛ فالنبي صلى الله عليه وسلم كان خُلُقه القرآن يُرى في بيته وتواضعه وعدله وحلمه قبل خطبه. كما اهتم مسكويه وابن خلدون بتأكيد أن الأخلاق تنتقل بالصحبة والمشاهدة والاقتداء الحي أكثر مما تنتقل بحفظ التعريفات الفلسفية. ومن ثم تُعد سلامة السيرة المنزلية والمهنية للكبار أصدق خدمة تربوية تقدم للأجيال القادمة.',
        bodyEn:
          'Islamic pedagogy crowns lived example as its highest teaching medium: Prophetic character shone first through daily fairness, humility, mercy, and composure at home before words from any pulpit. Thinkers like Miskawayh and Ibn Khaldun stressed likewise that virtue travels primarily through living companionship and observed habit rather than abstract definitions—making honest adult conduct at home and work the truest gift to younger generations.',
        citationIds: ['REF-S-001', 'REF-T-003', 'REF-T-014'],
      },
      {
        key: 'bandura_observational_learning',
        headingAr: 'أسس التعلم بالملاحظة ونمذجة ضبط الانفعال',
        headingEn: 'Observational Learning and Modeling Emotional Regulation',
        epistemicTag: 'P',
        bodyAr:
          'توضح نظرية التعلم الاجتماعي لألبرت باندورا أن الإنسان لا يكتسب السلوك بالخبرة المباشرة وحدها، بل عبر مراقبة النماذج المؤثرة والقريبة منه ثم محاكاتها ولا سيما إذا كانت محبوبة أو ذات سلطة ومكانة. ولا تقتصر المحاكاة على الحركات الظاهرة، بل تشمل أنماط التعامل مع الإحباط والاعتذار واحترام الضعيف واستخدام الأجهزة الرقمية وقراءة الكتب. فإذا شاهد الطفل والديه يعتذران عند الخطأ ويقرآن بانتظام ويتعاملان بلطف مع العامل البسيط، رسخت هذه الأفعال كعادات طبيعية دون إكراه.',
        bodyEn:
          'Albert Bandura social-cognitive theory demonstrates that people acquire habits not solely through direct trial and error but powerfully by watching trusted, respected models and imitating them. Imitation reaches far deeper than surface gestures—capturing how adults handle frustration, apologize, treat service workers, use phones, and read books. Seeing parents admit error humbly and act kindly embeds those habits naturally without coercion.',
        citationIds: ['REF-P-017', 'REF-P-004'],
      },
      {
        key: 'imperfect_honest_modeling',
        headingAr: 'القدوة الواقعية المخلصة بدل وهم الكمال المتكلف',
        headingEn: 'Honest Imperfect Modeling Over Performative Perfection',
        epistemicTag: 'I',
        bodyAr:
          'يشعر كثير من الوالدين بثقل مرهق إذا ظنوا أن القدوة تشترط عصمة مطلقة لا خطأ فيها. والصحيح أن أصدق قدوة هي القدوة الإنسانية الصادقة التي تُري الطفل كيف يجاهد الإنسان نفسه، وكيف يغضب ثم يستغفر ويهدأ، وكيف يخطئ ثم يعترف ويصلح. فإخفاء الأخطاء بالإنكار أو التبرير يصنع جيلًا متصنعًا يخاف الظهور بضعفه، أما الصدق المتواضع فيعلّم الأبناء النمو المستمر طوال العمر.',
        bodyEn:
          'Parents sometimes freeze under the exhausting myth that good modeling demands flawless perfection. In truth, the most trustworthy role model stays visibly human—showing children how to catch frustration, pause, repent, admit fault, and repair honestly. Hiding errors behind excuses raises guarded perfectionists, whereas humble sincerity teaches lifelong growth.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'widening_positive_models',
        headingAr: 'اختيار دوائر القدوة الواسعة في عصر الشاشات والمشاهير',
        headingEn: 'Curating Worthy Role Models in the Age of Influencers',
        epistemicTag: 'I',
        bodyAr:
          'لم تعد القدوات اليوم مقصورة على البيت والمعلم؛ بل ينافسها سيل من المشاهير والمؤثرين الذين يربطون القيمة بالاستهلاك أو الاستعراض. لذا يحتاج الناشئ إلى حوار هادئ يكشف الفارق بين الشهرة السطحية وبين المروءة والصدق والنفع الحقيقي، مع تقريبه من قدوات واقعية صالحة في الرياضة والعلم وخدمة المجتمع والأسرة الكبيرة يرى فيها القيمة مجسدة أمام عينيه.',
        bodyEn:
          'Today family and school share modeling stage with endless digital influencers equating worth with consumption or spectacle. Calm conversations help youngsters separate fleeting fame from real integrity, skill, and service—reinforced by living connections to upright coaches, craftspeople, mentors, and extended relatives embodying character up close.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن كثرة النصائح الكلامية تعوض تناقض سلوك الكبار اليومي.',
      'الاعتقاد بأن اعتراف الوالد بخطئه أو ضعفه يهدم صورته بوصفه قدوة.',
      'إهمال مراقبة القدوات الإعلامية والرقمية التي يتابعها الأبناء يوميًا.',
    ],
    misconceptionsEn: [
      'Assuming more verbal lectures make up for contradictory adult habits.',
      'Fearing that admitting a mistake weakens a parent standing as a role model.',
      'Ignoring the character templates children absorb daily from digital influencers.',
    ],
    faqsAr: [
      { q: 'هل يصلح أن يكون المربي قدوة وهو ما زال يجاهد بعض عاداته؟', a: 'نعم؛ الصدق في المجاهدة والاعتراف بالتدرج في الإصلاح أبلغ أثرًا من ادعاء الكمال الذي ينكشف سريعًا.' },
      { q: 'كيف نوجّه الأطفال نحو قدوات إيجابية دون فرض قسري؟', a: 'بإشراكهم في بيئات وأنشطة فيها معلمون ورفاق خلوقون، وسرد قصص إنسانية مشوقة، ومناقشة تصرفات المشاهير بهدوء.' },
    ],
    faqsEn: [
      { q: 'Can parents still serve as strong role models while working on personal flaws?', a: 'Yes; transparent effort and honest self-correction inspire far deeper respect than brittle perfection.' },
      { q: 'How do families steer youth toward healthier role models without forcing?', a: 'Connect them with upright coaches, clubs, and service spaces, share engaging real biographies, and reflect calmly on influencer choices together.' },
    ],
    refIds: ['REF-I-001', 'REF-P-017', 'REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-P-004'],
  },

  'M04.B05.C01.S01.A02': {
    articleId: 'M04.B05.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي ثقافة الحوار الهادئ بوصفها أداة لبناء العقل الناقد وحفظ جسور الثقة بين الأجيال.',
      importanceEn: 'Establishes respectful dialogue as a pathway to critical thinking and durable trust across generations.',
      scopeAr: 'الفرق بين الحوار والاستجواب، آداب الإنصات الإسلامي، أثر الحوار في النمو اللغوي والأخلاقي، ومعالجة الأسئلة الحساسة بهدوء.',
      scopeEn: 'Dialogue versus interrogation, Islamic listening etiquette, language and moral growth impacts, and handling tough questions calmly.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي تطبيقي يوازن بين حرية السؤال واحترام الثوابت والآداب.',
      sizeRationaleEn: 'Applied subtopic balancing open inquiry with respectful moral grounding.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'dialogue_not_interrogation',
        headingAr: 'الحوار شراكة في الفهم لا محاضرة أحادية ولا استجوابًا ضاغطًا',
        headingEn: 'Dialogue as Shared Discovery Rather Than Interrogation',
        epistemicTag: 'I',
        bodyAr:
          'يتصور بعض المربين أنهم يحاورون أبناءهم حين يفتحون باب الكلام ثم يسارعون إلى مقاطعة الطفل وتصحيحه وإصدار الحكم النهائي قبل أن يكمل جملته. غير أن الحوار التربوي الحقيقي يقوم على إنصات محترم يمنح الصغير مساحة لصياغة فكرته وتوضيح شعوره، ويتقبل التساؤل دون ذعر أو سخرية. وفي هذا الجو الآمن يتعلم الناشئ أن يفكر بصوت مسموع، وأن يختبر حججه، وأن يصغي لوجهة نظر غيره بأدب وموضوعية.',
        bodyEn:
          'Many adults believe they are practicing dialogue simply because they open a conversation—only to interrupt, lecture, and shut down the child point midway. Authentic dialogue instead rests on respectful listening granting room to articulate thoughts and feelings without ridicule or panic. Inside that safe exchange, youngsters learn to think aloud, weigh evidence, and hear opposing perspectives gracefully.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'ethics_of_listening',
        headingAr: 'آداب المناقشة وحسن الاستماع في التراث الأخلاقي الإسلامي',
        headingEn: 'Etiquette of Listening and Inquiry in Islamic Moral Heritage',
        epistemicTag: 'T',
        bodyAr:
          'قدّم القرآن الكريم نماذج راقية للحوار الهادئ حتى مع المخالفين وفي المواقف الشديدة، ودعا إلى المجادلة بالتي هي أحسن وخفض الصوت وحسن الإنصات. كما نبه ابن حزم في الأخلاق والسير إلى أن طلب الحق يقتضي التواضع وترك الجدال العقيم الذي يُراد به الانتصار للذات لا الوصول إلى الصواب. وهذه الثقافة تحمي البيت والمدرسة من تحول الخلاف البسيط إلى معركة إرادات عقيمة.',
        bodyEn:
          'Quranic storytelling models serene, dignified dialogue even amid sharp disagreement, urging graceful persuasion and gentle tone. Classical moralists such as Ibn Hazm likewise cautioned that seeking truth requires humility rather than winning arguments for ego—protecting families and classrooms from turning honest questions into bruising power struggles.',
        citationIds: ['REF-T-004', 'REF-I-001'],
      },
      {
        key: 'cognitive_relational_gains',
        headingAr: 'كيف يغذي الحوار اللغة والاستقلال والأمان العاطفي؟',
        headingEn: 'How Dialogue Builds Language, Autonomy, and Trust',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث فيجوتسكي أن الحوار الاجتماعي يشكّل القناة الرئيسية لتطور التفكير الداخلي وحل المشكلات؛ إذ يتحول السؤال الذي يناقشه الطفل اليوم مع أبيه إلى صوت ضمير وعقل ناقد يرشد قراره غدًا. كما يبيّن منظور روجرز أن الاستماع غير الدفاعي والمتعاطف يخفض التوتر ويشجع الصراحة عند مواجهة الأخطاء أو المآزق الحقيقية.',
        bodyEn:
          'Vygotsky work confirms that social dialogue drives internalized reasoning and judgment: questions debated calmly with a parent today become the thoughtful inner voice guiding decisions tomorrow. Rogers empathetic listening insight adds that non-defensive warmth eases defensiveness and invites honesty when real trouble hits.',
        citationIds: ['REF-P-014', 'REF-P-016'],
      },
      {
        key: 'tough_questions',
        headingAr: 'استقبال الأسئلة المحرجة والفكرية بوقار وصدق',
        headingEn: 'Welcoming Sensitive or Tough Questions With Calm Honesty',
        epistemicTag: 'I',
        bodyAr:
          'لا مفر من أن يواجه الأطفال والمراهقون أسئلة حساسة عن الدين أو الحياة أو العلاقات أو الأخبار المقلقة، وإذا وُوجه السؤال بالزجر أو الصمت المحرج لم يختفِ السؤال بل انتقل للبحث في مصادر الإنترنت غير المأمونة. أما الرد الهادئ الصادق المناسب للسن، مع عبارة جميلة مثل هذا سؤال مهم ويسعدني أن نبحثه بهدوء معًا، فيبقي البيت المرجع الأول والأكثر أمانًا.',
        bodyEn:
          'Young people inevitably encounter sensitive questions about faith, relationships, fairness, or disturbing headlines. Meeting tough curiosity with scolding or stony silence never erases the question—it simply drives inquiry toward unreliable corners of the internet. A serene, truthful, age-fit answer—even inviting shared research—keeps home as the safest anchor.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'daily_dialogue_rituals',
        headingAr: 'عادات بسيطة تفتح قنوات الحديث اليومي',
        headingEn: 'Simple Habits Keeping Daily Conversation Open',
        epistemicTag: 'I',
        bodyAr:
          'تزدهر ثقافة الحوار بالأسئلة المفتوحة الدافئة مثل ما أكثر موقف أدهشك اليوم أو لو كنت مكان زميلك ماذا كنت ستفعل، وبحفظ وقت وجبة واحدة أو مشوار قصير بلا هواتف. فالتواصل اليومي الهادئ في القضايا البسيطة هو الذي يبني رصيد الثقة الضروري حين تطرأ الأزمات الكبرى.',
        bodyEn:
          'Rich family talk grows from open, curious questions—asking what surprised them today or how they would advise a friend—and protecting one meal or car ride free of phones. Small daily conversations build the reserve of trust needed when major crossroads arrive.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن السماح للطفل بالسؤال والمناقشة يضعف احترامه للوالدين أو للدين.',
      'الاعتقاد بأن على المربي تقديم إجابة فورية لكل سؤال حتى لو لم يتحقق منها.',
      'تحويل كل جلسة عائلية إلى تحقيق تفصيلي عن الواجبات والدرجات.',
    ],
    misconceptionsEn: [
      'Fearing that open questions erode respect for parents or faith.',
      'Assuming adults must invent instant answers rather than researching calmly.',
      'Turning every family meal into a tense audit of grades and chores.',
    ],
    faqsAr: [
      { q: 'ماذا لو عبّر المراهق عن رأي لا نتفق معه إطلاقًا؟', a: 'الاستماع أولًا دون مقاطعة، وفهم دافعه أو مخاوفه خلف الرأي، ثم توضيح وجهة نظرنا بهدوء وحجة محترمة مع تثبيت قواعد السلوك الآمن.' },
      { q: 'كيف نتعامل مع طفل قليل الكلام لا يجيب على الأسئلة المباشرة؟', a: 'مشاركته نشاطًا مريحًا كالمشي أو الرسم دون استجواب متلاحق، وتوجيه أسئلة مفتوحة بسيطة وترك فترات صمت مريحة.' },
    ],
    faqsEn: [
      { q: 'What helps when a teen voices an opinion parents strongly disagree with?', a: 'Listen uninterrupted first, grasp the concern beneath it, then share your reasoning calmly and respectfully while holding core safety boundaries.' },
      { q: 'How can parents connect with a quiet child who answers one word?', a: 'Share relaxed side-by-side activities like walking or cooking without rapid-fire quizzing, leaving unhurried room to open up.' },
    ],
    refIds: ['REF-I-001', 'REF-P-014', 'REF-T-004', 'REF-P-016', 'REF-P-065'],
  },

  'M04.B05.C01.S01.A03': {
    articleId: 'M04.B05.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم طريق انتقال القيم من شعارات محفوظة إلى ممارسات داخلية مستقرة تصمد أمام الضغوط.',
      importanceEn: 'Maps how core values move from memorized slogans into living habits holding firm under pressure.',
      scopeAr: 'تعريف القيم، الفارق بين الفضيلة الحقيقية والامتثال الظاهري، تهذيب الأخلاق، التكرار والارتباط بالقدوة والقصة، وأثر القيم المتناقضة.',
      scopeEn: 'Defining values, lived virtue versus surface compliance, classical refinement, repetition via stories and modeling, and value consistency.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يربط التربية الأخلاقية بالاستقرار النفسي طويل المدى.',
      sizeRationaleEn: 'Focused subtopic connecting value grounding with lifelong steadiness.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'values_as_compass',
        headingAr: 'القيم بوصلة داخلية لا قائمة أوامر محفوظة',
        headingEn: 'Values as an Inner Compass Rather Than Memorized Slogans',
        epistemicTag: 'I',
        bodyAr:
          'لا تُغرس القيم بترديد تعريفاتها في الإذاعة المدرسية أو تعليقها على الجدران، بل حين يشعر الناشئ بأن الصدق والرحمة والعدل والأمانة والمروءة معايير حية تحمي كرامته وكرامة من حوله وتنظم اختياراته حتى حين لا يراه أحد. والقيمة التي تُستبطَن بصدق تمنح الإنسان بوصلة مستقرة وسط ضوضاء المغريات وضغط الأقران، فتخفف التذبذب وتعمّق الشعور بالمعنى.',
        bodyEn:
          'Values never take root through slogans taped on walls or recited for grades; they settle when young people experience honesty, mercy, fairness, and trustworthiness as living standards protecting dignity even when nobody watches. Internalized values serve as a steady inner compass amid peer pressure and fleeting noise, grounding identity and purpose.',
        citationIds: ['REF-I-001', 'REF-P-092'],
      },
      {
        key: 'refinement_of_character',
        headingAr: 'تربية الفضيلة بالعادة والاعتدال عند مسكويه والغزالي',
        headingEn: 'Cultivating Virtue Through Habit and Balance in Classical Ethics',
        epistemicTag: 'T',
        bodyAr:
          'أوضح مسكويه في تهذيب الأخلاق والغزالي في إحياء علوم الدين أن الفضيلة ملكة راسخة تتشكل عبر التمرين العملي الرفيق والمتكرر حتى تصبح سجيّة مريحة للنفس. كما ربطا رسوخ القيمة بالوسطية والاعتدال، فلا تُغرس الشجاعة بتهوّر ولا الكرم بتبذير ولا الحياء بانكسار وخوف. ويكفل هذا التوازن الأخلاقي تربية شخصية ناضجة متزنة لا متطرفة ولا مترددة.',
        bodyEn:
          'Miskawayh in Tahdhib al-Akhlaq and Al-Ghazali in Ihya Ulum al-Din explained that virtue settles into second nature through patient, repeated practice until doing good flows with ease. Both anchored ethics in balanced moderation—courage free of recklessness, generosity free of waste, modesty free of humiliation—forging steady, grounded character.',
        citationIds: ['REF-T-003', 'REF-T-005'],
      },
      {
        key: 'psychological_internalization',
        headingAr: 'من الامتثال الخارجي إلى القناعة الداخلية في ضوء علم النفس',
        headingEn: 'Moving from Surface Compliance to Internal Conviction',
        epistemicTag: 'P',
        bodyAr:
          'تشير أبحاث التعلم الاجتماعي عند باندورا ودراسات القيم الإنسانية عند شوارتز إلى أن القيم تُستبطَن عندما تلتقي ثلاثة عناصر: قدوة محبوبة تمارسها بصدق، وبيئة تشرح سبب القيمة وأثرها في مشاعر الناس بدل الاكتفاء بفرضها بالقوة، وتجارب عملية يشعر فيها الطفل ببهجة العطاء والإنصاف. أما القيم المفروضة بالتخويف فكثيرًا ما تُنتج طاعة شكلية مؤقتة سرعان ما تنهار عند أول غياب للرقيب.',
        bodyEn:
          'Social-learning work by Bandura and human-values research by Schwartz indicate that values internalize when three conditions meet: beloved models living them consistently, calm explanation linking principles to real human impact, and direct experiences letting children taste the joy of fairness and kindness. Force-fed rules usually yield brittle surface compliance collapsing the moment supervision ends.',
        citationIds: ['REF-P-017', 'REF-P-092'],
      },
      {
        key: 'stories_and_daily_dilemmas',
        headingAr: 'دور القصص والمواقف اليومية في ترسيخ التمييز القيمي',
        headingEn: 'Stories and Everyday Dilemmas as Value Practice',
        epistemicTag: 'I',
        bodyAr:
          'توفر القصة الهادفة وسيلة لطيفة تتجاوز الوعظ المباشر، فتضع الطفل أمام خيار أخلاقي يتخيله ويتفاعل معه عاطفيًا قبل أن يواجهه في الواقع. كما تتيح مواقف البيت الصغيرة—كتقسيم قطعة الحلوى، ورد الأمانة، وقول الحقيقة عند كسر شيء، ونصرة الزميل الذي يُسخر منه—مختبرًا حيًا لتربية القيم بلغة الواقع لا بالتجريد.',
        bodyEn:
          'Well-chosen stories bypass preachy resistance by placing young hearts inside vivid moral choices safely before real dilemmas strike. Everyday household moments—splitting treats fairly, returning lost items, owning accidents truthfully, defending a teased peer—serve as living laboratories shaping lived character.',
        citationIds: ['REF-I-001', 'REF-P-011'],
      },
      {
        key: 'value_consistency',
        headingAr: 'خطر ازدواجية المعايير وأهمية الاتفاق العائلي الهادئ',
        headingEn: 'Avoiding Double Standards Across Home and Community',
        epistemicTag: 'I',
        bodyAr:
          'تضعف القيم بشدة حين يرى الطفل معيارًا مطبقًا على الضعيف ومستثنى منه القوي، أو حين تختلف مبادئ البيت اختلافًا صارخًا عن ما يُكافأ عليه في المنصات الرقمية. لذا يحتاج الأهل إلى اتفاق هادئ على القيم الكبرى غير القابلة للمساومة كالصدق والرحمة وحفظ الحقوق، مع مرونة لطيفة في التفاصيل الثقافية والشكلية المتغيرة.',
        bodyEn:
          'Nothing undermines values faster than visible double standards excusing the powerful while scrutinizing the weak. Families gain steadiness by aligning calmly around core non-negotiables—truth, mercy, fairness, and respect—while staying warmly flexible over minor changing customs.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تلقين الشعارات والقوانين الأخلاقية يضمن التزام الطفل بها عند الفتنة.',
      'تغيير القاعدة الأخلاقية حسب المزاج أو حسب مكانة الشخص المخطئ.',
      'إهمال أثر الحكاية والسلوك اليومي البسيط والاكتفاء بالتأنيب بعد وقوع الخطأ.',
    ],
    misconceptionsEn: [
      'Assuming reciting moral mottos guarantees honest conduct under temptation.',
      'Bending principles depending on mood or who committed the mistake.',
      'Waiting until errors happen to lecture instead of practicing virtue in small daily moments.',
    ],
    faqsAr: [
      { q: 'ما أهم قيمة يبدأ بها غرس الأخلاق في الطفولة المبكرة؟', a: 'الصدق المقرون بالأمان، والرحمة العملية بالبشر والحيوان، واحترام حدود الآخرين وحقوقهم الصغيرة.' },
      { q: 'كيف نساعد طفلًا يرى سلوكًا معاكسًا للقيم في المدرسة؟', a: 'بالحوار الهادئ حول لماذا نلتزم نحن بالعدل والأمانة وإن خالف البعض، وبإبراز النماذج الإيجابية حوله وتشجيع الصحبة الصالحة.' },
    ],
    faqsEn: [
      { q: 'Which core values land earliest and strongest in young childhood?', a: 'Truthfulness paired with safety, practical mercy toward people and animals, and everyday respect for others rights and feelings.' },
      { q: 'How do parents reinforce values when peers act otherwise?', a: 'Discuss calmly why fairness and honesty remain worth holding even when unpopular, while nurturing friendships and spaces honoring those values.' },
    ],
    refIds: ['REF-I-001', 'REF-P-092', 'REF-T-003', 'REF-T-005', 'REF-P-017', 'REF-P-011'],
  },

  'M04.B05.C01.S01.A04': {
    articleId: 'M04.B05.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الفارق الدقيق بين الضمير الأخلاقي الحي المستنير وبين تأنيب الذات القهري المرضي.',
      importanceEn: 'Distinguishes a living, healthy moral conscience from punitive toxic shame or scrupulosity.',
      scopeAr: 'تعريف الضمير، المحاسبة الهادئة عند المحاسبي، نمو الإدراك الأخلاقي والتعاطف، وتفادي صناعة ضمير معذب وموسوس.',
      scopeEn: 'Defining conscience, measured self-accounting in Al-Muhasibi, empathy-driven moral growth, and preventing harsh scrupulosity.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي شديد الحساسية يقي من الخلط بين التقوى والقسوة المَرَضية على النفس.',
      sizeRationaleEn: 'Nuanced subtopic preventing confusion between moral conscience and self-punishing anxiety.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'conscience_defined',
        headingAr: 'الضمير الحي رادار رحيم للحق لا سوطًا دائمًا لتعذيب الذات',
        headingEn: 'A Living Conscience as a Merciful Compass Rather Than a Whip',
        epistemicTag: 'I',
        bodyAr:
          'الضمير الأخلاقي هو الصوت الداخلي المستنير الذي يميّز بين العدل والظلم وبين الإحسان والأذى، فيبعث طمأنينة صادقة عند استقامة العمل وينبه الإنسان برفق ووضوح عند وقوع التقصير ليصلحه ويعود إلى الصواب. ومن الضروري التمييز الحاسم بين هذا الضمير الصحي المتوازن وبين الضمير القاسي المعذّب أو الوسواس القهري الأخلاقي الذي يملأ صاحبه بالرعب والذنب المفرط حتى على الهفوات البسيطة والأفكار العابرة غير المقصودة.',
        bodyEn:
          'Moral conscience serves as an enlightened inward compass distinguishing fairness from harm—bringing quiet peace through integrity and gentle alertness when repair is needed. A decisive boundary separates healthy conscience from harsh self-punishing shame or moral scrupulosity, which traps people in torment and endless guilt over innocent slips or fleeting involuntary thoughts.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'muhasibi_measured_accounting',
        headingAr: 'مقام المحاسبة المتزنة والرقابة الإيمانية عند المحاسبي',
        headingEn: 'Measured Self-Accounting in Al-Harith al-Muhasibi',
        epistemicTag: 'T',
        bodyAr:
          'أرسى الحارث المحاسبي في الرعاية منهج محاسبة النفس ومراقبة البواعث بوصفهما سبيلًا لليقظة والصدق دون قنوط ولا احتقار للذات. فالمحاسبة الصحيحة في التصور الإسلامي تقف بين طرفين مذمومين: الغفلة المستهترة التي تبرر كل خطأ، والجلد القانط الذي ييأس من رحمة الله ومغفرته. ولذا يُربَّى الطفل على الجمع بين استشعار الرقابة الإلهية وبين سعة الرحمة وباب التوبة المفتوح دائمًا.',
        bodyEn:
          'Al-Harith al-Muhasibi outlined thoughtful self-accounting in Al-Riaya as clear-eyed honesty free of both complacency and despair. Balanced spiritual awareness walks between two harmful poles: careless indifference excusing every wrong, and crushing self-contempt losing sight of divine mercy and open repentance.',
        citationIds: ['REF-T-001', 'REF-I-001'],
      },
      {
        key: 'moral_development_empathy',
        headingAr: 'تدرج الضمير من خوف العقاب إلى التعاطف والعدل',
        headingEn: 'Growth of Conscience from Fear Toward Empathy and Fairness',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث النمو المعرفي والأخلاقي لدى بياجيه ودراسات التعاطف والتعلق أن الضمير في الطفولة المبكرة يبدأ مرتبطًا بالنتائج الظاهرة وموقف الكبار، ثم يرتقي تدريجيًا بالتوازي مع نضج فهم الآخرين إلى مراعاة مشاعر المتضرر ومبدأ الإنصاف الداخلي. ويُعد الأسلوب الإرشادي الذي يشرح أثر الفعل على مشاعر الآخر—مثل انظر كيف أحزن أخاك لأننا أخذنا لعبته دون استئذان—أشد فاعلية بكثير من التهديد الغامض الذي يبقي الضمير خائفًا وسطحيًا.',
        bodyEn:
          'Developmental research drawing on Piaget and attachment studies shows conscience begins anchored in immediate adult reactions before maturing alongside perspective-taking into genuine empathy and fairness. Inductive coaching linking choices to human impact—noticing gently how taking a sibling toy brought sadness—cultivates far deeper conscience than vague threats.',
        citationIds: ['REF-P-013', 'REF-E-001', 'REF-P-004'],
      },
      {
        key: 'scrupulosity_warning',
        headingAr: 'الحذر من تربية الخوف المَرَضي والوسواس الأخلاقي المبكر',
        headingEn: 'Guarding Against Excessive Fear and Early Scrupulosity',
        epistemicTag: 'P',
        bodyAr:
          'تبالغ بعض الأساليب المتشددة في تخويف الطفل الصغير من النار والعقاب والتدقيق المرهق على النيات والخواطر، مما قد يزرع قلقًا أخلاقيًا شديدًا أو بذور وسواس قهري ديني يرهق صاحبه سنوات طويلة. وتشير المرجعيات السريرية مثل الدليل التشخيصي والتصنيف الدولي إلى أن الوسواس القهري ليس علامة تقوى ولا ضعف إيمان، بل حالة نفسية قابلة للعلاج المهني الفعال. ومن ثم ينبغي تغليب لغة الرحمة والوضوح والتبشير على لغة الترويع.',
        bodyEn:
          'Heavy-handed upbringing saturated with terrifying threats and obsessive scrutiny over fleeting thoughts can spark lasting moral anxiety or obsessive-compulsive scrupulosity. Clinical references including DSM-5-TR and ICD-11 clarify that obsessive scrupulosity reflects neither extra piety nor weak faith, but a treatable condition warranting compassionate specialized care. Early formation thrives far better on clarity, mercy, and hope.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'daily_conscience_habits',
        headingAr: 'تطبيقات يومية ترعى ضميرًا حيًا متوازنًا',
        headingEn: 'Daily Practices Nurturing a Steady, Merciful Conscience',
        epistemicTag: 'I',
        bodyAr:
          'ينمو الضمير المتوازن حين نتيح للطفل ممارسة الأمانة في مواقف صغيرة بعيدة عن التجسس، وحين نحتفي باعترافه الصادق بالخطأ قبل معالجته، وحين نفرّق بوضوح بين النية الخاطئة والخطأ غير المقصود. وبهذا يتشكل قلب يقظ يأنس بالحق ويُبادر للإصلاح بسلام.',
        bodyEn:
          'A steady conscience flourishes when children practice everyday honesty free of covert snooping, earn warmth for owning slips truthfully, and hear clear distinctions between accidental mishaps and intentional unkindness—growing hearts awake to truth and quick to mend.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن شدة تأنيب النفس واليأس من المغفرة دليل على رقة القلب وقوة الإيمان.',
      'تخويف الأطفال الصغار بالوعيد الشديد لغرس مراقبة الله في نفوسهم.',
      'اعتبار عدم شعور الطفل بالذنب فورًا عن أي خطأ بسيط قسوة قلب متأصلة.',
    ],
    misconceptionsEn: [
      'Mistaking harsh self-punishment and despair for tender conscience or deep faith.',
      'Using frightening imagery to force mindfulness of God upon young children.',
      'Labeling every slow moral realization in childhood as permanent hard-heartedness.',
    ],
    faqsAr: [
      { q: 'كيف نفرق بين الضمير الصحي وبين الوسواس الأخلاقي؟', a: 'الضمير الصحي يشير لخطأ محدد واضح ويدفع لتصحيح هادئ ثم يطمئن، أما الوسواس فيكرر الشك بلا سبب واقعي ويجعل صاحبه حبيس قلق دائم وإن أصلح الفعل.' },
      { q: 'متى نبدأ بتدريب الطفل على مراعاة مشاعر الآخرين؟', a: 'من السنوات المبكرة عبر تسمية المشاعر بلطف في القصص والمواقف اليومية وربط السلوك بأثره الواقعي في الناس والحيوان.' },
    ],
    faqsEn: [
      { q: 'How does healthy conscience differ from scrupulosity?', a: 'Healthy conscience names one real wrong, moves toward calm repair, and settles at peace; scrupulosity loops endlessly in anxiety over doubts or harmless slips even after repair.' },
      { q: 'When does empathy-based conscience coaching begin?', a: 'Starting in early toddlerhood by gently naming feelings in stories and connecting actions to real effects on family, friends, and animals.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-T-001', 'REF-P-013', 'REF-E-001', 'REF-P-004', 'REF-P-002'],
  },

  'M04.B05.C01.S01.A05': {
    articleId: 'M04.B05.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم خطوات متدرجة لبناء حس المسؤولية الواقعية دون إغراق الطفل بأعباء الكبار.',
      importanceEn: 'Charts graduated steps cultivating real responsibility without imposing adult burdens too early.',
      scopeAr: 'مفهوم المسؤولية النمائية، الأمانة والعدل في الإسلام، بناء المهارات عبر المهام الصغيرة، تجنب الإنقاذ الزائد والتفريط، وميزان المحاسبة اللطيفة.',
      scopeEn: 'Developmental responsibility, trust in Islam, skill-building through small chores, avoiding over-rescuing, and fair follow-through.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي عملي يكمل بناء الاستقلال والثقة بالنفس.',
      sizeRationaleEn: 'Practical subtopic complementing independence and grounded confidence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'responsibility_defined',
        headingAr: 'تنمية المسؤولية تدريب متدرج لا تحميل مفاجئ للأعباء',
        headingEn: 'Cultivating Responsibility Through Gradual Apprenticeship',
        epistemicTag: 'I',
        bodyAr:
          'يتوقع بعض الآباء من المراهق أو الشاب أن يصبح فجأة منظمًا ومنضبطًا وحافظًا للمال والوقت، رغم أنه قضى سنوات طويلة لا يرتب سريره ولا يختار لباسه ولا يحمل مسؤولية خطأ صغير. وتنمو المسؤولية كالعضلة: لا تقوى بالأوامر الكلامية بل بالتدرج المستمر في مهام حقيقية تناسب السن والقدرة، من لمّ الألعاب في الثالثة إلى إدارة حقيبة المدرسة والمصروف الصغير ثم المشاركة في شؤون الأسرة وخدمة المجتمع.',
        bodyEn:
          'Parents sometimes expect a teen to suddenly emerge organized, punctual, and financially wise after years of never tidying a room, planning a morning, or owning minor slips. Responsibility grows like muscle: never through lectures alone, but through steady age-appropriate duties expanding from gathering blocks in toddlerhood to managing backpacks, modest allowances, and shared household care.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'amanah_islamic_ethos',
        headingAr: 'معنى الأمانة وكل راعٍ مسؤول في الهداية الإسلامية',
        headingEn: 'Trustworthiness and Stewardship in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يغرس الإسلام قيمة المسؤولية ضمن مفهوم الأمانة الرحب: أمانة النفس والجسد، وأمانة الوقت والمال، وأمانة العهد والوعد، وأمانة الإتقان في العمل. وفي التوجيه القرآني والأخلاقي عند مسكويه يرتبط تحمل المسؤولية بالشرف والمروءة وخدمة الآخرين، لا بالخوف من التفتيش والعقاب وحده، مع التأكيد على التدرج وعدم تحميل الصغير ما لا تطيقه طاقته.',
        bodyEn:
          'Islamic ethics frames responsibility through the noble concept of trust (amanah): caring for body, time, promises, shared resources, and honest work. Classical reflections by Miskawayh unite responsibility with honor and contribution rather than fear of inspection—always anchored in mercy proportional to age and capacity.',
        citationIds: ['REF-Q-001', 'REF-T-003'],
      },
      {
        key: 'psychology_agency_consequences',
        headingAr: 'أثر العواقب الطبيعية والملكية الشخصية في الكفاءة الذاتية',
        headingEn: 'Natural Consequences and Ownership in Self-Efficacy',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث باندورا أن الإحساس بالمسؤولية يترسخ حين يلمس الإنسان الصلة الواضحة بين اختياراته ونتائجها الواقعية. فإذا كان الوالد يسارع دائمًا إلى تبرير نسيان ابنه للواجب أو دفع قيمة ما أتلفه عمدًا أو حمل حقيبته عوضًا عنه بدافع الشفقة، فإنه يعطل آلية التعلم ويحول الشفقة إلى إضعاف حقيقي. وعلى العكس تعزز العواقب المنطقية الآمنة والهادئة شعور الطفل بالملكية والثقة بالنفس.',
        bodyEn:
          'Bandura research confirms ownership solidifies when children witness real links between choices and outcomes. Constantly excusing forgotten homework, covering careless damage, or hauling heavy backpacks out of misplaced tenderness short-circuits learning. Safe, calm natural and logical consequences instead nurture genuine capability and quiet pride.',
        citationIds: ['REF-P-017', 'REF-P-011'],
      },
      {
        key: 'avoiding_parentification',
        headingAr: 'خطر تحميل الطفل مسؤوليات الكبار قبل أوانه',
        headingEn: 'Avoiding Unfair Adultification of Children',
        epistemicTag: 'I',
        bodyAr:
          'في مقابل التدليل المفرط يظهر خطأ مقابل أشد إيلامًا حين يُحمَّل الطفل مسؤوليات عاطفية أو مادية تفوق عمره، كإلزامه بإصلاح خلافات والديه أو تربية إخوته الصغار كليًا أو القلق اليومي على الديون. فالتربية المتزنة تحفظ للطفل طفولته، وتمنحه مسؤوليات تنمويه خفيفة ومتجددة تفتح له باب الفاعلية لا باب الإنهاك والقلق.',
        bodyEn:
          'Opposite over-rescuing lies an equally harmful trap: placing adult burdens on young shoulders—mediating parents quarrels, parenting younger siblings full-time, or worrying nightly over debt. Wise upbringing protects childhood while offering manageable responsibilities building confidence rather than exhaustion.',
        citationIds: ['REF-I-001', 'REF-P-011'],
      },
      {
        key: 'practical_family_system',
        headingAr: 'ترتيبات يومية تجعل المسؤولية جزءًا ممتعًا من الانتماء للبيت',
        headingEn: 'Simple Routines Making Contribution Part of Belonging',
        epistemicTag: 'I',
        bodyAr:
          'تنجح المسؤولية حين تُقدَّم بوصفها علامة انتماء ومكانة مثل كل فرد في عائلتنا يسهم بدوره لأننا فريق واحد، لا عقوبة ثقيلة على السلوك. وتعين الجداول الواضحة البسيطة والتقدير الهادئ للجهد وقبول الأداء غير المثالي في البداية—كالسرير المرتب بصورة متواضعة—على تثبيت العادة ببهجة واستمرار.',
        bodyEn:
          'Contribution clicks when framed as belonging—everyone in our team pitches in—rather than a grim chore penalty. Crisp visual routines, sincere recognition of effort, and welcoming imperfect early attempts like a slightly crooked blanket lock the habit in warmly.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن إراحة الطفل من جميع المهام المنزلية تمنحه وقتًا أفضل للدراسة والسعادة.',
      'إعادة إنجاز المهمة فورًا بعد الطفل لعدم كمالها مما يشعره بالعجز وعدم الجدوى.',
      'الخلط بين المسؤولية التربوية وبين تحميل الطفل هموم الكبار المادية والزوجية.',
    ],
    misconceptionsEn: [
      'Assuming excusing children from every chore improves academic focus or happiness.',
      'Quietly redoing a child chore right after them, signaling their effort fell short.',
      'Confusing healthy household duties with adult financial or marital worries.',
    ],
    faqsAr: [
      { q: 'ما أنسب وقت لبدء المهام اليومية البسيطة؟', a: 'يمكن البدء بمشاركات لطيفة من العام الثاني والثالث مثل وضع الملابس في السلة وإعادة اللعب إلى الصندوق، ثم تتوسع تدريجيًا كل سنة.' },
      { q: 'هل يُربط كل عمل منزلي أساسي بمكافأة مالية؟', a: 'الأفضل فصل المساهمة اليومية في البيت بوصفها جزءًا من الانتماء الأسري عن المهام الإضافية الاختيارية التي قد تُكافأ أحيانًا.' },
    ],
    faqsEn: [
      { q: 'When can simple daily duties safely start?', a: 'Light cooperative habits begin around ages two or three—putting clothes in a hamper or toys in bins—expanding steadily year by year.' },
      { q: 'Should every core household chore earn cash?', a: 'Usually it works best to separate everyday belonging duties from occasional extra projects that might earn a modest bonus.' },
    ],
    refIds: ['REF-I-001', 'REF-P-017', 'REF-Q-001', 'REF-T-003', 'REF-P-011'],
  },
};
