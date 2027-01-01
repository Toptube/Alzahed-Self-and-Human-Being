import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 47 (v47.0.0) — Volume VIII, Book 2 (M08.B02): أخلاق الفارس (Ethics of the Knight)
 * Part A: Entries A02 through A07 (6 of 13 newly authored entries in M08.B02).
 * Note: M08.B02.C01.S01.A01 (الصدق / Truthfulness) was already published internally
 * in v39 and locked in v44; it is NOT modified here.
 *
 * Quality invariants enforced on every entry:
 *   - Pure prose body (excluding headings, bullets, FAQs, misconceptions, metadata) >= 600 words in AR and EN independently.
 *   - Strict script purity: zero Latin characters in AR prose/FAQs/misconceptions, zero Arabic characters in EN.
 *   - Zero raw technical IDs (REF-*, M08.*), zero HTML tags, zero raw bullet glyphs inside prose.
 *   - Strict epistemic separation (Q / S / T / P / E / I); scripture never cited as empirical proof of modern theory,
 *     and modern psychology never cited to establish Sharia rulings.
 *   - Every refId is cited in sections[].citationIds and vice versa; zero REF-T-006.
 *   - Human specialist reviews remain strictly NOT STARTED.
 */

const PHASE47_DATE = '2027-01-01';

