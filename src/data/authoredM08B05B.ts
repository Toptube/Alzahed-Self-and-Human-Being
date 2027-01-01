import type { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 50 (v50.0.0) — Volume VIII, Book 5 (M08.B05): المجتمع المتصالح (The Reconciled Society)
 * Part B: Entries A06 through A09 (4 of 9 newly authored entries in M08.B05).
 * Strict epistemic separation (Q / S / T / P / I), zero script mixing, zero raw IDs/HTML/inline bullets.
 */

const PHASE50_DATE = '2027-01-01';

export const AUTHORED_M08_B05_B: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 6. M08.B05.C01.S01.A06 — الإنصاف (Equity & Fairness) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A06': {
    articleId: 'M08.B05.C01.S01.A06',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يركز على الإنصاف بوصفه ميزان الموضوعية والتحرر من الهوى والمحسوبية، والتمييز بين الإنصاف الفكري والمالي والاجتماعي وبين المساواة الشكلية.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Centers on equity and fairness as disciplined impartiality free of favoritism, clearly distinguishing nuanced fairness from rigid mechanical sameness.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_equity',
        headingAr: 'معنى الإنصاف الدقيق والفرق بينه وبين المساواة الشكلية',
        headingEn: 'Defining Equity and Fairness Beyond Mechanical Sameness',
        epistemicTag: 'I',
        bodyAr:
          'الإنصاف هو إعطاء كل ذي حق حقه بدقة وموضوعية وتجرد من الهوى والمحسوبية، مع مراعاة الفروق الواقعية والظروف الخاصة التي تجعل المعاملة الواحدة المتطابقة أحيانًا غير عادلة في نتيجتها. ولهذا يفرّق الفكر الأخلاقي بين «المساواة الشكلية» التي توزع الشيء ذاته آليًا بصرف النظر عن الحاجة أو الجهد أو القدرة، وبين «الإنصاف» الذي يزيل الحواجز غير العادلة ويمنح كل إنسان ما يناسب موقعه واستحقاقه وحاجته الفعلية للوصول إلى تكافؤ حقيقي. كما يتجلى الإنصاف بوضوح في الميزان الفكري والشخصي؛ أي أن تعترف لخصمك بصوابه حين يصيب، وأن تحاسب نفسك وقريبك بالمعيار نفسه الذي تحاسب به الغريب، وأن تمتنع عن اختزال إنسان كامل أو مشروع ضخم في هفوة عابرة.',
        bodyEn:
          'Equity and fairness denote rendering each person their due with disciplined impartiality free of favoritism, taking genuine differences in context, effort, and need into account where identical treatment alone would yield unjust results. Thoughtful ethics therefore separates mechanical sameness—handing out the exact same measure blindly regardless of barrier or contribution—from true fairness that removes unfair obstacles and aligns duties, support, and rewards proportionally. Fairness equally governs thought and speech: acknowledging a critic’s valid point plainly, holding oneself and loved ones to the same standard applied to strangers, and refusing to reduce a person’s whole character or work to a single mistake.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_equity',
        headingAr: 'الإنصاف الداخلي وحب الخير للناس في القرآن والسنة',
        headingEn: 'Scriptural Anchor for Impartial Fairness and Reciprocity',
        epistemicTag: 'Q',
        bodyAr:
          'يأمر القرآن الكريم بالإنصاف حتى حين يصطدم مع العاطفة الشخصية أو القرابة في سورة النساء (4:135)، ويمدح المنصفين في التقدير العلمي والأخلاقي الذين لا يبخسون الناس أشياءهم ولا يغمطون أهل الفضل حقوقهم، وينهى عن التطفيف في المكيال والميزان الذي يرمز لكل كيل مزدوج يطلب الحق كاملًا لنفسه وينتقصه عند غيره (سورة المطففين: 1–3). وفي السنة النبوية الصحيحة يختصر النبي صلى الله عليه وسلم جوهر الإنصاف النفسي والاجتماعي في القاعدة الذهبية المتفق عليها: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ» (صحيح البخاري: 13؛ وصحيح مسلم: 45). ومن يزن أقواله وقراراته بهذا الميزان البسيط الصادق يتحرر سريعًا من الكيل بمكيالين.',
        bodyEn:
          'The Quran presses fairness directly against self-interest and favoritism (Surah al-Nisa, 4:135) and rebukes double standards sharply through the image of defrauders who demand full measure for themselves while short-changing others (Surah al-Mutaffifin, 83:1–3). Authentic Prophetic tradition compresses the heart of personal and social fairness into a timeless golden rule: "None of you truly believes until he loves for his brother what he loves for himself" (Sahih al-Bukhari 13; Sahih Muslim 45). Placing one’s judgments, critiques, and allocations honestly inside that mirror rapidly exposes subtle double standards.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_equity',
        headingAr: 'ميزان الإنصاف والاعتدال في التراث الأخلاقي الإسلامي',
        headingEn: 'Classical Ethical Reflections on Balance and Self-Fairness',
        epistemicTag: 'T',
        bodyAr:
          'يصف ابن حزم في «الأخلاق والسير» الإنصاف بأنه من أعز الأخلاق وأصعبها على النفس لأنه يقتضي قهر الأنانية والاعتراف بالحق حتى لو كان ضد هوى المرء أو مصلحته العاجلة، ويرى أن من لم ينصف الناس من نفسه أولًا فلن يستطيع إقامة العدل بينهم. ويؤكد المحاسبي في «الرعاية» أهمية محاسبة النية عند التقييم والعتاب؛ لأن الحسد أو التنافس قد يلبس ثوب النقد الموضوعي ليقلل من شأن ناجح أو يعظّم خطأ منافس. أما ابن مسكويه في «تهذيب الأخلاق» فيربط الإنصاف بفضيلة الاعتدال العقلي والنفسي، حيث يوزن كل أمر بقدره الحقيقي دون إفراط في المدح أو تفريط وظلم في الذم.',
        bodyEn:
          'Ibn Hazm describes fairness in his ethics as one of the rarest and most demanding virtues because it requires subduing ego to admit truth even against personal preference or pride—noting that nobody incapable of fairness from themselves can judge others evenly. Al-Muhasibi counsels careful scrutiny of inner motives before critiquing peers, warning how quiet envy often disguises itself as objective evaluation to shrink a rival’s merit. Ibn Miskawayh grounds fairness firmly inside rational moderation, weighing actions proportionally without flattering exaggeration or harsh disparagement.',
        citationIds: ['REF-T-001', 'REF-T-003', 'REF-T-004'],
      },
      {
        key: 'empirical_research_equity',
        headingAr: 'أدلة العدالة التنظيمية والإجرائية في تعزيز الرضا والتعاون',
        headingEn: 'Empirical Evidence on Fairness, Voice, and Workplace Trust',
        epistemicTag: 'P',
        bodyAr:
          'يؤكد التحليل التلوي الواسع لكولكيت وزملائه (2001) عبر ربع قرن من الأبحاث التنظيمية أن إدراك الأفراد للإنصاف في توزيع المكافآت والمهام، وفي شفافية الإجراءات، وفي الاحترام المتبادل، يرتبط بقوة بارتفاع الرضا والثقة والانتماء والالتزام الطوعي داخل المؤسسات، بينما يولّد الشعور بالمحسوبية أو الكيل بمكيالين تآكلًا سريعًا في الدافعية وزيادة في التغيب والنزاع. وتدعم مراجعة تايلر (2003) الأثر ذاته على المستوى العام والمجتمعي؛ إذ يتقبل الناس حتى القرارات الصعبة أو غير الموافقة لرغباتهم بدرجة أكبر حين يشعرون أن العملية كانت محايدةً وصادقةً ومستعدةً لسماع حجتهم. وتبقى هذه النتائج مؤشرات وصفية ترشد تصميم القواعد اليومية.',
        bodyEn:
          'Colquitt and colleagues’ meta-analysis spanning twenty-five years of organizational research (2001) documents strong reliable links between perceived fairness—in outcomes, procedures, explanations, and interpersonal respect—and heightened trust, job satisfaction, and voluntary citizenship, whereas perceived favoritism fuels disengagement, grievances, and turnover. Tyler’s review (2003) reinforces the same principle across civic life: people accept even disappointing outcomes far more willingly when convinced the decision process remained neutral, honest, and attentive to their perspective. Epistemically, these empirical findings guide fairer organizational habits without reducing fairness to mere perception management.',
        citationIds: ['REF-P-104', 'REF-P-125'],
      },
      {
        key: 'practical_equity_habits',
        headingAr: 'تمارين عملية لممارسة الإنصاف في التقييم والحوار والعمل',
        headingEn: 'Practical Exercises for Fair Evaluation, Dialogue, and Work',
        epistemicTag: 'I',
        bodyAr:
          'ينمو الإنصاف بالتدريب العملي لا بمجرد التمني. ومن أنفع قواعده «اختبار تبديل الأدوار»: أن يتخيل المرء نفسه مكان الطرف الآخر قبل إصدار حكم أو توزيع عبء أو كتابة تقييم مهني، فيسأل هل كنت سأرضى بهذه اللغة وهذا المعيار لو طُبق عليّ أو على ولدي؟ وفي الحوارات والخلافات الفكرية يُعد ذكر نقطتين إيجابيتين أو صحيحتين من كلام المخالف قبل نقد نقطة الخلاف تمرينًا فعالًا يهذّب النفس ويمنع التحيز الكلي. كما تضمن الإدارة المنصفة توحيد معايير التقدير والمكافأة والفرص، مع إتاحة الترتيبات التيسيرية العادلة لمن يحتاج دعمًا خاصًا ليشارك على قدم المساواة الفعلية.',
        bodyEn:
          'Fairness strengthens through steady daily habits rather than vague intentions. One dependable tool is role reversal: pausing before issuing a critique, grade, or task assignment to ask whether the same tone and standard would feel fair if applied to oneself or one’s child. During intellectual disagreements, naming one genuine strength in a counterpart’s position before contesting differences softens partisan reflex. Inside teams and classrooms, pairing uniform merit criteria with reasonable accommodations ensures differences in starting barriers never lock capable people out of fair opportunity.',
        bulletsAr: [
          'تطبيق اختبار «عكس الأدوار» قبل النقد أو التقييم أو توزيع المهام والامتيازات.',
          'الفصل بين مشاعر القرب الشخصي أو الود وبين موضوعية القرار الإداري أو المالي أو التربوي.',
          'ذكر مواطن الصواب والجهد لدى المخالف بأمانة عند مناقشة الأخطاء أو أوجه القصور.',
          'مراجعة القرارات والنتائج دوريًا لاكتشاف أي انحياز خفي يميل لصالح فئة أو أسلوب محدد.',
        ],
        bulletsEn: [
          'Apply the role-reversal test before criticizing, grading, or allocating responsibilities and rewards.',
          'Keep personal affection or annoyance strictly separate from objective administrative or financial decisions.',
          'Acknowledge real effort and valid points fairly even when critiquing errors or disagreements.',
          'Audit recurring decisions periodically to uncover unspoken biases favoring particular styles or circles.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'equity_as_trust_anchor',
        headingAr: 'الإنصاف بوصفه صمام أمان يمنع الكراهية والانقسام',
        headingEn: 'Fairness as a Safeguard Against Resentment and Division',
        epistemicTag: 'I',
        bodyAr:
          'لا يغضب الإنسان في كثير من الأحيان من مجرد قلة نصيبه أو خسارة فرصة بمقدار ما ينجرح من شعور الإقصاء والمحاباة وتبدّل الميزان باختلاف الأسماء. وحين تسود ثقافة الإنصاف الصادق في الأسرة بين الأبناء، وفي المدرسة بين الطلبة، وفي العمل بين الموظفين، يتلاشى التناحر الخفي والحسد المدمر، ويشعر الجميع بأن الجهد الشريف يُقدَّر وأن الخطأ يُعالَج بالمعيار نفسه على الجميع، فتغدو القلوب أقدر على التعاون والتصالح والرضا. ويتجلى نضج الإنصاف أيضًا في التعامل مع النقد والحوار العام؛ إذ يتحرر المنصف من القراءة الانتقائية التي تضخّم زلة المخالف وتتغاضى عن عشر محاسن له، كما يقاوم إغراء التضخيم العاطفي عند تأييد من يحب أو يشاركه الرأي. ومن أبرز علامات النضج الأخلاقي أن يعترف المرء بخطئه بنفسه متى ظهر الدليل الصحيح، وأن يصحح حكمًا سابقًا ظلم فيه غيره علنًا وبشجاعة هادئة. فهذه الشجاعة الفكرية لا تُنقص من هيبة الإنسان بل تضاعف مصداقيته، وتحول النقاشات والخلافات في البيت والجامعة والمجتمع إلى مساحة تعلم مثمرة تقوم على الحق والموضوعية لا على الانتصار للذات.',
        bodyEn:
          'People rarely resent a modest share or missed promotion half as deeply as they resent double standards, whispered favoritism, and shifting rules bent for familiar names. Wherever steady fairness takes root—among siblings at home, students in classrooms, or peers across a workplace—corrosive envy and quiet cynicism retreat. Confidence that honest effort counts equally for everyone frees hearts to cooperate warmly, celebrate others’ wins, and settle disagreements calmly. Mature fairness shines equally brightly in public debate and everyday judgment: refusing selective reading that magnifies one slip in a rival while excusing identical flaws in an ally, and resisting hype when praising friends. Perhaps its highest mark appears when someone openly corrects an earlier unfair assumption the moment clearer evidence surfaces. Far from weakening standing, that quiet intellectual courage deepens lasting credibility—turning household, campus, and civic disagreements into constructive exchanges guided by truth and proportion rather than wounded pride. Practiced consistently across ordinary choices, equity transforms fragile politeness into durable mutual respect, ensuring both newcomers and veteran voices experience proportional hearing, transparent evaluation, and dignified standing within the wider community.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن الإنصاف يقتضي معاملة الجميع بطريقة متطابقة حرفيًا حتى عند اختلاف الظروف والحاجات.',
      'تبرير تفضيل القريب أو الصديق في التقييم أو التوظيف بمسمى الوفاء والمروءة.',
      'الظن بأن الإنصاف مع المخالف يمنع الاعتراض على أخطائه أو يضعف الموقف المبدئي.',
    ],
    misconceptionsEn: [
      'Assuming fairness demands identical treatment regardless of real barriers, roles, or needs.',
      'Excusing favoritism toward relatives or close friends in hiring or grading as personal loyalty.',
      'Imagining fairness toward critics softens principled disagreement or hides genuine errors.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط فارق بين المساواة والإنصاف؟',
        a: 'المساواة تعطي الجميع المقدار نفسه شكلًا، بينما يراعي الإنصاف الفروق الواقعية والحواجز والاحتياجات ليصل كل إنسان إلى فرصة عادلة واستحقاق حقيقي.',
      },
      {
        q: 'كيف أنصف شخصًا أختلف معه بشدة أو لا أميل إليه شخصيًا؟',
        a: 'افصل تقييمك لفكرته وسلوكه عن شعورك نحوه، واقتصر على الحقائق القابلة للتحقق، وطبق المعيار نفسه الذي تقبله لنفسك أو لصديقك المقرب.',
      },
      {
        q: 'هل المحاباة البسيطة داخل الفريق تضر فعلًا ببقية الأعضاء؟',
        a: 'نعم؛ فالأبحاث التنظيمية تؤكد أن أبسط صور الكيل بمكيالين تضعف الثقة وتدفع الكفاءات إلى الانسحاب النفسي أو البحث عن بيئة أكثر إنصافًا.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the simplest way to explain equality versus equity?',
        a: 'Equality gives everyone the exact same share on paper, while equity adjusts for real differences and unfair barriers so everyone meets fair standards with genuine opportunity.',
      },
      {
        q: 'How can I stay fair toward someone I strongly disagree with or dislike?',
        a: 'Separate factual evaluation of actions and arguments from personal feelings, rely on verifiable standards, and apply the identical test you would accept for a close friend.',
      },
      {
        q: 'Does small everyday favoritism genuinely damage a team?',
        a: 'Yes. Organizational research consistently finds that even modest double standards erode trust rapidly, pushing capable contributors toward quiet withdrawal or departure.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-003', 'REF-T-004', 'REF-P-104', 'REF-P-125', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M08.B05.C01.S01.A07 — الإصلاح بين الناس (Peacemaking & Mediation) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A07': {
    articleId: 'M08.B05.C01.S01.A07',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يعالج قواعد الوساطة والإصلاح العادل بين الناس، مع تصنيف الحساسية كمرتفعة (elevated) لتثبيت موانع الوساطة القاطعة في العنف الفعلي والتهديد والابتزاز وعدم فرض الصلح القسري.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Outlines principled mediation and peacemaking standards, classified as elevated sensitivity to enforce strict exclusions against informal mediation amid active violence, coercion, or forced truce.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_peacemaking',
        headingAr: 'الإصلاح بين الناس بوصفه وساطةً عادلةً لا إسكاتًا للخلاف',
        headingEn: 'Peacemaking as Principled Mediation, Not Silencing Conflict',
        epistemicTag: 'I',
        bodyAr:
          'الإصلاح بين الناس مبادرة أخلاقية ومدنية راقية تهدف إلى تهدئة الخصومات، واستعادة التواصل السلمي، وبناء اتفاق عادل يحفظ الحقوق والكرامة بين طرفين أو مجموعتين متنازعتين. ومن الأخطاء الشائعة الخلط بين الإصلاح الحقيقي وبين «الصلح الشكلي» الذي يضغط على الطرف الأضعف للتنازل القسري عن حقه من أجل إنهاء الإحراج الاجتماعي بسرعة. فالمصلح الحكيم ليس متعاطفًا مع طرف على حساب آخر ولا مجبرًا للناس على علاقات قسرية غير آمنة، بل هو وسيط محايد نزيه يساعد الأطراف على التعبير عن مخاوفهم بوضوح، وتفكيك سوء الفهم، والوصول إلى تسوية واقعية ومستدامة تصون الأمان والعدل معًا.',
        bodyEn:
          'Peacemaking and mediation represent disciplined civic work aimed at cooling disputes, restoring safe dialogue, and shaping equitable agreements that preserve dignity and rights between conflicted individuals or groups. A common distortion confuses genuine peacemaking with hasty, cosmetic truces pressuring the weaker party into surrendering rightful claims merely to quiet embarrassment. A wise mediator neither sides with status nor forces people into unsafe reconciliation; serving as an impartial, trustworthy facilitator, the mediator helps each party voice core needs clearly, untangle misunderstandings, and craft realistic terms that protect both safety and fairness durably.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_peacemaking',
        headingAr: 'فضل الإصلاح بالعدل في القرآن الكريم والسنة الصحيحة',
        headingEn: 'Quranic Mandate for Just Reconciliation and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم الإصلاح بين المتنازعين بالعدل صراحةً فلا يجيز التسوية القائمة على الظلم؛ فيقول الله تعالى: ﴿فَأَصْلِحُوا بَيْنَهُمَا بِالْعَدْلِ وَأَقْسِطُوا ۖ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾ (سورة الحجرات: 9)، ويصف الإصلاح بين الناس بأنه من أعظم أبواب الخير (سورة النساء: 114). وفي السنة النبوية الصحيحة يبيّن النبي صلى الله عليه وسلم أن نقل الكلمة الطيبة لتقريب القلوب ليس من الكذب المذموم: «لَيْسَ الْكَذَّابُ الَّذِي يُصْلِحُ بَيْنَ النَّاسِ فَيَنْمِي خَيْرًا أَوْ يَقُولُ خَيْرًا» (صحيح البخاري: 2692؛ وصحيح مسلم: 2605). غير أن الفهم الصحيح لهذا الحديث يمنع تمامًا استخدامه ذريعةً لتزوير الحقائق القانونية، أو التستر على الجرائم والاعتداءات، أو طمس حقوق الضحايا.',
        bodyEn:
          'The Quran binds peacemaking inseparably to justice rather than expediency: "Make settlement between them in justice and act justly. Indeed, Allah loves those who act justly" (Surah al-Hujurat, 49:9), praising sincere efforts restoring peace as among the noblest goods (Surah al-Nisa, 4:114). Authentic Prophetic tradition affirms gracious discretion when softening hardened hearts: "He is not a liar who reconciles between people and conveys or says something good" (Sahih al-Bukhari 2692; Sahih Muslim 2605). Careful ethical reading equally guards against abusing that allowance: it never permits falsifying legal evidence, concealing active abuse or crimes, or erasing legitimate claims owed to victims.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_peacemaking',
        headingAr: 'شروط المصلح العادل ومراعاة السياق في التراث الإسلامي',
        headingEn: 'Classical Safeguards for Impartial, Truthful Mediation',
        epistemicTag: 'T',
        bodyAr:
          'يضع الشاطبي في «الموافقات» قاعدةً مقاصديةً رفيعةً تقضي بأن درء المفسدة العظمى ورفع الضرر الواقع مقدمان على جلب المآلات الشكلية، ولذا لا يُقَر صلحٌ يحلّ حرامًا أو يحرم حلالًا أو يُقر ظلمًا مستمرًا. كما يؤكد ابن مسكويه في «تهذيب الأخلاق» أن إصلاح ذات البين يتطلب حلمًا واتزانًا انفعاليًا يمنع الوسيط من الانسياق وراء غضب أحد الطرفين أو التحيز للسان الأقوى حجةً أو الأرفع جاهًا. ويلفت الغزالي في «إحياء علوم الدين» نظر المصلح إلى حفظ الأسرار التي تُقال على انفراد أثناء الوساطة، وعدم تحويل مجلس الإصلاح إلى ساحة تفاخر أو تصفية حسابات قديمة تزيد الجروح اتساعًا.',
        bodyEn:
          'Al-Shatibi grounds settlement ethics in overarching legal purpose: preventing concrete harm takes strict priority over cosmetic harmony, so no truce remains valid if it legitimizes injustice or erases clear rights. Ibn Miskawayh stresses emotional steadiness and patience in peacemakers, warning against siding automatically with the louder voice, sharper debater, or higher social status. Al-Ghazali highlights strict confidentiality over private disclosures shared during mediation so efforts to heal never turn into fresh gossip or reopened wounds.',
        citationIds: ['REF-T-003', 'REF-T-005', 'REF-T-009'],
      },
      {
        key: 'empirical_research_peacemaking',
        headingAr: 'أدلة العدالة التصالحية والعدالة الإجرائية في تسوية النزاعات',
        headingEn: 'Empirical Evidence on Restorative Justice and Fair Mediation',
        epistemicTag: 'P',
        bodyAr:
          'يقدّم التحليل التلوي للاتيمر وداودن ومويز (2005) حول ممارسات العدالة التصالحية دليلًا مشجعًا ومحددًا: إذ ترتبط جلسات الوساطة التصالحية الطوعية والمنظمة بارتفاع رضا الضحايا والجناة على السواء، وتحسن الالتزام بالاتفاقات، وتراجع نسبي في معدلات تكرار الإساءة مقارنةً بالمسارات التقليدية وحدها — مع التحذير البحثي المهم من أثر الاختيار الطوعي وضرورة الكفاءة العالية للوسيط. وتنسجم مع ذلك مراجعة تايلر (2003) التي تبيّن أن إتاحة صوت متكافئ للأطراف وضمان حياد الوسيط والاحترام المتبادل ترفع شرعية التسوية واستقرارها على المدى الطويل. وتظل هذه النتائج خاصةً بالنزاعات الآمنة الطوعية ولا تنطبق على الجرائم الخطرة أو العنف المستمر.',
        bodyEn:
          'The meta-analysis by Latimer, Dowden, and Muise (2005) on restorative justice programs documents encouraging yet measured outcomes: structured, voluntary restorative mediation correlates with stronger satisfaction among both harmed parties and offenders, higher agreement compliance, and modest reductions in recidivism compared with standard tracks alone—alongside an explicit methodological caution regarding self-selection bias and facilitator skill. Tyler’s procedural justice synthesis (2003) reinforces why: giving parties balanced voice, neutrality, and respectful dignity turns settlements into agreements people willingly honor over time. Crucially, empirical support covers safe, voluntary disputes—never active abuse or dangerous coercion.',
        citationIds: ['REF-P-108', 'REF-P-125'],
      },
      {
        key: 'practical_mediation_protocol',
        headingAr: 'بروتوكول الوساطة الآمنة وموانع الإصلاح غير الرسمي القاطعة',
        headingEn: 'Safe Mediation Steps and Absolute Exclusions Against Coercion',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ المصلح الرشيد بفحص «الأمان أولًا» قبل أي خطوة؛ إذ تحظر الأخلاق والمهنية تمامًا عقد جلسات وساطة غير رسمية في حالات العنف الجسدي أو الأسري النشط، أو التهديد بالانتقام، أو الابتزاز، أو اختلال القوة الجسيم الذي يرهب أحد الطرفين، حيث تتقدم الحماية الطبية والأمنية والقانونية الرسمية على كل اعتبار. وفي النزاعات الآمنة الطوعية تُدار الوساطة بخطوات واضحة: الاستماع المنفرد والمحايد لكل طرف لحفظ السرية وتهدئة الانفعال، ثم تحديد نقاط النزاع الواقعية بعيدًا عن الاتهامات المطلقة، ثم جمع الطرفين متى قبلا بطواعية مع قواعد حديث محترمة، ثم كتابة اتفاق محدد بآليات متابعة عادلة لا تعتمد على النيات الغامضة وحدها.',
        bodyEn:
          'Responsible mediation begins with a strict safety screen before scheduling a single joint conversation. Informal mediation is categorically unsafe and prohibited amid active physical or domestic violence, credible threats, extortion, coercion, or severe power imbalances silencing one party; in all such settings, formal medical, protective, and lawful oversight channels take absolute priority. Inside safe, voluntary disputes, principled mediation follows clear steps: listening privately and impartially to each side to cool emotions and verify confidentiality, narrowing vague accusations into specific solvable issues, convening voluntarily under agreed speaking rules, and recording concrete terms with realistic follow-through rather than vague promises.',
        bulletsAr: [
          'وقف الوساطة غير الرسمية فورًا وإحالة الأمر للقنوات القانونية والحمائية عند وجود عنف أو تهديد.',
          'التأكد من حياد الوسيط وعدم وجود مصلحة شخصية أو انحياز قبلي أو أسري لأحد الطرفين.',
          'حفظ أسرار الجلسات الفردية وعدم نقل العبارات المستفزة أو المقتطعة لإشعال التوتر.',
          'تثبيت شروط الاتفاق بوضوح وواقعية وموعد مراجعة، دون إجبار المتضرر على التسامح القسري.',
        ],
        bulletsEn: [
          'Refuse informal mediation immediately and refer to lawful protective channels amid violence or threats.',
          'Confirm genuine neutrality free of personal stake, family bias, or conflicting obligations.',
          'Guard private disclosures strictly without carrying provocative quotes back and forth.',
          'Write clear, realistic settlement terms with review dates—never coercing premature forgiveness.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'rebuilding_trust_after_dispute',
        headingAr: 'تحويل الأزمات والنزاعات إلى فرصة لنضج العلاقات والمجتمع',
        headingEn: 'Turning Managed Disputes into Mature Civic Resilience',
        epistemicTag: 'I',
        bodyAr:
          'لا وجود لأسرة أو مؤسسة أو مجتمع يخلو تمامًا من الخلافات، بل إن الفارق الجوهري بين المجتمع المتصالح والمجتمع الممزق يكمن في طريقة إدارة الخلاف حين يقع. فحين يجد الناس وسطاء حكماء نزهاء، وأعرافًا ترفض التشهير وتحترم الخصوصية، وقوانين تحمي الأمان وترد الحقوق دون محاباة، تتحول النزاعات اليومية من شرارات تمزق الأسر والجيران إلى مناسبات يتعلم فيها الجميع الإنصات وتعديل التوقعات وترميم الثقة على أسس أمتن وأكثر صدقًا. ويحتاج المصلحون أنفسهم إلى صيانة حدودهم الأخلاقية والمهنية: عدم التحول إلى قضاة يصدرون أحكامًا ملزمة خارج صلاحيتهم، وعدم التدخل حيث تغيب الثقة أو الرغبة الصادقة في التفاهم، والاعتراف المتواضع بأن بعض النزاعات المعقدة تتطلب محامين مرخصين أو محاكم مختصة أو مختصين نفسيين ومجتمعيين مؤهلين. وحين يعمل الإصلاح الأخلاقي العادل جنبًا إلى جنب مع القانون المهني العادل، يجد الضعيف ملاذًا آمنًا، وتجد الخلافات اليومية مخرجًا كريمًا يمنع تراكم الضغائن ويصون تماسك النسيج الإنساني جيلًا بعد جيل.',
        bodyEn:
          'No family, workplace, or city escapes disagreement entirely; the real divide between a reconciled society and a fractured one lies in how disputes are handled when they erupt. Wherever communities nurture steady impartial mediators, reject gossip during conflict, and maintain trustworthy laws securing safety and rights, ordinary friction stops spiraling into generational feuds. Instead, well-managed conflict becomes a school teaching people to listen closely, clarify expectations, and rebuild trust on sturdier, more honest footing. Wise peacemakers equally honor clear limits around their own role: never acting as unauthorized judges issuing binding verdicts, stepping back when voluntary trust is absent, and recognizing candidly when complex legal, financial, or trauma-laden conflicts require licensed attorneys, formal courts, or trained clinical and family specialists. Where principled community mediation works respectfully beside trustworthy law, vulnerable parties remain genuinely safe and ordinary disputes find dignified resolution before quiet bitterness hardens across generations. Peace earned through candor, voluntary consent, and safeguarded rights lasts far longer than silence enforced by social pressure.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن الإصلاح يقتضي الضغط على المظلوم للتنازل عن حقه مقابل تهدئة الموقف سريعًا.',
      'توسيع معنى «المداراة في الإصلاح» لتبرير الكذب في الشهادات أو إخفاء الاعتداءات والجرائم.',
      'الظن بأن الوساطة العائلية غير الرسمية تصلح لحل حالات العنف الأسري أو التهديد الفعلي.',
    ],
    misconceptionsEn: [
      'Assuming peacemaking requires pressuring injured parties to surrender rights for rapid calm.',
      'Stretching gracious discretion into excusing false testimony or hiding crimes and ongoing abuse.',
      'Believing informal family mediation safely resolves active domestic violence or credible threats.',
    ],
    faqsAr: [
      {
        q: 'متى يجب الامتناع فورًا عن التدخل كوسيط عائلي أو اجتماعي؟',
        a: 'عند وجود عنف بدني أو تهديد أو ابتزاز أو خوف أحد الطرفين من الأذى، أو عندما يكون للوسيط مصلحة شخصية أو انحياز واضح يمنعه من الحياد؛ فالأولوية حينها للسلامة والجهات المختصة.',
      },
      {
        q: 'هل يُشترط في نجاح الإصلاح عودة العلاقة كما كانت تمامًا؟',
        a: 'لا؛ قد ينجح الإصلاح بتنظيم حدود محترمة وتصفية الحقوق وإنهاء الأذى المتبادل والعداوة، حتى لو اختار الطرفان الإبقاء على مسافة هادئة وآمنة.',
      },
      {
        q: 'كيف يتجنب الوسيط أن يتحول إلى طرف في النزاع؟',
        a: 'بالالتزام بالاستماع المتوازن، وتجنب إصدار أحكام متسرعة أو نقل العبارات الجارحة، وإبقاء القرار النهائي في يد الطرفين ضمن حدود العدل والأمان.',
      },
    ],
    faqsEn: [
      {
        q: 'When must someone step back immediately from informal mediation?',
        a: 'Whenever active violence, threats, extortion, fear of retaliation, or personal bias exist—immediate safety and formal protective or legal services strictly replace informal brokerage.',
      },
      {
        q: 'Does successful settlement require restoring full closeness immediately?',
        a: 'No. Fair peacemaking may succeed by clarifying rights, stopping mutual harm, and agreeing on calm respectful boundaries even when parties choose healthy distance.',
      },
      {
        q: 'How does a mediator avoid becoming entangled as a rival in the dispute?',
        a: 'Practice balanced listening, withhold premature verdicts, never relay insulting remarks, and keep final voluntary ownership with the parties within justice and safety.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-005', 'REF-T-009', 'REF-P-108', 'REF-P-125', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 8. M08.B05.C01.S01.A08 — المسؤولية المشتركة (Shared Stewardship) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A08': {
    articleId: 'M08.B05.C01.S01.A08',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يركز على تكامل الأدوار وحوكمة الموارد والمنافع المشتركة بين المواطن والمؤسسة والمجتمع المدني، دون تكرار تفاصيل «المسؤولية المجتمعية» الفردية في الكتاب الرابع.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Centers on complementary accountability and governance of shared commons across citizens, civic associations, and institutions without duplicating individual civic habits from Book 4.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_stewardship',
        headingAr: 'المسؤولية المشتركة بوصفها تكاملًا بين المواطن والمؤسسة',
        headingEn: 'Shared Stewardship as Complementary Action Across Society',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل «المسؤولية المشتركة» بوصفها نموذج شراكة وتكامل في إدارة الشأن العام والموارد المشتركة، استكمالًا لمفهوم المسؤولية الفردية في الكتاب السابق. وتتحقق المسؤولية المشتركة حين يتجاوز المجتمع حالة إلقاء اللوم المتبادل بين المواطن والمؤسسة، ليدرك أن أمان الحي وجودة التعليم وحماية المياه والبيئة وصحة الأسواق ونجاح الإغاثة أمور تتطلب تآزر ثلاث حلقات متكاملة: وعي الفرد والأسرة بأمانة الاستخدام والرقابة الذاتية، ودور المجتمع المدني والجمعيات والمبادرات المحلية في التنظيم والتقريب، ومسؤولية الدولة والمؤسسات العامة في سن القوانين العادلة وتوفير البنية الأساسية والمحاسبة الشفافة دون فساد أو إقصاء.',
        bodyEn:
          'Complementing individual civic habits, shared stewardship examines how communities and institutions co-govern public life and common resources together. It moves beyond endless blame-shifting between residents and authorities by recognizing that neighborhood safety, clean water, fair markets, reliable schools, and effective relief rely on three interlocking rings: conscientious families practicing restraint and care, civic associations bridging local needs and trust, and accountable public institutions enacting fair laws, sustaining infrastructure, and enforcing oversight transparently without corruption or exclusion.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_stewardship',
        headingAr: 'الاستخلاف والرعاية المتكاملة في القرآن الكريم والسنة الصحيحة',
        headingEn: 'Quranic Stewardship and Shared Prophetic Accountability',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس القرآن الكريم لمسؤولية الإنسان عن عمارة الأرض وصيانة الموارد المشتركة وعدم الإفساد فيها بعد إصلاحها، ويرسم مبدأ الشورى والتشاور في إدارة الشأن العام حفظًا لتعدد الرؤى وتفاديًا للاستبداد. وفي السنة النبوية الصحيحة يجمع النبي صلى الله عليه وسلم كل دوائر المسؤولية في حديث واحد متكامل متفق عليه: «كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْؤُولٌ عَنْ رَعِيَّتِهِ»؛ فذكر الحاكم، وولي الأسرة، والمرأة في بيتها، والعامل في مال موكّله (صحيح البخاري: 893؛ وصحيح مسلم: 1829). وهذا التقسيم الدقيق يثبت أن الأمانة المشتركة لا تلغي اختصاص كل دور ولا تبيح الفوضى، بل تحمّل كل موقع نصيبه العادل من الرعاية والمحاسبة.',
        bodyEn:
          'The Quran frames human presence on earth as accountable stewardship forbidding corruption of shared ecological and civic balance, paired with mutual consultation in public affairs to protect collective wisdom from unchecked whim. Authentic Prophetic tradition gathers every sphere of shared duty into one crisp, mutually agreed rule: "Every one of you is a shepherd and is responsible for those under their care"—explicitly naming public leaders, household stewards, and workers entrusted with assets (Sahih al-Bukhari 893; Sahih Muslim 1829). Clear allocation of roles ensures shared responsibility never dissolves into blurry confusion; every station carries proportional care and accountability.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_stewardship',
        headingAr: 'مبدأ المصلحة الكلية وتكامل الطبقات والمهن في التراث',
        headingEn: 'Classical Thought on Nested Duties and Public Welfare',
        epistemicTag: 'T',
        bodyAr:
          'يُبرز الشاطبي في «الموافقات» مفهوم «الواجبات الكفائية» التي ينهض بها المجتمع كتلةً واحدةً لتأمين الطب والتعليم والحرفة والقضاء والإغاثة؛ بحيث يكون تقصير الجميع مفسدةً عامة، ويكون قيام المؤهلين بها أمانًا للمجتمع بأسره. ويؤكد ابن خلدون في «المقدمة» أن انتظام الملك والعمران يرتبط بتوازن السلطة مع مصالح الرعية وثقة الناس في الأسواق والمعايش، لأن انفراد جهة واحدة بالاستئثار يقتل روح المشاركة والرقابة الأهلية. كما يرى الراغب الأصفهاني في «المفردات» أن معنى الأمانة يتسع لحفظ الموارد والمنافع المشتركة باعتبارها ودائع لا يجوز استنزافها للأهواء العاجلة على حساب الأجيال القادمة.',
        bodyEn:
          'Classical legal theory captures shared stewardship elegantly through collective obligations (fard kifayah): al-Shatibi explains that communities bear joint responsibility to ensure vital functions—medicine, education, fair trade, adjudication, and relief—stand covered by qualified hands, protecting everyone when fulfilled and harming everyone when neglected. Ibn Khaldun observes in his Prolegomena that durable society balances formal authority with thriving civic initiative and trustworthy markets, warning that monopolized power hollows out local initiative. Al-Raghib al-Isfahani broadens trustworthiness conceptually to treat common resources as entrusted deposits never meant for reckless depletion at future generations’ expense.',
        citationIds: ['REF-T-009', 'REF-T-010', 'REF-T-014'],
      },
      {
        key: 'empirical_research_stewardship',
        headingAr: 'قواعد حوكمة الموارد المشتركة والفاعلية الجماعية علميًا',
        headingEn: 'Empirical Governance Principles for Shared Commons',
        epistemicTag: 'P',
        bodyAr:
          'في دورية «ساينس»، يقدّم ديتز وأوستروم وستيرن (2003) خلاصةً رائدةً حول كيفية نجاح المجتمعات البشرية في حماية الموارد والمنافع المشتركة دون الوقوع في «مأساة الاستنزاف»؛ إذ تبيّن الأدلة الميدانية أن النجاح لا يتحقق بخصخصة كاملة أو بفرض مركزي منفصل عن السكان فقط، بل عبر حوكمة «متداخلة متعددة المستويات» تجمع الحوار التحليلي مع أصحاب المصلحة، والمراقبة الشفافة الموثوقة، وتدرج المساءلة، والمرونة للتعلم من التغيرات. وتدعم دراسة سامبسون وزملائه (1997) الدور ذاته على مستوى الأحياء السكنية، حيث تثمر الشراكة الواثقة بين السكان والمؤسسات أمانًا أعلى وتراجعًا في الفوضى والعنف. وتبقى هذه النتائج أطرًا تحليليةً تُكيَّف بحسب خصوصية كل مجتمع.',
        bodyEn:
          'In their landmark Science review, Dietz, Ostrom, and Stern (2003) synthesize decades of empirical research explaining how communities sustain shared commons without falling into tragic exhaustion. Durable success rarely flows from pure privatization or isolated top-down command alone; it flourishes under nested, adaptive governance weaving inclusive stakeholder dialogue, transparent monitoring, graduated accountability, and flexible rule updates alongside formal oversight. Reinforcing that insight at neighborhood scale, Sampson, Raudenbush, and Earls (1997) link shared local trust paired with willingness to act constructively to lower disorder and violence. Epistemically, these empirical principles guide context-sensitive governance rather than one-size-fits-all blueprints.',
        citationIds: ['REF-P-126', 'REF-P-123'],
      },
      {
        key: 'practical_shared_governance',
        headingAr: 'آليات عملية لتفعيل المسؤولية المشتركة في الأحياء والمنظمات',
        headingEn: 'Practical Mechanisms for Co-Stewardship in Neighborhoods and Teams',
        epistemicTag: 'I',
        bodyAr:
          'تتحول المسؤولية المشتركة من شعار إلى واقع قابل للقياس حين تتوفر قنوات شفافة للمعلومات والمشاركة والمساءلة. ففي الحي أو المدرسة أو الجمعية يساعد نشر الميزانيات والأهداف بوضوح، وإشراك المستفيدين في تحديد الأولويات، وتخصيص لجان صغيرة للمتابعة الدورية، والتبليغ المنظم عن أعطال المرافق ومخاطر السلامة، على سد الفجوة بين المخططين والممارسين. كما تحفظ الشراكة الناضجة التوازن بين الرقابة الإيجابية والحدود القانونية، فلا يتحول المواطن إلى رقيب فضولي أو منفذ عقوبات بنفسه خارج القانون، بل شريك نزيه يبني ويُبلّغ ويدعم الحلول المستدامة.',
        bodyEn:
          'Shared stewardship moves from inspiring slogan to measurable impact when clear channels link information, voice, and accountability. Across neighborhoods, schools, and associations, publishing budgets and goals transparently, inviting residents to help rank local priorities, forming small rotating oversight committees, and reporting infrastructure hazards systematically bridge the gap between planners and daily users. Mature partnership equally protects legal boundaries: conscientious citizens collaborate, monitor transparently, and notify lawful authorities rather than acting as self-appointed enforcers outside fair rules.',
        bulletsAr: [
          'إشراك الأطراف المتأثرة فعلًا في حوار منظم قبل اعتماد القرارات المتعلقة بالمرافق المشتركة.',
          'إتاحة التقارير الدورية والبيانات الأساسية بشفافية لرفع الثقة وتقليص الشائعات والريبة.',
          'اعتماد تدرج عادل في المساءلة يبدأ بالتنبيه والتصحيح قبل الجزاءات الرسمية.',
          'احترام حدود القانون وتكامل الأدوار بين الفرد والمجتمع المدني والمؤسسات الرسمية.',
        ],
        bulletsEn: [
          'Involve affected residents in structured dialogue before adopting changes to shared facilities.',
          'Publish periodic updates and core budgets transparently to nurture trust and undercut rumors.',
          'Use graduated accountability starting with clear guidance and correction before harsh penalties.',
          'Respect lawful boundaries separating civic cooperation from unauthorized self-policing.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'stewardship_for_future_generations',
        headingAr: 'أمانة المستقبل: استدامة الموارد والبيئة وحقوق الأجيال القادمة',
        headingEn: 'Intergenerational Trust: Sustaining Commons for Future Lives',
        epistemicTag: 'I',
        bodyAr:
          'أعمق اختبار للمسؤولية المشتركة لا يتعلق بتقاسم منافع اليوم فقط، بل بحفظ حق أجيال لم تولد بعد في ماء نقي، وهواء سليم، وموارد طبيعية متوازنة، ومؤسسات جديرة بالثقة. فالمجتمع الذي يلتهم حاضره بالهدر والفساد وتآكل الأمانة ينقل لأبنائه ديونًا ماديةً وبيئيةً ومعنويةً ثقيلة. وفي المقابل، فإن تبني ثقافة الاستخلاف الراشد — التي تجمع بين الانتفاع المعتدل والترشيد والصيانة والشفافية — يجعل كل جيل يُسلم وطنه ومجتمعه للجيل الذي يليه أشد تماسكًا وأكثر خصوبةً وأمانًا. ولا تقتصر هذه المسؤولية على القضايا الكبرى البعيدة؛ بل تبدأ في التفاصيل اليومية القريبة: المحافظة على نظافة المدارس والحدائق والمواصلات العامة، وترشيد استهلاك الماء والطاقة والغذاء، والمبادرة بإصلاح أو التبليغ عن المخاطر الميدانية التي تهدد سلامة المارة والأطفال، ودعم الكفاءات الشابة والمؤسسات الجادة التي تخدم المصلحة العامة. وعندما يتحول هذا الوعي إلى عادة متوارثة يرى فيها الأبناء قدوةً صادقةً من آبائهم ومعلميهم ومسؤوليهم، يصبح المجتمع أقدر على تجاوز الأزمات المناخية والاقتصادية والصحية بروح متماسكة واثقة لا تعرف اللامبالاة أو انتظار المجهول، وبإدراك عميق أن الصالح العام ملك مشترك لا ينمو إلا بأمانة الجميع.',
        bodyEn:
          'The deepest test of shared stewardship reaches beyond dividing today’s resources fairly; it guards the rightful inheritance of generations not yet born—clean water, breathable air, balanced ecosystems, and dependable institutions. Societies consuming the present through waste, corruption, and short-term self-interest hand steep financial, ecological, and moral debts to their own children. Cultivating balanced trusteeship—moderate use, routine maintenance, transparency, and patient investment—allows every generation to pass shared homes forward stronger, fairer, and more habitable than they received them. Such stewardship never belongs solely to distant summits or national agencies; it begins inside concrete everyday habits: caring for shared schools, parks, and transit; moderating water, energy, and food waste; reporting local hazards threatening pedestrians and children; and backing trustworthy civic efforts that strengthen neighborhood life. When younger generations watch parents, educators, and leaders model consistent care side by side, societies gain durable resilience to weather ecological, economic, and public-health shocks together rather than drifting into cynicism and passive waiting. Shared prosperity lasts only when every citizen treats common goods as entrusted wealth worth guarding faithfully for those who come next.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الشراكة المجتمعية تبرر تنازل المؤسسات الرسمية عن واجباتها القانونية أو تحميل المواطنين عبئها وحدهم.',
      'الظن بأن حماية الموارد المشتركة لا تنجح إلا بالرقابة الأمنية المشددة دون حوار ومشاركة أهلية.',
      'توسيع معنى المسؤولية المشتركة لإباحة تدخل الأفراد في شؤون الآخرين الخاصة خارج القانون.',
    ],
    misconceptionsEn: [
      'Assuming civic participation excuses public institutions from fulfilling core legal responsibilities.',
      'Believing shared resources can only be protected through heavy policing without local dialogue or trust.',
      'Misreading stewardship as permission for unauthorized surveillance or intrusion into neighbors’ private lives.',
    ],
    faqsAr: [
      {
        q: 'كيف تتوزع المسؤولية المشتركة بين الفرد والمؤسسة دون تداخل مربك؟',
        a: 'ينهض الفرد بالالتزام اليومي والترشيد والتطوع والتبليغ المنظم، والمجتمع المدني بالتنسيق والمبادرات الأهلية، والمؤسسات الرسمية بالقوانين العادلة والبنية التحتية والرقابة المحاسبية.',
      },
      {
        q: 'ما المقصود بمأساة استنزاف الموارد المشتركة؟',
        a: 'هي تدهور منفعة عامة كالمياه أو المرافق أو الثقة عندما يتصرف كل طرف بمنطق المصلحة العاجلة المنفردة دون قواعد متفق عليها أو مراقبة عادلة تحمي استدامة المورد.',
      },
      {
        q: 'هل تنجح المبادرات الأهلية إذا غابت الشفافية المالية؟',
        a: 'لا تدوم طويلًا؛ إذ تؤكد الأبحاث والخبرات أن المراقبة الشفافة وتحديث البيانات للأعضاء هما أهم شرط للحفاظ على الاستمرارية والثقة.',
      },
    ],
    faqsEn: [
      {
        q: 'How should duties divide between citizens, associations, and public institutions?',
        a: 'Citizens practice daily care, moderation, and lawful reporting; civic groups organize local bridge-building; public institutions enact fair laws, maintain shared infrastructure, and oversee accountability.',
      },
      {
        q: 'What causes exhaustion of shared public resources?',
        a: 'Depletion accelerates whenever everyone optimizes immediate private gain without mutually respected rules, transparent monitoring, and fair consequences.',
      },
      {
        q: 'Can local stewardship initiatives survive without transparent finances?',
        a: 'Rarely for long. Empirical research highlights clear, accessible monitoring and honest reporting as cornerstones sustaining public trust and participation.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-010', 'REF-T-014', 'REF-P-123', 'REF-P-126', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 9. M08.B05.C01.S01.A09 — أثر الأخلاق في ازدهار المجتمعات (Ethics & Societal Flourishing) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A09': {
    articleId: 'M08.B05.C01.S01.A09',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (إغلاق الكتاب الخامس من المجلد الثامن: المجتمع المتصالح — 9/9). يركّب العلاقة التاريخية والاجتماعية والاقتصادية بين الأمانة والثقة والعدل وبين ازدهار العمران واستدامته دون تبسيط سببي مخل.',
    editorialNoteEn:
      'Phase 50 new authoring (closing Volume VIII, Book 5: The Reconciled Society — 9/9). Synthesizes historical, sociological, and institutional evidence connecting trustworthiness, justice, and civic ethics to societal flourishing without simplistic determinism.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_flourishing',
        headingAr: 'كيف تصبح الأخلاق بنيةً تحتيةً غير مرئية للازدهار؟',
        headingEn: 'Ethics as the Invisible Infrastructure of Societal Flourishing',
        epistemicTag: 'I',
        bodyAr:
          'يتوهم بعض الناس أن ازدهار المجتمعات يصنعه وفرة المال أو التقدم التقني وحدهما، وأن الأخلاق مجرد زينة ثقافية أو شأن شخصي لا علاقة له بحركة الاقتصاد والعلم والعمران. غير أن النظر التاريخي والاجتماعي المتوازن يكشف حقيقةً مختلفةً: الأخلاق الجماعية — كالصدق والأمانة والوفاء بالعهود والعدل والإتقان والتعاون — تمثل البنية التحتية غير المرئية التي تسمح للمال والتقنية والقانون بالعمل أصلًا. فكلما ارتفع منسوب الثقة والأمانة انخفضت كلفة المعاملات والرقابة والنزاعات القضائية، واتجهت طاقات العقول نحو الابتكار والإنتاج والتعليم بدل أن تُستنزف في التحوط من الغش والاحتيال. ومع ذلك ينبغي الحذر من التبسيط؛ فالازدهار ثمرة تفاعل مركب بين الأخلاق والمؤسسات العادلة والمعرفة والسياسات الرشيدة.',
        bodyEn:
          'Prosperity is sometimes mistaken for a purely material equation solved by capital or technology alone, treating ethics as private ornament disconnected from science, trade, or public life. Balanced historical and social analysis points elsewhere: shared virtues—honesty, keeping promises, craftsmanship, justice, and fair cooperation—function as invisible infrastructure letting money, tools, and laws actually work. Wherever baseline trust runs high, transaction costs, fraud losses, and defensive litigation fall dramatically, releasing human energy toward learning, building, and care instead of endless guarding against deceit. Careful scholarship also avoids simplistic reductionism: lasting flourishing emerges where living ethics interlock with sound institutions, education, and prudent stewardship.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_flourishing',
        headingAr: 'الارتباط بين الاستقامة والأمان والنماء في القرآن والسنة',
        headingEn: 'Scriptural Connection Between Integrity, Security, and Flourishing',
        epistemicTag: 'Q',
        bodyAr:
          'يقرّر القرآن الكريم سننًا حضاريةً وأخلاقيةً متماسكةً تربط بين صلاح العمل والعدل والوفاء وبين الطمأنينة والبركة والبقاء في الأرض؛ فيقرر أن العدل والأمانة يثبتان أركان المجتمع، وأن الظلم والترف الفاسد والبغي تستجلب الضعف والاضطراب والزوال، وأن الله لا يصلح عمل المفسدين. وفي السنة النبوية الصحيحة يجمع النبي صلى الله عليه وسلم جوهر الرسالة الأخلاقية في قوله: «إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ» (أُشير توثيقيًا إلى أنه في مسند أحمد والأدب المفرد، لا في الصحيحين)، ويؤكد في صحيح مسلم (2553) أن «الْبِرُّ حُسْنُ الْخُلُقِ»، وفي الصحيحين: «إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا» (صحيح البخاري: 6035؛ وصحيح مسلم: 2321). فالخلق الحسن هنا أساس بناء الإنسان والعمران معًا.',
        bodyEn:
          'The Quran sets out durable moral patterns linking justice, fulfilled trusts, and steady integrity to security, collective vitality, and endurance—while portraying systemic corruption, arrogant excess, and injustice as forces unraveling communities from within. Authentic Prophetic tradition centers moral refinement at the heart of faith: "Righteousness is good character" (Sahih Muslim 2553), and "The best among you are those with the finest character" (Sahih al-Bukhari 6035; Sahih Muslim 2321). (Documentation note: the widely known narration "I was sent only to perfect noble/righteous character" is preserved in Musnad Ahmad and al-Adab al-Mufrad, distinct from the two Sahih collections.) Sound ethics therefore anchors human dignity and thriving community together.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_flourishing',
        headingAr: 'سنن الصعود والانحدار العمراني عند علماء التراث الإسلامي',
        headingEn: 'Classical Theories of Moral Decline and Civilizational Growth',
        epistemicTag: 'T',
        bodyAr:
          'قدّم ابن خلدون في «المقدمة» قراءةً تأسيسيةً مبكرةً لعلاقة الأخلاق بدورة العمران؛ موضحًا أن المجتمعات تبدأ صعودها بالتعاضد والبساطة والشجاعة والأمانة والعدل، ثم تبدأ بوادر التراجع حين يستشري الترف المفرط والأنانية والفساد وتُهدر الأموال العامة ويطغى الظلم على التجارة والزراعة والعلم. ويؤكد ابن مسكويه في «تهذيب الأخلاق» أن غاية الأخلاق الفردية لا تنحصر في نجاة الفرد وحده بل تتكامل في «الخير المشترك للمدينة»، لأن الإنسان يعيش في كنف تعاون الفضلاء. ويشرح الشاطبي في «الموافقات» أن انتظام المصالح الخمس في مجتمع ما هو الثمرة الواقعية لتوازن الأخلاق والتشريع معًا.',
        bodyEn:
          'Ibn Khaldun formulated one of history’s earliest sociological models tracing civilizational arcs to shared ethics: societies climb through solidarity, disciplined simplicity, courage, honesty, and fair protection, yet unravel once extravagance, selfishness, corruption, and extortion erode trust in farming, trade, and scholarship. Ibn Miskawayh similarly ties personal virtue directly to the common good of the city, reminding readers that moral refinement ripens inside mutual flourishing. Al-Shatibi frames the harmony of universal safeguards—life, intellect, dignity, livelihood, and faith—as the tangible harvest where living ethics and fair law reinforce one another.',
        citationIds: ['REF-T-003', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'empirical_research_flourishing',
        headingAr: 'الدراسات الاقتصادية والاجتماعية المقارنة للثقة والأعراف المدنية',
        headingEn: 'Cross-Country Empirical Evidence on Trust and Prosperity',
        epistemicTag: 'P',
        bodyAr:
          'في الاقتصاد المؤسسي المقارن، وجد ناك وكيفر (1997) في دورية «كوارترلي جورنال أوف إيكونوميكس» ارتباطًا موجبًا ذا دلالة إحصائية بين ارتفاع «رأس المال الاجتماعي» — مقاسًا بالثقة المتبادلة بين الغرباء والأعراف المدنية كرفض الغش والالتزام بالوعود — وبين تحسن معدلات الاستثمار والأداء الاقتصادي عبر دول متعددة، لا سيما حيث توجد حماية قانونية واضحة للعقود. وتدعم مراجعة ديتز وأوستروم وستيرن (2003) ومراجعة راند ونواك (2013) الآلية نفسها من زاويتين متكاملتين: فالتعاون والشفافية والمساءلة تخفف الهدر وتسمح للمجتمعات بحماية ثرواتها المشتركة عبر الزمن. وتؤكد الأمانة العلمية أن هذه العلاقات إحصائية وتفاعلية لا تجعل الأخلاق وحدها بديلًا عن المؤسسات أو الكفاءة التقنية.',
        bodyEn:
          'In comparative institutional economics, Knack and Keefer (1997) found significant cross-country associations linking stronger social capital—generalized trust among strangers and civic norms honoring promises over cheating—with higher investment and stronger economic growth, especially alongside reliable legal contract enforcement. Viewed together with Dietz, Ostrom, and Stern’s governance synthesis (2003) and Rand and Nowak’s cooperation review (2013), empirical literature illuminates a consistent thread: honesty, transparency, and fair accountability lower waste and sustain collective assets over decades. Methodological humility remains vital: these associations never cast ethics as a solo replacement for sound policy, capital, or technical competence.',
        citationIds: ['REF-P-127', 'REF-P-126', 'REF-P-124'],
      },
      {
        key: 'practical_ethics_multiplier',
        headingAr: 'كيف تتحول الفضائل اليومية إلى عائد اجتماعي ملموس؟',
        headingEn: 'Translating Everyday Virtues into Measurable Civic Dividends',
        epistemicTag: 'I',
        bodyAr:
          'يعجز الفرد أحيانًا عن تخيل كيف يؤثر صدقه في فاتورة صغيرة أو إتقانه في عمل مكتبي على مستقبل وطنه كله، ولكن الاقتصاد والمجتمع يتحركان بملايين التفاعلات الصغيرة المتراكمة كل يوم. فالمورد الذي لا يغش في الجودة، والموظف الذي ينجز معاملات الناس بلا رشوة ولا مماطلة، والطبيب والمعلم اللذان يصونان الأمانة المهنية، والأسرة التي تربي أبناءها على احترام المال العام، يبنون معًا رصيدًا هائلًا من الثقة العامة يختصر الوقت والجهد والمال، ويفتح الأبواب للاستثمار والابتكار والتضامن الصادق، في حين يؤدي تآكل هذه القيم إلى دوامة شك ترفع كلفة كل خدمة وتفرّغ الكفاءات إلى الهجرة والانسحاب.',
        bodyEn:
          'An individual easily wonders whether honest invoicing or conscientious work matters to an entire society—yet real economies and civic cultures run on millions of tiny daily transactions stacked together. A merchant refusing to adulterate goods, a clerk processing files without bribes or stalling, a teacher or doctor keeping professional trusts, and parents teaching respect for public property collectively build a vast reservoir of public trust. That reserve lowers wasted friction, invites creative investment, and encourages generous cooperation; when those habits rot, suspicion taxes every exchange and drives talent toward cynicism or departure.',
        bulletsAr: [
          'إعلاء قيمة الإتقان والوفاء بالموعد والجودة في الحرف والوظائف والبحث العلمي دون رقيب.',
          'مكافحة الفساد الصغير والواسطة في المحيط اليومي قبل استشراء الفساد البنيوي الكبير.',
          'ربط التربية المدرسية والأسرية بتطبيقات الأمانة والتعاون واحترام المال العام لا بالحفظ النظري فقط.',
          'إبراز نماذج النزاهة والعطاء الهادئ في المجتمع لتصحيح الصورة القاتمة وتعزيز الأمل الواقعي.',
        ],
        bulletsEn: [
          'Prioritize craftsmanship, punctuality, and honest quality across trades, offices, and science even unwatched.',
          'Reject small everyday favors, bribes, and shortcuts before petty compromises harden into systemic corruption.',
          'Teach honesty, teamwork, and care for public goods through lived family and school projects, not slogans alone.',
          'Highlight quiet role models of integrity and service to counter cynicism with credible hope.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'closing_reconciled_society',
        headingAr: 'خاتمة الكتاب الخامس: معادلة المجتمع المتصالح مع نفسه والناس',
        headingEn: 'Closing Synthesis: The Equation of a Reconciled Society',
        epistemicTag: 'I',
        bodyAr:
          'بإتمام هذا المدخل تكتمل أركان «المجتمع المتصالح» في المجلد الثامن من موسوعة الزاهد: تكافل يحفظ الضعفاء دون منّ، وتعاون يجمع الطاقات على البر، وجبر خواطر يرمم القلوب الكسيرة، وعدالة تمنح المؤسسات شرعيتها، وحفظ حقوق يحرس المادي والمعنوي والرقمي، وإنصاف يحرر الميزان من الهوى، وإصلاح عادل يطفئ النزاعات الآمنة، ومسؤولية مشتركة تدير الموارد للأجيال القادمة، وأخلاق راسخة تحول الثقة إلى نماء وعمران. وما تزال هذه المنظومة مشروعًا إنسانيًا حيًا يتجدد كل يوم في بيوتنا وأعمالنا وأحيائنا بالاختيار الواعي المتدرج والمحاسبة الصادقة. ولا يعني بلوغ هذا النضج المثالي غياب الخطأ أو زوال التوتر البشري تمامًا؛ بل يعني أن يمتلك المجتمع أدوات أخلاقية ومؤسسية واعية تعيد التوازن متى مال، وتحمي الضعيف متى انكسر، وتجدّد الأمل في النفوس بالعمل الصادق والعدل المرئي. فالعمران المزدهر في الرؤية الزاهدية لا يُقاس بارتفاع الأبراج وحدها، بل بقدر ما يطمئن فيه الإنسان على كرامته وحقه ومستقبل أبنائه وسط مجتمع متراحم ومتعاضد ومستقيم.',
        bodyEn:
          'Closing this entry completes the pillars of the Reconciled Society in Volume VIII of the Zahed Encyclopedia: dignified solidarity shielding the vulnerable, principled cooperation aligning diverse strengths, gentle consolation mending wounded hearts, justice anchoring institutional trust, comprehensive rights protection, impartial equity, safe mediation, shared stewardship for coming generations, and living ethics turning trust into durable flourishing. That vision never lives passively inside pages—it renews itself daily inside homes, workplaces, and neighborhoods wherever people choose honest care, accountable fairness, and steady mercy. Societal maturity never promises a utopian world free of friction or human error; it builds resilient moral and institutional habits that restore balance when drift occurs, shield vulnerable hearts during loss, and keep credible hope alive through visible justice and steady integrity. True prosperity, rightly understood, is measured not by skylines or output charts alone, but by how safely ordinary families trust their dignity, their fair rights, and their children’s tomorrow inside a compassionate, accountable community.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن النجاح الاقتصادي أو التقني وحده يغني عن الثقة والأمانة والعدالة المؤسسية.',
      'تفسير تراجع مجتمع ما بعامل أخلاقي مجرد وحيد مع إهمال السياسات والمعرفة والبنى القانونية.',
      'الاعتقاد بأن الفضائل الصغيرة في المعاملات اليومية تفتقر إلى أثر اقتصادي أو حضاري ملموس.',
    ],
    misconceptionsEn: [
      'Assuming technological power or raw capital can thrive sustainably without trust, honesty, and fair rules.',
      'Blaming societal decline on a single abstract moral flaw while ignoring institutions, science, and policy.',
      'Dismissing small everyday acts of integrity as negligible to wider economic or civic health.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي الأخلاق الفردية وحدها لبناء مجتمع مزدهر؟',
        a: 'لا؛ فالأخلاق الفردية قاعدة ضرورية لكنها تحتاج إلى مؤسسات عادلة، وقوانين شفافة، وتعليم متين، وتخطيط اقتصادي رشيد لكي تتحول إلى ازدهار مستدام يشمل الجميع.',
      },
      {
        q: 'كيف تخفض الثقة والأمانة كلفة الحياة والاقتصاد؟',
        a: 'لأن ارتفاع الثقة يقلل الحاجة إلى إجراءات رقابة مفرطة ومنازعات قضائية طويلة واحتياطات مكلفة ضد الغش، فيوجّه الوقت والموارد نحو الإنتاج والابتكار.',
      },
      {
        q: 'هل يثبت العلم أن المجتمعات الأكثر صدقًا وثقةً أفضل أداءً اقتصاديًا؟',
        a: 'تُظهر دراسات مقارنة مهمة وجود ارتباط موجب دال إحصائيًا بين الثقة العامة والأعراف المدنية وبين الاستثمار والنمو، مع الإقرار بأنها علاقة مركبة تتداخل مع عوامل مؤسسية وتاريخية أخرى.',
      },
    ],
    faqsEn: [
      {
        q: 'Are individual virtues alone enough to produce societal prosperity?',
        a: 'No. Personal integrity supplies the vital base, yet lasting prosperity requires transparent institutions, fair laws, strong education, and sound economic stewardship working alongside it.',
      },
      {
        q: 'How do honesty and trust practically lower economic and social costs?',
        a: 'High trust lowers excessive verification expenses, fraud losses, and drawn-out litigation, freeing time, talent, and capital for productive innovation and care.',
      },
      {
        q: 'Does research confirm links between civic trust and economic performance?',
        a: 'Major cross-country studies document significant positive associations between generalized trust, civic norms, investment, and growth—operating alongside, rather than replacing, legal and institutional factors.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-009', 'REF-T-014', 'REF-P-124', 'REF-P-126', 'REF-P-127', 'REF-I-001'],
  },
};
