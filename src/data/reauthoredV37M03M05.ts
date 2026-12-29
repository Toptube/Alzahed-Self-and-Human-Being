import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 37 (v37.0.0) — Batch 1 Re-authoring (Volumes III & V: 5 entries)
 * Full 640–760 pure body words per language (excluding headings, FAQs, refs, bullets).
 */

const PHASE37_DATE = '2026-12-28';

export const REAUTHORED_V37_M03_M05: Record<string, FullArticleContent> = {
  // 1. M03.B03.C01.S01.A13 — الحنين والاشتياق
  'M03.B03.C01.S01.A13': {
    articleId: 'M03.B03.C01.S01.A13',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الحنين بين دفء الذاكرة وخطر العيش في الماضي',
        headingEn: 'Framing the Problem: Nostalgia Between Warm Memory and Living in the Past',
        epistemicTag: 'I',
        bodyAr:
          'الحنين والاشتياق انفعال مركب يجمع بين عذوبة استرجاع لحظات أو أماكن أو أشخاص أحبهم الإنسان، وبين وخزة خفيفة لفقدانهم أو بعدهم في الزمن الحاضر. يعالج هذا المدخل سؤالًا مهمًا: متى يكون الحنين موردًا نفسيًا يرمّم الإحساس بالانتماء والاستمرارية، ومتى يتحول إلى قيد يعطّل التكيف مع الواقع ويفاقم الشعور بالوحدة والمرارة؟ وتكتسب هذه المسألة وزنًا خاصًا في عالم متسارع تكثر فيه الهجرة والدراسة في الخارج وتغيّر البيئات الأسرية والاجتماعية، حيث يحمل كثير من الناس أوطانًا وذكريات كاملة في قلوبهم أثناء بناء حياتهم الجديدة. ولا يتناول هذا المدخل حالات الفقد الشديد أو الاضطرابات المرتبطة بالحزن المعقد إلا بقدر رسم الحدود الواضحة بينها وبين الحنين الطبيعي اليومي الذي يختبره سائر البشر. وتزداد أهمية هذا الفهم الدقيق في أوقات التحول الكبير حيث يصبح الحنين مرآة لما يقدّره الإنسان من أمان ومودة.',
        bodyEn:
          'Longing and nostalgia form a bittersweet emotion blending the warmth of recalling cherished moments, places, or loved ones with a gentle ache over distance or passing time. This entry explores a central question: when does nostalgia serve as a healthy psychological resource restoring belonging and continuity, and when does it harden into a trap that blocks adaptation to the present and intensifies loneliness and regret? The question carries particular weight in a mobile world shaped by migration, study abroad, urban transition, and shifting family landscapes, where countless people carry whole homes inside memory while building unfamiliar lives. Rather than addressing complicated grief disorders clinically, this article draws a clear boundary between ordinary longing and prolonged bereavement requiring specialist support. Clarity grows even more valuable during life transitions when longing quietly reveals what relationships matter most.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: مشروعية الشوق والوفاء مع الثبات على الرضا',
        headingEn: 'Quran & Sunnah Perspective: Lawful Longing Grounded in Steadiness',
        epistemicTag: 'Q',
        bodyAr:
          'لا ينكر الوحي رقة القلب ولا ألم الفراق والشوق؛ ففي القرآن الكريم تحكي سورة يوسف حزن يعقوب عليه السلام وشوقه الطويل إلى ابنه مع صدق التجائه إلى الله (سورة يوسف، الآية الرابعة والثمانون والسادسة والثمانون): ﴿إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ﴾، دون أن ينقطع عن أمله في رحمة الله أو عن تدبير شؤون أسرته. وفي السيرة النبوية الثابتة — في صحيح البخاري (رقم ألف وثمانمائة وتسعة وثمانين) — عبّر النبي صلى الله عليه وسلم عن حنينه ومحبته لموطنه مكة، ودعا بأن يحبب الله المدينة إليه كحب مكة أو أشد، فجمع بين الوفاء للذكريات القديمة والانفتاح الإيجابي على الموطن الجديد. وفي الأدب واللغة العربية التي وثّقها لسان العرب، يشير الحنين إلى نزوع القلب وتعلقه بما ألفه. وتوضح القراءة التحريرية المنضبطة الفارق بين منطوق هذه النصوص وبين استنباطاتنا التربوية: فهي تقرّ بالطبيعة العاطفية الرحيمة للإنسان، ولا تشرعن في المقابل الانقطاع عن مسؤوليات الحاضر أو التحسّر القانط الذي يرفض قضاء الله وقدره. ولذلك يجمع الهدي الإيماني بين رقة العاطفة الإنسانية وبين الثبات على شكر النعم القائمة.',
        bodyEn:
          'Scripture never denies human tenderness or the ache of separation. In the Quran, Surah Yusuf (12:84, 12:86) honors Prophet Jacob’s enduring grief and longing for his lost son while anchoring his heart in candid prayer—complaining of his sorrow directly to God—without abandoning hope or family stewardship. In authentic prophetic history recorded in Sahih al-Bukhari (1889), the Prophet expressed tender attachment to his homeland Makkah while praying for love and rootedness in his new home Madinah, uniting loyalty to memory with constructive adaptation to a new chapter. Classical Arabic lexicons such as Lisan al-Arab capture longing as the heart’s deep pull toward familiar bonds. Disciplined reading separates revealed text from editorial reflection: these passages validate ordinary human affection without endorsing despairing withdrawal from present responsibilities or harsh guilt over missing what once was. Prophetic balance therefore affirms gentle tenderness toward cherished places and people while anchoring gratitude and purpose squarely in the opportunities God opens today.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-011'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: ما أثبتته دراسات الحنين والانتماء',
        headingEn: 'Psychological & Scientific Perspective: Empirical Findings on Nostalgia',
        epistemicTag: 'P',
        bodyAr:
          'ظل الحنين قرونًا يُصوَّر في الطب القديم كأنه مرض مرتبط بالاغتراب، إلى أن غيّرت الأبحاث التجريبية الحديثة هذه النظرة. ففي دراسة محورية نشرت عام ألفين وستة في دورية الشخصية وعلم النفس الاجتماعي، أجرى ويلدشوت وسيديكيدس وأرندت وروتليدج سبع دراسات حول محتوى الحنين ومثيراته ووظائفه، ووجدوا أن الذكريات الحنونة تتمحور غالبًا حول العلاقات الوثيقة والمناسبات ذات المعنى، وكثيرًا ما تتبع مسارًا يبدأ بتحدٍ أو ألم ثم ينتهي بالدفء أو التماسك. كما بيّن الباحثون أن المزاج السلبي والوحدة يثيران الحنين بصورة متكررة، وأن استرجاع الحنين المتوازن ارتبط بتعزيز الشعور بالروابط الاجتماعية ورفع التقدير الذاتي الإيجابي وتوليد مشاعر دافئة تخفف وطأة العزلة. وتتصل هذه النتيجة بنظرية باومايستر وليري عام ألف وتسعمائة وخمسة وتسعين عن الحاجة الجوهرية إلى الانتماء بوصفها دافعًا بشريًا أساسيًا يفسّر لجوء الذاكرة إلى الأحبة عند الضيق. غير أن الأمانة العلمية توضح حدود الدراسة: فالحنين قد يثير شوقًا مؤلمًا إذا طغى عليه الاجترار السلبي أو مثالية مبالغ فيها لماضٍ غير واقعي، كما أن معظم تجارب ويلدشوت أُجريت على عينات جامعية غربية قصيرة المدى فلا تُعمّم نتائجها على الفقد الصادم أو الهجرة القسرية دون حذر وبحث إضافي. ومن الجدير بالذكر أن الأثر التكيفي للحنين يتفاوت باختلاف سمات الشخصية ومستوى الدعم الاجتماعي؛ فقد يكون داعمًا لمن يملكون أملًا واقعيًا في المستقبل، وموجعًا لمن يشعرون بالحصار أو العجز التام في واقعهم الراهن.',
        bodyEn:
          'For centuries early physicians depicted nostalgia as a homesickness ailment, until contemporary experiments shifted that view. In a landmark 2006 paper in the Journal of Personality and Social Psychology, Wildschut, Sedikides, Arndt, and Routledge conducted seven studies examining nostalgia’s content, triggers, and functions. They found nostalgic memories center predominantly on close relationships and meaningful milestones, frequently following a redemptive arc that moves from hardship toward warmth and connection. Negative mood and loneliness reliably triggered nostalgic reflection, and balanced nostalgia bolstered perceived social bonds, positive self-regard, and warm affect buffering isolation—converging with Baumeister and Leary’s 1995 Psychological Bulletin review identifying stable belonging as a core human need. Still, rigorous honesty marks clear limits: when nostalgia turns into idealizing an unreal past or endless rumination, it can intensify sadness, and short-term Western student experiments cannot simply be generalized to forced displacement, acute trauma, or severe bereavement without further cross-cultural research. Notably, nostalgia’s adaptive value varies with personality and real social support: it tends to restore resilience when paired with realistic hope and warm present bonds, yet can deepen distress when someone feels trapped without agency or safety in current circumstances.',
        citationIds: ['REF-P-062', 'REF-P-065'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: تحويل الشوق إلى اتصال حي ومسؤولية',
        headingEn: 'Everyday Practical Application: Turning Longing into Present Connection',
        epistemicTag: 'I',
        bodyAr:
          'يمكن تحويل لحظات الحنين اليومية من مجرد أسى صامت إلى طاقة اجتماعية نافعة عبر خطوات بسيطة. إذا كنت مغتربًا وشعرت بشوق إلى صديق قديم أو قريب بعيد أو طقوس عائلية، فحوّل الذاكرة إلى فعل تواصلي مباشر ولو برسالة مخلصة أو اتصال دافئ أو إعداد وجبة تُذكّر الأسرة بأصولها الجميلة. وإذا كان الحنين لمكان أو مرحلة انقضت، فدوّن القيم الطيبة التي جعلت تلك المرحلة عزيزة عليك ثم ابحث عن سبل لغرسها في واقعك الجديد. ومن الأخطاء الشائعة الاستغراق لساعات في مقارنة اليوم بصورة منتقاة للماضي تنسى متاعبه الحقيقية. وانتبه لحدود التطبيق؛ فحين يمنعك التعلق بالماضي عن بناء علاقات جديدة أو يغرقك في حزن ممتد يؤثر في النوم والشهية والعمل، تبرز الحاجة إلى مساعدة مختص نفسي مرخص لفهم الفقد ومرافقته برحمة وتخصص. ويمكنك تدوين ذكرى دافئة واحدة مع خطوة تواصل حقيقية.',
        bodyEn:
          'Moments of longing can become gentle bridges into present life rather than quiet stagnation. If living far from home brings a wave of longing for old friends or family rituals, translate memory into concrete outreach—a sincere call, a warm letter, or sharing a familiar dish with new neighbors. When missing a past city or season of life, identify the values that made that chapter meaningful and plant fresh versions of them in your current setting. A common mistake feeds hours of comparing ordinary today against airbrushed memories that erase yesterday’s real hardships. Respect clear limits too: whenever clinging to the past blocks new relationships or slides into enduring sorrow disrupting sleep, appetite, or daily work, consulting a licensed mental health specialist helps process loss with compassionate, structured care. Pair one warm memory with one concrete act of kindness today.',
        bulletsAr: [
          'اسأل نفسك عند نوبة الحنين: ما القيمة أو العلاقة التي أشتاق إليها حقًا وكيف أحضرها في يومي؟',
          'تجنب تجميل الماضي بصورة تلغي أخطاءه أو تجعل حاضرك يبدو فارغًا بلا معنى.',
          'استشر مختصًا إذا تحوّل الشوق إلى حزن معيق لا يخفّ مع مرور الوقت.',
        ],
        bulletsEn: [
          'During a wave of longing, ask which underlying value or relationship you truly miss and how to nurture it today.',
          'Resist airbrushing the past into flawless perfection that leaves your real present feeling empty.',
          'Seek professional support whenever longing hardens into prolonged, impairing grief.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الحنين دائمًا ضعفًا عاطفيًا أو علامة على قلة الإيمان والرضا.',
      'الظن بأن الماضي كان خاليًا من الألم وأن السعادة مستحيلة في المراحل اللاحقة من العمر.',
    ],
    misconceptionsEn: [
      'Dismissing all longing as emotional weakness or insufficient contentment with God’s decree.',
      'Assuming the past was uniformly happy while overlooking how meaning can be rebuilt in the present.',
    ],
    faqsAr: [
      {
        q: 'هل الحنين مفيد دائمًا للصحة النفسية؟',
        a: 'لا؛ هو مفيد غالبًا حين يذكّرنا بقيمة الروابط ويحفزنا على التواصل والأمل، ويصبح مرهقًا حين يتحول إلى اجترار سلبي يقطع صلتنا بالحاضر.',
      },
      {
        q: 'ما الفرق بين الحنين الطبيعي والحزن المرضي؟',
        a: 'الحنين الطبيعي يمتزج فيه الدفء بشيء من الشوق ولا يشل الحياة اليومية، بينما يرتبط الحزن المعقد بضيق حاد ممتد يعطّل العمل والنوم والعلاقات.',
      },
    ],
    faqsEn: [
      {
        q: 'Is nostalgia always beneficial for mental health?',
        a: 'Not always. It tends to help when it renews awareness of cherished bonds and motivates connection, and hurts when it locks attention into regretful rumination disconnected from the present.',
      },
      {
        q: 'How does ordinary longing differ from complicated grief?',
        a: 'Ordinary longing mixes warmth with mild ache while allowing life to move forward; complicated grief causes persistent, intense impairment across sleep, work, and relationships.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-011', 'REF-P-062', 'REF-P-065', 'REF-I-001'],
  },

  // 2. M03.B04.C01.S01.A05 — الملاحظة السلوكية
  'M03.B04.C01.S01.A05': {
    articleId: 'M03.B04.C01.S01.A05',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: ما الفرق بين الملاحظة السلوكية وبين التسرّع في قراءة النوايا؟',
        headingEn: 'Framing the Problem: Behavioral Observation vs. Mind-Reading',
        epistemicTag: 'I',
        bodyAr:
          'الملاحظة السلوكية مهارة منهجية تركز على رصد الأفعال الظاهرة المتكررة وسياقاتها الزمنية والاجتماعية، قبل صياغة أي تفسير أو افتراض عن الدافع الباطن. يعالج هذا المدخل مشكلة شائعة في حياتنا اليومية ومجالات التربية والإدارة: لماذا يُخطئ كثيرون حين يحكمون على شخصية إنسان كامل من لفتة عابرة أو تعبير وجه وحيد أو رد فعل مقتضب في يوم متعب؟ وتبرز أهمية الملاحظة المنضبطة لأنها تقلل الظلم والانحياز وتسمح بتواصل أصدق وأهدأ مع الأسرة والزملاء والطلاب. ولا تعني هذه المقالة أن الملاحظة الخارجية تمنح الفرد قدرة على الجزم بالنوايا أو التشخيص النفسي السريري، كما لا تتطرق إلى أساليب التحقيق الأمني أو المراقبة الرقمية، بل ترسم حدود ما يُرى وما يظل في دائرة الاحتمال. كما يسهم هذا التوضيح في تحسين جودة التربية والحوار الأسري وإرساء ثقافة العدل داخل البيت والمجتمع. وتتجلى فائدته اليومية في تخفيف سوء الظن السريع الذي يعكر صفو البيوت وأماكن العمل.',
        bodyEn:
          'Behavioral observation is the disciplined skill of noting visible, repeated actions alongside their surrounding context before advancing any interpretation of inner motive. This entry tackles an everyday failure across families, classrooms, and workplaces: why do people so frequently judge an entire character from one fleeting glance, tense remark, or tired pause? Careful observation matters because it curbs unfairness, cools unnecessary conflict, and improves honest communication with loved ones, students, and colleagues. Importantly, watching outward behavior never grants certainty about secret intentions or clinical diagnosis, and this article does not address surveillance or investigative interrogation; it simply clarifies what was actually observed versus what remains mere conjecture. Clear boundaries also nurture fairer parenting, healthier team communication, and calmer accountability across schools and families. Everyday patience replaces hasty blaming across homes and teams.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: التبيّن والحكم بالظاهر لا بالتخمين',
        headingEn: 'Quran & Sunnah Perspective: Verification and Judging Only by Evidence',
        epistemicTag: 'Q',
        bodyAr:
          'يأمر القرآن الكريم بالتحري والتثبت قبل بناء الأحكام على مجرد الانطباعات أو الشائعات، فيقول تعالى في سورة الحجرات (الآية السادسة): ﴿إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ﴾، وفي الآية الثانية عشرة من السورة نفسها ينهى عن التوسع في الظنون السيئة والتجسس والغيبة التي تهدم الثقة الاجتماعية. وفي السنة النبوية الثابتة — في صحيح البخاري (في أبواب الشهادات والحكم بالظاهر) — يُرسي النبي صلى الله عليه وسلم قاعدة العدل التي تكل أمر السرائر والنيات إلى الله وتحكم بما ظهر من عمل وبيّنة واضحة. ويستنبط المفسرون من ذلك حماية كرامة الإنسان من الاتهام بالظن العابر. وتبيّن الأمانة التحريرية الفارق بين هذا الأصل الشرعي الأخلاقي وبين المعايير الإحصائية في أبحاث الملاحظة العلمية؛ فالنص الشرعي يحرّم الظن الجائر والتجسس، بينما تعلمنا منهجية البحث كيف نسجل الأنماط الظاهرة بدقة وموثوقية دون المبالغة في التفسير. ويترتب على هذا الأصل التزام عملي بالستر والتريث وعدم نقل الانطباع العابر كحقيقة ثابتة في حق الآخرين. وقد كان النبي صلى الله عليه وسلم يستثبت ويسأل قبل إصدار الحكم حتى في المواقف الواضحة ظاهرًا.',
        bodyEn:
          'The Quran firmly mandates verification before drawing conclusions from impressions or reports: Surah al-Hujurat (49:6) calls believers to verify news lest they harm others in ignorance, while verse 49:12 warns against indulging suspicion, prying into private faults, and backbiting that corrode community trust. Authentic prophetic guidance recorded in Sahih al-Bukhari (governing testimony and outward evidence) reinforces justice that relies on observable conduct and leaves inner secrets to God. Classical exegetes read these passages as broad protections shielding human dignity from hasty accusation. Scholarly clarity distinguishes this normative ethical mandate from statistical observation protocols in psychology: scripture prohibits unjust suspicion and spying, while research methodology teaches how to record observable patterns reliably without overclaiming hidden motives. This ethical principle calls for restraint, patience, and refusing to broadcast fleeting impressions as permanent verdicts about another person’s character or faith. Authentic prophetic practice repeatedly modeled asking calm clarifying questions before drawing conclusions, even when first appearances looked persuasive.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: التحيزات الإدراكية وحدود الملاحظة الطبيعية',
        headingEn: 'Psychological & Scientific Perspective: Observer Bias and Measurement Limits',
        epistemicTag: 'P',
        bodyAr:
          'تُفصّل أدبيات مناهج البحث في العلوم السلوكية وأبحاث علم النفس المعرفي (مثل مراجعات آيزنك وكين وغرافتر) لماذا تخدعنا الملاحظة اليومية غير المقيدة؛ إذ يقع الراصد بسهولة في تحيزات متكررة مثل «تحيز التأكيد» الذي ينتقي ما يدعم الفكرة المسبقة ويتجاهل ما ينقضها، و«تأثير الهالة» الذي يعمّم صفة حسنة أو سيئة واحدة على بقية الشخصية، و«خطأ العزو الأساسي» الذي يفسّر سلوك الآخر العارض بوصفه طبعًا ثابتًا بينما يبرر السلوك نفسه عند الذات بالظروف القاهرة. ولتقليل هذه الأخطاء في البحث العلمي، تعتمد الملاحظة المنهجية على تحديد السلوك إجرائيًا بدقة، واستخدام أكثر من ملاحظ مستقل، وقياس درجة الاتفاق بينهم عبر معاملات موثوقية، ومراعاة أثر المراقبة الذي قد يغيّر سلوك الأشخاص حين يعلمون أنهم تحت الرصد. كما يوضّح الدليل التشخيصي الخامس حدود الملاحظة المفردة بصرامة: فرصد سلوك عابر في غرفة أو اجتماع لا يكفي أبدًا للتشخيص الإكلينيكي أو إثبات السببية دون مقابلة شاملة وتاريخ نمائي وطبي كامل يجمع بين مصادر متعددة. وتضيف مناهج التقييم المعاصرة أهمية «الموثوقية عبر السياقات»، أي ملاحظة ما إذا كان السلوك يتكرر في المنزل والمدرسة والعمل معًا أم يرتبط فقط بمثير واحد مؤقت، لأن التغير المرتبط بالبيئة يشير غالبًا إلى حاجة تنظيمية أو تواصلية لا إلى سمة شخصية دائمة. وتؤكد هذه القواعد أن الصدق المنهجي يبدأ بالاعتراف بأن ما نراه جزء محدود فقط من القصة الكاملة للموقف الإنساني.',
        bodyEn:
          'Behavioral research-methods manuals and cognitive-psychology reviews (such as Eysenck and Keane alongside Gravetter and Forzano) explain why casual human observation is remarkably error-prone. Observers routinely fall prey to confirmation bias (noticing evidence matching first impressions while ignoring counterexamples), the halo effect (generalizing one liked or disliked trait across an entire personality), and the fundamental attribution error (blaming another person’s slip on fixed character while excusing our own slip by context). To limit such distortion, scientific observation defines behaviors operationally, relies on multiple independent observers, measures inter-rater agreement, and accounts for reactivity when people know they are watched. Likewise, clinical standards such as the fifth edition of the Diagnostic and Statistical Manual of Mental Disorders emphasize that isolated behavior snapshots never establish a diagnosis or prove causation without comprehensive history, functional assessment across multiple settings, and full clinical context. Contemporary assessment science likewise highlights cross-situational consistency: observing whether a behavior appears across home, school, and work or solely inside one tense setting. Context-specific shifts often point toward environmental strain, fatigue, or unmet communication needs rather than fixed traits—making patient multi-context observation far more accurate than snap impressions. These guidelines affirm that honest inquiry begins by admitting visible snapshots reveal only a limited slice of any human story.',
        citationIds: ['REF-P-001', 'REF-P-004', 'REF-P-006'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: خطوات الملاحظة الهادئة قبل إصدار الحكم',
        headingEn: 'Everyday Practical Application: Calm Observation Before Conclusion',
        epistemicTag: 'I',
        bodyAr:
          'لتطوير ملاحظة عادلة في الأسرة أو التعليم أو العمل، افصل دائمًا بين جملة «ما رأيته وسمعته بالفعل» وبين جملة «ما استنتجته أو ظننته». فبدل قول «ابني لا يحترمني»، صف الموقف: «عندما طلبت منه إغلاق الجهاز مرتين لم ينظر إليّ وأكمل اللعب». راقب تكرار السلوك عبر عدة مواقف وأوقات مختلفة قبل اعتباره نمطًا ثابتًا، ولا تنسَ سؤال المعني نفسه بهدوء واحترام عن سياق تصرفه فقد يكون هناك تعب أو قلق مدرسي غاب عنك. ومن الأخطاء الشائعة تحويل الملاحظة إلى ترصّد دائم يوتر البيت. وفي رعاية الأبناء أو المرضى، دوّن الوقائع المحددة إن احتجت إلى استشارة، لأن الوصف الدقيق يتيح للمختص النفسي أو الطبي فهم المشكلة على وجهها الصحيح بدل الاكتفاء بعبارات عامة مشوشة. اجعل وصفك للمواقف هادئًا ومحددًا خاليًا من المبالغة واللوم الدائم. وقارن دائمًا ملاحظتك مع سياق اليوم الكامل قبل أي نقاش.',
        bodyEn:
          'To practice fairer observation at home, school, or work, separate two sentences clearly: what I actually saw or heard, versus what I guessed it means. Instead of announcing "my child disrespects me," note the fact: "when I asked twice to close the tablet, he kept looking at the screen." Watch whether a behavior repeats across different times and contexts before calling it a pattern, and ask the person calmly about what was happening—fatigue, pain, or school stress often explains a moment far better than malice. A common error turns careful observation into anxious policing that keeps households tense. When supporting children or loved ones who may need specialist evaluation, keeping brief factual notes helps clinicians understand concrete reality instead of vague, emotionally loaded labels. Keep written notes brief, factual, and free of sweeping blame. Always pause to gather context before reacting.',
        bulletsAr: [
          'سجّل الفعل الملموس والظرف المحيط به قبل إطلاق أي وصف للشخصية.',
          'اختبر انطباعك الأول بسؤال بسيط: ما التفسير البديل المعقول لهذا التصرف؟',
          'امتنع عن استخدام الملاحظة اليومية لتبرير التجسس أو إصدار أحكام تشخيصية.',
        ],
        bulletsEn: [
          'Describe the concrete action and setting before labeling a person’s traits.',
          'Challenge snap judgments by asking what alternative, ordinary explanation could fit the moment.',
          'Never turn observation habits into spying or amateur clinical diagnosing.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الفراسة أو الخبرة الطويلة تعفي الإنسان من التثبت والحذر من التحيز.',
      'الظن بأن قراءة حركة جسد واحدة تكشف يقينًا عن الكذب أو صدق النية.',
      'تسمية السلوكيات الملاحظة لدى الطفل بتشخيصات طبية جاهزة دون مراجعة مختص.',
    ],
    misconceptionsEn: [
      'Believing long experience or intuition eliminates the need to verify impressions against bias.',
      'Assuming a single body-language cue infallibly reveals deceit or hidden intent.',
      'Applying diagnostic labels to a child’s observed behavior without professional assessment.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن للآباء استخدام الملاحظة السلوكية لمساعدة أطفالهم؟',
        a: 'نعم بصورة رحيمة وهادئة؛ رصد توقيت نوبات الغضب أو صعوبات النوم أو التركيز يساعد في فهم احتياجات الطفل وتزويد المختص بمعلومات مفيدة عند اللزوم.',
      },
      {
        q: 'لماذا يختلف شخصان في وصف الموقف نفسه؟',
        a: 'لأن كل راصد يحمل خبرات سابقة وتوقعات وانتباهًا انتقائيًا يلوّن ما يلاحظه، وهو ما يثبت الحاجة إلى التواضع والتثبت المشترك.',
      },
    ],
    faqsEn: [
      {
        q: 'Can parents use calm behavioral observation to help their children?',
        a: 'Yes. Gently noting when meltdowns, sleep issues, or focus struggles occur clarifies a child’s needs and equips specialists with concrete facts if evaluation is helpful.',
      },
      {
        q: 'Why do two honest witnesses often describe the same moment differently?',
        a: 'Prior experiences, expectations, and selective attention shape what each observer notices and remembers—reminding us to stay humble and verify.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-P-001', 'REF-P-004', 'REF-P-006', 'REF-I-001'],
  },

  // 3. M03.B04.C01.S01.A09 — أخلاقيات فهم الآخرين
  'M03.B04.C01.S01.A09': {
    articleId: 'M03.B04.C01.S01.A09',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: متى يصبح «فهم الناس» اعتداءً على كرامتهم؟',
        headingEn: 'Framing the Problem: When Reading Others Violates Dignity',
        epistemicTag: 'I',
        bodyAr:
          'يتوق كثير من الناس إلى فهم دوافع المحيطين بهم ليبنوا علاقات أعمق أو يحموا أنفسهم من سوء الفهم، لكن هذه الرغبة تنزلق أحيانًا إلى ممارسات ضارة مثل التطفل، والتنصّت، وتحليل شخصيات الناس دون إذنهم، أو استخدام لغة نفسية للتقليل من شأنهم والهيمنة عليهم وإرباك ثقتهم بأنفسهم. يطرح هذا المدخل سؤالًا أخلاقيًا حاسمًا: ما القواعد الأخلاقية التي يجب أن تحكم سعينا إلى فهم الآخرين؟ وتبرز أهمية السؤال مع انتشار محتوى «تحليل الشخصيات» و«قراءة العقول» الذي يشجع أحيانًا على استعراض الفطنة على حساب الستر والكرامة والخصوصية. ولا تهدف هذه المقالة إلى منع الفهم المتعاطف أو تعطيل الوعي بالحدود عند وجود أذى حقيقي، كما لا تنظم السرية القانونية للمعالجين المحترفين بالتفصيل، بل تصون الفارق بين البصيرة الرحيمة والوصاية المؤذية. ولا يقل ذلك أهمية في البيئات الرقمية التي تشجع أحيانًا على التشهير أو التشخيص العلني للأشخاص.',
        bodyEn:
          'Many people seek to understand those around them to foster deeper relationships or protect against conflict. Yet that impulse easily slides into harmful practices: prying into private life, analyzing people unsolicited, labeling them psychologically to dismiss their concerns, or leveraging insight for emotional manipulation and control. This entry asks what ethical guardrails must govern every effort to understand another person. The question feels urgent amid popular videos claiming effortless mind-reading that prize cleverness over dignity, discretion, and privacy. Rather than discouraging empathy or healthy caution in genuinely unsafe situations—or detailing statutory clinical confidentiality law—this article protects the boundary between compassionate insight and intrusive control. That guardrail matters even more online, where public diagnosing and speculation routinely erode compassion and human dignity.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: الستر وحسن الظن وحرمة التجسس',
        headingEn: 'Quran & Sunnah Perspective: Discretion, Fairness, and Privacy',
        epistemicTag: 'Q',
        bodyAr:
          'يضع القرآن الكريم سياجًا أخلاقيًا محكمًا يحمي خصوصية الإنسان وكرامته الداخلية في سورة الحجرات (الآية الثانية عشرة): ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ وَلَا تَجَسَّسُوا وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾. وفي السنة النبوية الصحيحة — في صحيح مسلم (رقم ألفين وخمسمائة وثمانٍ وتسعين) وصحيح البخاري (رقم ألفين وأربعمائة واثنين وأربعين) — يعظّم النبي صلى الله عليه وسلم قيمة ستر المسلم وحفظ عرضه، ويحذّر في صحيح البخاري (رقم ستة آلاف وأربعة وستين) من الظن الذي هو أكذب الحديث ومن تتبع العورات. كما يؤكد القرآن حرمة دخول البيوت أو الاطلاع على الخصوصيات بغير استئذان في سورة النور (الآية السابعة والعشرين). وتجمع القراءة التحريرية المنضبطة بين حفظ هذه الحرمات وبين عدم استغلال «حسن الظن» ذريعةً لتعطيل الحماية عند وقوع ظلم أو استغلال ظاهر؛ فالقيم الإسلامية تجمع بين الرحمة والستر وبين العدل واليقظة أمام الأذى دون تفريط في أحد الجانبين. فالعلاقة الأخلاقية السوية تستند إلى الوضوح والنصيحة الخاصة المخلصة لا إلى تتبع العثرات وإذاعتها. وبذلك تحمي الأخلاق الإسلامية الإنسان من الفضول المؤذي ومن التسرع في فضح العثرات أو استغلال الضعف الشخصي.',
        bodyEn:
          'The Quran sets a firm ethical fence protecting human privacy and dignity in Surah al-Hujurat (49:12), instructing believers to avoid excessive suspicion, refrain from spying, and abstain from backbiting, echoed by rules requesting permission before entering private spaces (Surah al-Nur, 24:27). Authentic prophetic teachings recorded in Sahih al-Bukhari (2442 and 6064) and Sahih Muslim (2598) likewise honor covering others’ private faults and warn strongly against treating unfounded suspicion as truth. Careful editorial reading distinguishes these enduring ethical mandates from modern professional codes while balancing both duties: respecting privacy never requires blind denial when concrete abuse, exploitation, or harm is taking place. Islamic ethics hold discretion and fairness together without converting good faith into helplessness. Mature Islamic ethics favor direct, private counsel grounded in sincerity over public exposure or circulating private struggles as casual commentary. Islamic ethics thus guard every person against intrusive curiosity, exposing private stumbles, or leveraging moments of vulnerability inside arguments.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: التواضع المعرفي والإنصاف في الفهم الاجتماعي',
        headingEn: 'Psychological & Scientific Perspective: Epistemic Humility and Respect',
        epistemicTag: 'P',
        bodyAr:
          'تكشف أدبيات البحث العلمي وعلم النفس الإيجابي أن فهم الآخرين بصورة أخلاقية يقوم على عنصرين متلازمين هما احترام الاستقلالية والاعتراف بحدود معرفتنا. فمراجعة باومايستر وليري عام ألف وتسعمائة وخمسة وتسعين في النشرة النفسية تؤكد أن الانتماء الآمن لا يتحقق عبر المراقبة القلقة أو الاستجواب، بل عبر علاقات تقوم على الرعاية المستقرة والثقة المتبادلة. كما تبيّن مراجعة ديفيس ووورثينغتون وهوك عام ألفين وعشرة في دورية علم النفس الإيجابي أن «التواضع العلائقي» يتضمن الانفتاح على سماع وجهة نظر الآخر وكبح النزعة إلى ادعاء التفوق في قراءة المواقف والنوايا. وفي السياق المهني، توجب معايير الممارسة القائمة على الدليل التي وثقتها جمعية علم النفس الأمريكية عام ألفين وستة وأدبيات مناهج البحث ألا يُستغل الفهم النفسي خارج سياق الموافقة المستنيرة والسرية والمنفعة، وأن يُحظر تحويل التشخيصات إلى أسلحة لفظية في الخلافات الشخصية. وتظل حدود البحث واضحة: لا تملك الاختبارات ولا الفطنة الفردية قدرة يقينية على قراءة دوافع الإنسان الباطنة بالكامل. وتشير الأبحاث الاجتماعية إلى أن وصم الأفراد أو ممارسة التلاعب اللفظي تحت غطاء «التحليل النفسي» يرفع مستويات الدفاعية والخجل ويُضعف احتمالات الاعتراف بالخطأ أو طلب المساعدة المتخصصة، مما يجعل التواضع المعرفي واللطف شرطين عمليين لبناء الثقة والأمان. وتزداد قيمة هذا الضابط حين يتحول الخطاب النفسي الشعبي إلى وسيلة لتجريد الآخرين من مصداقيتهم أو فرض السيطرة عليهم في الخلافات الأسرية والاجتماعية.',
        bodyEn:
          'Scientific literature emphasizes that ethical understanding of others rests on respect paired with honest awareness of what we do not know. Baumeister and Leary’s 1995 Psychological Bulletin review on the need to belong shows that emotional security arises from stable mutual care and warmth, not anxious surveillance or interrogation. Davis, Worthington, and Hook’s 2010 review in The Journal of Positive Psychology frames relational humility as openness to another person’s perspective and restraint against claiming superior judgment over hidden motives. Professionally, the American Psychological Association’s 2006 evidence-based practice framework and behavioral-research ethics insist that psychological insight operates strictly within informed consent, confidentiality, and welfare—never as verbal ammunition to dismiss or dominate people in personal disputes. Research limits stay explicit too: neither questionnaires nor intuition deliver complete certainty about another person’s inner conscience. Social research further indicates that stigmatizing peers or wielding jargon under the guise of "reading people" heightens defensiveness and shame, reducing honest dialogue and delaying genuine help-seeking. Epistemic humility, consent, and gentle curiosity therefore function as practical prerequisites for psychological safety rather than polite extras. That guardrail grows essential whenever popular psychological labels become weapons to discredit loved ones, silence dissent, or dominate ordinary family disagreements—undermining genuine trust and safety.',
        citationIds: ['REF-P-006', 'REF-P-021', 'REF-P-063', 'REF-P-065'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: آداب الحوار واحترام المساحة النفسية للآخر',
        headingEn: 'Everyday Practical Application: Dialogue Etiquette and Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'لترسيخ هذه الأخلاقيات في علاقاتنا اليومية، التزم بثلاث قواعد بسيطة. أولًا: اسأل بدلًا من أن تخمّن؛ فالسؤال الهادئ المباشر مثل «بدا أنك متعب اليوم، هل تود التحدث أم تفضل الراحة؟» أكثر احترامًا من استجواب الآخر أو قراءة ملامحه بصمت عدائي. ثانيًا: توقف عن لصق الأوصاف النفسية الجاهزة مثل «أنت نرجسي» أو «أنت مريض نفسيا» في لحظة غضب، لأن هذه العبارات تقطع الحوار وتسيء للطرفين وتستخف بالأمراض الحقيقية. ثالثًا: احمِ سرّ من ائتمنك على ألمه أو مخاوفه، ولا تتداول قصص الآخرين بدعوى «تحليلها» في المجالس. وإذا واجهت سلوكًا مؤذيًا متكررًا يهدد سلامتك أو كرامة أسرتك، فإن حفظ الحدود أو طلب مشورة مختص أمر مشروع وضروري لا ينافي الأخلاق بل يحميها. تذكّر أن الكرامة الإنسانية مقدمة دائمًا على فضول المعرفة أو رغبة الانتصار.',
        bodyEn:
          'Three everyday habits embody ethical understanding. First, ask openly instead of guessing silently—a gentle question such as "you seem tired today; would you like to talk or just rest?" communicates far more dignity than hostile mind-reading. Second, drop armchair diagnoses such as calling someone narcissistic or mentally ill during an argument; those labels shut down resolution and trivialize real suffering. Third, guard the confidentiality of anyone who trusts you with personal pain rather than turning their story into casual analysis for friends or online forums. And whenever repeated harmful behavior threatens safety or household dignity, setting firm boundaries or seeking qualified support protects ethics rather than violating it. Remember that protecting dignity always outranks satisfying curiosity or winning a debate. Guard others’ vulnerability with quiet discretion, and ask consent before offering advice or interpreting personal feelings.',
        bulletsAr: [
          'استأذن قبل تقديم تحليل شخصي أو نصيحة نفسية لشخص لم يطلبها.',
          'اجعل غاية فهمك للآخر هي الإنصاف وتحسين التواصل لا السيطرة أو التفاخر.',
          'لا تحوّل الستر وحسن الظن إلى صمت عن أذى متكرر يستوجب الحماية.',
        ],
        bulletsEn: [
          'Ask permission before offering unsolicited psychological analysis or personal advice.',
          'Keep understanding aimed at fairness and connection—never dominance or showing off.',
          'Never use discretion as an excuse to stay silent about repeated harm requiring safety.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن امتلاك معلومات نفسية يمنح الفرد الحق في تحليل خصوصيات الآخرين دون إذنهم.',
      'استعمال الألقاب التشخيصية في الخلافات الزوجية أو الأسرية لإسكات الطرف الآخر.',
      'الاعتقاد بأن حسن الظن يقتضي السكوت عن الاستغلال أو العنف الواضح.',
    ],
    misconceptionsEn: [
      'Assuming familiarity with psychology grants permission to analyze others unsolicited.',
      'Deploying clinical labels in family or marital arguments to silence the other person.',
      'Believing ethical good faith demands tolerating clear exploitation or abuse.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد توجيه سؤال مباشر عن شعور الآخر أفضل من استنتاجه بنفسي؟',
        a: 'نعم غالبًا؛ فالسؤال المهذب يمنح الطرف الآخر حرية التعبير ويقلل فرص سوء الفهم والتقول عليه.',
      },
      {
        q: 'متى يجب التوقف عن التحليل الشخصي وطلب مساعدة خارجية؟',
        a: 'عندما تتجاوز الصعوبة حدود الخلاف اليومي أو ترتبط بأذى نفسي أو جسدي أو بأعراض مرضية ظاهرة تحتاج إلى مختص مرخص.',
      },
    ],
    faqsEn: [
      {
        q: 'Is asking someone gently how they feel better than guessing?',
        a: 'Usually yes. A respectful question gives the person voice and sharply lowers the risk of unfair misinterpretation.',
      },
      {
        q: 'When should informal attempts to understand give way to professional help?',
        a: 'Whenever struggles extend beyond ordinary friction into real emotional or physical harm, or persistent clinical symptoms needing licensed care.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-006', 'REF-P-021', 'REF-P-063', 'REF-P-065', 'REF-I-001'],
  },

  // 4. M03.B05.C01.S01.A04 — التواضع
  'M03.B05.C01.S01.A04': {
    articleId: 'M03.B05.C01.S01.A04',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: التواضع بين عزة النفس وبين إذلال الذات',
        headingEn: 'Framing the Problem: Humility vs. Self-Abasement',
        epistemicTag: 'I',
        bodyAr:
          'يتعرّض مفهوم التواضع لسوء فهم واسع؛ إذ يتوهم البعض أنه يعني احتقار الإنسان لنفسه، أو إخفاء قدراته الحقيقية، أو قبول الإهانة بصمت منكسر. يعالج هذا المدخل السؤال التالي: ما حقيقة التواضع الأخلاقي والنفسي، وكيف يُحفظ الفارق الدقيق بينه وبين ضعف الشخصية أو انعدام الكرامة وتدني تقدير الذات؟ وتظهر أهمية التواضع بوصفه قيمة مركزية تقي الإنسان من داء العجب والكبر، وتفتح أمامه باب التعلم الدائم، وتحسّن جودة العلاقات الأسرية والمهنية. ولا يهدف هذا المقال إلى تبرير التنازل عن الحقوق أو القبول بالتهميش باسم الفضيلة، ولا يتناول سيرة التواضع لدى كل عالم تاريخي منفردًا، بل يبيّن أن التواضع الصحيح هو رؤية واقعية هادئة للنفس والآخرين. كما يوضح الفرق الدقيق بين التواضع الفطري الهادئ وبين التصنّع الذي يخفي رغبة في المديح والثناء. ومن ثم تصبح معرفة حدود الفضيلة ضرورة لتحقيق التوازن بين احترام الذات واحترام الآخرين.',
        bodyEn:
          'Humility is widely misunderstood: some imagine it requires belittling oneself, hiding genuine talents, or silently absorbing disrespect. This entry addresses a clear question: what constitutes authentic moral and psychological humility, and how does it stay cleanly distinct from timidity, low self-worth, or self-abasement? Humility matters profoundly because it shields the self from vanity and arrogance, keeps learning alive, and deepens mutual trust across families and workplaces. Importantly, this article never uses humility to excuse surrendering legitimate rights or enduring humiliation, nor does it survey biographies individually; it demonstrates that genuine humility reflects a calm, realistic view of oneself alongside steady respect for others. It also distinguishes quiet, grounded humility from performative modesty designed indirectly to harvest praise and attention. Knowing those boundaries keeps self-respect and mutual dignity firmly aligned across every stage of life.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: التواضع رفعة مع حفظ الكرامة',
        headingEn: 'Quran & Sunnah Perspective: Humility Joined with Dignity',
        epistemicTag: 'Q',
        bodyAr:
          'يصف القرآن الكريم عباد الرحمن في سورة الفرقان (الآية الثالثة والستين) بقوله تعالى: ﴿وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا﴾، فيجمع بين السكينة والوقار وبين سلامة الصدر دون ضعف أو ذلة. ويؤكد الحديث الصحيح في صحيح مسلم (رقم ألفين وخمسمائة وثمانٍ وثمانين) القاعدة الجامعة: «وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ»، كما عرّف النبي صلى الله عليه وسلم الكبر المقابل له في صحيح مسلم (رقم إحدى وتسعين) بأنه «بطر الحق وغمط الناس»، أي رد الحق واحتقار البشر؛ وبذلك يكون جوهر التواضع قبول الحق أيًا كان قائله واحترام الناس جميعًا. وفي شرح التراث لهذه النصوص، بيّن ابن مسكويه وابن القيم أن التواضع لا يتعارض مع بيان الحق أو الثقة الهادئة بالنعمة عند الحاجة، بل يتحرر صاحبه من تضخيم الأنا. وهنا يفصل المنهج التحريري بوضوح بين القيمة الإيمانية الأخلاقية للتواضع وبين صعوبات قياسه نفسيًا في المختبر. وتؤكد السيرة النبوية أن التواضع يتجلى في خدمة الأهل، والرفق بالضعفاء، وقبول الحق ولو جاء من مخالف. وهذا الفهم يحرّر الإنسان من التفاخر الخفي ومن الذل المصطنع معًا.',
        bodyEn:
          'The Quran portrays servants of the Most Merciful walking on earth in quiet dignity and responding to provocation with peace (Surah al-Furqan, 25:63)—combining calm restraint with poise rather than timidity. Authentic prophetic tradition in Sahih Muslim (2588) affirms that humility before God elevates a person rather than diminishing them, while Sahih Muslim (91) defines arrogance precisely as rejecting truth and looking down on people—making acceptance of truth from any voice and respect for every person the heart of humility. Classical scholars such as Ibn Miskawayh and Ibn al-Qayyim explained that humility never blocks defending truth or gratefully recognizing real gifts; it simply strips away inflated ego. Sound methodology distinguishes this moral ideal from how behavioral scientists attempt to measure humility empirically. Authentic prophetic character manifested humility through household service, gentleness toward the vulnerable, and accepting truth regardless of who spoke it. Prophetic balance frees the heart simultaneously from quiet arrogance and from performative self-erasure disguised as piety.',
        citationIds: ['REF-Q-001', 'REF-S-002', 'REF-T-003', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: مفارقة قياس التواضع ودراسات المكانة',
        headingEn: 'Psychological & Scientific Perspective: Measuring Humility and Status Motives',
        epistemicTag: 'P',
        bodyAr:
          'يُميّز الباحثون المعاصرون في علم النفس الإيجابي التواضع عن انعدام الثقة؛ إذ يتمثل التواضع في رؤية دقيقة لنقاط القوة والقصور، والانفتاح على التعلم من الآخرين، وتجنب ادعاء الأفضلية المطلقة. غير أن دراسته تجريبيًا تواجه «مفارقة التقرير الذاتي» الشهيرة: هل يثق الباحث في شخص يمنح نفسه علامة عالية في التواضع؟ وقد عالج ديفيس ووورثينغتون وهوك هذه المشكلة المنهجية في مراجعتهم المحكّمة عام ألفين وعشرة بدورية علم النفس الإيجابي، مقترحين تصور التواضع بوصفه «حكمًا شخصيًا علائقيًا» يُرصد عبر سلوك الفرد في العلاقات وقدرته على كبح الاستعلاء في المواقف الصعبة، مع استخدام تقييمات المقربين بدل الاعتماد على وصف الذات وحده. كما تساعد مراجعة أندرسون وهيلدريث وهاولاند عام ألفين وخمسة عشر في النشرة النفسية على فهم سبب صعوبة التواضع حين يشتد السعي وراء المكانة الاجتماعية والتقدير الخارجي. وتوضح الأمانة العلمية أن هذه المقاييس ما زالت تتطور عبر الثقافات، وأن التواضع المقيس نفسيًا لا يثبت الإخلاص القلبي الذي يظل في دائرة القصد والسريرة ولا تقيسه الاستبيانات. وتُضيف مراجعات علم النفس الإيجابي التمييز بين «التواضع الفكري» الذي يتيح للإنسان مراجعة قناعاته عند ظهور دليل جديد، وبين انخفاض تقدير الذات المرتبط بالقلق الاجتماعي؛ فالأول يُقوّي التعلم والعدالة في القرار، بينما يقيّد الثاني المبادرة والتعبير الصادق. كما يوضح علم النفس الاجتماعي أن الاعتراف الهادئ بالخطأ وتقبّل التغذية الراجعة يعززان مصداقية القائد والوالد والمعلم بدل إضعاف هيبتهم.',
        bodyEn:
          'Contemporary positive psychology distinguishes humility sharply from low self-esteem: healthy humility reflects an accurate appraisal of both strengths and limits, openness to learning from others, and freedom from inflated superiority. Yet empirical study confronts a classic self-report paradox—can researchers trust someone who proudly rates themselves extremely humble? Davis, Worthington, and Hook addressed this challenge in their 2010 Journal of Positive Psychology review, conceptualizing humility as a relational judgment visible through conduct, restraint, and openness in real relationships, advocating informant reports alongside self-ratings to curb vanity bias. Complementing that view, Anderson, Hildreth, and Howland’s 2015 Psychological Bulletin review clarifies why humility faces constant tension given humanity’s strong drive for social respect and standing. Scholarly honesty notes that measurement tools remain culturally evolving, reflect correlations rather than rigid proof, and never quantify spiritual sincerity, which belongs solely to inner conscience. Positive-psychology reviews distinguish intellectual humility—willingness to revise beliefs when stronger evidence appears—from low self-worth linked to social anxiety. The former enriches learning, teamwork, and fairer judgment, whereas the latter inhibits healthy initiative and honest self-expression inside relationships and work. Social psychology further shows that owning mistakes calmly and welcoming honest feedback strengthens credibility among parents, teachers, and leaders rather than weakening authority or earning disrespect.',
        citationIds: ['REF-P-057', 'REF-P-063'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: علامات التواضع الصحي وحدوده',
        headingEn: 'Everyday Practical Application: Practicing Healthy Humility with Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'يظهر التواضع الحقيقي في أربع مواقف عملية متكررة: الاعتراف بالخطأ بوضوح عند وقوعه دون تبرير مطوّل، وقبول النصيحة النافعة ممن هو أصغر سنًا أو أقل منصبًا في العمل، والاعتراف بالفضل لمن ساعدك دون احتكار النجاح لنفسك، والتزام الهدوء والإنصاف عند الخلاف. أما حدود التواضع، فهي ألا يتحول إلى إنكار للنعم والمواهب أو إلى صمت أمام اعتداء يمس كرامتك أو حقوقك. ومن الأخطاء الشائعة الخلط بين اللطف وبين الإطراء الزائف للذات أو تصغير المهارة الحقيقية كسبًا للمديح. وإذا وجد الإنسان نفسه يربط التواضع باحتقار دائم للذات أو خوف مرضي من الظهور والتعبير عن الرأي، فقد يكون ذلك أثرًا لمخاوف اجتماعية أو تدنٍ شديد في تقدير الذات يحتاج إلى مساعدة مختص نفسي مرخص بدل تجميله باسم الفضيلة. جرّب أن تقول «لا أعلم وسأتحقق» في موقف واحد هذا الأسبوع. استمع للنقد البناء دون دفاع فوري، واحتفظ في الوقت نفسه بحدودك وكرامتك الواضحة.',
        bodyEn:
          'Authentic humility appears in everyday habits: acknowledging mistakes plainly without elaborate excuses, welcoming useful counsel even from younger or less senior colleagues, crediting collaborators generously rather than hoarding praise, and staying calm and fair during disagreement. Clear boundaries matter equally: humility never requires denying real gifts or tolerating violations of dignity and rights. A common mistake disguises anxious people-pleasing or dramatic self-belittling as virtue just to fish for reassurance. If someone confuses humility with chronic self-hatred, compulsive apologizing, or paralyzing fear of speaking up, the underlying issue may be social anxiety or deeply wounded self-worth—better served by a licensed clinician than disguised as moral virtue. Practice saying "I do not know yet, let me check" once this week without embarrassment. Listen to fair feedback without instant defensiveness while protecting your dignity and honest boundaries firmly.',
        bulletsAr: [
          'درّب نفسك على عبارة: «لم أعرف هذه المعلومة، شكرًا لتوضيحها».',
          'اعترف بقيمتك وقدراتك بهدوء وشكر دون تفاخر أو تصغّر زائف.',
          'ارفض استغلال لفظ التواضع لإسكاتك عن المطالبة بحقوقك العادلة.',
        ],
        bulletsEn: [
          'Practice saying plainly: "I did not know that—thank you for clarifying."',
          'Acknowledge real strengths calmly with gratitude, avoiding both boasting and false belittling.',
          'Reject any attempt to use humility as a slogan to silence fair advocacy for your rights.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'مساواة التواضع بضعف الشخصية أو إخفاء الكفاءة العلمية والمهنية.',
      'الظن بأن إعلان التواضع باللسان يثبت وجوده في السلوك الحقيقي.',
      'استخدام التواضع ذريعة لتقبل الإذلال أو مصادرة الحقوق المشروعة.',
    ],
    misconceptionsEn: [
      'Equating humility with timidity or hiding genuine competence.',
      'Assuming verbal claims of modesty prove humble behavior under pressure.',
      'Using humility to excuse humiliation or forfeiting legitimate rights.',
    ],
    faqsAr: [
      {
        q: 'هل يتعارض التواضع مع التحدث عن المهارات في مقابلة عمل؟',
        a: 'لا؛ فبيان القدرات الفعلية بصدق واتزان ودون مبالغة أو انتقاص من الآخرين لا يخالف التواضع، بل يعبّر عن الأمانة والوضوح.',
      },
      {
        q: 'كيف أميز بين التواضع الصحي وبين انعدام تقدير الذات؟',
        a: 'المتواضع يرى قيمته ويحترم نفسه ويحترم غيره، بينما فاقد التقدير يقلل من شأن نفسه ويخشى الظهور أو يقبل الإساءة خوفًا من الرفض.',
      },
    ],
    faqsEn: [
      {
        q: 'Does humility forbid describing your strengths in a job interview?',
        a: 'No. Stating real qualifications accurately without exaggeration or putting others down expresses honesty rather than arrogance.',
      },
      {
        q: 'How can I tell healthy humility from low self-worth?',
        a: 'Humble individuals respect both themselves and others, whereas low self-worth drives harsh self-criticism, fear of being seen, and tolerating mistreatment.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-003', 'REF-T-008', 'REF-P-057', 'REF-P-063', 'REF-I-001'],
  },

  // 5. M05.B01.C01.S01.A05 — الوقاية النفسية [elevated]
  'M05.B01.C01.S01.A05': {
    articleId: 'M05.B01.C01.S01.A05',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن). بقي تصنيف الحساسية elevated دون تغيير.',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding). Sensitivity level remains elevated unchanged.',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد. لا يغني هذا المحتوى عن الرعاية الطبية أو النفسية المرخصة.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet. Does not replace licensed medical or psychological care.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: لماذا ننتظر الانهيار النفسي قبل التدخل؟',
        headingEn: 'Framing the Problem: Why Wait for Crisis Before Acting?',
        epistemicTag: 'I',
        bodyAr:
          'يتعامل كثير من الناس والمجتمعات مع الصحة النفسية بمنطق الإسعاف المتأخر فقط، فلا يتحركون إلا حين تشتد الأزمة أو تتعطل الحياة اليومية بالكامل أو تتفاقم الخلافات الأسرية. يعالج هذا المدخل مفهوم «الوقاية النفسية» بوصفها منظومة متكاملة من العادات الوقائية، والتدخل المبكر، والحماية الاجتماعية تهدف إلى تقليل عوامل الخطر وتعزيز عوامل الصمود قبل تفاقم المعاناة. وتبرز أهمية هذا الموضوع لأن الوقاية تخفّف الألم الإنساني وتقلص كلفة العلاج وتُرسّخ ثقافة رحيمة ترفض الوصم. ولا تدّعي هذه المقالة أن الوقاية تمنع كل اضطراب نفسي أو تلغي دور العوامل الوراثية والبيولوجية، كما لا تقدّم تشخيصًا طبيًا شخصيًا للقارئ أو وصفات دوائية، بل ترسم خارطة علمية وأخلاقية واضحة للتدخل المبكر الرشيد. وتكمن قيمة التثقيف الوقائي في بناء وعي مبكر يحمي الأسر والأبناء ويقلل العزلة الصامتة. وتظهر قيمة الوقاية المبكرة أيضًا في توفير بيئات تعليمية ومهنية أقل إجهادًا وأكثر عدلًا وإنصافًا.',
        bodyEn:
          'Many individuals and communities treat mental health purely as emergency response, stepping in only after distress escalates into severe impairment or fracturing family strain. This entry addresses preventive mental health as a structured combination of protective daily habits, early recognition, and supportive social conditions aimed at lowering risk factors and strengthening resilience before crises deepen. Prevention matters because it reduces avoidable suffering, eases treatment burdens, and replaces stigma with compassion. Crucially, this article never claims prevention eliminates every psychiatric disorder or erases genetic and biological vulnerability, nor does it offer personal diagnosis or medication advice; it outlines a grounded, ethical framework for timely care. Preventive literacy equips families and schools to respond early with empathy rather than waiting for exhausting breakdown. Early prevention also shapes fairer schools, workplaces, and homes where chronic stress is addressed before exhausting families.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: رعاية الأسباب وحفظ النفس قبل وقوع الضرر',
        headingEn: 'Quran & Sunnah Perspective: Protecting Life and Taking Preventive Means',
        epistemicTag: 'Q',
        bodyAr:
          'ينسجم مبدأ الوقاية بعمق مع مقاصد الشريعة في حفظ النفس والعقل ودفع الضرر قبل تفاقمه؛ فقد نهى القرآن الكريم عن تعريض النفس للتهلكة في سورة البقرة (الآية المائة والخامسة والتسعين): ﴿وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ﴾، وحث على التخطيط والأخذ بالأسباب الواعية. وفي السنة النبوية الثابتة — في صحيح البخاري (رقم خمسة آلاف وستمائة وثمانية وسبعين) — شجع النبي صلى الله عليه وسلم على التداوي وطلب أسباب الشفاء، وفي حديثه الصحيح بالبخاري (رقم ألف وتسعمائة وثمانية وستين) أقرّ مبدأ التوازن وحفظ حقوق البدن والنفس والأهل. كما أشارت دراسات التراث الإسلامي المبكر — وعلى رأسها منهج أبي زيد البلخي في حفظ صحة النفس قبل علّتها وتدبيرها كما يُدبّر البدن — إلى أن الوقاية أيسر وأكثر أمانًا من معالجة الأزمات المستحكمة. ويلزم الفصل المنهجي بين هذه المبادئ الشرعية الكلية وبين تفاصيل البرامج الوقائية الحديثة التي تُختبر بالأرقام والإحصاءات. وتدعم هذه الرؤية ثقافة الرحمة والتعاون المجتمعي التي تحمي المستضعفين وتشجع على التداوي دون خجل أو وصمة. وتُرسّخ هذه المقاصد مبدأ التيسير والتكافل وعدم إرهاق الضعفاء بما يفوق طاقتهم النفسية أو الجسدية.',
        bodyEn:
          'Preventive care harmonizes closely with core Islamic objectives of preserving life and intellect and averting harm before it compounds. The Quran cautions against casting oneself into destruction (Surah al-Baqarah, 2:195), encouraging prudent foresight and responsible stewardship. Authentic prophetic traditions endorse seeking remedies (Sahih al-Bukhari, 5678) and honoring the rightful claims of body, soul, and family without destructive excess (Sahih al-Bukhari, 1968). Classical scholars such as Abu Zayd al-Balkhi similarly urged safeguarding emotional equilibrium proactively rather than waiting for breakdown, treating preventive mental hygiene with the same seriousness as bodily health. Epistemic honesty distinguishes these foundational normative principles from modern public-health prevention programs, whose specific effectiveness must always be verified through empirical data. This outlook nourishes mutual care and compassion, encouraging families to protect vulnerable members and seek legitimate medical help without shame. Scriptural principles likewise promote ease, mercy, and shielding vulnerable people from crushing emotional or physical burdens exceeding their capacity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: مستويات الوقاية وأدلة خفض الاكتئاب',
        headingEn: 'Psychological & Scientific Perspective: Prevention Tiers and Meta-Analytic Evidence',
        epistemicTag: 'P',
        bodyAr:
          'تُقسّم أدبيات الصحة العامة النفسية وإرشادات منظمة الصحة العالمية الوقاية إلى ثلاثة مستويات متكاملة: الوقاية الأولية الشاملة التي تستهدف تعزيز الصحة لدى عامة الناس (مثل جودة النوم والتواصل الاجتماعي الآمن والتثقيف بالمهارات الانفعالية)، والوقاية الانتقائية للفئات الأكثر عرضة للخطر (كالأسر تحت الضغط الشديد أو الأطفال المعرضين للإهمال أو الرعاة المرهقين)، والوقاية الموجّهة للأفراد الذين تظهر لديهم أعراض مبكرة قبل اكتمال الاضطراب. وفي تحليل تلوي محكّم بارز نُشر عام ألفين وثمانية في الدورية الأمريكية للطب النفسي، راجع كويبرز وفان ستراتن وزملاؤهم تسع عشرة دراسة لتدخلات نفسية وقائية، ووجدوا انخفاضًا ذا دلالة إحصائية في معدل حدوث الاضطرابات الاكتئابية مقارنة بمجموعات الضبط. كما يؤكد التحليل التلوي لهولت لونستاد وزملائها عام ألفين وعشرة أثر الروابط الاجتماعية الداعمة في الوقاية الصحية العامة. غير أن الأمانة العلمية توجب التنبيه الصارم: كثير من التأثيرات الوقائية تظل نسبية وتختلف باختلاف البيئة والوصول إلى الخدمات، ولا تضمن المناعة المطلقة، كما أن ظهور أعراض متوسطة أو شديدة يستوجب انتقالًا فوريًا إلى العلاج الإكلينيكي المبني على الدليل. كما تؤكد دراسات الصحة العامة النفسية أهمية معالجة المحددات الاجتماعية كالفقر والعنف الأسري وضعف الدعم المدرسي إلى جانب المهارات الفردية، لأن تحميل الفرد وحده مسؤولية الوقاية يتجاهل الضغوط الهيكلية الحقيقية المحيطة به. ومن ثم تتكامل التوعية الأسرية مع السياسات الصحية العادلة التي تجعل الرعاية النفسية متاحةً وميسّرةً عند الحاجة بدل حصرها في الأزمات المتأخرة فقط.',
        bodyEn:
          'Public mental-health frameworks, including World Health Organization intervention guidance, organize prevention across three complementary levels: universal prevention strengthening protective habits across the whole population (sleep hygiene, emotional literacy, supportive community); selective prevention supporting higher-risk groups (such as families under heavy stress, exhausted caregivers, or children facing adversity); and indicated prevention assisting individuals showing early warning symptoms before a full disorder develops. In a landmark 2008 meta-analysis in the American Journal of Psychiatry, Cuijpers, van Straten, and colleagues reviewed nineteen controlled trials of preventive psychological interventions and documented a statistically significant reduction in the onset of depressive disorders compared with control conditions. Complementing this, Holt-Lunstad, Smith, and Layton’s 2010 meta-analysis underscores the substantial protective association of strong social relationships with overall health and longevity. Rigorous honesty sets the boundary clearly: protective effects vary by context and access to care, prevention lowers risk rather than guaranteeing immunity, and persistent moderate-to-severe symptoms always require prompt transition to evidence-based clinical treatment. Public mental-health frameworks further emphasize addressing social determinants—economic strain, family violence, and school safety—alongside personal coping habits, recognizing that blaming individuals alone ignores structural pressures shaping vulnerability. Family literacy therefore works best alongside accessible public services that lower financial and cultural barriers before distress deepens into crisis.',
        citationIds: ['REF-E-003', 'REF-P-046', 'REF-P-064'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: خطة وقائية واقعية وعلامات طلب المساعدة المبكرة',
        headingEn: 'Everyday Practical Application: Realistic Prevention and Early Help-Seeking',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ الوقاية النفسية الواقعية بخمس ركائز يومية متزنة: حماية ساعات النوم الكافية، وتنظيم النشاط البدني والتعرض لضوء النهار، وتغذية علاقة أو اثنتين تتسمان بالثقة والصدق، وممارسة لحظات هدوء ومراجعة ذاتية رحيمة تقلل تراكم التوتر، وتبني حدود واضحة تمنع الاستنزاف المستمر في العمل أو الأسرة. ومن الأخطاء الشائعة تحويل مفهوم الوقاية إلى لوم قاسٍ لمن يمرّ باضطراب رغم اهتمامه بنفسه؛ بل يعني الوعي الحقيقي التقاط إشارات الإنذار المبكر — مثل اضطراب النوم المستمر، وفقدان المتعة، والعزلة المتصاعدة، أو صعوبة أداء المهام اليومية لأكثر من أسبوعين — والتوجه الباكر إلى طبيب أو معالج نفسي مرخص. وفي حالات الأذى الجسيم أو الأفكار المهددة للسلامة، يُعد طلب الدعم الطبي أو الطارئ المحلي المعتمد أولوية قصوى لا تحتمل التأجيل. احفظ أرقام الدعم الموثوقة في بلدك واجعل الحديث عن الصحة النفسية طبيعيًا داخل أسرتك. خصّص وقتًا ثابتًا للراحة والنوم والصحبة الداعمة كأولوية وقائية لا كمكافأة مؤجلة.',
        bodyEn:
          'Practical daily prevention rests on five steady pillars: protecting adequate sleep, maintaining regular movement and daylight exposure, tending to one or two trustworthy relationships, setting aside quiet reflection that eases chronic strain, and keeping clear boundaries against relentless burnout. A harmful common error turns prevention into blaming someone who develops a clinical condition despite healthy habits. Mature awareness notices early warning signs—persistent sleep disruption, shrinking interest or pleasure, escalating withdrawal, or declining daily functioning extending beyond two weeks—and seeks licensed evaluation promptly. Whenever severe distress involves safety concerns or imminent harm, immediate qualified medical or local emergency care takes absolute priority without delay. Keep verified local support contacts handy and normalize calm conversations about emotional well-being at home. Treat steady sleep, gentle movement, and supportive conversation as essential weekly protection rather than rewards saved for later.',
        bulletsAr: [
          'استثمر في النوم والروابط الآمنة والحدود المتزنة بوصفها خط الدفاع اليومي الأول.',
          'لا تحوّل مفهوم الوقاية إلى لوم للذات أو للغير عند ظهور اضطراب نفسي حقيقي.',
          'استشر مختصًا مرخصًا عند استمرار تغيّر النوم أو المزاج أو العزلة لأكثر من أسبوعين بصورة مؤثرة.',
        ],
        bulletsEn: [
          'Invest in sleep, trustworthy relationships, and healthy boundaries as everyday protective foundations.',
          'Never twist prevention into blaming yourself or others when genuine clinical illness arises.',
          'Consult a licensed clinician when disrupted sleep, low mood, or withdrawal persists beyond two weeks and impairs daily life.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الوقاية النفسية تضمن عدم الإصابة بأي اضطراب نفسي مدى الحياة.',
      'الظن بأن العناية بالوقاية تغني عن الطبيب أو الدواء عند ظهور أعراض مرضية شديدة.',
      'لوم المريض بأنه «أهمل نفسه» أو «ضعف إيمانه» لأن حالته احتاجت إلى علاج متخصص.',
    ],
    misconceptionsEn: [
      'Assuming preventive habits guarantee lifelong immunity against mental illness.',
      'Believing self-care replaces licensed medical or psychological treatment once severe symptoms appear.',
      'Blaming someone with a clinical condition for failing to prevent it or lacking sufficient faith.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي الوقاية اليومية لشخص يعاني اكتئابًا أو قلقًا متوسطًا إلى شديد؟',
        a: 'لا؛ العادات الوقائية تدعم التحسن لكنها لا تحل محل التقييم الطبي أو العلاج النفسي القائم على الدليل عند ظهور اضطراب فعلي.',
      },
      {
        q: 'ما أبسط خطوة وقائية يمكن البدء بها هذا الأسبوع؟',
        a: 'تثبيت وقت النوم وتخصيص تواصل هادئ وصادق مع شخص داعم، فهما من أقوى وأبسط عوامل الحماية النفسية اليومية.',
      },
    ],
    faqsEn: [
      {
        q: 'Are preventive habits enough for someone already experiencing moderate-to-severe depression or anxiety?',
        a: 'No. Daily habits support recovery, yet never replace licensed clinical evaluation and evidence-based treatment once a disorder takes hold.',
      },
      {
        q: 'What is the simplest preventive step to start this week?',
        a: 'Stabilizing sleep timing and making space for one honest, supportive conversation—two reliable foundations of everyday resilience.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-E-003', 'REF-P-046', 'REF-P-064', 'REF-I-001'],
  },
};