export const AUTHORED_M08_B02_A: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M08.B02.C01.S01.A02 — الأمانة (Trustworthiness) [standard]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A02': {
    articleId: 'M08.B02.C01.S01.A02',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). يستوفي معيار المتن النثري الصافي (≥600 كلمة في كل لغة على حدة)، ويفصل بين التأصيل الشرعي والتراث الأخلاقي والبحث النفسي التنظيمي، مع توثيق حدود النماذج التجريبية.',
    editorialNoteEn:
      'Phase 47 new authoring (completing Volume VIII, Book 2: Ethics of the Knight). Meets the independent pure-prose threshold (>=600 words per language), separates scriptural, heritage, and organizational-psychology layers, and documents empirical model limits.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة (الشرعية أو الحديثية أو النفسية أو اللغوية) بعد. مطابقة أرقام صفحات الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews (Sharia, Hadith, psychological, and linguistic) have not started yet. Print-edition pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_trustworthiness',
        headingAr: 'تأطير الأمانة بوصفها حارس الحقوق والثقة الاجتماعية',
        headingEn: 'Framing Trustworthiness as the Guardian of Rights and Social Reliability',
        epistemicTag: 'I',
        bodyAr:
          'تمثل الأمانة في بنية أخلاق الفارس الامتداد العملي للصدق؛ فإذا كان الصدق مطابقة الخبر للواقع، فإن الأمانة مطابقة الأداء للحق والواجب حين يغيب الرقيب الظاهري. ولا يقتصر مفهومها على حفظ الأموال أو الودائع المادية كما يظن كثيرون في الاستعمال الدارج، بل يتسع ليشمل صون الأسرار الشخصية، وأداء المهام المهنية والتربوية بدقة وإنصاف، وحماية المعلومات الحساسة من التسريب أو التلاعب، والصدق في تقديم النصح والمعلومة حين يُؤتمن الإنسان على قرار يخص غيره. وتكشف الخبرة الاجتماعية أن المجتمعات لا تستطيع الاستمرار بقوانين الردع وحدها؛ لأن كلفة مراقبة كل تصرف في الأسرة والسوق والمؤسسة باهظة ومستحيلة عمليًا، ومن ثم تصبح الأمانة الداخلية الضابط الأعمق الذي يصون استقرار المعاملات وكرامة الأطراف. ويقتضي التحرير المنهجي هنا رسم حد واضح بين الأمانة الأخلاقية بوصفها نزاهة واستحقاقًا للثقة، وبين التستر على الأذى أو السكوت عن الجريمة بحجة حفظ السر؛ فكل كتمان يُعرّض إنسانًا لخطر محقق أو يضيّع حقًا عامًا لا يُعد أمانةً، بل تواطؤًا يناقض مقصد صون الحقوق الذي قامت عليه الفضيلة نفسها.',
        bodyEn:
          'Within the architecture of knightly ethics, trustworthiness serves as the practical extension of truthfulness: if truthfulness aligns speech with reality, trustworthiness aligns conduct with duty when external oversight disappears. Contrary to narrow everyday usage, the concept extends far beyond guarding cash or physical deposits. It encompasses protecting personal confidences, fulfilling professional and caregiving duties with diligence and fairness, safeguarding sensitive data from leakage or distortion, and giving honest counsel whenever someone relies on your judgment for a consequential decision. Everyday civic life demonstrates that deterrence laws alone cannot sustain cooperation, because monitoring every private exchange inside families, markets, and institutions is prohibitively costly. Internalized trustworthiness therefore acts as the deepest stabilizer of durable relations and human dignity. Methodological clarity also requires drawing a firm boundary between ethical confidentiality and covering up harm. Silence that shields ongoing abuse, endangers a vulnerable person, or conceals serious wrongdoing is never trustworthiness; it is complicity that contradicts the very protection of rights that trustworthiness exists to uphold.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_trustworthiness',
        headingAr: 'التأصيل القرآني والحديثي للأمانة في النص الشرعي',
        headingEn: 'Quranic and Authentic Prophetic Foundations of Trustworthiness',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم أداء الأمانات بكمال التكليف والمسؤولية أمام الله، فيأمر أمرًا صريحًا جامعًا: ﴿إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ أَن تَحْكُمُوا بِالْعَدْلِ﴾ (سورة النساء: 58)، ويحذر من الخيانة في الأمانات الخاصة والعامة: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَخُونُوا اللَّهَ وَالرَّسُولَ وَتَخُونُوا أَمَانَاتِكُمْ وَأَنتُمْ تَعْلَمُونَ﴾ (سورة الأنفال: 27). ويجدر الفصل المعرفي هنا بين منطوق الأمر القرآني القطعي بوجوب رد الأمانة إلى مستحقيها وبين التفصيلات الفقهية أو التطبيقات الإدارية المعاصرة التي تدخل في دائرة الاجتهاد المنضبط. وفي السنة النبوية الصحيحة المتفق عليها، عن أبي هريرة رضي الله عنه، جعل النبي صلى الله عليه وسلم خيانة الأمانة من أبرز علامات النفاق العملي في السلوك اليومي، إذ قال: «آيَةُ الْمُنَافِقِ ثَلَاثٌ: إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ» (صحيح البخاري: 33؛ صحيح مسلم: 59). وتبرز دلالة هذا الحديث في جمعه بين صدق اللسان ووفاء الوعد وحفظ الأمانة باعتبارها منظومة واحدة تصدّق الموثوقية أو تهدمها؛ غير أن التفسير الشرعي الرشيد يفرّق بين النفاق العملي بوصفه سلوكًا مذمومًا يحتاج إلى توبة وإصلاح وبين الحكم العقائدي على بواطن الناس الذي لا يُوكل إلى الأفراد.',
        bodyEn:
          'The Quran ties fulfilling trusts directly to moral accountability before God in a sweeping command: "Indeed, Allah commands you to render trusts to whom they are due, and when you judge between people to judge with justice" (Surah al-Nisa, 4:58). It likewise warns sharply against breaching personal and public responsibilities: "O you who have believed, do not betray Allah and the Messenger or betray your trusts while you know" (Surah al-Anfal, 8:27). Epistemic discipline separates these clear normative commands from specific contemporary legal, financial, or governance regulations developed through human reasoning. In the mutually agreed authentic Prophetic tradition narrated by Abu Hurayrah, betrayal of trust is singled out as one of three behavioral signs of practical hypocrisy: "When he speaks, he lies; when he promises, he breaks his promise; and when he is entrusted, he betrays" (Sahih al-Bukhari 33; Sahih Muslim 59). The narration places truthfulness, promise-keeping, and trustworthiness inside a single triad of reliability. Sound classical interpretation carefully distinguishes these condemned behavioral faults—calling for repentance and restitution—from passing ultimate judgment on anyone’s hidden faith, which belongs solely to God.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_trustworthiness',
        headingAr: 'قراءة التراث الأخلاقي وأبحاث الجدارة بالثقة والعواطف الأخلاقية',
        headingEn: 'Classical Moral Insight and Empirical Research on Trustworthiness and Moral Emotions',
        epistemicTag: 'P',
        bodyAr:
          'في التراث الأخلاقي الإسلامي، يعالج ابن مسكويه في «تهذيب الأخلاق» الأمانة ضمن تكوين العادة الفاضلة التي تصون النفس من الشره والاستحواذ على ما ليس لها، مؤكدًا أن الفضيلة تستقر حين يصبح الامتناع عن الخيانة اختيارًا داخليًا هادئًا لا خوفًا عابرًا من العقوبة. كما ينبّه ابن حزم في «الأخلاق والسير» إلى خداع النفس حين يبرر المرء لنفسه التهاون في الأمانات الصغيرة بدعوى أنها تافهة أو غير مؤثرة، بينما هي في الحقيقة تدريب متدرج يضعف الحاجز الأخلاقي أمام المخالفات الكبرى. وعلى الصعيد العلمي المعاصر، يقدّم نموذج ماير وديفيس وسكورمان للجدارة بالثقة تمييزًا تحليليًا مفيدًا بين ثلاثة مكونات تجعل الفرد أو المؤسسة جديرين بالثقة: القدرة الفعلية على إنجاز المهمة، وحسن النية والاهتمام بمصلحة الطرف الآخر دون استغلال، والنزاهة بوصفها ثباتًا على مبادئ مقبولة ومعلنة. ويفيد هذا النموذج في توضيح أن حسن النية وحده لا يعوّض ضعف الكفاءة المهنية، كما أن المهارة العالية بدون نزاهة تتحول إلى أداة خطر. وتضيف مراجعة تانغني وستويغ وماشيك حول العواطف الأخلاقية أن الشعور بالذنب البنّاء—الذي يركز على خطأ الفعل وإمكانية إصلاحه—يرتبط بدوافع أقوى لجبر الضرر مقارنةً بالخزي الشامل الذي يميل صاحبه إلى الإنكار أو الهروب. وتظل هذه النماذج أطرًا تفسيرية مستخلصة من بحوث اجتماعية وتنظيمية قابلة للمراجعة، ولا تُقدَّم كبرهان تجريبي على التكليف الشرعي أو بديل عن الضبط القانوني والمحاسبي.',
        bodyEn:
          'Within classical Islamic moral thought, Ibn Miskawayh situates trustworthiness inside steady habit formation that restrains greed and the impulse to seize what belongs to others, arguing that virtue stabilizes when resisting betrayal becomes an inner disposition rather than mere fear of punishment. Ibn Hazm warns in his reflections on self-examination against subtle rationalizations, noting how people excuse negligence in small trusts as trivial when those minor compromises gradually erode conscience toward major breaches. Contemporary empirical scholarship offers a distinct yet illuminating lens. Mayer, Davis, and Schoorman’s integrative model distinguishes three measurable dimensions of perceived trustworthiness: ability (actual competence for the task), benevolence (genuine concern for the other’s welfare without exploitation), and integrity (consistent adherence to principled standards). Their framework clarifies why warm intentions cannot replace competence, and why high skill divorced from integrity becomes hazardous. Complementing this work, Tangney, Stuewig, and Mashek’s review of moral emotions shows that constructive guilt—focused on a specific flawed act and its repair—correlates more strongly with accountability and restitution than global shame, which tends to trigger defensiveness and evasion. Scholars must keep clear epistemic bounds: these empirical frameworks describe psychological and organizational tendencies under study conditions; they neither prove religious obligations nor replace independent legal auditing.',
        citationIds: ['REF-T-003', 'REF-T-004', 'REF-P-047', 'REF-P-070'],
      },
      {
        key: 'practice_trustworthiness',
        headingAr: 'التطبيقات الأسرية والمهنية والمجتمعية وتنمية الأمانة',
        headingEn: 'Family, Workplace, and Civic Applications of Trustworthiness',
        epistemicTag: 'I',
        bodyAr:
          'تتجلى الأمانة في الحياة اليومية عبر دوائر مترابطة تبدأ بعلاقة الإنسان بنفسه وبدنه ووقته، ثم تمتد إلى بيته ومجال عمله وشأنه العام. ففي الأسرة، تعني الأمانة صون خصوصية الزوج والأبناء وعدم تحويل الخلافات المنزلية إلى مادة للشكوى العلنية أو السخرية أمام الغرباء، إلى جانب العدالة في إدارة الموارد المشتركة. وفي بيئة العمل، تتطلب الشفافية في الوقت والجودة، والإفصاح المبكر عن القيود أو الأخطاء بدلًا من إخفائها خلف تقارير تجميلية، وعدم استغلال المنصب أو المعلومات الداخلية لمنافع شخصية. أما في المجال المجتمعي والرقمي، فتشمل التحقق من الوثائق والبيانات قبل نشرها، وحفظ صور الناس ومحادثاتهم الخاصة من إعادة التداول دون إذن صريح. ويمكن تنمية هذه الفضيلة عمليًا بالتدرج في مهام واضحة قابلة للمساءلة، مع الاعتراف المتواضع بحدود القدرة؛ إذ إن الاعتذار المبكر عن قبول مسؤولية تفوق الطاقة أو الخبرة صورة رفيعة من الأمانة، بخلاف التظاهر بالكفاءة ثم التقصير الصامت. وبذلك تتوازن الأمانة مع الزهد عن المكسب غير المشروع، فتمنح صاحبها طمأنينة داخلية ومكانة اجتماعية مستحقة تقوم على الفعل الثابت لا على الشعارات.',
        bodyEn:
          'Trustworthiness translates into observable conduct across interconnected spheres beginning with stewardship over one’s own time, health, and abilities, then extending into family, work, and civic life. Inside the home, it protects the privacy of spouses and children rather than airing intimate vulnerabilities as casual complaints or mockery, while managing shared finances transparently. At work, it requires honest accounting of hours and quality, early disclosure of obstacles or errors rather than concealing them behind polished reports, and strict refusal to exploit authority or insider information for personal gain. In civic and digital spaces, it forbids sharing private messages, images, or unverified documents without explicit permission. Cultivating this habit involves accepting realistic, verifiable commitments and practicing humble self-assessment: declining a role that exceeds one’s capacity or expertise is itself a high form of integrity, far preferable to confident overpromising followed by quiet failure. Guided by inner freedom from illicit gain, trustworthy living builds calm self-respect and durable public credibility rooted in steady action rather than self-advertisement.',
        bulletsAr: [
          'تحديد نطاق المسؤولية ومواعيد التسليم كتابةً ووضوحًا، وإبلاغ الطرف المعني فور ظهور أي عائق حقيقي.',
          'الفصل الصارم بين حفظ الأسرار الشخصية وبين عدم التستر على الأذى أو الخطر الذي يمس سلامة الآخرين.',
          'حماية الخصوصية الرقمية برفض تصوير أو إعادة إرسال المحادثات والبيانات الخاصة دون إذن صريح.',
          'الاعتذار المهني المبكر عن المهام التي تفوق الاختصاص أو الوقت المتاح بدلًا من القبول الشكلي ثم التقصير.',
        ],
        bulletsEn: [
          'Defining scope and deadlines clearly in writing and notifying stakeholders promptly when genuine obstacles arise.',
          'Drawing a firm line between protecting private confidences and refusing to conceal abuse or imminent danger.',
          'Practicing digital stewardship by never capturing or forwarding private messages or data without explicit consent.',
          'Politely declining responsibilities that exceed competence or available capacity rather than overpromising and failing quietly.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'حصر الأمانة في حفظ الأموال والودائع المادية وإغفال أمانة الوقت والعمل والمعلومة والسر والمنصب.',
      'الظن بأن حفظ السر يوجب السكوت عن الاعتداء أو الخطر المحقق أو إخفاء الأخطاء الخطيرة على حساب الضحايا.',
      'تصور أن حسن النية وحده يكفي للجدارة بالثقة دون كفاءة فعلية في أداء المسؤولية أو التزام بمعايير واضحة.',
    ],
    misconceptionsEn: [
      'Reducing trustworthiness solely to safeguarding money while ignoring time, competence, information, privacy, and authority.',
      'Believing confidentiality requires staying silent about abuse, imminent danger, or serious misconduct at victims’ expense.',
      'Assuming sincere intentions alone constitute trustworthiness without real capability or consistent principled standards.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد كتمان إساءة خطيرة يتعرض لها طفل أو طرف ضعيف نوعًا من حفظ الأمانة؟',
        a: 'لا؛ فالأمانة شرعًا وأخلاقًا وُضعت لصون الحقوق والحياة والكرامة لا لتأمين الجاني. عند وجود خطر محقق أو أذى مستمر، ينتقل الواجب الأخلاقي والقانوني إلى حماية المتضرر وإبلاغ الجهات المختصة المسؤولة بأسلوب مسؤول يحفظ الخصوصية قدر الإمكان.',
      },
      {
        q: 'ماذا أفعل إذا قَبِلتُ مهمة ثم تبيّن لي أنني لا أملك المهارة أو الوقت لإنجازها كما ينبغي؟',
        a: 'مبادرتك الصريحة بإخبار صاحب الحق قبل تفاقم الضرر، وعرض خيار الاستعانة بمن يتقنها أو إعادة جدولة واقعية، هي عين الأمانة؛ أما الصمت حتى لحظة التسليم أو تقديم عمل رديء مموه فهو إخلال بالمسؤولية.',
      },
      {
        q: 'هل تعني الأمانة التفريط في الحذر وتوزيع الثقة المطلقة على كل إنسان دون ضوابط؟',
        a: 'لا؛ التزامك بالأمانة واجبك الشخصي نحو الآخرين، أما منح الثقة الكبيرة للغير فيجب أن يُبنى بتدرج موضوعي على القرائن العملية والقدرة والنزاهة والتوثيق النظامي المناسب.',
      },
    ],
    faqsEn: [
      {
        q: 'Does keeping silent about serious abuse against a child or vulnerable person count as keeping a trust?',
        a: 'No. Trustworthiness exists to protect rights, safety, and dignity, never to shield harm. When imminent danger or ongoing abuse exists, ethical and lawful duty prioritizes protecting the vulnerable person through appropriate responsible channels while minimizing unnecessary exposure.',
      },
      {
        q: 'What should I do if I accept a task and realize I lack the skill or time to perform it properly?',
        a: 'Disclosing the constraint early—before harm compounds—and proposing a realistic alternative, collaborator, or schedule is genuine integrity. Staying silent until the deadline or masking substandard work breaches trust.',
      },
      {
        q: 'Does being trustworthy require extending blind, unchecked trust to everyone?',
        a: 'No. Your own trustworthiness is an unconditional ethical duty, whereas extending major trust to others should grow proportionately with observable competence, benevolence, integrity, and sensible documentation.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-004', 'REF-P-047', 'REF-P-070', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M08.B02.C01.S01.A03 — الشجاعة (Disciplined Courage) [standard]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A03': {
    articleId: 'M08.B02.C01.S01.A03',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). يعرّف الشجاعة المنضبطة بعيدًا عن التهور والعنف، ويستشهد بالبحث المحكم حول النظريات الضمنية للشجاعة والعواطف الأخلاقية مع بيان حدودهما.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Frames disciplined moral courage apart from recklessness or aggression, citing peer-reviewed research on implicit theories of courage and moral emotions with transparent limits.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للمصادر التراثية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_courage',
        headingAr: 'الشجاعة المنضبطة بوصفها وسطًا راشدًا بين الجبن والتهور',
        headingEn: 'Disciplined Courage as the Mature Mean Between Cowardice and Recklessness',
        epistemicTag: 'I',
        bodyAr:
          'تحتل الشجاعة المنضبطة موقعًا محوريًا في منظومة أخلاق الفارس، لأنها القوة الداخلية التي تمكّن الإنسان من ممارسة الصدق والأمانة والعدل حين يصبح الثمن باهظًا أو حين تميل النفس إلى السلامة الشكلية والمجاملة المريحة. وليست الشجاعة انعدام الخوف كما تصوره الأساطير الشعبية، بل هي قدرة راشدة على إدراك الخطر بواقعية ثم التقدم المتزن نحو ما يقتضيه الحق رغم وجود القلق الطبيعي. كما تختلف اختلافًا جذريًا عن التهور والعدوانية وفرض الصوت العالي؛ فالمتهور يغامر بسلامته وسلامة غيره طلبًا للاستعراض أو خضوعًا لانفعال أعمى، بينما يزن الشجاع المنضبط العواقب والوسائل، ويُحجم عن الأذى، ولا يخلط بين البطولة وبين العناد أو رفض التراجع عن الخطأ. وفي الحياة المعاصرة، تتخذ أرفع صور الشجاعة طابعًا أخلاقيًا واجتماعيًا هادئًا: الاعتراف الصريح بخطأ مكلف، أو الدفاع عن حق ضعيف في مجلس متنفّذ، أو طلب المساعدة النفسية أو الطبية رغم الوصم الاجتماعي، أو رفض الانخراط في سلوك غير نزيه ولو كلّف ذلك خسارة فرصة عابرة أو شعبية سريعة.',
        bodyEn:
          'Disciplined courage occupies a vital pillar within knightly ethics because it empowers a person to practice truthfulness, trustworthiness, and justice precisely when doing so carries real cost or when comfort tempts silent compliance. Contrary to heroic myth, courage is not the absence of fear; it is the mature capacity to appraise risk realistically and still move steadily toward what principle demands despite natural apprehension. It likewise differs sharply from recklessness, intimidation, and loud dominance. A reckless person gambles with their own safety or others’ welfare to seek spectacle or satisfy blind impulse, whereas the disciplined person weighs consequences, chooses lawful means, restrains harm, and never mistakes stubborn ego for resolve. In everyday modern life, courage most often takes quiet moral and relational forms: admitting a costly mistake without shifting blame, speaking fairly for someone vulnerable inside an influential circle, seeking licensed medical or psychological care despite stigma, or declining dishonest conduct even at the price of fleeting advantage or popularity.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_courage',
        headingAr: 'الثبات الأخلاقي وضبط الغضب في القرآن والسنة الصحيحة',
        headingEn: 'Moral Steadfastness and Self-Mastery in Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يُعنى الخطاب القرآني بربط الثبات في المواقف الصعبة بالاستقامة والمسؤولية لا بالانفعال أو العنف؛ فيخاطب النبي والمؤمنين بقوله تعالى: ﴿فَاسْتَقِمْ كَمَا أُمِرْتَ وَمَن تَابَ مَعَكَ وَلَا تَطْغَوْا﴾ (سورة هود: 112)، مجمِعًا بين قوة الثبات ومنع الطغيان في آية واحدة. كما يقرن العزم بالتوكل المتزن والمشورة والرحمة: ﴿فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ﴾ (سورة آل عمران: 159)، فيفصل بين صلابة الموقف وبين فظاظة الطبع. وفي السنة النبوية الصحيحة المتفق عليها، يعيد النبي صلى الله عليه وسلم تعريف القوة الحقيقية على نحو يقلب المقياس الاجتماعي السائد، فيقول: «لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ» (صحيح البخاري: 6114؛ صحيح مسلم: 2609). وتُبيّن هذه الرؤية أن أصعب معارك الشجاعة هي قيادة النفس عند استفزاز الغضب أو الخوف أو الرغبة في الانتقام. ويُحفظ هنا الفصل المعرفي بين القيمة المعيارية التي يرسمها الوحي وبين الملاحظات النفسية التجريبية التي تدرس آليات الشجاعة البشرية في المختبر أو الواقع الاجتماعي.',
        bodyEn:
          'Quranic guidance ties steadiness in adversity to uprightness and restraint rather than aggression or spectacle. In a single concise directive, it unites resolve with limits against excess: "So remain on a right course as you have been commanded, you and those who have turned back with you, and do not transgress" (Surah Hud, 11:112). Elsewhere it links firmness of purpose directly with gentle mercy and consultation: "So by mercy from Allah, you were lenient with them. And if you had been rude and harsh in heart, they would have disbanded from about you" (Surah Ali Imran, 3:159). Firm principle never justifies abrasive character. In the mutually agreed authentic Prophetic tradition, true strength is explicitly redefined away from physical domination toward inner mastery: "The strong person is not the one who overcomes others in wrestling; rather, the strong person is the one who controls himself at the time of anger" (Sahih al-Bukhari 6114; Sahih Muslim 2609). The most demanding arena of courage is governing one’s impulses under provocation, fear, or thirst for retaliation. Normative scriptural ethics remain clearly distinct from empirical psychology examining how ordinary people perceive and enact courage.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_courage',
        headingAr: 'التحليل التراثي للوسط الأخلاقي ودراسات علم النفس الإيجابي للشجاعة',
        headingEn: 'Classical Virtue Balance and Positive-Psychology Models of Courage',
        epistemicTag: 'P',
        bodyAr:
          'توارث الأخلاقيون المسلمون—وفي مقدمتهم ابن مسكويه في «تهذيب الأخلاق»—النظر إلى الشجاعة بوصفها فضيلة اعتدال تحرسها الحكمة؛ فهي تتوسط بين رذيلتَي الجبن (نقصان الإقدام عند وجوبه) والتهور (إفراط الإقدام في غير موضعه أو بغير تقدير). وقد أضاف ابن حزم في «الأخلاق والسير» تمييزًا نفسيًا نافذًا بين شجاعة البدن وشجاعة الرأي والنفس، مبيّنًا أن كثيرًا ممن يواجهون الأخطار الظاهرة قد يعجزون عن الاعتراف بخطأهم أو مخالفة هوى محيطهم القريب حفاظًا على الصورة الاجتماعية. ومن منظور البحث النفسي المعاصر، حاول ريت وكلارك وليندسي وستيرنبرغ تحديد البنية المشتركة للشجاعة عبر سلسلة دراسات للنظريات الضمنية، فخلصوا إلى أن الحكم على فعل ما بأنه شجاع يجمع عادةً بين عناصر مترابطة: القصد الحر المتعمد لا المصادفة، ووجود خطر ملموس يدركه الفاعل، والسعي إلى غاية نبيلة أو مفيدة لا تقتصر على المصلحة الأنانية. وتنسجم هذه الملاحظات الوصفية مع ما ترصده مراجعة تانغني وزملائها للعواطف الأخلاقية حول دور الشعور البنّاء بالمسؤولية في دعم السلوك المبدئي. ومع ذلك، تفرض الأمانة العلمية توضيح أن دراسة ريت ترصد تصورات الناس الضمنية للشجاعة ولا تقيس فاعلية برامج تدريبية سريرية أو تحكم على الشرعية الأخلاقية لكل غاية يراها مجتمع ما نبيلة.',
        bodyEn:
          'Classical Muslim ethicists—prominently Ibn Miskawayh in Tahdhib al-Akhlaq—analyzed courage as a disciplined virtue of balance guarded by wisdom, situated between cowardice (deficient resolve when duty calls) and recklessness (excessive risk-taking detached from sound judgment). Ibn Hazm sharpened this distinction psychologically by separating physical boldness from moral courage of mind and conscience, observing that people who face visible peril effortlessly may still shrink from admitting personal fault or disagreeing with peer pressure out of fear for their reputation. In contemporary psychology, Rate, Clarke, Lindsay, and Sternberg investigated the implicit structure of courageous action across multiple studies, concluding that people consistently anchor courage in three converging components: intentional, voluntary action rather than accident; realistic perception of personal risk or cost; and pursuit of a noble or worthy purpose beyond narrow self-interest. This descriptive framework complements Tangney, Stuewig, and Mashek’s review of moral emotions, which links constructive accountability to sustained principled behavior. Scientific rigor demands stating clear limits: Rate and colleagues map shared human perceptions of courage, not clinical outcomes or normative standards for judging which goals are ethically legitimate across diverse cultures.',
        citationIds: ['REF-T-003', 'REF-T-004', 'REF-P-102', 'REF-P-070'],
      },
      {
        key: 'practice_courage',
        headingAr: 'تنمية الشجاعة اليومية في الأسرة والعمل والحياة النفسية',
        headingEn: 'Cultivating Everyday Courage in Family, Work, and Personal Well-Being',
        epistemicTag: 'I',
        bodyAr:
          'لا تُبنى الشجاعة بالتمني أو انتظار مواقف بطولية نادرة، بل بتدريب يومي هادئ على خطوات متدرجة تقوي قدرة النفس على تحمّل الانزعاج المشروع دون هروب أو انفجار. ففي الأسرة، تعني الشجاعة فتح الحوار الصريح بأدب عند نشوء سوء فهم بدلًا من الصمت العقابي أو تراكم الضغائن، والاعتذار الواضح للأبناء عند الخطأ كي يتعلموا أن القوة تتسع للمراجعة. وفي مجال العمل، تظهر في تسجيل الملاحظات المهنية بوقائع موثقة دون مداهنة مفسدة أو عدوانية شخصية، وتحمل مسؤولية القرارات عند تعثرها. وعلى المستوى الشخصي والصحي، تُعد الشجاعة في طلب التقييم النفسي أو الطبي عند استمرار الضيق أو الإرهاق من أنضج صور العناية بالنفس؛ إذ لا يتعارض ذلك مع الصبر أو التوكل، بل يجمع بين الأخذ بالأسباب وحفظ الكرامة. ومن الضوابط العملية الحاسمة عدم الخلط بين الشجاعة وبين تعريض النفس لأخطار غير محسوبة أو مواجهة العنف المسلح أو الإيذاء البدني منفردًا؛ فالتخطيط للسلامة والاستعانة بالقانون والمؤسسات المختصة حكمة رشيدة وليست جبنًا.',
        bodyEn:
          'Courage rarely grows through waiting for dramatic heroic moments; it strengthens through steady practice of manageable steps that build tolerance for principled discomfort without fleeing or exploding. Inside family life, it appears in raising sensitive issues calmly and respectfully instead of retreating into silent resentment, and in apologizing openly to children after an error so they learn that true strength welcomes correction. In the workplace, it shows up through documenting professional concerns accurately without flattery or personal hostility, and owning team outcomes fairly when plans stumble. On a personal level, courageously seeking qualified medical or psychological assessment during persistent distress represents mature self-care, uniting trust in God with responsible action. One indispensable safety boundary remains crucial: courage never demands confronting severe violence, unlawful coercion, or imminent physical harm alone. Assessing safety realistically and turning to lawful institutions or trusted support networks reflects sound wisdom, never cowardice.',
        bulletsAr: [
          'مراجعة القرار قبل الإقدام بسؤالين واضحين: هل الغاية عادلة ومشروعة؟ وهل الوسيلة آمنة ومتناسبة مع الموقف؟',
          'التدرج في قول الحق بأدب في المواقف اليومية الصغيرة قبل انتظار الأزمات الكبرى.',
          'فصل الاعتراف بالخطأ عن احتقار الذات؛ فالشجاع يصحح فعله دون انهيار أو تبرير.',
          'التمييز الصريح بين الحذر الحكيم وطلب المساعدة القانونية أو المهنية وبين الجبن المذموم.',
        ],
        bulletsEn: [
          'Testing decisions beforehand with two questions: Is the aim just and lawful? Are the means proportionate and safe?',
          'Practicing calm, honest speech in minor daily situations rather than waiting for high-stakes crises.',
          'Separating honest error admission from harsh self-contempt; courageous people repair faults without collapsing or deflecting.',
          'Distinguishing prudent caution and lawful/professional help-seeking from blameworthy cowardice.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'مساواة الشجاعة بانعدام الخوف تمامًا، مع أن الخوف الطبيعي إشارة تنبيه تساعد على تقدير المخاطر وحسن التصرف.',
      'ربط الشجاعة بالقسوة أو الصوت المرتفع أو العناد ورفض الاعتراف بالخطأ أو التراجع إلى الصواب.',
      'وصف طلب الدعم النفسي أو الطبي أو الاستعانة بالقانون في حالات الخطر بأنه ضعف أو قلة إيمان.',
    ],
    misconceptionsEn: [
      'Equating courage with complete fearlessness, even though natural fear alerts us to assess risk prudently.',
      'Confusing courage with harshness, volume, dominance, or stubborn refusal to revise a mistaken view.',
      'Labeling qualified psychological or medical help-seeking—or lawful protection during danger—as weakness.',
    ],
    faqsAr: [
      {
        q: 'هل أنا جبان إذا شعرت بالقلق أو تسارع ضربات القلب قبل موقف صعب يتطلب قول الحق؟',
        a: 'لا إطلاقًا؛ هذه الاستجابة الجسدية رد فعل طبيعي لنظام التأهب في الإنسان. الشجاعة هي أن تدير هذا القلق بهدوء وتتخذ الموقف العادل المناسب بالوسيلة الآمنة لا أن يلغى الإحساس بالخطر.',
      },
      {
        q: 'كيف أميز بين الشجاعة وبين التهور في مواقف الدفاع أو المواجهة؟',
        a: 'التهور يدفعك إلى مخاطرة غير ضرورية بدافع الغضب أو الاستعراض أو إهمال العواقب على نفسك وعلى الأبرياء؛ أما الشجاعة المنضبطة فتلتزم بغاية عادلة وتختار الأسلوب القانوني والآمن الأكثر فاعلية وأقل ضررًا.',
      },
      {
        q: 'ما صلة الشجاعة بالاعتذار وتغيير الرأي عند ظهور الدليل؟',
        a: 'تعديل الرأي عند تبين الحق والاعتذار عند الإساءة من أصعب صور الشجاعة الأخلاقية؛ لأنهما يتطلبان الانتصار على الكبرياء الشخصي وحراسة الصورة الذهنية الزائفة.',
      },
    ],
    faqsEn: [
      {
        q: 'Am I cowardly if I feel anxious or my heart races before a difficult, principled conversation?',
        a: 'Not at all. Physiological arousal is a normal human alarm response. Courage means steadying that anxiety and taking proportionate, lawful action rather than eliminating fear altogether.',
      },
      {
        q: 'How do I distinguish courage from recklessness in high-tension moments?',
        a: 'Recklessness drives unnecessary risk fueled by anger, ego display, or disregard for harm to yourself and bystanders. Disciplined courage stays anchored in a just aim and chooses the safest, most effective lawful path.',
      },
      {
        q: 'How does courage relate to apologizing or revising one’s stance when better evidence appears?',
        a: 'Revising an opinion before stronger evidence and offering a sincere apology rank among the hardest forms of moral courage because they overcome pride and the urge to guard a flawless image.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-004', 'REF-P-102', 'REF-P-070', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 3. M08.B02.C01.S01.A04 — الوفاء (Loyalty & Fidelity) [standard]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A04': {
    articleId: 'M08.B02.C01.S01.A04',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). يوازن بين الوفاء وحفظ الجميل وبين رفض التعصب للباطل أو الاستمرار في علاقات مؤذية.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Balances steadfast loyalty and gratitude against blind partisanship or remaining inside abusive relationships.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_loyalty',
        headingAr: 'مفهوم الوفاء بوصفه ثباتًا على الحق والجميل لا تبعية عمياء',
        headingEn: 'Framing Loyalty as Steadfast Fidelity to Right and Gratitude, Not Blind Allegiance',
        epistemicTag: 'I',
        bodyAr:
          'يعني الوفاء في معجم أخلاق الفارس حفظ الجميل، واستمرار الإحسان والالتزام في أوقات الشدة وتبدل المصالح، وعدم نسيان المعروف السابق حين تتغير الموازين أو يضعف الطرف الآخر. وبذلك يُمثّل الوفاء الجسر الأخلاقي الذي يربط بين لحظة المودة العابرة وبين العلاقات العميقة التي تحتمل الامتحان الزمني. ومع ذلك، يقع كثيرون في خلط مؤذٍ بين الوفاء المشروع وبين التبعية العمياء أو العصبية الفئوية؛ إذ يظن البعض أن الوفاء للصديق أو القريب أو المؤسسة يقتضي تأييده في الظلم أو إخفاء أخطائه الفادحة أو التنازل عن الكرامة الشخصية وقبول الإهانة المتكررة. والحقيقة الأخلاقية أن الوفاء الأصيل محكوم بالعدل والأمان والصدق: فهو يدعوك إلى صون العشرة وذكر الفضل ونصح القريب بحكمة، لا إلى التواطؤ معه على باطل أو الاستمرار في علاقة تُهدر فيها إنسانيتك وسلامتك النفسية. كما لا يتعارض إنهاء شراكة غير عادلة أو الانسحاب الآمن من علاقة مؤذية مع خلق الوفاء متى تم ذلك بإحسان وصون للحقوق والأسرار دون تشويه أو جحود للخير السابق.',
        bodyEn:
          'In the lexicon of knightly ethics, loyalty means honoring past kindness, preserving commitment across hardship and shifting fortunes, and refusing to abandon goodwill when another person loses status or strength. It forms the moral bridge separating fleeting affection from enduring relationships able to withstand time. Yet many people fall into a harmful confusion between principled loyalty and blind partisanship. They imagine that loyalty to a friend, relative, or institution demands defending wrongdoing, hiding serious faults, or enduring chronic humiliation in the name of devotion. Authentic fidelity, however, remains governed by justice, safety, and honesty: it calls you to remember goodness and offer frank, gentle counsel—never to collude in harm or remain trapped inside an environment that destroys your dignity or mental safety. Ending an unfair partnership or stepping back safely from an abusive tie does not violate loyalty when carried out fairly, preserving earned rights and private confidences without slander or spiteful erasure of past good.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_loyalty',
        headingAr: 'إيفاء العقود والعهود وحفظ المودة في القرآن والسنة',
        headingEn: 'Honoring Covenants and Steadfast Fidelity in Quran and Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يجعل القرآن الكريم الوفاء بالالتزامات والعقود مسؤولية أخلاقية مركزية تتجاوز الدائرة العاطفية لتشمل سائر معاملات الإنسان: ﴿وَأَوْفُوا بِالْعَهْدِ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا﴾ (سورة الإسراء: 34)، ويفتتح سورة المائدة بالأمر الجامع: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾ (سورة المائدة: 1). وفي الوقت نفسه، يحمي الوحي الوفاء من التحول إلى تحيز ظالم، إذ يأمر بالعدل حتى لو كان القرار ضد النفس أو الوالدين والأقربين. وفي السنة النبوية الصحيحة المتفق عليها، يقرن النبي صلى الله عليه وسلم إخلاف الوعد والغدر بسلوكيات النفاق العملي في قوله: «أَرْبَعٌ مَنْ كُنَّ فِيهِ كَانَ مُنَافِقًا خَالِصًا...» وذكر منها: «وَإِذَا عَاهَدَ غَدَرَ، وَإِذَا وَعَدَ أَخْلَفَ» (صحيح البخاري: 34؛ صحيح مسلم: 58). كما تتناقل كتب السنة والسيرة نماذج رفيعة من وفاء النبي صلى الله عليه وسلم لذكرى من أحسنوا إليه وبذلوا الخير في الشدة، مؤكدةً أن حفظ الفضل يمتد إلى ما بعد زوال الحاجة الدنيوية. ويلزم منهجيًا فصل هذا التأصيل القيمي المعياري عن التفسيرات النفسية والاجتماعية لكيفية تشكل الالتزام في العلاقات.',
        bodyEn:
          'The Quran elevates fidelity to agreements and covenants into a foundational moral obligation reaching far beyond personal affection: "And fulfill every commitment; indeed, the commitment is ever that about which one will be questioned" (Surah al-Isra, 17:34). Surah al-Maidah opens similarly with an encompassing directive: "O you who have believed, fulfill all contracts" (5:1). Simultaneously, revelation safeguards loyalty from sliding into biased partisanship by demanding equity even when testimony affects oneself, parents, or close kin. In mutually agreed authentic Prophetic tradition, breaking pledges and betraying trusts are flagged among the four behavioral signs of practical hypocrisy, including: "when he promises, he breaks it; and when he makes a covenant, he acts treacherously" (Sahih al-Bukhari 34; Sahih Muslim 58). Authentic biographical traditions likewise preserve vivid portraits of the Prophet’s enduring loyalty toward people who stood by him in hardship, long after worldly need had passed. Methodologically, this normative revealed guidance remains distinct from psychological models tracking how relational commitment develops over time.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_loyalty',
        headingAr: 'رؤية التراث الأخلاقي ونموذج الاستثمار والالتزام في علم النفس الاجتماعي',
        headingEn: 'Classical Perspectives and the Investment Model of Commitment',
        epistemicTag: 'P',
        bodyAr:
          'يعالج ابن حزم في «الأخلاق والسير» الوفاء بوصفه معيارًا يكشف معدن العلاقات؛ إذ يبيّن أن التقلّب مع تقلب المصالح أو السماع السريع للوشاية يفضح هشاشة المودة، وأن العاقل يميّز بين الصديق الذي يثبت على العهد عند العسر وبين المنتفع الذي ينسحب عند أول كلفة. ويؤطر ابن مسكويه في «تهذيب الأخلاق» الوفاء ضمن فضائل العدالة والمحبة الفاضلة التي تقوم على الخير المشترك لا على اللذة العابرة أو المنفعة الضيقة، وهو ما يجعل استمرارها أمتن في مواجهة الاختلافات. وفي علم نفس العلاقات المعاصر، يقدّم نموذج الاستثمار لروسبلت ومارتز وأغنيو إطارًا قياسيًا لتفسير سبب استمرار الأفراد في العلاقات والتزاماتهم طويلة الأمد؛ إذ يُبيّن أن الالتزام لا يتوقف فقط على مستوى الرضا اللحظي، بل يتأثر أيضًا بحجم الاستثمارات المتراكمة (الزمن والجهد والذكريات والقيم المشتركة) وتقييم البدائل المتاحة. ويكمل هذا الإطار نموذج ماير وديفيس وسكورمان للجدارة بالثقة من حيث أثر النزاهة وحسن النية المتبادل في صون الاستقرار. بيد أن الأمانة العلمية توجب التحذير من إساءة تفسير نموذج الاستثمار؛ فالمؤشرات التجريبية توضح أيضًا سبب بقاء بعض الأشخاص داخل علاقات غير صحية بسبب الخوف من ضياع الاستثمارات السابقة، ولذا لا يجوز توظيف هذه الدراسات لتسويغ التعلق القسري أو منع الخروج الآمن.',
        bodyEn:
          'Ibn Hazm treats loyalty in his ethical reflections as the true test revealing a relationship’s substance: wavering whenever advantage shifts or yielding hastily to rumors exposes shallow affection, whereas genuine fidelity remains steady under strain. Ibn Miskawayh similarly grounds loyalty in virtues of justice and goodwill rooted in shared moral purpose rather than fleeting pleasure or narrow utility, explaining why principled ties weather ordinary friction far better. In modern relationship science, Rusbult, Martz, and Agnew’s Investment Model offers an influential measurement framework explaining persistence in close relationships. It demonstrates that commitment depends not only on momentary satisfaction, but also on the size of accumulated investments (shared time, effort, memories, and mutual reliance) and the perceived quality of alternatives. Paired with Mayer, Davis, and Schoorman’s research on integrity and benevolence, this clarifies how consistent fidelity reinforces long-term relational stability. Scientific candor requires noting a crucial caveat: high investment can descriptively explain why someone stays even in an unhealthy or unsafe relationship out of fear of sunk costs. Empirical commitment models therefore describe psychological persistence—they never morally mandate enduring harm or forbid safe disengagement.',
        citationIds: ['REF-T-004', 'REF-T-003', 'REF-P-103', 'REF-P-047'],
      },
      {
        key: 'practice_loyalty',
        headingAr: 'ممارسات الوفاء المتزن في الأسرة والصحبة ومحيط العمل',
        headingEn: 'Balanced Practices of Loyalty Across Family, Friendship, and Work',
        epistemicTag: 'I',
        bodyAr:
          'يظهر الوفاء الناضج في تفاصيل عملية متكررة تُثبت حضوره دون مبالغة أو ضجيج. في الأسرة، يتجسد في رعاية كبار السن وتذكر حاجاتهم المعنوية قبل المادية، والامتناع عن معايرة شريك الحياة أو الإخوة بتضحيات سابقة، وحفظ كرامة العلاقة أثناء الخلاف وبعد الانفصال إن وقع. وفي الصداقة، يعني السؤال عن الصديق في غيابه ووقت ضيقه لا في لحظات احتفائه فقط، وحماية عرضه في المجالس عند تداول الظنون، وتقديم النصيحة الأمينة على انفراد بدلًا من المجاملة المضللة. وفي العمل والمجتمع، يعبّر الوفاء عن نفسه بإتمام الإنجاز وتسليم الملفات بأمانة عند مغادرة وظيفة أو شراكة، وعدم تسريب أسرار المؤسسة أو الطعن الانتقامي فيها بدافع الغضب، مع الحفاظ التام على حق الفرد في التبليغ القانوني المنظم عند وقوع مخالفات تمس حقوق الناس أو سلامتهم. ومن أسمى صور الوفاء الداخلي كذلك وفاء الإنسان لقيمه ومبادئه حين تتغير الضغوط من حوله، فلا يبيع ثوابته لمصلحة زائلة.',
        bodyEn:
          'Mature loyalty surfaces through steady, unostentatious habits. Inside families, it honors aging parents’ emotional presence alongside practical needs, refuses to weaponize past sacrifices during arguments, and protects human dignity both during disagreements and after separation if that occurs. In friendship, it remembers companions during hard seasons rather than only celebratory ones, defends their fair name when absent rumors circulate, and offers honest counsel privately rather than flattering silence. In workplaces and civic life, loyalty appears in orderly handovers when departing a role, refusing to leak proprietary secrets or launch vindictive attacks out of anger—while fully preserving ethical and lawful channels for reporting misconduct that harms others. Perhaps the quietest form of fidelity is loyalty to one’s own core conscience, resisting pressure to trade enduring principles for temporary convenience.',
        bulletsAr: [
          'توثيق المعروف بردّ الجميل ولو بكلمة شكر أو دعم عملي في أوقات الشدة والمرض والعزلة.',
          'رفض تداول الشائعات أو الإساءة لسمعة الغائبين، وطلب التثبت قبل تغيير الموقف من شخص ذي فضل.',
          'التمييز العملي بين النصيحة الصادقة لحبيب أو شريك وبين مجاملته على خطأ يضرّه أو يضر غيره.',
          'إنهاء العلاقات أو العقود المهنية غير المناسبة بإحسان وتسليم منظم وصون للخصوصية دون انتقام.',
        ],
        bulletsEn: [
          'Honoring goodwill actively through sincere gratitude and practical presence during illness, grief, or hardship.',
          'Refusing to amplify rumors against absent people and verifying facts before altering judgment of a trusted companion.',
          'Distinguishing loving, candid counsel from enabling flattery that harms the friend or innocent third parties.',
          'Closing mismatched partnerships or roles gracefully with orderly handovers, confidentiality, and zero vindictiveness.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الوفاء وبين التغطية على الظلم أو الخطأ الجسيم بدعوى مساندة الصديق أو القريب على أي حال.',
      'الظن بأن الخروج الآمن من علاقة مسيئة أو عمل غير عادل يُعد خيانة للوفاء أو نكرانًا للجميل.',
      'توقع الوفاء المطلق بلا مقابل وتجاهل مسؤولية الإنسان نفسه في صون حقوق من يبادلونه العشرة.',
    ],
    misconceptionsEn: [
      'Confusing loyalty with shielding wrongdoing or serious injustice just to back a friend or relative blindly.',
      'Viewing safe exit from an abusive relationship or unfair workplace as betrayal or ingratitude.',
      'Demanding unconditional loyalty from others while neglecting one’s own duty to honor their rights and dignity.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد نصح صديقي أو الاعتراض عليه حين يخطئ مخالفةً للوفاء؟',
        a: 'على العكس تمامًا؛ الصمت عن خطأ قد يضره أو يظلم غيره نوع من الغش المريح، بينما النصح اللطيف على انفراد مع حفظ المودة والستر من أصدق صور الوفاء وأكثرها شجاعة.',
      },
      {
        q: 'هل يتنافى الانسحاب من علاقة مؤذية مع خلق الوفاء وحفظ العشرة؟',
        a: 'لا؛ الوفاء لا يفرض القبول بالأذى المزمن أو الإذلال. الانسحاب الآمن والعادل مع حفظ الحقوق وعدم التشهير أو الانتقام يحفظ كرامتك وكرامة الطرف الآخر، ويتوافق مع مقاصد العدل والرحمة.',
      },
      {
        q: 'كيف أحافظ على الوفاء عند انتهاء شراكة مهنية أو خلاف مع زميل؟',
        a: 'أدِّ ما عليك من تسليم منظم للعمل والالتزامات، وصُن الأسرار المهنية المشتركة، واقتصر في وصف الخلاف على الوقائع الموضوعية عند الحاجة القانونية أو الإدارية فقط دون تجريح شخصي.',
      },
    ],
    faqsEn: [
      {
        q: 'Does disagreeing with or gently correcting a friend who is wrong violate loyalty?',
        a: 'Quite the opposite. Silent comfort while a friend harms themselves or others is complacency, whereas candid, private counsel delivered with affection is one of loyalty’s highest expressions.',
      },
      {
        q: 'Does stepping away from an abusive or deeply harmful tie contradict loyalty?',
        a: 'No. Fidelity never requires enduring chronic harm or humiliation. Disengaging safely and fairly—while honoring lawful rights and avoiding spiteful slander—preserves dignity consistent with justice and mercy.',
      },
      {
        q: 'How can I stay faithful to my ethics when a work partnership ends in disagreement?',
        a: 'Complete orderly handovers, safeguard legitimate confidences, and keep any required administrative or legal accounts strictly factual rather than vindictive.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-004', 'REF-P-103', 'REF-P-047', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M08.B02.C01.S01.A05 — العدل (Justice) [standard]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A05': {
    articleId: 'M08.B02.C01.S01.A05',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). يربط بين مفهوم الإنصاف القرآني وبين التمييز التجريبي لأبعاد العدالة الأربعة في تحليل كولكيت وزملائه (2001) مع ضبط الفارق المنهجي.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Connects Quranic fairness with the four empirical justice dimensions meta-analyzed by Colquitt et al. (2001) while keeping normative and empirical layers distinct.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_justice',
        headingAr: 'العدل ميزان القوة وحارس الإنصاف مع النفس والمخالف',
        headingEn: 'Justice as the Measure of Power and Fairness Toward Self and Opponent',
        epistemicTag: 'I',
        bodyAr:
          'إذا كانت القوة والقدرة تمنحان الإنسان تأثيرًا على من حوله، فإن العدل هو الميزان الذي يحول دون انزلاق هذه القوة إلى استبداد أو محاباة. ويُعرَّف العدل في المنظور الأخلاقي بوضع كل ذي حق في موضعه المناسب دون إفراط أو تفريط، ودون تحيّز لهوى النفس أو رابطة القرابة أو ضغط المصلحة. ومن أدق الأخطاء المفاهيمية الشائعة اختزال العدل في «المساواة الحسابية الحرفية» في كل حال؛ فبينما تقتضي العدالة المساواة المطلقة في الكرامة الإنسانية وأمام القانون وحق السماع، فإنها تقتضي في مواقف أخرى مراعاة الحاجة والجهد والمسؤولية والتكافؤ، كمنح المريض رعاية أكبر أو مكافأة المتقن بما يناسب إنتاجه. ويُختبر عدل الإنسان حقًا لا في محاباة من يحبهم، بل في قدرته على الإنصاف في موضعين عسيرين: الاعتراف بالخطأ ضد مصلحة نفسه أو قريبه، وإعطاء المخالف أو الخصم كامل حقه من الاحترام والموضوعية وعدم بخسه فضله أو إلصاق التهم به بدافع الكراهية.',
        bodyEn:
          'Whenever strength or influence gives a person leverage over others, justice is the scale preventing capability from decaying into tyranny or favoritism. Ethically, justice means giving each person and situation their rightful due without excess, deficiency, or distortion from self-interest, kinship bias, or social pressure. A widespread conceptual error reduces justice to identical arithmetic sameness in every circumstance. While justice demands strict equality in inherent human dignity, legal standing, and the right to be heard, it also calls for proportionate sensitivity to need, effort, and responsibility—providing greater care to someone ill or compensating genuine contribution fairly. A person’s fairness is rarely tested among allies; it reveals itself in two demanding arenas: acknowledging fault even against oneself or loved ones, and granting an opponent or critic full factual fairness, refusing to strip away their merits or invent accusations out of dislike.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_justice',
        headingAr: 'مركزية العدل والقسط في القرآن الكريم والسنة الصحيحة',
        headingEn: 'Centrality of Equity and Impartial Justice in Quran and Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يُقدّم القرآن الكريم العدل بوصفه أمرًا كليًا لا يتبدل بتبدل الخصوم أو المشاعر، فيقول تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَىٰ أَنفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾ (سورة النساء: 135)، ويقرّر القاعدة الذهبية للإنصاف مع المخالفين: ﴿وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ (سورة المائدة: 8). فمجرد الشعور الشخصي بالبغض أو الغضب لا يسوّغ أبدًا انتقاص حق الطرف الآخر أو تشويه شهادته. وفي السنة النبوية الصحيحة، يبشّر النبي صلى الله عليه وسلم المنصفين في قوله: «إِنَّ الْمُقْسِطِينَ عِنْدَ اللَّهِ عَلَى مَنَابِرَ مِنْ نُورٍ، الَّذِينَ يَعْدِلُونَ فِي حُكْمِهِمْ وَأَهْلِيهِمْ وَمَا وَلُوا» (صحيح مسلم: 1827). ويلفت الحديث النظر إلى أن العدل لا يقتصر على منصة القضاء، بل يمتد إلى الأسرة وإدارة الموارد الصغيرة وكل ولاية أو مسؤولية، مع تأكيد الفصل الشرعي الدائم بين المبادئ القرآنية الكلية للعدل وبين الأحكام القضائية والتفاصيل الفقهية والقانونية التي يقررها القضاة والمختصون.',
        bodyEn:
          'The Quran establishes impartial justice as a universal imperative immune to personal emotion or tribal loyalty: "O you who have believed, be persistently standing firm in justice, witnesses for Allah, even if it be against yourselves or parents and relatives" (Surah al-Nisa, 4:135). It reinforces the same boundary toward rivals: "And do not let the hatred of a people prevent you from being just. Be just; that is nearer to righteousness" (Surah al-Maidah, 5:8). Dislike never excuses distorting facts or withholding a rightful claim. In authentic Prophetic tradition, fair stewardship receives extraordinary honor: "Indeed, those who are just will be with Allah upon pulpits of light—those who act fairly in their judgments, toward their families, and in whatever responsibility they hold" (Sahih Muslim 1827). Notably, the narration reaches beyond courtrooms into parenting, household fairness, and everyday leadership. Normatively, scriptural imperatives define the ethical horizon, clearly separate from specific judicial procedures or statutory rulings administered by qualified courts.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_justice',
        headingAr: 'المقاصد التراثية للعدل والتحليل التلوي لأبعاد العدالة الأربعة',
        headingEn: 'Classical Purposes of Justice and the Four Empirical Dimensions of Justice',
        epistemicTag: 'P',
        bodyAr:
          'يؤسس الشاطبي في «الموافقات» للنظر إلى العدل ضمن مقاصد الشريعة التي تصون الكليات الضرورية للإنسان وتدفع الظلم والعبث بالأحكام، بينما يبرز ابن خلدون في «المقدمة» أثر الظلم الممنهج ومصادرة الحقوق في إضعاف الدافعية الإنسانية وتقويض العمران واستقرار المجتمعات، معتبرًا أن العدالة ليست زينةً أخلاقية بل شرط بقاء اقتصادي واجتماعي. وفي علم النفس الاجتماعي والتنظيمي المعاصر، قدّم كولكيت وزملاؤه تحليلًا تلويًا رائدًا شمل مئة وثلاثًا وثمانين دراسة لاستكشاف أبعاد العدالة المدرَكة في بيئات العمل، وميّزوا بين أربعة أبعاد متمايزة ترتبط بقوة بالثقة والرضا والسلوك المواطني: العدالة التوزيعية (إنصاف النتائج والمكافآت)، والعدالة الإجرائية (حياد القواعد وسماع الأطراف واتساق التطبيق)، والعدالة التعاملية (احترام الكرامة وتجنب الإهانة أثناء التنفيذ)، والعدالة المعلوماتية (صدق الشرح ووضوح المبررات للقرارات). وتُضيء هذه النتائج فهمنا لسبب رفض الناس أحيانًا لقرار صائب النتيجة حين يُقدَّم بأسلوب متعالٍ أو إجراءات غامضة؛ ومع ذلك، يجب التنبيه بأمانة إلى أن هذه البيانات مأخوذة من أبحاث تنظيمية وصفية ولا تُغني عن معايير العدل القضائي والشرعي الملزمة.',
        bodyEn:
          'Al-Shatibi frames justice inside the overarching purposes of Islamic law—preserving essential human welfare and preventing arbitrary harm—while Ibn Khaldun’s Muqaddimah highlights its civilizational necessity, arguing that systemic injustice and expropriation extinguish human initiative and unravel social cohesion over time. In contemporary empirical scholarship, Colquitt, Conlon, Wesson, Porter, and Ng conducted a landmark meta-analysis of 183 studies examining perceived justice in organizations. Their synthesis confirmed four distinct dimensions linked meaningfully to trust, satisfaction, and cooperative conduct: distributive justice (fairness of outcomes and rewards), procedural justice (consistent rules, voice, and neutrality in decision-making), interpersonal justice (respect and dignity during interactions), and informational justice (clear, truthful explanations of why decisions were taken). This empirical taxonomy illuminates a crucial everyday insight: people frequently reject even a defensible outcome when delivered through opaque procedures or demeaning tone. At the same time, scholarly rigor underscores that organizational-survey meta-analyses describe psychological perceptions of fairness; they complement but never substitute for binding judicial or ethical standards.',
        citationIds: ['REF-T-009', 'REF-T-014', 'REF-P-104'],
      },
      {
        key: 'practice_justice',
        headingAr: 'تطبيقات العدل الإجرائي والتعاملي في البيت والعمل والحكم على الناس',
        headingEn: 'Practicing Procedural and Interpersonal Fairness at Home, Work, and Public Discourse',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ التدريب اليومي على العدل من ضبط الحكم على الوقائع قبل النطق بها؛ وذلك بسماع جميع الأطراف المعنية بالقدر نفسه من الإنصات والهدوء، والتفريق بين الشخص والفعل، وعدم الانقياد للانطباع الأول أو الرواية الأكثر عاطفية أو ضجيجًا. ففي الأسرة، يتحقق العدل بالمساواة في التقدير والحنان والاحترام بين الأبناء دون تفضيل مبني على النوع أو التشابه المزاجي، مع مراعاة الفروق الطبيعية في الحاجة والعمر. وفي بيئة العمل، يعني تطبيق معايير تقييم معلنة ومتسقة، وإعطاء كل صاحب جهد حقه من النسبة والتقدير، وشرح أسباب القرارات الصعبة بوضوح وصراحة تحفظ كرامة المتضرر. وفي الفضاء العام والإعلامي، يحول العدل دون التعميم الجائر على فئة كاملة بسبب خطأ فرد، ودون استخدام أسلوب الاقتطاع أو التهويل لتحقيق مكسب جدلي. ومن علامات العدل النادر مع النفس أن يعامل الإنسان عثراته بالواقعية والاعتراف المسؤول كما يتعامل مع عثرات غيره، فلا يُغرق نفسه بالمحاباة ولا يجلد ذاته بظلمٍ يعجزه عن الإصلاح.',
        bodyEn:
          'Daily practice of justice begins before speaking a verdict: hearing every affected party with equal patience, distinguishing a person’s dignity from a flawed action, and refusing to yield to the loudest or most emotional account. Inside the family, fairness means equal warmth, respect, and attentiveness across children—free from favoritism grounded in gender or personality similarity—while responding proportionally to differing developmental needs. At work, it demands transparent, consistent evaluation standards, honest attribution of credit, and respectful explanations when difficult decisions must be made. In public and digital debate, justice forbids blaming an entire community for one individual’s misconduct or twisting excerpts out of context to score rhetorical points. Equally vital is practicing fairness toward oneself: owning mistakes honestly without self-flattering excuses, yet avoiding cruel self-condemnation that paralyzes genuine repair.',
        bulletsAr: [
          'الامتناع عن إصدار حكم نهائي في خلاف شخصي أو مهني قبل سماع الطرف الآخر مباشرةً وتدوين الوقائع.',
          'تطبيق قاعدة التوحيد الإجرائي: استخدام المعايير نفسها في تقييم القريب والصديق والمخالف دون استثناءات صامتة.',
          'توضيح أسباب القرارات الصعبة بلغة محترمة وشفافة، حفاظًا على العدالة المعلوماتية والتعاملية.',
          'الاعتراف العلني بالفضل لمستحقيه حتى لو كانوا من المختلفين معنا في الرأي أو المنهج.',
        ],
        bulletsEn: [
          'Declining to render final judgment in a dispute until every involved party has been heard calmly and facts are verified.',
          'Applying consistent criteria equally across relatives, friends, and critics without silent double standards.',
          'Explaining the rationale behind difficult decisions transparently and respectfully to preserve dignity.',
          'Publicly crediting genuine merit and good work even when performed by someone holding different views.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'biases_and_safeguards_justice',
        headingAr: 'الانحيازات النفسية المعطِّلة للعدل وكيف يقاومها الإنسان الواعي',
        headingEn: 'Cognitive Biases That Distort Justice and Practical Safeguards',
        epistemicTag: 'I',
        bodyAr:
          'لا ينبع الجور دائمًا من نية خبيثة متعمدة، بل يتسلل في كثير من الأحيان عبر انحيازات إدراكية هادئة تزيّن لصاحبها أنه منصف وهو منحاز. من أبرزها الانحياز للمجموعة القريبة الذي يجعلنا نلتمس الأعذار لمن نألفهم ونحكم بالقسوة على المخالف، وانحياز التأكيد الذي ينتقي من الوقائع ما يوافق الانطباع الأول ويهمل القرائن المعاكسة، وأثر الهالة الذي يحكم على جميع أفعال شخص ما من خلال مهارته في جانب واحد أو شعبيته الاجتماعية. ولذلك يعوّد الفارس العادل نفسه على إبطاء الحكم وتطبيق اختبارات موضوعية بسيطة قبل إصدار أي قرار: كتخيل تبادل الأدوار لو كان الطرف الآخر قريبًا أو غريبًا، وتدوين الأدلة المؤيدة والمعارضة في عمودين واضحين، والاستعانة برأي شخص مستقل لا مصلحة له في النتيجة عند النزاعات المعقدة. فهذه الضوابط المتواضعة تحمي الإنصاف من أهواء اللحظة وتُحوّل العدل من شعار لفظي إلى عادة ذهنية راسخة.',
        bodyEn:
          'Unfairness rarely stems purely from deliberate malice; far more often it creeps in through quiet cognitive biases that flatter people into feeling objective while tilting their scales. Chief among them are in-group bias, which invents generous excuses for allies while judging outsiders harshly; confirmation bias, which cherry-picks facts validating an initial impression while discarding counter-evidence; and the halo effect, which lets a person’s charm, status, or talent in one domain blind observers to real flaws elsewhere. A principled person actively counters these traps by slowing down judgment and adopting simple checks: mentally reversing roles to ask whether the same verdict would hold if the person were a stranger or a loved one, listing supporting and opposing facts side by side, and consulting an impartial observer whenever stakes or emotions run high. Such modest safeguards shield fairness from passing impulses and turn justice from a slogan into a reliable mental habit.',
        citationIds: ['REF-I-001', 'REF-P-104'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن العدل يعني المساواة الحرفية في كل توزيع دون النظر إلى اختلاف الحاجات والجهود والمسؤوليات.',
      'تبرير الانحياز العاطفي للأقربين أو الأصدقاء بوصفه وفاءً، مع أن الوفاء الحقيقي لا ينفك عن الإنصاف.',
      'إصدار الأحكام من طرف واحد اعتمادًا على جودة الإلقاء أو القرب الشخصي قبل سماع الحجة المقابلة.',
    ],
    misconceptionsEn: [
      'Assuming justice always requires identical arithmetic shares while ignoring differences in need, effort, or responsibility.',
      'Excusing nepotism or partisan bias as loyalty, even though genuine loyalty never abandons fairness.',
      'Judging disputes after hearing only the most persuasive or familiar voice without granting equal hearing.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد منح الأبناء مبالغ مختلفة بحسب حاجتهم التعليمية أو الصحية إخلالًا بالعدل؟',
        a: 'لا؛ الإنصاف يميز بين النفقة الأساسية المرتبطة بالحاجة الفعلية والطارئة وبين الهبات والعطايا التي يُستحسن فيها التسوية المقرّرة أو التوضيح والرضا، مع حفظ مشاعر الجميع ومنع التفضيل العاطفي غير المبرر (وفي التفاصيل الفقهية الدقيقة يُرجع إلى المختصين).',
      },
      {
        q: 'كيف أكون عادلًا مع شخص أساء إليّ أو أختلف معه جذريًا؟',
        a: 'العدل معه لا يُلزمك بالصداقة القسرية أو التنازل عن حقك، بل يوجب ألا تكذب عليه أو تنسب له ما لم يفعل، وأن تقيم الموقف بوقائع ثابتة، وتعترف بأي حق ثابت له أو خطأ وقع منك أثناء الخلاف.',
      },
      {
        q: 'لماذا قد يشعر الناس بالظلم رغم أن النتيجة النهائية سليمة إداريًا أو قانونيًا؟',
        a: 'لأن إدراك العدالة يتأثر بالطريقة التي صُنع بها القرار (وضوح القواعد وسماع الصوت والاحترام والشفافية) بقدر تأثره بالنتيجة النهائية ذاتها.',
      },
    ],
    faqsEn: [
      {
        q: 'Is allocating different resources to children based on genuine medical or educational needs unfair?',
        a: 'No. Fairness distinguishes essential support tied to real need from discretionary gifts, where equal consideration and clear communication prevent resentment—specific jurisprudential questions belong to qualified scholars.',
      },
      {
        q: 'How can I remain just toward someone who wronged me or strongly disagrees with me?',
        a: 'Justice never forces premature friendship or surrendering legitimate rights. It simply forbids fabrication, exaggeration, or double standards—keeping evaluations factual while owning any fault on your own side.',
      },
      {
        q: 'Why do people sometimes feel treated unjustly even when an outcome is technically defensible?',
        a: 'Empirical research shows fairness perceptions depend heavily on process, voice, respectful tone, and transparent explanation—not solely on the final allocation.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-014', 'REF-P-104', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M08.B02.C01.S01.A06 — الرحمة (Mercy) [standard] (Primary anchor for OVL-01)
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A06': {
    articleId: 'M08.B02.C01.S01.A06',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (المدخل التأسيسي للرحمة في منظومة أخلاق الفارس والمرجع الأول في مصفوفة التداخل للرحمة). يفصل بين الرحمة الفاعلة وبين ضعف الحدود أو تعاطف الاحتراق، مستندًا إلى أبحاث سينغر وكليميكي (2014) ونيف (2003).',
    editorialNoteEn:
      'Phase 47 new authoring (foundational anchor for Mercy across Ethics of the Knight and primary reference in the Mercy overlap matrix). Distinguishes active compassion from weak boundaries or empathic distress, drawing on Singer & Klimecki (2014) and Neff (2003).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_mercy',
        headingAr: 'تأصيل مفهوم الرحمة الفاعلة وموقعها المرجعي في أخلاق الفارس',
        headingEn: 'Foundational Meaning of Active Mercy Within Knightly Ethics',
        epistemicTag: 'I',
        bodyAr:
          'تمثل الرحمة القلب النابض لمنظومة أخلاق الفارس كلها؛ فهي المعيار الذي يمنع القوة من التحول إلى بطش، والعدل من التحول إلى قسوة جافة، والالتزام الديني من الانقلاب إلى غلظة تُنفّر القلوب. ويُقصد بالرحمة في هذا المدخل التأسيسي: اللين الفاعل المقترن بالوعي والمسؤولية، الذي يلمس ضعف الآخر أو ألمه فيتحرك لرفع الضرر أو تخفيفه وحفظ الكرامة الإنسانية. وليست الرحمة عاطفة عابرة أو ضعفًا يُلغي الحدود والحقوق؛ فمن الخطأ الفادح تصوير الرحمة على أنها تساهل مع الظالم على حساب المظلوم، أو ترك الفوضى والإيذاء دون ردع نظامي عادل. بل إن الرحمة الواعية بالحق تحمي الضحية أولًا، وتردع المعتدي بقدر ما يمنع الضرر دون تشفٍ أو إذلال، وتجمع بين حزم القاعدة ولطف التعامل. ويعمل هذا المقال بوصفه المفهوم الأساسي الذي تحيل إليه الصفحات التطبيقية لاحقًا في مجالات التربية والزواج والرعاية الصحية والبيئة والرفق بالكائنات الحية دون تكرار التعريف التأسيسي في كل فرع.',
        bodyEn:
          'Mercy forms the living heart of knightly ethics: it prevents strength from turning cruel, keeps justice from hardening into cold rigidity, and protects religious commitment from becoming harshness that alienates hurting souls. Defined foundationally here, mercy is active, responsible gentleness that perceives another’s vulnerability or pain and moves thoughtfully to relieve harm while guarding human dignity. It is neither sentimental weakness nor the erasure of rights and limits. A costly misconception portrays mercy as excusing wrongdoers at victims’ expense or ignoring misconduct without fair accountability. Wise mercy always shields the vulnerable first, restrains aggression proportionately without vindictive humiliation, and unites firm standards with humane tone. Within the encyclopedia’s overlap architecture, this entry serves as the core conceptual anchor linked from applied discussions of mercy in parenting, marriage, clinical care, civic life, and animal welfare without duplicating foundational theory across every branch.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_mercy',
        headingAr: 'شمول الرحمة في القرآن والسنة الصحيحة',
        headingEn: 'Universality of Mercy in the Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'تتأسس الرسالة المحمدية في القرآن الكريم على مقصد الرحمة العالمية الشاملة: ﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾ (سورة الأنبياء: 107)، وتجمع آيات الرحمة بين سعتها في التعامل الإنساني وبين صيانتها من أي استغلال أو تضييع للحقوق. وفي السنة النبوية الصحيحة المتفق عليها، عن جرير بن عبد الله رضي الله عنه، يضع النبي صلى الله عليه وسلم معيارًا إنسانيًا جامعًا لا يخص طائفة دون أخرى في قوله: «لَا يَرْحَمُ اللَّهُ مَنْ لَا يَرْحَمُ النَّاسَ» (صحيح البخاري: 7376؛ صحيح مسلم: 2319). وتُبيّن لفظة «الناس» اتساع هذه الفضيلة لتشمل الصغير والكبير، والموافق والمخالف، والمخطئ المحتاج إلى توجيه، بل وتمتد في نصوص السنة الصحيحة إلى الرفق بالحيوان وحفظ البيئة من الإفساد. ومن الضبط المعرفي الواجب أن نُبقي دلالة هذه النصوص المعيارية التي تغرس خلق الرحمة منفصلةً منهجيًا عن الفرضيات العصبية والنفسية الحديثة المتعلقة بالتعاطف والرحمة، فلا نُسقط مصطلحات الدماغ المعاصرة على صياغة النص الشرعي.',
        bodyEn:
          'The Quran anchors the Prophetic mission in universal mercy reaching all creation: "And We have not sent you, except as a mercy to the worlds" (Surah al-Anbiya, 21:107). Scriptural mercy consistently unites breadth of compassion with protection of moral responsibility. In mutually agreed authentic Prophetic tradition narrated by Jarir ibn Abdullah, the standard extends unmistakably to all humanity: "Allah does not show mercy to the one who does not show mercy to people" (Sahih al-Bukhari 7376; Sahih Muslim 2319). The inclusive wording embraces young and old, insiders and outsiders, those who stumble and need wise correction—and extends across authentic prophetic guidance to gentleness toward animals and stewardship of nature. Rigorous methodology keeps these revealed normative imperatives clearly distinct from modern neuroscientific and psychological investigations into empathy and compassion, avoiding forced readings of contemporary brain models back into scriptural wording.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_mercy',
        headingAr: 'التراث المقاصدي وأبحاث علم الأعصاب الاجتماعي حول الفرق بين التعاطف والرحمة',
        headingEn: 'Classical Purposes of Mercy and Neuroscience Distinguishing Empathy from Compassion',
        epistemicTag: 'P',
        bodyAr:
          'ينبّه ابن مسكويه في «تهذيب الأخلاق» إلى أن رقة الطبع تحتاج إلى تقويم بالعقل كي لا تتحول إلى جزع عاجز يمنع مساعدة المتألم أو يعطّل إقامة الحق، بينما يرسخ الشاطبي في «الموافقات» مبدأ رفع الحرج ودفع الضرر بوصفهما روح التشريع الموازنة للتكاليف. وفي العلوم النفسية والعصبية المعاصرة، تقدّم تانيا سينغر وأولغا كليميكي تمييزًا بحثيًا بالغ الأهمية بين «التعاطف الانفعالي» الذي قد يقود إلى «ضيق تعاطفي» وإنهاك نفسي حين يغرق الإنسان في مشاركة ألم الآخر دون ضبط، وبين «الرحمة الفاعلة» التي تترافق مع مشاعر دفء ودعم ودافع إيجابي للمساعدة دون احتراق أو انسحاب. وتدعم هذه الرؤية أبحاث كريستين نيف حول «الرحمة بالذات»، التي تفصل بين القسوة الذاتية المضعفة وبين الاعتراف الهادئ بالقصور البشري بوصفه مدخلًا للتوازن والتعافي ومواصلة العطاء؛ مع توضيح أنها تختلف جذريًا عن التراخي الأخلاقي أو تبرير الأخطاء. وتُعد هذه الدراسات نماذج تجريبية قابلة للتحديث تكشف بعض الآليات النفسية والصحية للرحمة، ولا تُقدَّم كبديل عن التوجيه الشرعي أو الرعاية السريرية المتخصصة.',
        bodyEn:
          'Ibn Miskawayh cautions in Tahdhib al-Akhlaq that natural tenderness requires rational discipline lest it collapse into helpless distress that neither relieves suffering nor upholds justice. Al-Shatibi similarly places easing hardship and preventing harm at the core of ethical jurisprudence balancing moral duties. In contemporary affective neuroscience, Tania Singer and Olga Klimecki formulate an influential distinction between empathic distress—a painful, self-focused immersion in another’s suffering that fuels exhaustion and withdrawal—and compassion, which combines warm concern with resilient motivation to help without burnout. Complementing this work, Kristin Neff’s research on self-compassion distinguishes harsh self-condemnation from balanced acknowledgment of shared human imperfection, linking it with emotional regulation and sustained accountability rather than moral complacency or self-excuse. These peer-reviewed frameworks illuminate measurable psychological dynamics behind sustainable mercy while remaining evolving scientific models—neither proofs of religious ethics nor substitutes for licensed clinical care.',
        citationIds: ['REF-T-003', 'REF-T-009', 'REF-P-078', 'REF-P-069'],
      },
      {
        key: 'practice_mercy',
        headingAr: 'تجليات الرحمة اليومية وحمايتها من الاحتراق أو الاستغلال',
        headingEn: 'Everyday Expressions of Mercy Protected Against Burnout or Exploitation',
        epistemicTag: 'I',
        bodyAr:
          'تتأكد أصالة الرحمة حين تُترجم إلى سلوك ملموس في دوائر الحياة المتعددة دون منّ أو استعلاء. ففي الأسرة والتربية، تظهر في احتواء انفعالات الطفل قبل تصحيح خطئه، ومراعاة إرهاق الشريك والوالدين المسنين بتخفيف الأعباء اليومية الفعلية. وفي بيئة العمل والقيادة، تعني وضوح التوقعات والإنصات للظروف الإنسانية القاهرة دون ظلم بقية الفريق، وتجنب لغة الإهانة أو التهديد كوسيلة للإدارة. وفي الفضاء الاجتماعي، تشمل الرفق بالمخطئ المبتدئ، وحسن الضيافة للمختلف في الرأي أو الثقافة، والوقاية من الشماتة والسخرية في لحظات سقوط الآخرين. ولكي تبقى الرحمة مستدامة لا منهكة، يحتاج الإنسان إلى حدود واضحة تحميه من «الضيق التعاطفي» ومن الاستغلال العاطفي؛ فيقدم ما يستطيع بصدق ويلتمس الراحة والدعم لنفسه ويحيل الحالات التي تتجاوز طاقته إلى أهل الاختصاص. فالرحمة الحقيقية لا تطلب منك أن تحترق لإرضاء غيرك، بل أن تكون مصدر أمان متوازنًا يصون كرامتك وكرامة من حولك.',
        bodyEn:
          'Mercy proves genuine when expressed through concrete conduct free from condescension or ledger-keeping. In family life and parenting, it validates a child’s distress before guiding conduct and eases real daily burdens for exhausted spouses or aging parents. In leadership and workplaces, it unites clear expectations with humane flexibility during genuine hardship, rejecting humiliation or intimidation as management tools. In civic life, it offers patient room for learners to grow, hospitality toward people of differing backgrounds, and strict refusal to gloat over others’ failures. To remain sustainable rather than draining, mercy depends on steady boundaries that guard against empathic burnout and emotional exploitation: offering what one can give responsibly, tending to one’s own rest and support, and referring severe needs beyond personal capacity to qualified professionals. Authentic mercy never asks you to destroy yourself to appease others; it makes you a calm source of safety honoring both their dignity and your own.',
        bulletsAr: [
          'التمييز اليومي بين المشاركة الدافئة التي تدفع للمساعدة العملية وبين الغرق الانفعالي المنهك في ألم الآخر.',
          'تقديم التصحيح أو المحاسبة بصيغة تحفظ كرامة الإنسان وتهاجم السلوك الخاطئ لا جوهر الشخص.',
          'وضع حدود صحية لمقدمي الرعاية لحمايتهم من الاحتراق وتوزيع المسؤولية داخل الأسرة والمجتمع.',
          'رفض استخدام خطاب الرحمة للضغط على المتضرر كي يتنازل عن أمانه أو حقه القانوني أمام معتدٍ مستمر.',
        ],
        bulletsEn: [
          'Distinguishing warm, action-oriented concern from overwhelming emotional immersion that leads to exhaustion.',
          'Delivering accountability and correction against harmful behavior while keeping the person’s dignity intact.',
          'Maintaining sustainable rest and shared caregiving boundaries so helpers do not burn out silently.',
          'Refusing to weaponize calls for mercy to pressure victims into waiving safety or lawful protection against ongoing harm.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'mercy_power_and_limits',
        headingAr: 'اختبار الرحمة عند امتلاك القوة وحدود التسامح العاطفي',
        headingEn: 'The True Test of Mercy Under Power and Limits Against Harm',
        epistemicTag: 'I',
        bodyAr:
          'تُقاس أصالة الرحمة قياسًا صادقًا حين يمتلك الإنسان القدرة الفعلية على المعاقبة أو التجاهل أو التضييق ثم يختار الرفق والإنصاف دون منّ. فالمُجبَر على اللين بسبب الضعف لا يكشف خلقه بوضوح كما يكشفه صاحب السلطة في بيته أو إدارته أو مع من يحتاجون إلى توقيعه ومساعدته. وفي المقابل، فإن من أهم ضوابط النضج النفسي والشرعي عدم الانخداع بمظاهر «الرحمة المضللة» التي تُضحي بسلامة الضعيف لتجميل صورة القوي أو تجنّب الإحراج الاجتماعي؛ فالتهاون مع معتدٍ متكرر بدعوى الشفقة عليه هو في حقيقته قسوة مزدوجة على ضحاياه. ولذلك يوازن المربي والقائد الحكيم بين جناحين متلازمين: احتواء الإنسان المخطئ حين يبادر إلى التوقف والإصلاح، ووضع حواجز قانونية وأخلاقية واضحة توقف الأذى فورًا حين يصرّ صاحبه عليه. هذا التوازن الهادئ يمنع الرحمة من التحول إلى غطاء للفوضى، ويجعلها طاقة بناء وطمأنينة للجميع.',
        bodyEn:
          'Genuine mercy is most honestly measured when someone holds real power to punish, ignore, or press an advantage—and still chooses gentleness and equity without demanding praise. Politeness forced by helplessness reveals far less than how a person treats subordinates, children, elders, or anyone depending on their signature or goodwill. At the same time, moral and psychological maturity warns against deceptive sentimentality that sacrifices a victim’s safety to preserve appearances or avoid awkward confrontation. Excusing a persistent aggressor out of misplaced pity actually inflicts cruelty upon those left exposed to harm. Wise parents, educators, and leaders therefore hold two steady commitments together: welcoming genuine repair when someone acknowledges fault and changes conduct, while erecting firm, lawful safeguards immediately whenever harm persists. That calm equilibrium protects mercy from turning into permissiveness and anchors it as a durable force for human safety.',
        citationIds: ['REF-I-001', 'REF-P-078'],
      },
    ],
    misconceptionsAr: [
      'مساواة الرحمة بالضعف أو التغاضي عن الظلم أو تعطيل القوانين الحامية للضحايا.',
      'الظن بأن الرحمة بالذات تعني الأنانية أو تبرير التقصير والكسل، مع أنها تعني الاتزان لدوام العطاء والتعلم من الخطأ.',
      'الاعتقاد بأن على الإنسان الرحوم أن يحتمل كل أعباء الآخرين وحده حتى ينهار نفسيًا أو جسديًا.',
    ],
    misconceptionsEn: [
      'Equating mercy with weakness, excusing injustice, or suspending accountability that protects victims.',
      'Mistaking balanced self-compassion for selfishness or laziness rather than realistic accountability without self-cruelty.',
      'Assuming a compassionate person must carry everyone else’s burdens alone until physically or emotionally exhausted.',
    ],
    faqsAr: [
      {
        q: 'هل تتعارض الرحمة مع المحاسبة العادلة وتطبيق القانون؟',
        a: 'لا تتعارض معها بل تتكامل؛ فحماية الضعيف ومنع تكرار الظلم هما من أعظم صور الرحمة بالمجتمع، كما أن صون كرامة المذنب ومنعه من التمادي في الخطأ رحمة به نفسه وبغيره.',
      },
      {
        q: 'كيف أساعد شخصًا يتألم دون أن أستنزف نفسي عاطفيًا وأدخل في احتراق؟',
        a: 'ركز على الخطوة العملية الممكنة ضمن طاقتك بقلب دافئ وحدود زمنية واضحة، وتعلّم التفرقة بين تعاطف الفهم وبين حمل الألم عن صاحبه، ولا تتردد في توجيهه لدعم مهني متخصص عند الحاجة.',
      },
      {
        q: 'ما العلاقة بين هذا المدخل وبين موضوعات الرحمة في التربية والزواج والرعاية؟',
        a: 'يمثل هذا المقال المرجع التأسيسي للرحمة بوصفها قيمة مركزية؛ بينما تعرض المقالات التطبيقية الأخرى تفاصيل ممارستها في البيت والزواج والمستشفى والتعامل مع الكائنات الحية دون تكرار نفس التأصيل.',
      },
    ],
    faqsEn: [
      {
        q: 'Does mercy conflict with fair accountability or lawful consequences?',
        a: 'Not at all. Protecting the vulnerable and preventing repeated harm are core expressions of social mercy, and proportionate accountability avoids vindictive cruelty while upholding justice.',
      },
      {
        q: 'How can I support a hurting person without slipping into empathic burnout?',
        a: 'Focus on concrete, bounded steps within your real capacity, maintain healthy rest and emotional distinction, and gently connect persistent or severe distress to qualified professional care.',
      },
      {
        q: 'How does this entry relate to mercy in parenting, marriage, and caregiving?',
        a: 'It anchors the foundational concept of mercy within knightly ethics; domain-specific entries across the encyclopedia explore applied skills for family, marriage, care, and nature without duplicating core theory.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-009', 'REF-P-078', 'REF-P-069', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 6. M08.B02.C01.S01.A07 — حفظ العهد (Keeping Covenants) [standard]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A07': {
    articleId: 'M08.B02.C01.S01.A07',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). يعالج العقود والمواعيد والمواثيق مستندًا إلى دراسة روبنسون (1996) حول إخلال العقد النفسي ونموذج ماير وزملائه (1995) مع مراعاة حدود التعميم.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Examines contracts, schedules, and covenants citing Robinson (1996) on psychological contract breach and Mayer et al. (1995) on trust, noting contextual limits.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_covenants',
        headingAr: 'حفظ العهد بوصفه بنية المصداقية في العقود والمواعيد والمواثيق',
        headingEn: 'Keeping Covenants as the Architecture of Credibility in Contracts and Schedules',
        epistemicTag: 'I',
        bodyAr:
          'يتصل حفظ العهد بأمانة الكلمة، لكنه يتجاوز الوعد العاطفي العام إلى الالتزام المنضبط بكل اتفاق صريح أو ضمني يرتّب حقوقًا متبادلة وتوقعات واضحة بين الأطراف: كعقود العمل والبيع والإيجار، والمواثيق الأسرية والمهنية، والمواعيد الزمنية التي ينتظر الآخرون إنجازها لترتيب مصالحهم. وعندما يضعف حفظ العهد في مجتمع ما، ترتفع كلفة التفاوض والمراقبة وتتضخم النزاعات القضائية ويسود الحذر المرضي الذي يعطّل المبادرات النافعة. ويقتضي الضبط الأخلاقي هنا التمييز بين «الالتزام الجاد» وبين «التذرع بالاستثناءات»: فالأخلاق الفاضلة تحث على التخطيط الواقعي قبل التوقيع أو إعطاء الوعد، والمصارحة المبكرة عند حدوث قوة قاهرة أو عذر حقيقي يمنع التنفيذ. وفي المقابل، لا يُعد الالتزام بعقد باطل يقوم على الإكراه أو الغش أو إلحاق ضرر جسيم بالنفس أو الآخرين فضيلةً مطلقة؛ لأن العقود الشرعية والأخلاقية إنما تقوم على الرضا المعتبر والعدل وعدم الظلم.',
        bodyEn:
          'Keeping covenants builds directly upon verbal integrity, moving beyond vague goodwill toward disciplined fidelity to explicit and implicit agreements that create mutual rights and expectations: labor and commercial contracts, civic compacts, professional duties, and everyday schedules upon which others organize their lives. Whenever covenant-keeping erodes, transaction costs soar, supervision multiplies, litigation swells, and defensive distrust suffocates constructive initiatives. Ethical rigor distinguishes earnest commitment from casual excuse-making: it calls for sober capacity checks before giving one’s word, and prompt transparent communication whenever genuine unforeseen hardship blocks fulfillment. At the same time, fairness sets real boundaries: agreements extracted through coercion, deliberate deception, or severe unjust harm do not carry absolute moral sanctity, because legitimate covenants rest on informed consent, equity, and mutual safety.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_covenants',
        headingAr: 'تعظيم شأن العهد والعقود في القرآن والسنة الصحيحة',
        headingEn: 'Sanctity of Covenants and Contracts in Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يرفع القرآن الكريم حفظ العهد إلى أعلى درجات المسؤولية الإيمانية والإنسانية، إذ يأمر تعالى: ﴿وَأَوْفُوا بِعَهْدِ اللَّهِ إِذَا عَاهَدتُّمْ وَلَا تَنقُضُوا الْأَيْمَانَ بَعْدَ تَوْكِيدِهَا﴾ (سورة النحل: 91)، ويجعل الوفاء بالعقود علامة استقامة أساسية لا تتبدل باختلاف الطرف المتعاقد معه. وفي السنة النبوية الصحيحة المتفق عليها، عن عبد الله بن عمرو رضي الله عنهما، جعل النبي صلى الله عليه وسلم الغدر في العهد وإخلاف الوعد من أبرز خصال النفاق العملي: «أَرْبَعٌ مَنْ كُنَّ فِيهِ كَانَ مُنَافِقًا خَالِصًا... وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا عَاهَدَ غَدَرَ» (صحيح البخاري: 34؛ صحيح مسلم: 58). كما يحث الوحي على كتابة الديون والالتزامات وتوثيقها بالبينة والعدل في آيات المعاملات، حمايةً للعلاقات من النسيان وتقلب الأهواء وسوء الفهم. وتظل الأحكام الفقهية التفصيلية في فسخ العقود والجزاءات المالية والشروط الجزائية من اختصاص الفقه والقضاء المعتمد لا من اختصاص التأمل النفسي العام.',
        bodyEn:
          'The Quran elevates covenant fidelity to a supreme mark of moral accountability: "And fulfill the covenant of Allah when you have taken it, and do not break oaths after their confirmation" (Surah al-Nahl, 16:91), making honored agreements a baseline duty independent of personal preference. In mutually agreed authentic Prophetic tradition narrated by Abdullah ibn Amr, broken promises and betrayed covenants stand prominently among the four behavioral marks of practical hypocrisy: "when he promises, he breaks it; and when he makes a covenant, he acts treacherously" (Sahih al-Bukhari 34; Sahih Muslim 58). Scriptural guidance also encourages recording debts and agreements clearly with fair witnesses to guard relationships against forgetfulness, shifting feelings, and misinterpretation. Specific legal rulings governing contract rescission, penalties, or restitution belong to qualified jurisprudence and courts rather than general psychological reflection.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_covenants',
        headingAr: 'الدلالة المعجمية والمقاصدية وأثر إخلال «العقد النفسي» في الثقة',
        headingEn: 'Classical Legal Purpose and Empirical Effects of Psychological Contract Breach',
        epistemicTag: 'P',
        bodyAr:
          'في المعاجم التراثية، يوضّح الراغب الأصفهاني في «المفردات» أن العهد يجمع معنى حفظ الشيء ومراعاته حالًا بعد حال، وهو ما يميّزه عن النية العابرة غير الملتزَمة. كما يؤكد الشاطبي في «الموافقات» أن توثيق العقود وصونها من المقاصد الخادمة لحفظ المال والكرامة ومنع التنازع، وأن إخلاء المعاملات من الغش والجهالة يحقق الاستقرار النفسي والاجتماعي للجميع. وفي علم النفس الاجتماعي والتنظيمي المعاصر، تتبّعت ساندرا روبنسون في دراسة طولية مهمة كيف يؤدي إدراك «إخلال العقد النفسي»—أي الفجوة بين ما التزم به طرفٌ صراحةً أو ضمنًا وبين ما نفذه فعليًا—إلى تراجع حاد ومستمر في الثقة والأداء والمساهمة التطوعية، بل ويؤدي تراكم الثقة المسبقة أحيانًا إلى جعل صدمة الإخلال أشد وطأةً إذا غاب التفسير الصادق والتعويض العادل. وتتقاطع هذه النتيجة مع نموذج ماير وديفيس وسكورمان الذي يثبت أن النزاهة والاتساق بين القول والفعل يشكلان أحد الأعمدة الثلاثة للجدارة بالثقة. وتفرض الأمانة العلمية توضيح أن دراسة روبنسون ركّزت على علاقات التوظيف والموظفين الإداريين، ولذلك يُستأنس بنتائجها لفهم ديناميات التوقعات والعقود دون تعميمها ميكانيكيًا على كل ثقافة أو عقد أسري أو مدني.',
        bodyEn:
          'Lexically, al-Raghib al-Isfahani notes in al-Mufradat that the Arabic concept of covenant conveys continuous guarding and active stewardship over time, setting it apart from fleeting good intentions. Al-Shatibi similarly situates honored contracts within the protective purposes of Islamic jurisprudence—safeguarding wealth, preventing arbitrary disputes, and anchoring social predictability. Empirically, Sandra Robinson’s classic longitudinal study in Administrative Science Quarterly traced how perceived breach of the psychological contract—the gap between promised obligations and delivered reality—precipitates durable declines in trust, performance, and civic contribution. Crucially, the study showed how preexisting trust shapes interpretation and intensifies disappointment when breaches go unexplained or unrepaired. These findings align closely with Mayer, Davis, and Schoorman’s integrative trust model, where consistency between word and action anchors perceived integrity. Academic integrity requires noting scope limits: Robinson’s sample followed workplace managers and employees, so her findings offer helpful analogies for expectation management rather than universal laws governing every cultural or family compact.',
        citationIds: ['REF-T-010', 'REF-T-009', 'REF-P-105', 'REF-P-047'],
      },
      {
        key: 'practice_covenants',
        headingAr: 'مهارات صون المواعيد والعقود ومعالجة التعذّر بأمانة',
        headingEn: 'Practical Habits for Honoring Schedules, Contracts, and Unavoidable Delays',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل احترام العهد في الواقع عبر سلسلة قرارات صغيرة يومية تمنع التساهل المتراكم. الخطوة الأولى هي «اقتصاد الوعود»؛ فلا يمنح الإنسان وعدًا متسرعًا بدافع المجاملة أو الرغبة في إرضاء اللحظة قبل فحص جدوله وموارده الحقيقية. والخطوة الثانية هي «التوضيح والتوثيق»، بتسمية الموعد والتكلفة والنطاق والمعايير كتابةً وبأسلوب مبسط لا يترك ثغرات لسوء الفهم، وهو ما يجنّب الطرفين صدمة إخلال «العقد النفسي» غير المكتوب. والخطوة الثالثة هي «الانضباط الزمني»، إذ يشكّل احترام الوقت التزامًا خلقيًا يحترم عمر الآخرين والتزاماتهم؛ فإن طرأ عذر قاهر، يُبلَغ الطرف الآخر مبكرًا قدر الإمكان مع اعتذار واضح وبديل عملي محدد. أما عند تعثر تنفيذ عقد قائم، فالأخلاق الفاضلة تقدّم التفاوض المنصف أو جبر الضرر أو التحكيم العادل على المماطلة والاختفاء وقطع الاتصال.',
        bodyEn:
          'Respecting covenants grows out of modest, repeatable choices that prevent gradual drift. First comes economy of promises: refraining from hasty assurances offered merely to please in the moment before checking real calendar space and resources. Second comes clear written scoping—naming deadlines, costs, deliverables, and quality criteria plainly so hidden expectations never fester into silent breach. Third comes punctuality, honoring other people’s limited time and commitments; when genuinely unavoidable setbacks strike, notifying counterparts as early as possible with a frank apology and concrete revised plan preserves dignity. Whenever an existing agreement stalls, knightly ethics choose fair renegotiation, proportionate compensation, or impartial arbitration over evasion, stonewalling, or disappearing.',
        bulletsAr: [
          'مراجعة الطاقة والوقت الفعليين قبل إعطاء أي وعد جديد، واستبدال الوعود المطلقة بردود واضحة ومحددة.',
          'توثيق الاتفاقات المالية والمهنية المهمة كتابةً مع بيان النطاق والمواعيد وطريقة معالجة أي طارئ.',
          'المبادرة بالإبلاغ المبكر عن التأخير وتقديم بديل قابل للتنفيذ بدلًا من انتظار مطالبة الطرف الآخر.',
          'الالتزام بالوعد الصغير مع الأطفال والأسرة بنفس الجدية التي تُعامَل بها العقود التجارية الكبرى.',
        ],
        bulletsEn: [
          'Checking realistic time and capacity before saying yes, favoring honest specifics over vague assurances.',
          'Documenting significant financial and professional terms in plain writing, including contingency expectations.',
          'Disclosing unavoidable delays early with a concrete recovery option instead of waiting to be chased.',
          'Honoring small promises made to children and family with the same seriousness given to major contracts.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'repair_after_breach_covenants',
        headingAr: 'إصلاح الثقة بعد إخلال غير مقصود وتمييزه عن المماطلة المزمنة',
        headingEn: 'Repairing Trust After Unintended Breach Versus Chronic Default',
        epistemicTag: 'I',
        bodyAr:
          'لما كان الإنسان معرضًا للنسيان أو الظروف القاهرة والمرض والأزمات الاقتصادية، فإن حفظ العهد لا يقتضي الكمال المستحيل بقدر ما يقاس بكيفية التصرف حين يقع تعثر فعلي. فالفرق الجوهري بين خطأ عابر وبين ثقافة الاستخفاف بالعهود يظهر في ثلاثة مؤشرات عملية: سرعة الإفصاح الصادق قبل أن يكتشف الطرف الآخر المشكلة وحده، وتحمّل المسؤولية المباشرة دون إلقاء اللوم على الشركاء أو الظروف بصورة كيدية، وتقديم تعويض أو إعادة جدولة عادلة تُشعر المتضرر بأن حقه محفوظ لا مؤجل إلى أجل مجهول. كما يُدرك العاقل متى تكون الاتفاقات الشفهية الغامضة مصدرًا لتوقعين مختلفين غير متوافقين، فيبادر إلى مراجعة الفهم المشترك وتصحيحه بلطف قبل تفاقم الاحتكاك. وعند التعامل مع شخص يتكرر منه نقض المواثيق دون مبرر أو إصلاح، فإن الحكمة تقضي بحماية النفس والمال عبر تقليل الاعتماد عليه وتفعيل الضمانات المكتوبة والقانونية دون تشهير أو غضب مدمر.',
        bodyEn:
          'Because human beings remain vulnerable to illness, economic shocks, and honest oversight, covenant-keeping does not demand impossible perfection; it shows its true metal in how someone responds when a genuine stumble happens. Three practical markers separate an isolated lapse from habitual disregard for commitments: prompt disclosure before the other party discovers the failure alone, straightforward ownership without blaming external scapegoats, and concrete compensation or fair rescheduling demonstrating that the other party’s rights remain respected rather than shelved indefinitely. Thoughtful partners also notice when ambiguous verbal understandings breed conflicting expectations and clarify terms gently before tension escalates. Conversely, when someone repeatedly breaks agreements without cause or repair, sound prudence protects time, trust, and livelihood through clear written safeguards, measured boundaries, and reduced reliance—always without vindictive gossip or bitterness.',
        citationIds: ['REF-I-001', 'REF-P-105'],
      },
    ],
    misconceptionsAr: [
      'التعامل مع المواعيد والالتزامات الشفهية الصغيرة وكأنها ليست عهودًا تستوجب الوفاء والاعتذار عند الإخلال.',
      'الاعتقاد بأن إعطاء وعد غير واقعي إرضاءً للناس أليق من الاعتذار المهذب المبكر عن قبول المهمة.',
      'الظن بأن السكوت والاختفاء عند العجز عن التنفيذ أهون من المصارحة الصريحة وإعادة التفاوض العادل.',
    ],
    misconceptionsEn: [
      'Treating casual schedules and spoken commitments as exempt from serious fidelity or respectful apology when missed.',
      'Assuming it is more polite to give an unrealistic promise than to decline honestly up front.',
      'Thinking silence or ghosting after missing an obligation is kinder than frank disclosure and fair renegotiation.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد تأخير تسليم بسيط أو التخلّف عن موعد لقاء إخلالًا بحفظ العهد؟',
        a: 'إذا تكرر بلا عذر أو إشعار مسبق فهو تهاون يضر بالموثوقية ويستنزف وقت الآخرين؛ أما العذر الطارئ مع المبادرة بالاعتذار والإشعار المبكر فيحفظ الاحترام المتبادل ويُخرج الفعل من باب الغدر.',
      },
      {
        q: 'ماذا أفعل إذا وجدت أن اتفاقًا قديمًا أصبح مجحفًا أو متعذرًا بسبب تغيّر الظروف؟',
        a: 'تُعرض الوقائع بشفافية لطلب إعادة التفاوض العادل أو التراضي على تعديل موثق، وعند تعذر التوافق يُحتكم إلى جهة وساطة أو قضاء مختص بدلًا من النقض المفاجئ من طرف واحد.',
      },
      {
        q: 'لماذا ينصح العلماء والباحثون بتوثيق الاتفاقات حتى بين الأقارب والأصدقاء؟',
        a: 'لأن التوثيق لا يعكس سوء الظن، بل يحمي المودة من ضعف الذاكرة واختلاف التفسير ويمنع نشوء «إخلال التوقعات الضمنية» التي تُفسد العلاقات الوثيقة بصمت.',
      },
    ],
    faqsEn: [
      {
        q: 'Does arriving late or missing a modest deadline violate covenant-keeping?',
        a: 'When habitual and unannounced, it erodes reliability and disrespects others’ time. An unforeseen setback paired with prompt notice and a sincere apology preserves mutual respect rather than signaling betrayal.',
      },
      {
        q: 'What should I do if an older agreement becomes unworkable due to major changed circumstances?',
        a: 'Present the facts transparently to request fair renegotiation or mutual amendment; if consensus fails, seek impartial mediation or lawful adjudication rather than unilateral surprise abandonment.',
      },
      {
        q: 'Why do both classical ethics and modern research advise documenting terms even among friends and kin?',
        a: 'Documentation expresses care rather than distrust—it protects affection from fading memory and conflicting assumptions before unspoken expectations silently sour close bonds.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-010', 'REF-P-105', 'REF-P-047', 'REF-I-001'],
  },
};
