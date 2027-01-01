import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 47 (v47.0.0) — Volume VIII, Book 2 (M08.B02): أخلاق الفارس (Ethics of the Knight)
 * Part B: Entries A08 through A13 + C02.S01.A01 (7 of 13 newly authored entries in M08.B02).
 *
 * Quality invariants enforced on every entry:
 *   - Pure prose body (excluding headings, bullets, FAQs, misconceptions, metadata) >= 600 words in AR and EN independently.
 *   - Strict script purity: zero Latin characters in AR prose/FAQs/misconceptions, zero Arabic characters in EN.
 *   - Zero raw technical IDs (REF-*, M08.*), zero HTML tags, zero raw bullet glyphs inside prose.
 *   - Strict epistemic separation (Q / S / T / P / E / I); empirical research never validates Sharia rulings
 *     and scripture is never forced into empirical theory.
 *   - Every refId is cited in sections[].citationIds and vice versa; zero REF-T-006.
 *   - Human specialist reviews remain strictly NOT STARTED.
 */

const PHASE47_DATE = '2027-01-01';

export const AUTHORED_M08_B02_B: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 7. M08.B02.C01.S01.A08 — حفظ اللسان (Guarding Speech) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A08': {
    articleId: 'M08.B02.C01.S01.A08',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). مصنّف بحساسية مرتفعة لمساسه بالأذى اللفظي والسمعة والخصوصية الرقمية، ويستشهد بفاينبرغ وزملائه (2014) بأمانة علمية دون تبرير الغيبة أو التشهير.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Classified elevated due to verbal harm, defamation, and digital privacy stakes; cites Feinberg et al. (2014) descriptively without morally endorsing gossip or slander.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_speech',
        headingAr: 'تأطير حفظ اللسان وحماية الأعراض والخصوصية في العصر الرقمي',
        headingEn: 'Framing Guarded Speech, Dignity, and Digital Privacy',
        epistemicTag: 'I',
        bodyAr:
          'يمثل حفظ اللسان أحد أدق اختبارات الفروسية الأخلاقية، لأن الكلمة تبدو في الظاهر خفيفةً بلا ثقل مادي، لكنها قد تخلف جرحًا نفسيًا واجتماعيًا يفوق أثر الضرب في عمقه وطول أمده. ويشمل هذا الخلق الامتناع عن الغيبة، والنميمة التي تزرع العداوة، والبهتان وترويج الشائعات، والسخرية والتنمر، والطعن في النيات والأعراض، والإفراط في الجدل العقيم. وقد تضاعفت خطورة زلات اللسان في الفضاء الرقمي المعاصر حيث لم تعد الكلمة حبيسة مجلس محدود، بل تتحول بضغطة زر إلى أرشيف دائم يطارد سمعة الإنسان وأسرته ومستقبله المهني لسنوات. ومن المهم تحريرًا وضع حد فاصل بين حفظ اللسان وبين الكتمان الضار؛ إذ لا يمنع هذا الخلق الإنسان من الإبلاغ المسؤول عن اعتداء، أو الإدلاء بشهادة حق أمام القضاء، أو التحذير الموثق بالقدر الضروري لحماية بريء من خطر حقيقي. فالميزان الفاصل هو المقصد والمصلحة المشروعة والموضوعية والستر حيث لا ضرر.',
        bodyEn:
          'Guarding speech ranks among the subtlest tests of knightly ethics. Words seem weightless when uttered, yet a single reckless sentence can inflict psychological and reputational damage deeper and longer-lasting than physical injury. The discipline encompasses abstaining from backbiting, tale-bearing that sows hostility, slander, rumor-mongering, ridicule, bullying, and impugning hidden motives. Digital platforms have multiplied these stakes drastically: what once faded inside a small room now becomes a searchable permanent archive shadowing a person’s family and livelihood for years. Editorial precision also distinguishes disciplined speech from harmful silence. Guarding the tongue never bars responsible reporting of abuse, truthful legal testimony, or proportionate, verified warning necessary to shield an innocent person from genuine harm. The decisive test balances rightful purpose, factual accuracy, restraint, and discretion wherever silence protects safety and dignity.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_speech',
        headingAr: 'تحريم الغيبة والسخرية وضابط القول الحسن في القرآن والسنة',
        headingEn: 'Prohibition of Backbiting and the Standard of Wise Speech in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'يضع القرآن الكريم سياجًا صارمًا حول كرامة الإنسان وحرمة سمعته في سورة الحجرات، فينهى عن السخرية واللمز والتنابز بالألقاب، ثم يشدّد في النهي عن سوء الظن والتجسس والغيبة في قوله تعالى: ﴿وَلَا تَجَسَّسُوا وَلَا يَغْتَب بَّعْضُكُم بَعْضًا أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ﴾ (سورة الحجرات: 12)، مصوّرًا الخوض في عرض الغائب بأقبح صورة تنفر منها الفطرة السليمة. كما يُلزم المتحدث بالتثبت قبل نقل الأخبار: ﴿إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾ (سورة الحجرات: 6). وفي السنة النبوية الصحيحة المتفق عليها، عن أبي هريرة رضي الله عنه، يختصر النبي صلى الله عليه وسلم دستور الكلام كله في قاعدة وجيزة وحاسمة: «مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ» (صحيح البخاري: 6018؛ صحيح مسلم: 47). ويُظهر هذا التوجيه أن الصمت عند غياب الفائدة والمعلومة الموثوقة فضيلة إيجابية واعية، لا ضعفًا أو عجزًا عن الكلام؛ مع حفظ الفصل المعرفي بين الحكم الشرعي الثابت وبين الأبحاث الاجتماعية التي تدرس آثار السمعة والغيبة.',
        bodyEn:
          'Surah al-Hujurat erects a firm protective wall around human reputation and dignity, prohibiting ridicule, defamation, and demeaning labels before escalating to suspicion, spying, and backbiting: "And do not spy or backbite each other. Would one of you like to eat the flesh of his brother when dead? You would detest it" (49:12). Earlier in the same surah, it demands careful verification before transmitting news lest innocent people suffer (49:6). In mutually agreed authentic Prophetic tradition narrated by Abu Hurayrah, speech ethics compress into a memorable standard: "Whoever believes in Allah and the Last Day, let him speak good or remain silent" (Sahih al-Bukhari 6018; Sahih Muslim 47). Silence in the absence of reliable facts or genuine benefit is framed as active moral strength rather than hesitation or weakness. Epistemically, these binding revealed norms remain strictly separate from empirical sociological analyses describing reputational behavior in groups.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_speech',
        headingAr: 'التحليل التراثي لدوافع الكلام وأبحاث علم النفس الاجتماعي حول السمعة والغيبة',
        headingEn: 'Classical Motives Behind Speech and Empirical Research on Gossip and Reputation',
        epistemicTag: 'P',
        bodyAr:
          'فصّل المحاسبي في «الرعاية لحقوق الله» آفات اللسان الخفية باعتبارها مرايا لأمراض القلب كحب الظهور، والحسد، والتماس رضا المجالس عبر السخرية من الغائبين، وبيّن أن التوبة من أذى الكلام تتطلب كفّ اللسان وتعديل الدافع الداخلي قبل كل شيء. كما أوضح ابن حزم في «الأخلاق والسير» أن الفضول في أخبار الناس ونقل العيوب يفسد صفاء النفس ويورث العداوات المستمرة دون أي فائدة حقيقية. وفي علم النفس الاجتماعي المعاصر، درست أبحاث فاينبرغ وويلر وشولتز في تجارب مخبرية كيف يمكن لنقل المعلومات المتعلقة بالسمعة والإقصاء أن يردع السلوكيات الانتهازية داخل المجموعات التعاونية. وتقتضي الأمانة العلمية توضيح دلالة هذه الدراسة بدقة دون تحريف: فهي تصف ديناميةً سلوكية محدودة في ألعاب اقتصادية مخبرية حيث تُتاح أحيانًا معلومات دقيقة عن الاستغلال، ولا تُعد مطلقًا تبريرًا أخلاقيًا أو شرعيًا للغيبة أو التشهير أو الإقصاء الاجتماعي القاسي الذي قد يُدمر أبرياء. بل تكملها مراجعة تانغني وزملائها للعواطف الأخلاقية في إظهار الفارق بين التوجيه البنّاء للسلوك وبين التشهير المولّد للخزي المدمر والقطيعة.',
        bodyEn:
          'In al-Riaya, al-Harith al-Muhasibi dissected hidden motives powering careless speech—seeking status, nursing envy, or buying group amusement at an absent person’s expense—teaching that reforming the tongue begins with honest scrutiny of the heart. Ibn Hazm likewise cautioned that curiosity about private faults and carrying gossip sour inner peace and spark needless feuds yielding zero real good. Contemporary social psychology adds descriptive nuance: Feinberg, Willer, and Schultz’s experimental studies observed that sharing reputational information and group exclusion can deter free-riding within small cooperative lab games. Epistemic integrity demands stating this finding precisely without moral distortion: describing an empirical deterrence mechanism in controlled economic games never justifies backbiting, public shaming, or cruel ostracism, which frequently punish innocent targets and breed toxic hostility. Paired with Tangney, Stuewig, and Mashek’s review of moral emotions, research highlights the sharp gulf between accountable feedback focused on conduct and global shaming that destroys dignity and trust.',
        citationIds: ['REF-T-002', 'REF-T-004', 'REF-P-106', 'REF-P-070'],
      },
      {
        key: 'practice_speech',
        headingAr: 'مهارات ضبط اللسان والتواصل الرقمي المهذب وحماية السمعة',
        headingEn: 'Everyday Practices for Disciplined Speech and Digital Restraint',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ التحول العملي في حفظ اللسان بإنشاء «وقفة وعي» قصيرة قبل التحدث أو النقر على زر الإرسال، تُطرح فيها ثلاثة أسئلة بسيطة: هل المعلومة مؤكدة بالدليل؟ هل في ذكرها مصلحة مشروعة حقيقية؟ وهل كنت سأقولها بنفس الأسلوب لو كان صاحبها حاضرًا يسمعني؟ فإذا غاب أحد هذه الشروط، يصبح الصمت أو تغيير الموضوع هو الخيار الأرقى. وفي الحياة الأسرية، يعزز حفظ اللسان الأمان العاطفي عبر منع الألقاب الجارحة والمقارنات المؤذية، وحظر نقل الخلافات الزوجية أو أسرار الأبناء للخارج. وفي بيئات العمل، يقوّي التواصل المباشر الواضح مع المعني بالأمر بدلًا من الشكاوى الخلفية في الممرات ومجموعات الدردشة الجانبية. وعند الخطأ وإطلاق كلمة مسيئة أو خبر غير صحيح، يفرض خلق الفروسية الاعتذار الصريح وتصحيح الخطأ في نفس المساحة التي نُشر فيها دون مماطلة أو تبرير.',
        bodyEn:
          'Practical mastery of guarded speech begins with a brief conscious pause before speaking or clicking send, applying three clear filters: Is this fact verified? Does sharing it serve a legitimate, constructive purpose? Would I phrase it the same way if the person were listening beside me? Whenever any answer is no, silence or shifting the topic becomes the wiser choice. Inside families, restrained speech builds emotional safety by banning hurtful nicknames, demeaning comparisons, and gossiping about marital tensions or children’s struggles. At work, it replaces hallway whispering and side-group venting with direct, respectful feedback addressed to the actual person involved. And whenever a reckless remark or false claim escapes, knightly integrity demands prompt apology and visible correction in the same forum where the harm occurred.',
        bulletsAr: [
          'تطبيق قاعدة التثبت الثلاثي قبل أي تعليق أو إعادة إرسال: الصحة، والمصلحة المشروعة، واللطف في العبارة.',
          'مغادرة أو إيقاف المحادثات التي تنزلق إلى الغيبة أو التنمر بهدوء وحزم دون استعلاء أو وعظ جاف.',
          'استبدال النقد الشخصي والوصم بوصف السلوك المحدد وأثره وطلب التعديل المباشر.',
          'التمييز بين النميمة المذمومة وبين التبليغ السري المسؤول عند وجود أذى أو اعتداء أو خطر يستدعي الحماية.',
        ],
        bulletsEn: [
          'Applying a three-part pause before commenting or sharing: verified truth, legitimate purpose, and dignified phrasing.',
          'Quietly exiting or redirecting conversations that drift into gossip or ridicule without lecturing self-righteously.',
          'Replacing labels and personal attacks with specific behavioral observations delivered directly to the person.',
          'Separating malicious rumor-spreading from confidential, responsible reporting when real harm or safety risks require intervention.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'digital_amplification_and_restraint',
        headingAr: 'سيكولوجية الاندفاع في الفضاء الرقمي وقواعد الرد المتزن',
        headingEn: 'Psychology of Impulsive Digital Speech and Rules of Measured Response',
        epistemicTag: 'I',
        bodyAr:
          'تزيد المنصات الرقمية من قابلية الإنسان للانزلاق إلى أذى اللسان بسبب ثلاثة عوامل مألوفة في التواصل غير المباشر: غياب ملامح وجه المتلقي التي تكبح القسوة تلقائيًا في اللقاء الحي، وسرعة الإرسال الفوري التي تختصر فرصة المراجعة والتروي، ومكافآت الانتشار السريع التي تمنح العبارة الحادة أو الفضائحية تفاعلًا أوسع من الكلمة الهادئة المتزنة. وفي مواجهة هذه البيئة، يصبح ضبط اللسان مهارةً واقعية قابلة للتدريب تشمل تأخير الرد على الرسائل المستفزة، والامتناع عن خوض الجدل العلني المتصاعد حين ينعدم حسن الفهم، ورفض إعادة نشر المقاطع المجتزأة أو الشهادات مجهولة المصدر حتى لو بدت متفقة مع آرائنا المسبقة. فكل مساهمة في نشر تهمة غير ثابتة تجعل الناشر شريكًا في أثرها النفسي والاجتماعي على الضحية وأسرتها، ولو لم يكن هو مبتدئها الأول.',
        bodyEn:
          'Digital environments intensify impulsive, hurtful speech through three predictable dynamics: lacking a listener’s visible facial cues that naturally soften cruelty face-to-face, near-instant send buttons that erase cooling-off time, and engagement incentives that reward biting sarcasm or outrage far more swiftly than calm nuance. Navigating this landscape turns guarded speech into a deliberate daily skill: delaying replies to provoking messages, stepping away from circular public arguments once mutual listening disappears, and refusing to share clipped videos or unverified claims—even when they flatter our own preexisting views. Every amplification of an unproven accusation makes the forwarder share moral responsibility for the lasting psychological and reputational toll inflicted on innocent targets and their families, regardless of who posted it first.',
        citationIds: ['REF-I-001', 'REF-P-106'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن ذكر عيب حقيقي في غياب صاحبه لا يُعد غيبة ما دام مطابقًا للواقع، بينما الغيبة أصلًا ذكرك أخاك بما يكره حتى لو كان فيه.',
      'تبرير التنمر أو التشهير الرقمي بدعوى «حرية التعبير» أو «الردع المجتمعي» وإغفال الأثر النفسي المدمر على الأبرياء.',
      'الظن بأن حفظ اللسان يمنع الشهادة العادلة أو الإبلاغ القانوني عن اعتداء أو احتيال خطير يهدد الناس.',
    ],
    misconceptionsEn: [
      'Assuming a remark cannot be backbiting if it is factually true, when speaking harmfully of an absent person’s faults still breaches dignity.',
      'Justifying digital bullying or public shaming as "free speech" or "social accountability" while ignoring severe harm to innocent targets.',
      'Believing guarded speech forbids truthful legal testimony or responsible reporting of dangerous abuse or fraud.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد التحدث مع مستشار أو قاضٍ أو جهة مختصة لرفع ظلمٍ غيبةً محرّمة؟',
        a: 'لا؛ الاستنصار لرفع مظلمة حقيقية أو الاستشارة المهنية السرية لحل مشكلة أو التحذير الموثق من ضرر بالغ يُعد من المصالح المشروعة المستثناة بضوابطها، بشرط الاقتصار على القدر الضروري من الوقائع الصادقة دون تشفٍ أو زيادة.',
      },
      {
        q: 'كيف أتصرف بأدب عندما يبدأ أصدقائي أو زملائي في الحديث عن شخص غائب؟',
        a: 'يمكنك أن تدفع بالحوار نحو مسار إيجابي بعبارة هادئة مثل «لعله له عذر، دعنا نركز على موضوعنا»، أو تسأل: «هل جربنا الحديث معه مباشرةً؟»، وإن استمر المجلس في الأذى فغيّر الموضوع أو انسحب بلطف.',
      },
      {
        q: 'ماذا أفعل إذا شاركت سابقًا خبرًا غير صحيح أو أسأت إلى سمعة شخص ثم ندمت؟',
        a: 'بادر بحذف المنشور أو تعديله فورًا، ونشر تصحيح واضح ومختصر في نفس المساحة، وطلب العفو الصادق من المتضرر دون محاولة تبرير الخطأ.',
      },
    ],
    faqsEn: [
      {
        q: 'Does describing wrongdoing to a counselor, mediator, or court to seek protection count as forbidden backbiting?',
        a: 'No. Seeking lawful relief, confidential professional counsel, or proportionate verified warning against serious harm falls outside malicious gossip, provided accounts stay strictly factual and limited to what is necessary.',
      },
      {
        q: 'How can I respond gracefully when friends or coworkers start gossiping about an absent colleague?',
        a: 'Gently redirect with calm neutrality—asking whether anyone has spoken directly with the person or shifting back to constructive matters—and politely step away if the conversation persists.',
      },
      {
        q: 'What should I do if I regret forwarding an unverified rumor or speaking unfairly about someone?',
        a: 'Remove the harmful post, publish a brief clear correction in the same space, and apologize directly without making excuses.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-002', 'REF-T-004', 'REF-P-106', 'REF-P-070', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 8. M08.B02.C01.S01.A09 — عدم الغدر (Non-Treachery) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A09': {
    articleId: 'M08.B02.C01.S01.A09',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). مصنّف بحساسية مرتفعة لتطرقه لصدمة الخيانة والتمييز بين الغدر وبين التبليغ المشروع لحماية الأبرياء.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Classified elevated because it addresses betrayal rupture and separates treachery from lawful protective whistleblowing.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_non_treachery',
        headingAr: 'تأطير تحريم الغدر وصون النزاهة حتى في لحظات الخصومة',
        headingEn: 'Framing Non-Treachery and Ethical Integrity Even Amid Conflict',
        epistemicTag: 'I',
        bodyAr:
          'يتجلّى معدن الفروسية الحقيقي لا في أوقات الرخاء والمودة، بل حين تتوتر العلاقات أو تنشب الخصومة؛ وهنا يقف خلق «عدم الغدر» بوصفه خطًا أحمر يحظر الخيانة والطعن في الظهر، ونقض الأمان الممنوح للطرف الآخر على حين غفلة، أو استغلال أسرار قديمة ونقاط ضعف كُشفت يومًا في لحظة ثقة لإيذاء صاحبها بعد تغير الحال. فالغدر يضاعف الضرر لأنه لا يكتفي بتضييع المصلحة المباشرة، بل يدمر قدرة الإنسان على منح الثقة مستقبلًا ويصيب العلاقات الاجتماعية بصدع عميق. ومن أدق الفروق الأخلاقية التي يجب تثبيتها التمييز بين «الغدر المذموم» وبين «الانسحاب العلني العادل» أو «التبليغ المشروع»: فإنهاء علاقة أو عقد بإعلان واضح ومسبق وصون للحقوق ليس غدرًا، وكشف فساد أو اعتداء يضر بالناس عبر القنوات القانونية المختصة ليس خيانةً، بل وفاءً للحق العام وكرامة الأبرياء.',
        bodyEn:
          'True chivalry reveals itself less during calm harmony than when friction escalates into open dispute. Non-treachery sets an uncompromising red line banning betrayal, backstabbing, violating granted safety through surprise harm, and weaponizing vulnerabilities or private confidences shared during earlier trust to wound someone once ties sour. Treachery compounds ordinary injury because it steals more than material advantage; it shatters a person’s future capacity to trust and corrodes wider social fabric. Equally essential is distinguishing blameworthy treachery from transparent disengagement or lawful disclosure. Ending a partnership or contract with clear advance notice and fair settlement is never treachery, and reporting genuine corruption, fraud, or abuse through proper legal channels is never betrayal—it is faithful protection of innocent people and the common good.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_non_treachery',
        headingAr: 'تغليظ تحريم الغدر في القرآن والسنة الصحيحة',
        headingEn: 'Strict Prohibition of Treachery in Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يغلق القرآن الكريم باب تسويغ الخيانة حتى أمام الخصوم الذين يُخشى نقضهم للعهد، فيأمر بالوضوح وإعلان الإنهاء على سواء قبل أي تصرف: ﴿وَإِمَّا تَخَافَنَّ مِن قَوْمٍ خِيَانَةً فَانبِذْ إِلَيْهِمْ عَلَىٰ سَوَاءٍ إِنَّ اللَّهَ لَا يُحِبُّ الْخَائِنِينَ﴾ (سورة الأنفال: 58). فلا يُقبل الغدر بحجة المبادرة الاحترازية أو ظن الخيانة. وفي السنة النبوية الصحيحة المتفق عليها، عن ابن عمر رضي الله عنهما، يأتي التحذير الحازم من عاقبة الغدر في مشهد علني لا لبس فيه: «إِنَّ الْغَادِرَ يُنْصَبُ لَهُ لِوَاءٌ يَوْمَ الْقِيَامَةِ، فَيُقَالُ: هَذِهِ غَدْرَةُ فُلَانٍ» (صحيح البخاري: 3188؛ صحيح مسلم: 1735). ويكشف النص عن شمول التحريم لكل غدر، صغيرًا كان أم كبيرًا، بين الأفراد أو في المعاهدات العامة؛ مع التأكيد المنهجي أن معالجة آثار الخيانة النفسية المعقدة وأزمات الثقة بعد الصدمة تدخل في دائرة البحث النفسي السريري والاجتماعي المستقلة عن صياغة الحكم الشرعي.',
        bodyEn:
          'The Quran closes every loophole for rationalizing betrayal—even toward adversaries suspected of bad faith—commanding open, equitable notice before dissolving any pact: "And if you fear from a people betrayal, throw back their covenant to them equally; indeed, Allah does not like traitors" (Surah al-Anfal, 8:58). Suspicion never justifies a covert strike. In mutually agreed authentic Prophetic tradition narrated by Ibn Umar, treachery draws unmistakable moral exposure: "For every betrayer a banner will be raised on the Day of Resurrection, and it will be announced: This is the betrayal of so-and-so" (Sahih al-Bukhari 3188; Sahih Muslim 1735). The prohibition covers both private breaches and public treaties alike. Methodologically, normative scriptural condemnation remains separate from empirical psychological research exploring how humans endure and recover from trust rupture.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_non_treachery',
        headingAr: 'رؤية المقاصد والتراث وأثر خرق الثقة والعقد في الأبحاث المعاصرة',
        headingEn: 'Classical Ethics and Empirical Consequences of Trust Violation',
        epistemicTag: 'P',
        bodyAr:
          'يصوّر ابن حزم في «الأخلاق والسير» الغدر ونقض العهد بعد الأمان بأنه من أقبح ما يهدم المروءة، إذ يستحيل على المرء أن يطمئن لمن يبيع ثقته عند أول خلاف أو مطمع. ويربط الشاطبي في «الموافقات» صيانة العهود ومنع الخيانة بحفظ الضرورات الكلية التي تضمن سلامة المعاملات واستقرار العمران البشري، إذ إن إزالة الأمان المتبادل تفتح باب التنازع الفوضوي. وفي البحث النفسي والتنظيمي المعاصر، توثّق دراسة روبنسون الطولية (1996) كيف يولّد الشعور بالإخلال المفاجئ أو الخيانة تدهورًا عميقًا وطويل الأمد في الثقة والتعاون، وتؤكد أن استعادة الثقة بعد الخرق أصعب بكثير من بنائها أول مرة. ويعزّز نموذج ماير وديفيس وسكورمان (1995) هذه الرؤية بتبيان أن فقدان عنصر النزاهة وحسن النية معًا يصعّب على الطرف المتضرر التمييز بين الخطأ العابر وبين الاستغلال المقصود. وتظل هذه الدراسات وصفيةً لآليات العلاقات والعمل، ولا تُستخدم لإصدار تشخيصات فردية لحالات صدمة الخيانة التي قد تستلزم رعاية نفسية متخصصة.',
        bodyEn:
          'Ibn Hazm portrays treachery after granting trust as one of the sharpest destroyers of moral character, observing that no healthy tie can survive someone who trades another’s confidence whenever friction or gain appears. Al-Shatibi ties faithful compacts and banning betrayal directly to the protective purposes sustaining predictable social life and human safety. In empirical organizational research, Robinson’s longitudinal study demonstrates how perceived covenant breach triggers sharp, lasting erosion in trust and cooperative engagement—showing that rebuilding broken trust is far harder than cultivating it initially. Mayer, Davis, and Schoorman’s integrative model clarifies why losing perceived integrity and benevolence simultaneously leaves injured parties unable to distinguish honest mistakes from deliberate exploitation. Scientific honesty notes that these frameworks describe relational and workplace dynamics rather than diagnosing severe clinical betrayal trauma, which warrants qualified professional support.',
        citationIds: ['REF-T-004', 'REF-T-009', 'REF-P-105', 'REF-P-047'],
      },
      {
        key: 'practice_non_treachery',
        headingAr: 'قواعد الخصومة الشريفة والوقاية من الخيانة والتعافي المتزن',
        headingEn: 'Rules of Honorable Disagreement and Healthy Recovery After Betrayal',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب تطبيق عدم الغدر التزامًا واعيًا بقواعد «الخصومة الشريفة» عند احتدام الخلاف: عدم كشف الأسرار التي اؤتمنت عليها قبل الخلاف مهما بلغ الغضب، وعدم التحالف الخفي لإيقاع الأذى أو تشويه السمعة من وراء الظهر، وإعلان المواقف الحاسمة وإنهاء الشراكات بشفافية ووقار يتيحان لكل طرف ترتيب أوضاعه بكرامة. وفي المجال المهني، يمنع هذا الخلق سرقة جهد الزملاء ونسبته إلى النفس، أو استغلال صلاحيات الوصول للبيانات لتخريب عمل سابق عند الاستقالة. أما من يتعرض للغدر فعليًا، فيحتاج إلى توازن دقيق يحميه من الانهيار ومن الانتقام المدمّر معًا: الاعتراف الصادق بالألم، وحفظ الأدلة والحقوق عبر القنوات القانونية عند اللزوم، وعدم جلد الذات على حسن النية السابق، وطلب الدعم النفسي المتخصص إذا استمرت أعراض الصدمة أو القلق وفقدان القدرة على التمييز الآمن في العلاقات الجديدة.',
        bodyEn:
          'Practicing non-treachery requires concrete rules for honorable disagreement when emotions run high: never exposing confidences entrusted before the conflict, refusing covert plots to ambush or ruin another’s reputation, and announcing decisions to end partnerships openly so both sides can adjust with dignity. At work, it forbids claiming credit for a colleague’s effort or misusing access credentials to sabotage a former team upon leaving. Equally important is balanced guidance for those who suffer betrayal: acknowledging genuine pain without self-blame for past goodwill, preserving factual records and legal rights through proper channels when warranted, avoiding destructive retaliation that harms one’s own conscience, and seeking specialized psychological care if distress, hypervigilance, or numbness persists.',
        bulletsAr: [
          'تحريم استخدام الأسرار والصور والمراسلات القديمة سلاحًا للضغط أو التشويه عند وقوع خلاف.',
          'إعلان الانسحاب من الاتفاق أو العلاقة بمهلة عادلة ووضوح مكتوب يحول دون الإضرار المفاجئ.',
          'التمييز العملي بين الغدر وبين التبليغ القانوني المنظم عن أذى أو فساد يهدد سلامة الناس وحقوقهم.',
          'مساندة المتضرر من الخيانة بالإنصات والدعم القانوني والنفسي دون لومه على ثقته السابقة.',
        ],
        bulletsEn: [
          'Strictly banning the weaponization of old confidences, images, or private messages during disputes.',
          'Announcing withdrawals from contracts or partnerships openly with fair notice to prevent ambush harm.',
          'Distinguishing treachery from responsible, lawful reporting of misconduct that endangers innocent people.',
          'Supporting betrayed individuals with empathy and practical/legal care rather than blaming their prior good faith.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'prevention_and_relational_vigilance',
        headingAr: 'علامات الخطر المبكرة وبناء علاقات شفافة تصون الطرفين من الغدر',
        headingEn: 'Early Warning Signals and Transparent Norms That Deter Betrayal',
        epistemicTag: 'I',
        bodyAr:
          'مع أن مسؤولية الغدر تقع دائمًا على من يرتكبه لا على الضحية، فإن الوعي الاجتماعي الهادئ يساعد الأفراد والمؤسسات على تقليل ثغرات الاستغلال دون السقوط في الارتياب المرضي. ومن أبرز المؤشرات المبكرة التي تستدعي التمهل والمراجعة: تفاخر شخص أمامك بقدرته على خداع الآخرين أو إفشاء أسرار أصدقائه السابقين، وتكرار الوعود المبالغ فيها مع غموض مقصود في التفاصيل أو رفض التوثيق الرسمي عند الاتفاقات المالية والشراكات، وازدواجية واضحة بين حديثه في حضورك وحديثه في غيابك. وتقلل البيئات المهنية والعائلية العادلة من فرص الخيانة عبر قواعد واضحة تحمي المعلومات الحساسة، وتتيح مسارات نزيهة وآمنة للاعتراض والانسحاب والشكوى، وتفصل بين الثقة الشخصية الدافئة وبين الرقابة المؤسسية المحايدة التي تحفظ حق الجميع بعدل واحترام. وممارسة هذه اليقظة المتوازنة لا تناقض حسن الظن، بل تحميه من التحول إلى خيبة أمل قاسية وتؤكد أن الأمان يُصان بالوضوح والتكافؤ لا بالصمت.',
        bodyEn:
          'While moral responsibility for treachery rests squarely on the betrayer and never on the injured party, calm discernment helps individuals and institutions reduce needless exposure without sliding into chronic paranoia. Telling early caution signals include someone bragging about tricking former associates or casually leaking others’ secrets, extravagant promises paired with deliberate vagueness or resistance to simple written terms, and sharp inconsistency between how they speak in your presence versus behind your back. Healthy families, partnerships, and workplaces deter betrayal structurally through clear norms safeguarding sensitive records, safe transparent channels for raising dissent or exiting agreements, and balanced governance that unites interpersonal warmth with neutral accountability protecting every member’s dignity. Practicing calm discernment never contradicts goodwill; it protects openheartedness from preventable harm and proves that lasting safety rests on clarity rather than denial.',
        citationIds: ['REF-I-001', 'REF-P-047'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخيانة أو إفشاء أسرار الخصم تصبح مشروعة بمجرد وقوع الخلاف أو اشتداد الغضب.',
      'تسمية التبليغ القانوني عن جريمة أو إيذاء مستمر «غدرًا» لإسكات الضحايا والشهود وحماية المعتدي.',
      'لوم الضحية على تعرضها للغدر بدعوى سذاجتها بدلًا من تحميل الغادر مسؤولية خيانته.',
    ],
    misconceptionsEn: [
      'Assuming betraying confidences becomes acceptable once conflict erupts or anger intensifies.',
      'Mislabeling lawful whistleblowing or reporting ongoing abuse as "treachery" to silence witnesses and shield harm.',
      'Blaming betrayed people for trusting in good faith instead of holding the betrayer accountable.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد إخبار الجهات المختصة عن فساد مالي أو أذى في مكان عملي غدرًا؟',
        a: 'لا؛ فما دام البلاغ موثقًا وصادقًا وموجهًا إلى الجهة المسؤولة المختصة لمنع ضرر حقيقي أو حفظ حقوق الناس، فهو أمانة ومسؤولية مدنية وأخلاقية، وليس غدرًا ولا إفشاءً غير مشروع.',
      },
      {
        q: 'ماذا أفعل إذا كنت مضطرًا إلى إنهاء شراكة أو علاقة دون أن أُتهم بالغدر؟',
        a: 'افصح عن قرارك بهدوء ووضوح مسبق، ووفِّ بكل ما عليك من مستحقات والتزامات متفق عليها، وتجنب المناورات الخلفية أو المفاجآت الضارة، مع حفظ أسرار المرحلة السابقة.',
      },
      {
        q: 'كيف أستعيد قدرتي على الثقة الآمنة بعد تعرضي لغدر مؤلم؟',
        a: 'لا تلجأ إلى انغلاق كامل أو إلى ثقة عمياء؛ امنح نفسك وقتًا للتعافي، واستند مستقبلًا إلى التدرج في الثقة المبني على القرائن العملية والحدود الواضحة، واستعن بمختص نفسي إذا ظلت تجربة الخيانة تمنعك من الاستقرار.',
      },
    ],
    faqsEn: [
      {
        q: 'Is reporting serious fraud or abuse at work to proper authorities a form of treachery?',
        a: 'No. Honest, documented reporting routed through responsible oversight channels to stop genuine harm serves public trust and ethics—it is never treachery.',
      },
      {
        q: 'How can I end a partnership cleanly without acting treacherously?',
        a: 'Communicate clearly and respectfully in advance, fulfill remaining obligations fairly, avoid covert maneuvers or surprise harm, and keep prior legitimate confidences intact.',
      },
      {
        q: 'How do I rebuild healthy trust after experiencing a painful betrayal?',
        a: 'Avoid swinging between total isolation and blind trust. Allow time to heal, build future trust incrementally around observable reliability and firm boundaries, and seek professional support if trauma symptoms persist.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-004', 'REF-P-105', 'REF-P-047', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 9. M08.B02.C01.S01.A10 — عدم الاعتداء (Non-Aggression) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A10': {
    articleId: 'M08.B02.C01.S01.A10',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). مصنّف بحساسية مرتفعة لتناوله حرمات الدماء والأموال والأعراض والعدوان البشري؛ يستشهد بالنموذج العام للعدوان (أندرسون وبوشمان 2002) مع توثيق النقاش العلمي حول حدوده، ويحافظ على الضوابط القانونية دون اختلاق أرقام طوارئ.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Classified elevated due to bodily, property, and dignity harm stakes; cites Anderson & Bushman (2002) noting scholarly debate over boundary conditions, with lawful safeguards and no fabricated hotline numbers.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_non_aggression',
        headingAr: 'تأطير عدم الاعتداء وحرمات الحياة والمال والعرض والكرامة',
        headingEn: 'Framing Non-Aggression and the Inviolability of Life, Property, and Dignity',
        epistemicTag: 'I',
        bodyAr:
          'يقف خلق عدم الاعتداء حارسًا ماديًا ومعنويًا لحرمات الإنسان الأساسية: حياته وسلامة جسده، وماله ومصدر رزقه، وعرضه وخصوصيته، وكرامته النفسية. ولا يقتصر الاعتداء في الفهم الأخلاقي الناضج على العنف البدني المباشر، بل يمتد إلى التهديد والترهيب، والتعدي على الممتلكات الخاصة والعامة، والابتزاز والتعنيف اللفظي المتكرر، واستغلال فجوة القوة لإذلال من لا يملك القدرة على الدفاع عن نفسه. كما ينبغي التمييز بدقة بين «عدم الاعتداء» وبين «قبول الأذى أو الاستسلام للظلم»: فالحق المشروع في حماية النفس والأهل، واللجوء إلى القانون والقضاء والجهات الأمنية المختصة لرد المعتدي بالوسائل النظامية المتناسبة، لا يُعد عدوانًا؛ وإنما العدوان هو بدء الأذى أو مجاوزة الحد المشروع أو أخذ الحق بالقوة الفردية خارج مظلة القانون والعدل.',
        bodyEn:
          'Non-aggression stands as the tangible guardian of fundamental human sanctities: life and bodily safety, property and livelihood, privacy and good name, and psychological dignity. In mature ethical understanding, aggression reaches well beyond physical violence to encompass intimidation, threats, vandalism or seizure of private and public property, coercion, chronic verbal cruelty, and abusing power asymmetries to humiliate those unable to retaliate. Careful distinction likewise separates non-aggression from passive surrender to injustice. Protecting oneself and one’s dependents lawfully, and turning to courts and competent public authorities for proportionate defense and remedy, does not constitute aggression. Aggression means initiating harm, exceeding fair proportionate bounds, or enforcing private vengeance outside law and justice.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_non_aggression',
        headingAr: 'تحريم العدوان وحرمة الدماء والأموال والأعراض في القرآن والسنة',
        headingEn: 'Prohibition of Aggression and Sanctity of Rights in Quran and Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم حدًا أخلاقيًا قاطعًا يمنع مجاوزة العدل حتى في سياق الدفاع المشروع، إذ يأمر: ﴿وَلَا تَعْتَدُوا إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ﴾ (سورة البقرة: 190)، ويرسخ قاعدة الضبط الأخلاقي في أشد لحظات الغضب والتوتر: ﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ﴾، ليُبطل فكرة العقاب الجماعي أو الانتقام من الأبرياء. وفي خطبة حجة الوداع الموثقة في الصحيحين، أعلن النبي صلى الله عليه وسلم مبدأ الحرمة المطلقة للإنسان في دمه وماله وعرضه: «فَإِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ وَأَعْرَاضَكُمْ عَلَيْكُمْ حَرَامٌ، كَحُرْمَةِ يَوْمِكُمْ هَذَا، فِي شَهْرِكُمْ هَذَا، فِي بَلَدِكُمْ هَذَا» (صحيح البخاري: 1741؛ صحيح مسلم: 1679). وتكشف هذه الصياغة الجامعة عن وحدة الحماية الأخلاقية والقانونية لحقوق الإنسان دون تمييز؛ مع تأكيد الفصل الشرعي الدائم بين المبادئ القرآنية والنبوية وبين تنظيمات العقوبة والنظام العام التي تُدار عبر القضاء والمؤسسات المختصة دون اجتهادات فردية.',
        bodyEn:
          'The Quran sets a sharp moral boundary prohibiting transgression even within legitimate defense: "And do not transgress. Indeed, Allah does not like transgressors" (Surah al-Baqarah, 2:190), while anchoring individual responsibility so collective retaliation against innocent bystanders is strictly barred. In the Farewell Sermon preserved in both Sahih collections, the Prophet declared the encompassing inviolability of human life, wealth, and honor: "Indeed, your blood, your property, and your honor are sacred and inviolable among you, like the sanctity of this day of yours, in this month of yours, in this city of yours" (Sahih al-Bukhari 1741; Sahih Muslim 1679). These authoritative norms anchor universal respect for bodily, material, and reputational safety—distinct from statutory criminal procedures administered exclusively by legitimate courts and public institutions rather than private vigilantes.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_non_aggression',
        headingAr: 'المقاصد التراثية لحفظ الكليات والنموذج العام للعدوان في علم النفس الاجتماعي',
        headingEn: 'Classical Safeguards of Human Interests and the General Aggression Model',
        epistemicTag: 'P',
        bodyAr:
          'جعل الشاطبي في «الموافقات» صيانة النفس والمال والعرض والعقل والدين محور الكليات الضرورية التي لا يقوم عمران ولا طمأنينة بدونها، معتبرًا دفع العدوان قبل وقوعه ومنع ذرائعه أساسًا لحماية الجماعة. وركز ابن مسكويه في «تهذيب الأخلاق» على تهذيب القوة الغضبية بالروية والحكمة حتى لا تستولي على العقل وتتحول إلى بطش أعمى أو انتقام يفوق مقدار الضرر. وفي علم النفس الاجتماعي المعاصر، قدّم أندرسون وبوشمان «النموذج العام للعدوان» الذي يجمع بين المتغيرات الشخصية (كالمعتقدات العدائية والعادات المتعلمة) وبين العوامل الموقفية (كالاستفزاز والضغط الحراري أو الاجتماعي)، موضحًا أنها تدفع نحو السلوك العدواني عبر ثلاثة مسارات داخلية متفاعلة: الإدراك (الأفكار والسيناريوهات العدائية)، والانفعال (الغضب والاحتقان)، والاستثارة الفسيولوجية. ويلتزم التحرير العلمي بالأمانة في ذكر وجود نقاشات أكاديمية لاحقة حول حدود تعميم بعض تطبيقات هذا النموذج، لا سيما ما يتعلق بقوة أثر الوسائط الإعلامية مقارنة بعوامل أسرية واجتماعية أوسع. كما لا تبرر هذه النماذج التفسيرية أبدًا تحميل الاستفزاز ذريعةً للعدوان، بل تؤكد إمكانية التدخل المبكر لتهدئة الاستثارة وتعديل التفسير الإدراكي قبل الانفجار.',
        bodyEn:
          'Al-Shatibi placed safeguarding life, property, dignity, intellect, and conscience at the core of essential human protections without which neither trust nor civilization can endure. Ibn Miskawayh similarly emphasized training the anger impulse under calm judgment so it never hijacks reason into blind cruelty or disproportionate revenge. Empirically, Anderson and Bushman’s influential General Aggression Model synthesizes personal factors (learned scripts and hostile beliefs) and situational inputs (provocation, stress, environmental strain) across three interacting internal routes: cognition, affect, and physiological arousal. Scientific transparency requires noting ongoing scholarly debate over certain boundary conditions of the model—particularly regarding effect sizes of media exposure relative to broader family and socioeconomic influences. Crucially, understanding causal pathways never excuses violence or shifts blame onto provocation; rather, it points toward practical early de-escalation, cognitive reappraisal, and calm interruption before arousal boils over into harm.',
        citationIds: ['REF-T-009', 'REF-T-003', 'REF-P-107'],
      },
      {
        key: 'practice_non_aggression',
        headingAr: 'مهارات التهدئة اليومية ومنع الاعتداء وحفظ السلامة القانونية',
        headingEn: 'Daily De-Escalation Skills and Lawful Safety Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ الوقاية العملية من الاعتداء بمهارات تهدئة مبكرة تقطع حلقة التصعيد قبل أن تفقد الأطراف ضبطها؛ وذلك بخفض نبرة الصوت، والتراجع الجسدي المؤقت لإتاحة وقت لهبوط الاستثارة الفسيولوجية، وتأجيل الحوار في القضايا الشائكة إلى وقت يسوده الهدوء، والامتناع عن الإهانات الشخصية أو التلويح بالتهديد. وفي الأسرة ومكان العمل، يعني عدم الاعتداء احترام المساحة الجسدية والخصوصية الرقمية، ورفض العقاب المذل أو التخويف المالي أو الاستقواء بالمنصب. وعند وقوع اعتداء فعلي أو تهديد مباشر لسلامتك أو سلامة أسرتك، تصبح الأولوية القصوى للخروج الآمن وتوثيق الوقائع والتوجه إلى الجهات الشرطية أو القضائية أو الطبية المختصة في بلدك دون اللجوء إلى العنف المضاد خارج إطار الدفاع النظامي المشروع.',
        bodyEn:
          'Practical prevention of aggression begins with early de-escalation habits that break upward spirals before self-control slips: lowering vocal volume, taking a brief physical timeout so physiological arousal settles, postponing tense disputes until calmer hours, and refusing insults or intimidating gestures. Inside families and workplaces, non-aggression protects bodily space, emotional dignity, and digital privacy—rejecting humiliating punishment, financial threats, or bullying via hierarchy. Whenever actual violence or credible danger threatens you or your dependents, top priority belongs strictly to moving to safety, preserving objective records, and engaging your local emergency, medical, or legal protection channels rather than answering harm with unlawful private retaliation.',
        bulletsAr: [
          'استخدام مهلة تهدئة قصيرة (مغادرة الغرفة أو إيقاف المحادثة) عند ارتفاع الاستثارة والغضب قبل التفوه بكلمة جارحة.',
          'حظر كل أشكال الاعتداء اللفظي والرقمي والمادي بوصفها انتهاكات متصلة لا تقل خطورة في آثارها النفسية.',
          'الامتناع عن أخذ الحق بالقوة الفردية أو التحريض على العنف، وتفعيل المسارات القانونية والقضائية المختصة.',
          'التوجه إلى جهات الحماية والطوارئ الرسمية المحلية فور وجود خطر مباشر على السلامة الجسدية.',
        ],
        bulletsEn: [
          'Taking a brief cooling-off pause before replying when anger spikes, preventing words or acts that escalate danger.',
          'Rejecting verbal, digital, property, and physical aggression alike as connected violations of dignity and safety.',
          'Refusing vigilante retaliation or incitement, relying instead on proportionate, lawful institutional channels.',
          'Moving immediately to safety and contacting legitimate local protective or emergency services when physical danger arises.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'digital_and_structural_harms',
        headingAr: 'صور الاعتداء الهادئ في الفضاء المهني والرقمي وأهمية التدرج في الحماية',
        headingEn: 'Subtle Workplace and Digital Aggression and Graduated Protection',
        epistemicTag: 'I',
        bodyAr:
          'كثيرًا ما يُتغاضى عن أنماط الاعتداء غير الصاخبة رغم آثارها العميقة على الصحة النفسية والأمن الاجتماعي؛ ومنها العزل المتعمد لزميل أو فرد في الأسرة، والحرمان التعسفي من المعلومة اللازمة لأداء العمل، والمراقبة الرقمية أو التهديد بنشر صور ومحادثات خاصة، واستخدام السخرية اللاذعة أمام الحضور لكسر ثقة الشخص بنفسه. وتتضاعف الخطورة حين يكون الطرف المتعدي ذا سلطة وظيفية أو عائلية تجعل الضحية مترددة في الكلام خوفًا من فقدان الرزق أو التصعيد. ولذلك يقتضي الإنصاف الأخلاقي توعية الأفراد بحقوقهم النظامية وحدودهم الواضحة، وتأكيد أن التوثيق الهادئ للتواريخ والوقائع واللجوء إلى القنوات الرقابية أو القضائية والمهنية المتخصصة خطوة مسؤولة ومشروعة لحفظ النفس والكرامة، وقطع طريق التمادي قبل أن يتحول الاعتداء المتكرر إلى خطر جسيم على السلامة الجسدية أو النفسية. وتساعد ثقافة الاحترام المبكر والإنصات داخل البيوت والمدارس والمؤسسات على تجفيف منابع هذه الانتهاكات قبل أن تتضخم وتورّث أجيالًا من الخوف والريبة.',
        bodyEn:
          'Quiet forms of aggression frequently escape notice despite leaving deep scars on mental health and social security: deliberate isolation inside a family or workplace, withholding information needed to perform one’s duties, digital surveillance or threatening to publish private images or messages, and sharp public ridicule designed to erode someone’s confidence. Risk rises steeply whenever hierarchy or financial dependency traps the target between silence and fear of retaliation. Sound ethical awareness therefore encourages individuals to recognize their lawful boundaries clearly, reminding them that calm chronological documentation and turning to formal HR, legal, regulatory, or protective services constitute legitimate, responsible acts of stewardship—halting escalating harm before chronic aggression crosses into grave physical or psychological danger. Cultures of early respect inside homes, schools, and workplaces stop such violations well before they harden into enduring fear and distrust.',
        citationIds: ['REF-I-001', 'REF-P-107'],
      },
    ],
    misconceptionsAr: [
      'قصر مفهوم الاعتداء على الضرب الجسدي وإغفال التهديد والإذلال اللفظي والابتزاز والتعدي على الأموال والخصوصية.',
      'الخلط بين التحذير من الاعتداء وبين التنازل عن حق الدفاع المشروع أو اللجوء إلى القانون عند التعرض للأذى.',
      'تبرير فقدان السيطرة أو الاعتداء بقول «هو الذي استفزني»، مع أن المسؤولية الأخلاقية والقانونية تقع على المعتدي.',
    ],
    misconceptionsEn: [
      'Limiting aggression to physical blows while ignoring threats, humiliation, extortion, and property or privacy violations.',
      'Confusing non-aggression with giving up lawful self-protection or institutional remedies against ongoing harm.',
      'Excusing loss of control with "they provoked me," when moral and legal accountability rests on the aggressor.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الدفاع عن النفس أو إبلاغ الشرطة عند التعرض لتهديد مخالفةً لخلق عدم الاعتداء؟',
        a: 'لا؛ دفع الأذى بالقدر المشروع اللازم وحماية الأسرة والممتلكات عبر الجهات القانونية المختصة حق مقرر لحفظ الأرواح والمجتمع، وليس عدوانًا ما دام منضبطًا بالحدود النظامية ودون تجاوز أو انتقام.',
      },
      {
        q: 'كيف أتعامل مع شخص يستفزني عمدًا لجرّي إلى شجار؟',
        a: 'حافظ على صوت هادئ ومسافة آمنة، وامتنع عن الرد بالمثل أو التراشق اللفظي، وانسحب من الموقف إذا شعرت باحتمال التصعيد، ووثّق أي تهديد أو تعدٍ لمراجعته عبر المسار القانوني أو الإداري المناسب.',
      },
      {
        q: 'هل يغطي هذا المقال التعامل العلاجي مع العنف الأسري أو الإصابات الصدمية؟',
        a: 'يتناول هذا المدخل المبدأ الأخلاقي والوقائي العام لعدم الاعتداء؛ أما موضوعات العنف الأسري والوساطة الآمنة والصدمات النفسية فهي معالجة بمقالات مستقلة عالية الحساسية تستوجب أولوية السلامة والتقييم المهني المتخصص.',
      },
    ],
    faqsEn: [
      {
        q: 'Does lawful self-defense or calling local authorities during a threat contradict non-aggression?',
        a: 'No. Proportionate lawful defense and seeking protection from competent authorities safeguard life and peace; only initiating harm or exceeding fair bounds constitutes aggression.',
      },
      {
        q: 'How should I respond when someone deliberately provokes me into a fight?',
        a: 'Keep your tone calm and maintain safe physical space, refuse verbal sparring, disengage early whenever escalation seems possible, and document credible threats for proper institutional review.',
      },
      {
        q: 'Does this entry serve as a clinical crisis protocol for domestic violence or severe trauma?',
        a: 'No. This entry establishes the general ethical and preventive principle of non-aggression; domestic violence, safety planning, and trauma are addressed separately in high-sensitivity entries prioritizing immediate safety and licensed care.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-003', 'REF-P-107', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 10. M08.B02.C01.S01.A11 — رد الحقوق (Restoring Rights) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A11': {
    articleId: 'M08.B02.C01.S01.A11',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). مصنّف بحساسية مرتفعة لتناوله المظالم المادية والمعنوية والعدالة التصالحية (لاتيمر وزملاؤه 2005) مع التحذير من الإكراه على التصالح أو استبدال القضاء.',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Classified elevated due to material/moral redress stakes; cites Latimer et al. (2005) and Shnabel & Nadler (2008) while warning against coerced settlement or bypassing law.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_restoring_rights',
        headingAr: 'تأطير رد الحقوق بوصفه شجاعة الإصلاح المادي والمعنوي',
        headingEn: 'Framing Rights Restoration as the Courage of Material and Moral Repair',
        epistemicTag: 'I',
        bodyAr:
          'لا يكتفي خلق الفروسية بالندم الداخلي أو الاعتذار اللفظي العابر بعد وقوع الظلم؛ بل يترجم التوبة الصادقة والضمير الحي إلى خطوة عملية شجاعة هي «رد الحقوق إلى أهلها». ويشمل ذلك المظالم المادية كالديون والأموال المتأخرة والممتلكات المتلفة والحقوق الوظيفية والميراثية، كما يشمل المظالم المعنوية التي لا تقل أثرًا، مثل الإساءة إلى السمعة أو الكذب على إنسان أو حرمانه من تقدير جهد مستحق أو هضم كرامته أمام الآخرين. ويصعب على النفس البشرية الإقدام على هذا الفعل لأنه يتعارض غالبًا مع الكبرياء الشخصي والخوف من الخسارة المالية أو إحراج الصورة الاجتماعية؛ غير أن التأجيل المزمن يضاعف المرارة ويُراكم الضرر في حياة المتضرر ويُثقل ضمير المتسبب. ومن الضروري التوضيح أن رد الحقوق لا يتوقف على مطالبة الضحية بالضرورة ولا يمنح الجاني حق فرض مصالحة قسرية؛ فالمتضرر يحتفظ بكامل حقه في اختيار القبول أو التحفظ أو اللجوء إلى القضاء دون ضغط أو لوم.',
        bodyEn:
          'Knightly ethics never stops at private regret or vague verbal apology after causing injury; it turns genuine remorse into the courageous practical step of restoring what was wrongly taken. This encompasses material dues—debts, unpaid wages, damaged goods, misallocated shares, or withheld benefits—alongside moral injuries no less real: false accusations, slander, stolen credit, or public humiliation. Human pride and fear of cost routinely tempt people to delay restitution, yet every postponement deepens the injured party’s hardship and burdens the wrongdoer’s conscience further. Crucially, restitution does not give the offending party leverage to demand forced reconciliation or emotional closeness. The wronged person keeps full autonomy to accept repair, maintain healthy distance, or pursue formal legal remedy without guilt or social coercion.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_restoring_rights',
        headingAr: 'التحلل من المظالم ورد الحقوق في القرآن والسنة الصحيحة',
        headingEn: 'Redressing Wrongs and Returning Dues in Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يحذّر القرآن الكريم من أكل حقوق الناس أو المماطلة فيها تحت أي مسمى أو تحايل، فيقرر قاعدة صريحة: ﴿وَلَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ﴾ (سورة البقرة: 188)، ويقرن التوبة المقبولة بالإصلاح وإعادة الحق متى كان ذلك ممكنًا. وفي السنة النبوية الصحيحة، يربط النبي صلى الله عليه وسلم سلامة الإنسان الأخلاقية والآخروية بمبادرته إلى التحلل من المظالم قبل فوات الأوان، عن أبي هريرة رضي الله عنه: «مَنْ كَانَتْ لَهُ مَظْلَمَةٌ لِأَخِيهِ مِنْ عِرْضِهِ أَوْ شَيْءٍ فَلْيَتَحَلَّلْهُ مِنْهُ الْيَوْمَ، قَبْلَ أَنْ لَا يَكُونَ دِينَارٌ وَلَا دِرْهَمٌ» (صحيح البخاري: 2449؛ وكذلك برقم 6534). ويبرز الحديث شمول الرد للعرض والكرامة بجانب المال؛ ومع ذلك يُراعى فقهيًا وأخلاقيًا أن بعض حالات رد الحق في العرض قد يُخشى من تفصيلها إحياء فتنة أو أذى نفسي أكبر، فيرجع في كيفيتها المناسبة إلى أهل العلم والحكمة والوساطة الآمنة لا إلى التهور أو الإضرار المجدد.',
        bodyEn:
          'The Quran bars seizing or withholding others’ dues through deceit or pretext: "And do not consume one another’s wealth unjustly" (Surah al-Baqarah, 2:188), consistently linking sincere repentance with concrete repair wherever possible. In authentic Prophetic tradition narrated by Abu Hurayrah, moral accountability centers squarely on timely redress: "Whoever has wronged his brother concerning his honor or anything else, let him seek release from him today, before there will be neither dinar nor dirham" (Sahih al-Bukhari 2449; also 6534). Notably, the narration joins reputational and dignity harms directly alongside financial debts. Sound ethical and jurisprudential wisdom adds one nuance: when recounting an old private slander might reignite pain or endanger someone, scholars weigh discreet restorative steps—such as praising the person fairly where they were wronged—rather than careless disclosures causing fresh injury.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_restoring_rights',
        headingAr: 'المقاصد العمرانية والتراثية وأبحاث العدالة التصالحية وإعادة الاعتبار',
        headingEn: 'Classical Social Integrity and Empirical Restorative-Justice Findings',
        epistemicTag: 'P',
        bodyAr:
          'ينبّه ابن خلدون في «المقدمة» إلى أن التعدي على الأموال والجهود دون جبر أو محاسبة يهدم الثقة بالعمل الشريف ويقود إلى تآكل النشاط الاجتماعي والعمراني، بينما يضع الشاطبي في «الموافقات» قاعدة رفع الضرر وجبره بوصفها من الضرورات التي تصون توازن الحقوق. وفي البحوث الاجتماعية والقانونية المعاصرة، فحص لاتيمر ودودن ومويز في تحليل تلوي فاعلية ممارسات «العدالة التصالحية» التي تتيح تعويض المتضررين ومواجهة الضرر بمسؤولية، فوجدوا ارتباطها بمعدلات أعلى من رضا الضحايا والتزام الجبر المادي مقارنة ببعض الإجراءات العقابية التقليدية. غير أن النزاهة العلمية تقتضي إبراز تحفظ المؤلفين أنفسهم على «تحيز الانتقاء الذاتي»، لأن كثيرًا من المشاركين في تلك البرامج اختاروها طواعيةً، مما يحد من تعميمها تلقائيًا على جميع النزاعات أو الجرائم الخطرة. ويكمّل ذلك نموذج شنابل ونادلر القائم على الاحتياجات، والذي يوضّح أن المتضرر يحتاج إلى استعادة إحساسه بالقدرة والأمان والاعتراف بالظلم، بينما يحتاج المتسبب إلى الاعتراف بالمسؤولية لجبر الضرر دون تمثيل شكلي.',
        bodyEn:
          'Ibn Khaldun argued in the Muqaddimah that unredressed expropriation of labor and wealth destroys public incentive and gradually hollows out civilization, while al-Shatibi framed removing and repairing harm as essential for sustaining balanced rights. In contemporary empirical scholarship, Latimer, Dowden, and Muise’s meta-analysis of restorative justice practices reported higher victim satisfaction and stronger restitution compliance compared with certain traditional proceedings. Rigorous honesty highlights the authors’ own caveat: self-selection bias affects many restorative programs because willing participants opt in voluntarily, limiting sweeping generalizations—and restorative meetings remain unsafe whenever intimidation, violence, or power coercion persist. Complementing these findings, Shnabel and Nadler’s needs-based model explains why victims primarily require restored agency, acknowledgment, and fairness, whereas offending parties restore moral standing only through plain accountability and concrete repair rather than hollow slogans.',
        citationIds: ['REF-T-014', 'REF-T-009', 'REF-P-108', 'REF-P-049'],
      },
      {
        key: 'practice_restoring_rights',
        headingAr: 'خطوات عملية لرد المظالم المادية والمعنوية بمسؤولية وأمان',
        headingEn: 'Practical Steps for Material and Moral Restitution With Safety',
        epistemicTag: 'I',
        bodyAr:
          'يمر رد الحقوق السليم بأربع خطوات واضحة ومتدرجة تحفظ كرامة الطرفين وتمنع التسويف. الأولى: حصر الحق المادي أو المعنوي بأمانة ودقة دون بخس أو تبرير، بما في ذلك الفوائد الفائتة أو الأثر الواضح على السمعة حيث تقررها الأعراف العادلة أو القضاء. الثانية: الاعتراف المباشر بالخطأ دون تحميل الضحية جزءًا من اللوم أو إلزامها بمسامحة فورية. الثالثة: تنفيذ الرد العملي—سواء بدفع المبلغ المتفق عليه أو جدولته بضمان واضح إن تعذر الدفع الفوري، أو تصحيح المعلومة الكاذبة ونسب الجهد لصاحبه علنًا في نفس الفضاء الذي سُلب فيه. الرابعة: قبول حدود الطرف المتضرر بعد الرد؛ فإن اختار المسامحة فهذا فضل وكرم منه، وإن اختار الاكتفاء بقبول حقه والابتعاد الآمن فهذا حقه الكامل الذي يُحترم دون ضغط أو استنكار.',
        bodyEn:
          'Sound restitution unfolds across four clear steps that guard both parties’ dignity and defeat procrastination. First, take an honest, concrete inventory of the material or moral due without minimizing loss or inventing excuses. Second, acknowledge responsibility plainly without shifting blame onto the injured person or demanding instant forgiveness. Third, execute tangible repair—returning money or goods promptly, establishing a fair documented repayment schedule if genuinely constrained, or issuing a clear public correction and proper attribution where reputation or credit was harmed. Fourth, honor the victim’s boundaries afterward: if they choose reconciliation, welcome it humbly; if they accept restitution and prefer distance, respect that lawful boundary without resentment or pressure.',
        bulletsAr: [
          'المبادرة بكتابة الديون والحقوق المؤجلة مع خطة سداد واقعية وتواريخ واضحة بدلًا من الوعود الضبابية.',
          'تصحيح الأخطاء العلنية والإساءات المهنية علنًا في نفس المنصة أو الفريق الذي وقع فيه الضرر.',
          'احترام رفض الجلسات المباشرة في حالات التهديد أو العنف، وإتمام الرد المادي عبر وسيط أو محامٍ أو القضاء.',
          'استخدام الرد خطوةً لإثبات المسؤولية لا وسيلةً لإرغام الضحية على نسيان الأذى أو استئناف العلاقة.',
        ],
        bulletsEn: [
          'Putting deferred debts or obligations into realistic written repayment schedules with firm dates.',
          'Issuing public corrections and fair credit in the same workplace or forum where false claims caused harm.',
          'Honoring refusals of direct face-to-face meetings where fear or abuse exists, routing restitution through counsel or courts.',
          'Treating restitution as an independent moral duty rather than leverage to force renewed intimacy or silence.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'hidden_and_delayed_rights',
        headingAr: 'الحقوق المؤجلة والمنسية والميراث والجهد الفكري في الميزان الأخلاقي',
        headingEn: 'Delayed Dues, Inheritance, and Intellectual Credit Under Moral Scrutiny',
        epistemicTag: 'I',
        bodyAr:
          'تتعاظم خطورة التقصير في رد الحقوق حين يتخذ شكل التسويف المعتاد أو «التبرير الثقافي» المريح الذي يطمس حقوق الأضعف صوتًا. ومن أمثلته المتكررة تأخير أجور العمال والمستقلين بحجة انتظار السيولة دون توافق مسبق، أو مماطلة الورثة في تسوية الميراث وحرمان النساء أو القُصّر من أنصبتهم المشروعة بضغط الأعراف الاجتماعية، أو نسبة الأبحاث والتصاميم والأفكار المهنية لغير أصحابها. فهذه المظالم الصامتة لا تُقاس بقيمتها المالية وحدها، بل بما تزرعه من شعور عميق بالخذلان وانعدام العدالة وتفكك الروابط الأسرية والمهنية لعقود. ويستنهض خلق الفروسية الضمير الفردي للمبادرة بتسوية هذه الملفات المعلقة في حياتنا، وإعطاء كل ذي حق حقه صافيًا قبل أن يضطر الأضعف إلى التنازل مرغمًا أو اللجوء إلى نزاع قضائي مرهق ومكلف للجميع. كما يحمي الوفاء الفوري بالحقوق سمعة الأسرة والمؤسسة معًا، ويجعل التعامل معهما مساحةً للثقة والاطمئنان لا للحذر والترقب.',
        bodyEn:
          'Failure to restore rights grows especially corrosive when disguised as routine delay or convenient cultural habit silencing weaker voices. Familiar examples include deferring workers’ or freelancers’ wages without consent, stalling estate settlements to pressure women or younger heirs out of lawful shares, and stripping credit from colleagues’ research, designs, or creative labor. Such quiet injustices inflict damage far beyond money: they breed enduring disillusionment, weaken civic trust, and fracture families and teams for decades. Knightly conscience urges proactively closing lingering accounts in one’s own ledger—delivering earned dues cleanly and fairly before vulnerable parties feel coerced into forfeiting their rights or dragged into exhausting, costly litigation. Prompt, voluntary restitution equally shields a family’s or institution’s good name, turning everyday dealings into grounds for confidence rather than guarded suspicion.',
        citationIds: ['REF-I-001', 'REF-P-108'],
      },
    ],
    misconceptionsAr: [
      'الاكتفاء بطلب المغفرة أو الاعتذار اللفظي دون رد الحقوق المالية أو تصحيح الإساءة العلنية عند القدرة.',
      'الظن بأن قبول التنازل أو المسامحة واجب على الضحية فور اعتذار المتسبب أو دفعه المبلغ.',
      'الاعتقاد بأن الجلسات التصالحية غير الرسمية تصلح لكل النزاعات حتى في حالات العنف أو التهديد أو عدم تكافؤ القوة.',
    ],
    misconceptionsEn: [
      'Relying solely on verbal apologies or private regret while withholding reachable financial dues or public corrections.',
      'Assuming victims owe immediate forgiveness or restored friendship once repayment or apology occurs.',
      'Thinking informal restorative meetings suit every dispute, including violence, intimidation, or stark power imbalance.',
    ],
    faqsAr: [
      {
        q: 'ماذا أفعل إذا كنت مدينًا أو مُخلًّا بحق مالي ولا أستطيع سداده دفعة واحدة حاليًا؟',
        a: 'لا تهرب ولا تقطع التواصل؛ تواصل بصراحة وقدّم جدول سداد متدرج واقعي وموثق يتناسب مع قدرتك الفعلية، وأثبت الجدية بدفع ما تيسر بانتظام حتى يتم إبراء الذمة بالكامل.',
      },
      {
        q: 'كيف أردّ حق شخص تعذر الوصول إليه أو لا يرغب في مقابلتي؟',
        a: 'في الحقوق المادية تُستخدم الوسائل القانونية أو الوكيل الموثوق أو الحسابات الرسمية المعتمدة؛ وفي المظالم المعنوية يمكن تصحيح الخبر أمام من سمعه وذكر صاحبه بالحق، ومع استشارة مختص شرعي أو قانوني في الحالات المعقدة.',
      },
      {
        q: 'هل يجبر رد الحق المتضرر على استعادة العلاقة القديمة؟',
        a: 'لا؛ رد الحق يعيد التوازن المادي أو المعنوي فقط ويبرئ الذمة، بينما استئناف العلاقة والثقة قرار مستقل يخص المتضرر بناءً على شعوره بالأمان والاستعداد.',
      },
    ],
    faqsEn: [
      {
        q: 'What should I do if I owe restitution but cannot pay the entire amount immediately?',
        a: 'Avoid vanishing or stalling. Communicate transparently, propose a realistic documented installment schedule matching your actual means, and demonstrate good faith with consistent partial payments until resolved.',
      },
      {
        q: 'How can I restore a right when the wronged person prefers no direct contact or cannot be reached?',
        a: 'Route financial restitution through neutral legal counsel, trusted intermediaries, or official deposit channels; for reputational harm, issue factual corrections where the harm occurred and consult qualified advisors on complex cases.',
      },
      {
        q: 'Does fulfilling restitution obligate the wronged person to rebuild the old relationship?',
        a: 'No. Restitution fulfills an ethical and legal debt, whereas renewed trust or friendship remains entirely the injured party’s free choice rooted in genuine safety.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-014', 'REF-P-108', 'REF-P-049', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 11. M08.B02.C01.S01.A12 — الدفاع عن المظلوم (Defending the Oppressed) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A12': {
    articleId: 'M08.B02.C01.S01.A12',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). مصنّف بحساسية مرتفعة لتناوله نصرة المظلوم وتدخل المارة وتجنب العنف الفردي؛ يستشهد بتحليل فيشر وزملائه (2011) وكولكيت وزملائه (2001).',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Classified elevated due to oppression advocacy, bystander intervention risk, and lawful non-vigilantism safeguards; cites Fischer et al. (2011) and Colquitt et al. (2001).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_defending_oppressed',
        headingAr: 'نصرة المظلوم بالوسائل الأخلاقية والقانونية بعيدًا عن الانتقام الفردي',
        headingEn: 'Ethical and Lawful Advocacy for the Oppressed Without Vigilantism',
        epistemicTag: 'I',
        bodyAr:
          'تقف نصرة المظلوم في ذروة أخلاق الفارس لأنها تحوّل الشعور الفردي بالعدل والرحمة إلى مسؤولية اجتماعية تحمي الضعيف من جبروت القوة غير المنضبطة. ولا يُقصد بالدفاع عن المظلوم هنا الحماسة العاطفية العشوائية أو أخذ الحق باليد خارج نطاق القانون أو التحريض على الفوضى؛ بل يُقصد به استخدام الوسائل الأخلاقية والقانونية والمدنية المتاحة لرفع الظلم وإسماع صوت المتضرر، بدءًا من الشهادة العادلة والتوثيق المهني الدقيق، ومرورًا بتوفير الدعم النفسي واللوجستي والإحالة إلى المحامين والجهات الرقابية والقضائية، وانتهاءً بكسر الصمت الاجتماعي المريح عند رؤية التنمر أو التمييز أو الاستغلال. وفي المقابل، فإن من شروط النضج في النصرة التثبت من الوقائع قبل الانحياز الأعمى لطرف، والوعي بحدود السلامة الشخصية؛ إذ إن التدخل الحكيم يتجنب تعريض الناصر أو الضحية لخطر أعظم ويستعين بالمؤسسات والقوى الجماعية المنظمة.',
        bodyEn:
          'Defending the oppressed sits at the summit of knightly ethics because it translates private justice and mercy into civic courage shielding vulnerable people from unchecked power. Crucially, advocacy never means reckless emotionalism, vigilante justice, or inciting chaos outside the law. It means deploying legitimate ethical, legal, and civic tools to interrupt injustice and amplify silenced voices: accurate documentation, truthful witness testimony, practical and emotional support, referrals to qualified lawyers or oversight bodies, and refusing comfortable silence in the face of bullying, discrimination, or exploitation. Mature advocacy equally insists on two safeguards: verifying facts before taking a side, and assessing personal safety realistically so intervention never multiplies danger for either the helper or the victim.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_defending_oppressed',
        headingAr: 'واجب نصرة الضعيف وردع الظالم في القرآن والسنة الصحيحة',
        headingEn: 'Obligation of Assisting the Wronged and Restraining Oppressors in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'يستنهض القرآن الكريم الضمير الإنساني لحماية المستضعفين وعدم الاستسلام للسلبية أمام البغي: ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾ (سورة المائدة: 2)، مجمِعًا بين إيجابية التعاون على الخير وبين منع التواطؤ بالصمت أو المساندة مع الظلم. وفي السنة النبوية الصحيحة، يصحح النبي صلى الله عليه وسلم المفهوم القبلي القديم للنصرة العمياء في قوله لأصحابه: «انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا»، فلما تعجّبوا من نصرة الظالم، أوضح صلى الله عليه وسلم المراد الحقيقي: «تَأْخُذُ فَوْقَ يَدَيْهِ» أي تمنعه من التمادي في الظلم (صحيح البخاري: 2443؛ وكذلك برقم 6952 في بعض الطبعات). وتُبرز هذه الرواية أن نصرة المظلوم تحمي كرامته، وأن منع الظالم من ظلمه خير له أيضًا من تركه يغرق في الأذى والعدوان، على أن يتم ذلك بالسبل الشرعية والقانونية المعتبرة دون عنف فوضوي.',
        bodyEn:
          'The Quran awakens active moral solidarity against wrongdoing: "And cooperate in righteousness and piety, but do not cooperate in sin and aggression" (Surah al-Maidah, 5:2), forbidding both active complicity and complacent partnership with injustice. In authentic Prophetic tradition, the Prophet decisively transformed tribal notions of blind backing by instructing his companions: "Help your brother, whether he is an oppressor or oppressed." When asked how to help an oppressor, he clarified: "Prevent him from oppressing others" (Sahih al-Bukhari 2443; numbered 6952 in some editions). This reframing teaches that defending victims restores dignity while restraining aggressors lawfully spares them deeper ruin. Institutional enforcement of that restraint belongs to fair legal systems and accountable authorities, never lawless private force.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_defending_oppressed',
        headingAr: 'التراث الاجتماعي وتحليل «تأثير المتفرج» وأبعاد العدالة الإجرائية',
        headingEn: 'Classical Civic Duty and Meta-Analytic Insights on Bystander Intervention',
        epistemicTag: 'P',
        bodyAr:
          'يؤكد ابن خلدون في «المقدمة» أن غياب الحماية المنظمة للضعفاء أمام أصحاب النفوذ ينذر بانهيار التضامن الاجتماعي، فيما يؤسس الشاطبي في «الموافقات» لقاعدة أن درء المفاسد وحماية النفوس والأموال مقاصد عامة تشترك في صيانتها الأمة ومؤسساتها. وفي علم النفس الاجتماعي المعاصر، يُعد التحليل التلوي الواسع الذي أجراه فيشر وزملاؤه (2011) مرجعًا محوريًا في دراسة «تأثير المتفرج»؛ فقد حلل مئة وخمسة أحجام أثر شملت أكثر من سبعة آلاف وسبعمئة مشارك، ليؤكد أن وجود حشد من الشهود يقلل عمومًا احتمالات التدخل بسبب تشتت المسؤولية والاعتماد المتبادل على مبادرة الآخرين. غير أن النتيجة الأعمق والأكثر دقة هي أن هذا التباطؤ يضعف بصورة واضحة في حالات الطوارئ الخطرة والجلية عندما يدرك الحاضرون حقيقة الأذى وحاجة الضحية دون لبس. وتساعد دراسة كولكيت وزملائه (2001) للعدالة الإجرائية والتعاملية في تفسير أهمية شفافية مسارات التبليغ وحماية الشهود كي يشعر الموظف أو المواطن بأمان حقيقي عندما يرفع صوته. وتوضح الأمانة العلمية أن أبحاث تدخل المارة ترصد احتمالات سلوكية في مواقف محددة ولا تُغني عن تقدير المخاطر الأمنية الفعلي في كل واقعة.',
        bodyEn:
          'Ibn Khaldun observed that when ordinary citizens lack reliable protection against powerful abuse, civic solidarity decays rapidly, while al-Shatibi framed prevention of systemic harm as a shared institutional trust. In modern social psychology, Fischer and colleagues’ landmark 2011 meta-analysis synthesized 105 effect sizes involving over 7,700 participants to revisit the bystander effect. Confirming that passive crowds generally dampen helping through diffusion of responsibility and social hesitation, the study also uncovered a crucial nuance: the bystander effect attenuates sharply—and can even reverse—in clear, high-danger emergencies where need is unambiguous and passive observers sense steep stakes. Complementing this, Colquitt and colleagues’ justice meta-analysis clarifies why transparent reporting channels, procedural neutrality, and witness safety decisively encourage people to speak up inside organizations. Empirical candor stresses that bystander data describe statistical tendencies rather than replacing situational safety assessment.',
        citationIds: ['REF-T-014', 'REF-T-009', 'REF-P-109', 'REF-P-104'],
      },
      {
        key: 'practice_defending_oppressed',
        headingAr: 'أدوات النصرة الآمنة وكسر صمت المتفرج في الواقع اليومي',
        headingEn: 'Safe Bystander Tools for Everyday Advocacy',
        epistemicTag: 'I',
        bodyAr:
          'تقدم ممارسات السلامة المعاصرة طرقًا متعددة للتدخل غير العنيف تُمكّن الإنسان من نصرة المظلوم بما يتناسب مع قدرته ومستوى الخطر المحيط؛ منها التوثيق الهادئ للواقعة، وتوجيه شخص محدد بعينه للمساعدة أو طلب الأمن لكسر تشتت المسؤولية في الحشود، ومرافقة المتضرر معنويًا بعد الموقف كي لا يشعر بالعزلة، والتفويض الواعي للجهات الرسمية والمهنية المختصة في النزاعات القانونية أو العنف المنزلي أو التنمر المؤسسي. وفي بيئات العمل والمدارس، يتخذ الدفاع عن المظلوم شكل رفض المشاركة في حملات الإقصاء، وطلب السماع الرسمي للطرف الأضعف، وحفظ السرية التي تحمي الشاهد والمتضرر من الانتقام. وهكذا تتحقق الفروسية المتزنة: شجاعة ترفض الصمت المريح، وحكمة تقدّر السلامة وتلتزم بالقانون والإنصاف في كل خطوة.',
        bodyEn:
          'Contemporary safety practice outlines diverse nonviolent ways to support someone facing injustice proportionate to capacity and risk: keeping calm objective documentation, addressing one specific bystander directly to break crowd diffusion of responsibility, offering warm accompaniment afterward so the target is not left isolated, and looping in formal legal, HR, school, or protective authorities when abuse or violence exceeds safe personal reach. Inside workplaces and schools, everyday advocacy rejects participation in exclusion campaigns, insists on fair hearings for weaker voices, and safeguards witness confidentiality against retaliation. True chivalry balances resolve with wisdom: refusing comfortable silence while upholding safety, verification, and lawful fairness at every step.',
        bulletsAr: [
          'تحديد شخص بعينه لطلب المساعدة أو إبلاغ الأمن في الأماكن العامة بدلًا من النداء العائم لكسر تأثير المتفرج.',
          'التثبت من الوقائع والمستندات وسماع الروايتين قبل تبني أي اتهام أو إطلاق حملة علنية قد تظلم بريئًا.',
          'تقديم التوثيق والشهادة الأمينة والإسناد المعنوي والإحالة للجهات القانونية بدلًا من المواجهة الجسدية المنفردة.',
          'إعطاء أولوية قصوى لسلامة الضحية وسلامة الناصر عند وجود تهديد مسلح أو عنف متصاعد أو سلطة قمعية.',
        ],
        bulletsEn: [
          'Addressing a specific individual directly to call authorities or assist, overcoming crowd diffusion of responsibility.',
          'Verifying facts and records carefully before endorsing accusations or launching public campaigns that could harm the innocent.',
          'Favoring documentation, truthful testimony, emotional presence, and legal referral over risky solo confrontation.',
          'Prioritizing the immediate safety of both the victim and helper whenever violent or escalating threats appear.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'discerning_advocacy_and_avoiding_harm',
        headingAr: 'انضباط المناصرة الأخلاقية وتجنب استغلال قضايا المظلومين',
        headingEn: 'Disciplined Advocacy and Protecting Vulnerable Voices From Misuse',
        epistemicTag: 'I',
        bodyAr:
          'قد تنحرف بعض مبادرات الدفاع عن المظلومين عن غايتها النبيلة حين يغيب عنها الانضباط الأخلاقي والمهني؛ كأن يتحدث المناصر بلسان الضحية دون إذنها، أو ينشر تفاصيل حياتها الخاصة وصورها المؤلمة طلبًا للتفاعل والتعاطف العام، أو يحوّل المأساة الإنسانية إلى ساحة لتصفية حسابات شخصية أو سياسية. ولذلك تضع أخلاق الفارس قواعد دقيقة لحماية المتضرر حتى ممن يهبّ لمساعدته: احترام رغبة الضحية وخصوصيتها وموافقتها المستنيرة قبل مشاركة قصتها، وحصر المعلومات في الحد الأدنى الضروري لإثبات الحق، والالتزام بالموضوعية دون مبالغة تُضعف مصداقية القضية أمام القضاء والجهات الرقابية، والتواضع بالتنحي أو الإحالة لمختصين قانونيين ونفسيين حين تتطلب الحالة خبرة تفوق قدرة المتطوع. وبذلك تصبح النصرة شريفةً في غايتها ووسيلتها معًا، تحفظ كرامة المتضرر وتمنع تحويل ألمه إلى مادة للاستعراض أو الضرر الثانوي. كما تشمل هذه اليقظة مراجعة الدوافع الشخصية باستمرار، وتمييز التضامن المخلص الصامت عن التظاهر الاجتماعي العابر، والاستمرار في المساندة العملية حتى بعد تراجع اهتمام الآخرين بالقضية.',
        bodyEn:
          'Even sincere advocacy can stray from its noble purpose when stripped of ethical restraint—speaking over a victim without consent, broadcasting intimate details or painful images to chase public attention, or hijacking someone’s hardship to settle personal or partisan grudges. Knightly ethics therefore shield the vulnerable even from careless rescuers: securing informed consent and honoring privacy before sharing any personal story, restricting disclosure to the minimum facts required to secure justice, avoiding exaggeration that undermines credibility before courts or oversight bodies, and stepping back humbly to involve qualified legal and mental-health specialists whenever a case exceeds volunteer capacity. True advocacy thus stays honorable in both aim and method, safeguarding the survivor’s dignity and refusing to turn personal suffering into spectacle or secondary harm. Equally vital is examining one’s own motives honestly, distinguishing steady, quiet solidarity from fleeting performative outrage, and maintaining practical support—such as accompanying a witness, checking on recovery, and honoring commitments—long after public attention moves elsewhere. When advocacy combines verified facts, lawful avenues, informed consent, and patient loyalty, defending the oppressed stops being an impulsive burst of emotion and becomes a dependable social safeguard that strengthens public trust and shields future victims.',
        citationIds: ['REF-I-001', 'REF-P-109'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الدفاع عن المظلوم يتطلب بالضرورة مواجهة جسدية مباشرة أو تصرفًا خارج إطار القانون.',
      'الانحياز السريع للرواية الأكثر عاطفية أو انتشارًا رقميًا دون تثبت مما قد يحول «النصرة» إلى ظلم جديد.',
      'الاعتقاد بأن مسؤولية الحماية تقع دائمًا على الآخرين ما دام هناك شهود كثيرون حاضرون في المكان.',
    ],
    misconceptionsEn: [
      'Assuming advocacy requires physical confrontation or stepping outside lawful institutional processes.',
      'Rushing behind the most viral or emotional narrative without verification, risking turning advocacy into fresh injustice.',
      'Assuming someone else in the crowd will always step up whenever multiple bystanders are present.',
    ],
    faqsAr: [
      {
        q: 'كيف أنصر مظلومًا في بيئة عمل أو أسرة إذا كنت أخشى الانتقام أو الضرر؟',
        a: 'تستطيع المساندة بطرق أقل تعرضًا للخطر: توثيق الوقائع بدقة، وإبداء الدعم المعنوي المباشر للمتضرر على انفراد، وتوجيهه إلى قنوات التبليغ القانونية أو الرقابية الرسمية المحمية، أو الاستعانة بجهات وساطة ومختصين موثوقين.',
      },
      {
        q: 'لماذا ينجح توثيق وتصحيح المعلومة في نصرة المظلوم أكثر من الغضب العلني؟',
        a: 'لأن القضاء والمؤسسات المنصفة تحكم بالأدلة الواضحة والوقائع المؤيدة لا بالصراخ؛ كما يحمي التوثيق الهادئ الناصر من المساءلة القانونية ويمنح الضحية أساسًا عمليًا لاستعادة حقها.',
      },
      {
        q: 'ما معنى «نصر الظالم» في الحديث الشريف؟',
        a: 'فسّره النبي صلى الله عليه وسلم صراحةً بأنه منعه من التمادي في الظلم وكفّ أذاه عن الناس بالوسيلة المشروعة؛ أي حماية المظلوم وكبح العدوان في آنٍ واحد لا تأييده على باطله.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I stand by someone mistreated at work or in a family if I fear retaliation?',
        a: 'Use lower-risk, high-integrity avenues: keep objective records, offer private emotional reassurance, point the target toward protected legal or oversight channels, and engage qualified mediators or advisors.',
      },
      {
        q: 'Why does calm documentation often help victims more than loud public outrage?',
        a: 'Fair courts and institutions act on verifiable evidence rather than volume; calm documentation also shields advocates from legal risk while giving the injured party durable grounds to reclaim rights.',
      },
      {
        q: 'What does the authentic narration mean by "helping the oppressor"?',
        a: 'The Prophet explicitly defined it as restraining the oppressor from continuing injustice—protecting the victim while stopping the wrongdoer through lawful means, never backing their wrongdoing.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-014', 'REF-P-109', 'REF-P-104', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 12. M08.B02.C01.S01.A13 — المبادرة بالسلام (Initiating Peace) [standard]
  // ---------------------------------------------------------------------------
  'M08.B02.C01.S01.A13': {
    articleId: 'M08.B02.C01.S01.A13',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (استكمال الكتاب الثاني من المجلد الثامن: أخلاق الفارس). يختم قائمة الفضائل الاثنتي عشرة بعد الصدق، مستندًا إلى نموذج شنابل ونادلر (2008) وبيتيغرو وتروب (2006) وماكولو وزملائه (1998).',
    editorialNoteEn:
      'Phase 47 new authoring (Volume VIII, Book 2: Ethics of the Knight). Closes the twelve newly authored virtues following truthfulness, drawing on Shnabel & Nadler (2008), Pettigrew & Tropp (2006), and McCullough et al. (1998).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_initiating_peace',
        headingAr: 'المبادرة بالسلام بوصفها شجاعة كسر العداوة والكبر',
        headingEn: 'Initiating Peace as the Courage to Break Cycles of Pride and Hostility',
        epistemicTag: 'I',
        bodyAr:
          'تتوّج المبادرة بالسلام منظومة أخلاق الفارس لأنها تكشف أرقى صور القوة الهادئة: القدرة على تجاوز جراح الكبر والرغبة في استمرار الخصومة حين يكون التمادي في القطيعة هو الخيار الأسهل نفسيًا والأكثر شعبية أحيانًا. وليست المبادرة بالسلام استسلامًا للظلم أو تنازلًا قسريًا عن الكرامة والأمان، ولا تعني مطالبة الضحية بالتعايش الخطر مع معتدٍ مستمر؛ بل هي فتح باب الحوار المحترم وتبادل التحية وكسر دوائر سوء الفهم حين يكون الطرفان في وضع آمن ومتكافئ يتيح السلام العادل. إن البدء بالسلام يُطفئ حرائق العداوة الصغيرة قبل أن تكبر وتورثها الأسر والمجتمعات لأجيال، ويثبت أن الإنسان الفاضل يضع راحة القلوب واستقرار الحياة فوق متعة الانتصار الجدلي العابر.',
        bodyEn:
          'Initiating peace crowns the virtues of knightly ethics because it expresses the highest quiet strength: choosing to break past wounded pride and escalating friction when staying angry feels easier or earns quick validation. Crucially, initiating peace is never surrender to injustice or forced submission to harm, nor does it require victims to reconcile with an ongoing abuser. Rather, it opens a respectful doorway to greeting, dialogue, and de-escalation wherever safety and fair standing allow genuine peace to take root. First steps toward peace extinguish modest disputes before resentment hardens across families and communities for generations, showing that noble character values lasting human stability above fleeting rhetorical victory.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_initiating_peace',
        headingAr: 'أولوية السلام والإصلاح بالتي هي أحسن في القرآن والسنة الصحيحة',
        headingEn: 'Priority of Peace and Graceful Conciliation in Quran and Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم مسارًا بديعًا لكسر العداوات النفسية بتقديم المعاملة الحسنة المنصفة في قوله تعالى: ﴿ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ﴾ (سورة فصلت: 34)، ويقرّر قاعدة الميل إلى السلم المتى جنح الطرف المقابل إليه: ﴿وَإِن جَنَحُوا لِلسَّلْمِ فَاجْنَحْ لَهَا﴾ (سورة الأنفال: 61). وفي السنة النبوية الصحيحة المتفق عليها، عن أبي أيوب الأنصاري رضي الله عنه، يختزل النبي صلى الله عليه وسلم فضل المبادرة في الخلافات اليومية بقوله: «لَا يَحِلُّ لِمُسْلِمٍ أَنْ يَهْجُرَ أَخَاهُ فَوْقَ ثَلَاثِ لَيَالٍ، يَلْتَقِيَانِ فَيُعْرِضُ هَذَا وَيُعْرِضُ هَذَا، وَخَيْرُهُمَا الَّذِي يَبْدَأُ بِالسَّلَامِ» (صحيح البخاري: 6077؛ صحيح مسلم: 2560). ويؤكد الفهم الشرعي الرصين أن مشروعية الهجر الوقائي المؤقت لحماية النفس أو عند وجود إيذاء خطير لا تناقض أصل السلام، بل تُفهم في ضوء قواعد درء الضرر وحفظ الكرامة.',
        bodyEn:
          'The Quran charts a transformative response to interpersonal hostility: "Repel evil by that deed which is better; and thereupon the one whom between you and him is enmity will become as though he was a devoted friend" (Surah Fussilat, 41:34). Likewise, it commands welcoming genuine peace overtures: "And if they incline to peace, then incline to it also" (Surah al-Anfal, 8:61). In mutually agreed authentic Prophetic tradition narrated by Abu Ayyub al-Ansari, the Prophet honors whoever breaks silent estrangement: "It is not lawful for a believer to shun his brother beyond three nights—each turning away when they meet; the better of the two is the one who initiates the greeting of peace" (Sahih al-Bukhari 6077; Sahih Muslim 2560). Sound jurisprudential balance preserves the clear exception for protective distance whenever ongoing harm or danger makes direct contact unsafe.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_science_initiating_peace',
        headingAr: 'المقاصد الأخلاقية ونماذج المصالحة والتماس المتكافئ في علم النفس الاجتماعي',
        headingEn: 'Classical Peace Ethics and Empirical Models of Reconciliation and Contact',
        epistemicTag: 'P',
        bodyAr:
          'يؤصل الشاطبي في «الموافقات» لإيثار الصلح ودفع أسباب النزاع متى لم يتضمن إهدار حق أو إكراهًا، بينما يذكّر ابن مسكويه في «تهذيب الأخلاق» بأن الكبر والتنافس على الغلبة أشد ما يعيق الإنسان عن قبول السلم والمودة. وفي علم النفس الاجتماعي المعاصر، تلتقي ثلاثة أدلة محكمة في تفسير شروط نجاح المبادرة بالسلام: أولًا، نموذج المصالحة القائم على الاحتياجات لشنابل ونادلر (2008)، الذي يوضح أن الطرف المتضرر يحتاج إلى استعادة الإحساس بالكرامة والقدرة، بينما يحتاج المخطئ إلى فرصة لإعادة قبوله أخلاقيًا بعد اعترافه بالمسؤولية. ثانيًا، التحليل التلوي الواسع لبيتيغرو وتروب (2006) لنظرية التماس بين المجموعات، الذي يبرهن أن اللقاء الإيجابي المتكافئ حول أهداف مشتركة يرتبط بانخفاض ذي دلالة في التحيز والعداء. ثالثًا، دراسة ماكولو وزملائه (1998) حول المسامحة في العلاقات الوثيقة، التي تفصل بين تحرير القلب من رغبة الانتقام وبين عودة الثقة السريعة التي تظل مشروطة بالزمن والأمان. وتمثل هذه النماذج أطرًا وصفية مساعدة لا تلغي واجب العدل أو ضمان الحماية.',
        bodyEn:
          'Al-Shatibi stresses prioritizing fair conciliation whenever it preserves essential rights without coercion, while Ibn Miskawayh identifies wounded pride and obsession with winning as the primary barriers to peaceable character. Contemporary social psychology converges across three peer-reviewed lenses. First, Shnabel and Nadler’s needs-based model shows that reconciliation deepens when victims regain dignity and agency while offending parties earn moral reintegration through honest accountability. Second, Pettigrew and Tropp’s landmark meta-analysis confirms that constructive, equal-status contact organized around shared goals correlates reliably with lower intergroup bias and hostility. Third, McCullough and colleagues’ research on interpersonal forgiveness separates internal release from vengeful bitterness from premature rebuilding of full trust, which still depends on sustained safety over time. Epistemically, these empirical findings illuminate relational mechanisms rather than dictating legal settlements or mandating unsafe closeness.',
        citationIds: ['REF-T-009', 'REF-T-003', 'REF-P-049', 'REF-P-045', 'REF-P-043'],
      },
      {
        key: 'practice_initiating_peace',
        headingAr: 'خطوات المبادرة السلمية الآمنة في الأسرة والعمل والمجتمع',
        headingEn: 'Safe Steps for Initiating Peace in Family, Work, and Civic Life',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ المبادرة الناجحة بخطوات صغيرة ملموسة لا تُثقل الطرفين وتختبر جاهزية الأمان والاحترام: إلقاء تحية هادئة أو إرسال رسالة مختصرة تفتح باب الحديث دون استحضار كل شكاوى الماضي، والاعتراف المحدد بأي خطأ شخصي دون تذلل أو محاسبة متعالية، واقتراح لقاء محايد قصير أو هدف مشترك بسيط يعيد كسر الجمود كما تشير أبحاث التماس المتكافئ. وإذا قابل الطرف الآخر المبادرة برفض أو عدوانية، يكفيك أنك أديت ما عليك بوقار، ثم تحفظ حدودك وتبتعد بسلام دون تصعيد أو شماتة. فالهدف من المبادرة بالسلام هو إطفاء النار وحفظ نقاء قلبك وكرامة محيطك، لا إجبار غيرك على استجابة لا يريدها.',
        bodyEn:
          'Effective peace overtures start small and non-threatening, testing readiness for mutual respect: offering a calm greeting or brief note opening a door without dredging up every old grievance, owning any concrete mistake on your own side without groveling or condescension, and proposing a modest neutral step or shared goal that rebuilds constructive contact. If the other party responds with rejection or renewed hostility, you have honored your integrity gracefully; step back calmly and maintain clear protective boundaries without bitterness or escalation. Initiating peace aims to quiet conflict and keep your own conscience clear, never to coerce a response someone refuses to give.',
        bulletsAr: [
          'كسر القطيعة غير المصحوبة بخطر بتحية موجزة وهادئة دون فتح دفاتر اللوم في الدقائق الأولى.',
          'تقديم اعتراف صادق بنصيبك من الخطأ دون انتظار تنازل الطرف الآخر أولًا متى كان الوضع آمنًا.',
          'الاستعانة بوسيط محايد وعادل إذا كان التواصل المباشر يثير توترًا شديدًا أو سوء فهم متكررًا.',
          'التوقف المحترم عن المبادرة عند استمرار الإيذاء أو التهديد، وحفظ السلام الداخلي بحدود واضحة وآمنة.',
        ],
        bulletsEn: [
          'Breaking safe estrangement with a calm, modest greeting without reopening old grievance lists immediately.',
          'Owning your share of fault honestly without waiting for the other party to move first when conditions are safe.',
          'Engaging a neutral, trusted mediator whenever direct contact triggers repeated hostility or misreading.',
          'Stepping back respectfully with firm boundaries whenever harm or intimidation persists, preserving inner peace safely.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'peace_as_internal_strength_and_timing',
        headingAr: 'التوقيت المناسب للمبادرة بالسلام وبناء لغة حوار تخفف التصعيد',
        headingEn: 'Sound Timing and De-Escalating Language for Lasting Peace',
        epistemicTag: 'I',
        bodyAr:
          'تؤثر صياغة المبادرة وتوقيتها بقدر كبير في إمكانية قبولها؛ فالدعوة إلى السلام في ذروة الانفعال الحاد غالبًا ما تُفهم على أنها استعجال لطمس المشكلة أو تهرب من الاعتراف بالضرر، بينما تتيح مهلة تهدئة قصيرة ومنضبطة استعادة التركيز على الحل بدلًا من إثارة الجراح. كما يُحدث أسلوب الكلام فارقًا حاسمًا بين عبارة تُلقي باللوم الجماعي وعبارة تصف الأثر بوضوح وتفتح بابًا متكافئًا للتفاهم، كالتركيز على الرغبة المشتركة في إنهاء التوتر وحفظ الود القادم دون إنكار الماضي أو تزويره. ومع أن المبادرة بالسلام لا تضمن وحدها تجاوب الآخر، فإنها تحفظ للإنسان اتزانه النفسي وتخفف عبء الضغينة المستنزِفة، وتجعل بيئة الأسرة والعمل والمجتمع أقل عرضةً لانفجارات الكراهية المتوارثة. كما تذكّرنا الحكمة الاجتماعية بأن قبول مبادرة السلام الصادقة من الطرف الآخر لا يقل نبلًا عن إطلاقها، بل يُكمل دائرة المروءة والإنصاف المتبادل. وفي النزاعات الممتدة داخل الفرق أو العائلات، قد يصبح الاتفاق الأولي على قواعد احترام دنيا — مثل منع التجريح اللفظي والالتزام بالإنصات المتبادل — خطوة تأسيسية تهيّئ النفوس لعودة التفاهم العميق لاحقًا دون ضغط أو تصنّع.',
        bodyEn:
          'Timing and tone strongly influence whether a peace overture lands constructively. Calling abruptly for peace at the boiling point of an argument often reads like rushing to bury the grievance or dodge accountability; a modest, well-communicated pause lets raw arousal subside so both sides can engage solutions rather than fresh wounds. Phrasing likewise separates blame-laden accusations from grounded statements that describe impact honestly while leaving room for dignity—focusing on a shared desire to reduce tension without erasing or falsifying what happened. Although initiating peace can never force acceptance, it protects the initiator’s emotional balance from corrosive bitterness and leaves families, teams, and communities far less vulnerable to inherited feuds. Equally noble is receiving a sincere peace gesture graciously, completing the circle of mutual restraint and fairness. In long-standing family or workplace rifts, agreeing first on modest ground rules—no personal insults, fair turn-taking in speech, and calm pause signals—builds the practical safety needed for deeper understanding to mature gradually without pressure or pretense.',
        citationIds: ['REF-I-001', 'REF-P-049', 'REF-P-043'],
      },
    ],
    misconceptionsAr: [
      'اعتبار المبادرة بالسلام ضعفًا أو هزيمةً أو تنازلًا عن الكرامة، مع أنها تتطلب شجاعة وضبط نفس أرفع من الاستمرار في الخصومة.',
      'الخلط بين المبادرة بالسلام وبين قبول الإيذاء المستمر أو إجبار ضحية العنف على التصالح مع المعتدي.',
      'اشتراط نجاح المبادرة وقبول الطرف الآخر لها كي تتحقق قيمتها الأخلاقية في سلامة قلب المبادر.',
    ],
    misconceptionsEn: [
      'Seeing the first step toward peace as weakness or defeat, when overcoming pride demands far higher courage than nursing a feud.',
      'Confusing peace initiatives with tolerating ongoing abuse or coercing victims to reconcile with active aggressors.',
      'Measuring the moral worth of a sincere overture solely by whether the other person accepts it.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أبادر بالسلام مع شخص يؤذيني نفسيًا أو جسديًا باستمرار؟',
        a: 'لا؛ السلام الممدوح يشترط الأمان وعدم التعرض للأذى. في حالات الإساءة المستمرة أو التهديد، يُقدَّم حفظ النفس والابتعاد الآمن والاستعانة بالمسارات القانونية والمهنية على أي تواصل مباشر.',
      },
      {
        q: 'ماذا أفعل إذا بادرت بالسلام فرفض الطرف الآخر أو أساء الرد؟',
        a: 'حافظ على هدوئك ولا ترد الإساءة بمثلها؛ يكفيك أنك أديت واجبك الأخلاقي بأدب، ثم ضع حدًا واضحًا يحمي كرامتك واترك الباب مفتوحًا للمستقبل إن تغيرت الظروف إلى ما هو آمن وعادل.',
      },
      {
        q: 'كيف أميز بين السلام الحقيقي وبين «الهدنة الشكلية» التي تُخفي الضغينة؟',
        a: 'السلام الحقيقي يبدأ بالاعتراف الصادق بالمشكلة وحفظ الحدود والإنصاف في الحقوق وإن قلّ التواصل؛ أما الهدنة الشكلية فتكبت الغضب وتجبر الطرفين على تظاهر منهك ينفجر لاحقًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Must I initiate direct peace with someone who repeatedly abuses or threatens me?',
        a: 'No. Ethical peace presupposes safety. Where ongoing abuse or danger exists, protective distance, safety planning, and formal legal or professional channels strictly take priority.',
      },
      {
        q: 'What if I offer peace sincerely and the other person rejects it or responds harshly?',
        a: 'Stay composed and refuse to mirror hostility. You have fulfilled your ethical part with dignity; establish a calm protective boundary and leave room for fairer conditions only if they ever emerge.',
      },
      {
        q: 'How do I tell genuine peace apart from a tense truce masking resentment?',
        a: 'Real peace names facts honestly, respects fair rights, and preserves healthy boundaries even with modest distance; a hollow truce merely suppresses anger under exhausting pretense.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-003', 'REF-P-049', 'REF-P-045', 'REF-P-043', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 13. M08.B02.C02.S01.A01 — منهج دراسة كل صفة من أخلاق الفارس وتطبيقاتها التسعة [standard]
  // ---------------------------------------------------------------------------
  'M08.B02.C02.S01.A01': {
    articleId: 'M08.B02.C02.S01.A01',
    lastRevisedAt: PHASE47_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة السابعة والأربعين (الفصل الثاني والأخير من الكتاب الثاني للمجلد الثامن: أخلاق الفارس). يشكّل الدليل المنهجي التساعي الموحد لدراسة جميع صفات أخلاق الفارس، ويوازن بين الإطار الشرعي التراثي وبين تصنيف القوة الشخصية والفضائل المعاصر (بيترسون وسيليغمان 2004) ومراجعة العواطف الأخلاقية (تانغني وزملاؤها 2007) دون دمج قسري.',
    editorialNoteEn:
      'Phase 47 new authoring (Chapter 2 anchor completing Volume VIII, Book 2: Ethics of the Knight). Establishes the unified Nine-Dimension Study Framework for every knightly ethic, engaging Peterson & Seligman (2004) and Tangney et al. (2007) comparatively without forcing modern taxonomies onto scripture.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'framing_nine_dimensions',
        headingAr: 'غاية المنهج التساعي في توحيد دراسة الفضائل وتجاوز الوعظ المجرد',
        headingEn: 'Purpose of the Nine-Dimension Framework Beyond Abstract Exhortation',
        epistemicTag: 'I',
        bodyAr:
          'يتجه كثير من الكتابات الأخلاقية نحو أحد مسارين ناقصين: إما الاكتفاء بالخطب الوعظية العامة التي تمتدح الفضيلة دون تعريف حدودها أو بيان أثرها النفسي والاجتماعي وتطبيقاتها اليومية، وإما حصر النقاش في جداول أكاديمية مجردة تفصل القيمة الأخلاقية عن مرجعيتها الشرعية وعن واقع الأسرة والسوق والمجتمع. ومن هنا يقدّم هذا المدخل المرجعي «المنهج التساعي لدراسة كل صفة من أخلاق الفارس»، بوصفه قالبًا تحليليًا موحدًا قابلًا للتطبيق على الصدق والأمانة والشجاعة والوفاء والعدل والرحمة وحفظ العهد وحفظ اللسان وعدم الغدر وعدم الاعتداء ورد الحقوق والدفاع عن المظلوم والمبادرة بالسلام، بل وعلى سائر الأخلاق الإنسانية الرفيعة التي تُدرَس في الموسوعة. ويكفل هذا القالب ألا تتحول أي فضيلة إلى شعار غامض أو أداة لوم متعالية، بل تُفهم في تعريفها وحدودها، وتأصيلها الشرعي، وحقائقها النفسية، ومؤشراتها السلوكية القابلة للملاحظة، وأثرها في دوائر الحياة الثلاث الكبرى (الأسرة والعمل والمجتمع)، وكلفة غيابها، وسبل تنميتها المتدرجة بواقعية ورحمة.',
        bodyEn:
          'Much ethical writing falls into one of two incomplete habits: either lofty exhortation praising virtues without defining their limits, psychological pathways, or concrete daily habits, or dry academic lists detaching moral character from revealed roots and real-world family, workplace, and civic life. This reference anchor introduces Zahed’s unified Nine-Dimension Framework for studying every knightly ethic—applicable across truthfulness, trustworthiness, disciplined courage, loyalty, justice, mercy, keeping covenants, guarding speech, non-treachery, non-aggression, restoring rights, defending the oppressed, initiating peace, and wider moral virtues examined throughout the encyclopedia. The template protects every virtue from decaying into a vague slogan or shaming tool. Instead, each trait is examined systematically across definition and boundaries, scriptural grounding, psychological and empirical dynamics, observable behavior, family practice, workplace practice, civic impact, the cost of absence, and realistic lifelong cultivation.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_and_heritage_basis',
        headingAr: 'أسس المنهج التحليلي في القرآن والسنة والتراث الأخلاقي الإسلامي',
        headingEn: 'Foundations of Structured Virtue Study in Scripture and Classical Heritage',
        epistemicTag: 'Q',
        bodyAr:
          'يتغذى هذا القالب التساعي من طبيعة الخطاب القرآني والنبوي نفسه؛ فالقرآن لا يعرض الأخلاق كقائمة نظريات منفصلة عن الحياة، بل يربط القيمة القلبية (كالصدق والعدل والرحمة) بسلوكيات ملموسة في البيت والتجارة والشهادة والمجتمع، ويقرن التحذير من الرذيلة ببيان آثارها الفردية والعمرانية كما في سورة الحجرات وسورة الإسراء وسورة النساء. وتواصل السنة النبوية الصحيحة المتفق عليها هذا الربط العملي الواضح، كما في قرن الصدق بالبر والجنة في حديث عبد الله بن مسعود رضي الله عنه (صحيح البخاري: 6094؛ صحيح مسلم: 2607)، وفي تحديد خصال الموثوقية العملية الثلاث أو الأربع في حديثي أبي هريرة وعبد الله بن عمرو (صحيح البخاري: 33 و34؛ صحيح مسلم: 58 و59). أما التراث الأخلاقي الإسلامي فقد مارس مبكرًا هذا التكامل التحليلي؛ فجمع ابن مسكويه في «تهذيب الأخلاق» بين التعريف الدقيق وتحديد الوسط بين الإفراط والتفريط وسبل التدرج في الرياضة والتعويد، بينما أضاف ابن حزم في «الأخلاق والسير» رصدًا نفسيًا حيًا لمكامن الخلل وآثار غياب الفضيلة في العلاقات، وربط الشاطبي في «الموافقات» التكاليف الأخلاقية بمقاصد حفظ الضرورات الإنسانية ومنع الضرر.',
        bodyEn:
          'The nine-dimension approach mirrors the organic rhythm of revealed guidance itself. The Quran never presents virtue as an isolated abstraction divorced from ordinary life; it binds inner integrity—truthfulness, justice, mercy—directly to concrete habits inside households, commerce, testimony, and civic peace, contrasting virtues with the social costs of their absence across chapters such as al-Hujurat, al-Isra, and al-Nisa. Mutually agreed authentic Prophetic traditions sustain this concrete integration, linking truthfulness to lived righteousness (Sahih al-Bukhari 6094; Sahih Muslim 2607) and spelling out observable markers of reliability and promise-keeping (Sahih al-Bukhari 33 and 34; Sahih Muslim 58 and 59). Classical Muslim ethicists practiced multi-dimensional study centuries ago: Ibn Miskawayh paired precise definitions with virtue-as-balance and gradual habit training; Ibn Hazm diagnosed psychological blind spots and the relational toll of absent virtue; and al-Shatibi anchored ethical rules inside overarching purposes protecting human welfare and preventing harm.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-004', 'REF-T-009'],
      },
      {
        key: 'comparative_science_framework',
        headingAr: 'الحوار المنهجي المقارن مع علم النفس الإيجابي وتصنيف الفضائل المعاصر',
        headingEn: 'Comparative Engagement With Positive Psychology and Virtue Taxonomies',
        epistemicTag: 'P',
        bodyAr:
          'عند بناء البعد النفسي والتطبيقي داخل المنهج التساعي، تستفيد الموسوعة استفادة نقدية منضبطة من أدبيات علم النفس المعاصر، وفي مقدمتها العمل المرجعي لبيترسون وسيليغمان «مواطن القوة الشخصية والفضائل» الصادر عن دار جامعة أكسفورد والجمعية الأمريكية لعلم النفس، والذي حاول تصنيف أربع وعشرين قوة شخصية عبر ست فضائل كبرى باستخدام معايير متعددة كالقابلية للقياس والممارسة والتمايز عن المواهب الوراثية البحتة. كما تفيد مراجعة تانغني وستويغ وماشيك للعواطف الأخلاقية في بيان الكيفية التي تربط بها المشاعر الباطنة (كالذنب البنّاء والتعاطف والاعتراف بالمسؤولية) بين المعرفة النظرية للقيمة وبين السلوك الفعلي في المواقف اليومية. غير أن منهجنا يفرض هنا فصلًا معرفيًا صريحًا يمنع الخلط بين النماذج: فتصنيف بيترسون وسيليغمان مشروع نفسي وصفي معاصر يخدم الفهم المقارن وتصميم المؤشرات التطبيقية، وليس بديلًا عن التأصيل الشرعي أو معيارًا يحاكم الوحي؛ كما لا نُسقط مصطلحات علم النفس الإيجابي قسرًا على الآيات والأحاديث، بل نقارن بدقة أين تتقاطع الملاحظة الإنسانية المشتركة وأين تختلف الغايات والمرجعيات الفلسفية.',
        bodyEn:
          'In structuring the psychological and developmental dimensions, Zahed engages contemporary research critically and transparently. Peterson and Seligman’s landmark handbook, Character Strengths and Virtues (Oxford University Press / American Psychological Association, 2004), offers an influential comparative taxonomy organizing twenty-four character strengths across six broad virtues using explicit criteria such as measurability, moral value, and trainability distinct from mere innate talent. Alongside it, Tangney, Stuewig, and Mashek’s review of moral emotions illuminates how internal affective processes—especially constructive guilt and empathic accountability—bridge knowing a virtue abstractly and enacting it under real pressure. Explicit epistemic separation guards every comparison: Peterson and Seligman’s classification is a descriptive contemporary psychological model useful for dialogue and observational criteria, never an authority judging revelation or replacing Islamic ethics. Rather than forcing modern jargon onto scriptural texts, this framework asks calmly where shared human observation converges and where ultimate philosophical aims diverge.',
        citationIds: ['REF-P-110', 'REF-P-070'],
      },
      {
        key: 'nine_dimensions_breakdown',
        headingAr: 'شرح الأبعاد التسعة الموحدة وكيفية تطبيقها عمليًا على أي صفة أخلاقية',
        headingEn: 'Operational Guide to the Nine Unified Dimensions',
        epistemicTag: 'I',
        bodyAr:
          'ينتظم التطبيق العملي للمنهج التساعي في تسع عدسات تحليلية متسلسلة تمنح الباحث والقارئ والمربي رؤيةً شاملةً متوازنة لكل خلق من أخلاق الفارس. تبدأ الرحلة بضبط «المعنى والحدود» لمنع الخلط بين الفضيلة ونقيضها أو المبالغة المذمومة، ثم تنتقل إلى «الأصل الشرعي» الموثّق بدرجاته الصحيحة، فـ«الأثر النفسي» القائم على أدلة منضبطة وحدود علمية صريحة، ثم ترجمة ذلك إلى «مؤشرات سلوكية» يمكن ملاحظتها في اليوميات بدلًا من دعوى النوايا الغيبية. بعد ذلك تُختبر الصفة عبر ثلاث دوائر حيوية هي: «الأسرة» باعتبارها المدرسة الأولى للأمان والعادة، و«بيئة العمل» حيث تتصادم المصالح وتُمتحن النزاهة، و«المجتمع والفضاء العام» حيث يُصان العدل والكرامة للغريب والمخالف. وتكتمل الصورة ببُعد «أثر الغياب» الذي يكشف كلفة فقدان الفضيلة بصورة موضوعية دون تهويل، وأخيرًا «برنامج التنمية المتدرجة» الذي يقترح خطوات واقعية متوازنة تراعي الفروق الفردية والظروف الصحية والنفسية دون وصم أو كمالية قاسية.',
        bodyEn:
          'Operationally, the framework applies nine ordered analytical lenses giving scholars, educators, and ordinary readers a complete, disciplined view of any moral trait. The study opens by defining meaning and boundaries to separate virtue from both deficiency and distorted excess; establishes verified scriptural foundations separated from later commentary; examines psychological and empirical dynamics alongside stated scientific limits; and translates theory into observable behavioral markers rather than speculating on hidden intentions. It then stress-tests the virtue across three living arenas: family life (the primary school of safety and habit), workplace ethics (where incentives test integrity), and civic/public space (where strangers and rivals deserve equal dignity). Finally, the template maps the tangible cost of absence without alarmism, closing with gradual cultivation steps sensitive to individual differences, mental health limits, and human imperfection.',
        bulletsAr: [
          'البعد الأول (المعنى والحدود): تعريف جامع يميّز الصفة عن التفريط (النقص) والإفراط (التشويه أو القسوة).',
          'البعد الثاني (الأصل الشرعي والتراثي): نصوص قرآنية وحديثية صحيحة وقراءة تراثية مع فصل واضح بين النص والتفسير.',
          'البعد الثالث (الأثر النفسي والعلمي): رصد ما تسنده البحوث المحكمة وتوضيح حدود التعميم والتمييز عن الطب السريري.',
          'البعد الرابع (المؤشر السلوكي): أفعال يومية ملموسة قابلة للملاحظة والتقويم بدلًا من الحكم على النيات الباطنة.',
          'البعد الخامس (التطبيق الأسري): كيف تعيش الصفة بين الزوجين ومع الأبناء والوالدين المسنين بأمان ورحمة.',
          'البعد السادس (التطبيق المهني): كيف تحكم العقود والوقت والسلطة والعمل الجماعي وحفظ الأسرار المهنية.',
          'البعد السابع (التطبيق المجتمعي): أثر الصفة في الجوار والمواطنة والفضاء الرقمي والتعامل مع المخالفين.',
          'البعد الثامن (أثر الغياب): كلفة غياب الصفة على الفرد والعلاقات والثقة العامة دون مبالغة أو تخويف.',
          'البعد التاسع (التنمية المتدرجة): خطوات تدريبية صغيرة قابلة للاستمرار وتراعي التعافي الذاتي وطلب المساعدة عند الحاجة.',
        ],
        bulletsEn: [
          'Dimension 1 — Meaning & Boundaries: clear definition distinguishing virtue from both neglectful deficiency and harmful excess.',
          'Dimension 2 — Scriptural & Heritage Grounding: verified Quranic/Sunnah texts and heritage insight kept distinct from commentary.',
          'Dimension 3 — Psychological & Empirical Layer: peer-reviewed insights presented with clear limits separate from clinical diagnosis.',
          'Dimension 4 — Behavioral Indicators: concrete observable conduct replacing speculative judgments of inner motives.',
          'Dimension 5 — Family Sphere: daily expression across marriage, parenting, and caring for elders with emotional safety.',
          'Dimension 6 — Workplace Sphere: guiding contracts, time, authority, teamwork, and confidentiality fairly.',
          'Dimension 7 — Civic & Digital Sphere: shaping neighborliness, public integrity, digital speech, and fairness to dissenters.',
          'Dimension 8 — Cost of Absence: realistic accounting of relational and social damage when the trait erodes.',
          'Dimension 9 — Gradual Cultivation: sustainable small habits honoring human limits, self-compassion, and professional support.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'use_in_education_and_self_audit',
        headingAr: 'توظيف القالب التساعي في التعليم والبحث والمراجعة الذاتية المتزنة',
        headingEn: 'Using the Framework in Education, Research, and Balanced Self-Review',
        epistemicTag: 'I',
        bodyAr:
          'لا يقتصر نفع المنهج التساعي على كونه خريطة تأليف داخل الموسوعة، بل يقدّم أداةً عمليةً جاهزة للمعلمين والمربين والآباء والأسر والباحثين؛ إذ يستطيع المربي اختيار خلق واحد شهريًا وتمريره عبر الأبعاد التسعة في حوار أسري أو درس شبابي مبسط دون وعظ جاف. كما يمنح الباحثين معيارًا للمراجعة يحمي الدراسات الأخلاقية من فخ الثنائية الزائفة بين «النص بلا واقع» و«العلم التجريبي بلا قيمة أخلاقية». وعند استخدام هذا القالب في المحاسبة الذاتية، يذكّر المنهج القارئ بأن الهدف هو التدرج الرحيم والنمو المتصل لا الوصول إلى الكمال المستحيل؛ وأن وجود صعوبة نفسية مزمنة أو اضطراب سريري يؤثر على السلوك لا يُعالج بمجرد اللوم الأخلاقي، بل يوجب الجمع الحكيم بين التربية الخلقية وبين التقييم والرعاية المختصة. وتتجلى قيمة هذا التكامل عند انتقال القارئ بين مداخل الكتاب كلها، فيرى كيف يشكّل الصدق قاعدة الموثوقية، وكيف تسنده الأمانة والوفاء وحفظ العهد، وكيف تحمي الشجاعة المنضبطة والعدل والرحمة كرامة الإنسان، بينما تصون ضوابط حفظ اللسان وعدم الغدر وعدم الاعتداء ورد الحقوق ونصرة المظلوم والمبادرة بالسلام تماسك المجتمع كله في منظومة أخلاقية مترابطة لا تنفصل أجزاؤها.',
        bodyEn:
          'Beyond serving as Zahed’s authoring template, the Nine-Dimension Framework functions as a versatile toolkit for educators, parents, study circles, and researchers. A family or teacher can focus on a single virtue each month, walking through the nine lenses in warm conversation rather than abstract lecturing. Researchers gain a rigorous checklist guarding moral studies from the false binary of "texts without lived reality" versus "data without ethical meaning." And for personal reflection, the framework frames self-audit as compassionate, steady growth rather than punishing perfectionism—remembering clearly that persistent clinical or psychological difficulties shaping behavior deserve qualified assessment and care alongside ethical striving. Its unifying strength shines across the entire book: readers see how truthfulness anchors credibility, reinforced by trustworthiness, loyalty, and kept covenants; how disciplined courage, justice, and mercy guard human dignity; and how restrained speech, non-treachery, non-aggression, restoring rights, defending the oppressed, and initiating peace weave together into one coherent civic ethic.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن دراسة الأخلاق بمنهج منظم تحوّل القيم الإيمانية إلى جفاف تقني، مع أن التنظيم يحمي القيمة من التوظيف العاطفي أو الضبابي.',
      'مطابقة تصنيفات علم النفس الإيجابي المعاصرة حرفيًا مع التصور الشرعي الإسلامي وإغفال اختلاف المرجعية والغاية.',
      'استخدام الأبعاد التسعة كقائمة تفتيش قاسية لمحاكمة الناس أو وصم ذوي الصعوبات النفسية بالفشل الأخلاقي.',
    ],
    misconceptionsEn: [
      'Assuming structured ethical analysis drains faith-based virtues of warmth, when clarity protects them from vague misuse.',
      'Equating contemporary positive-psychology virtue lists verbatim with Islamic revealed ethics while overlooking differing aims.',
      'Turning the nine lenses into a harsh scorecard to judge others or label clinical difficulties as moral failure.',
    ],
    faqsAr: [
      {
        q: 'هل يجب تطبيق الأبعاد التسعة حرفيًا وبنفس الطول في كل مقال أو درس تربوي؟',
        a: 'لا؛ القالب أداة توجيه مرنة تضمن شمول النظر وعدم إسقاط جانب جوهري، ويُتوسَّع في كل بُعد بحسب طبيعة الموضوع وعمر المتلقي وحاجة السياق.',
      },
      {
        q: 'ما الفارق المنهجي بين هذا الإطار التساعي وبين تصنيف الفضائل في علم النفس الإيجابي المعاصر؟',
        a: 'يركز علم النفس الإيجابي على وصف السمات الإيجابية وقياسها تجريبيًا في سياق إنساني معاصر، بينما يجمع إطار الزاهد بين المرجعية الشرعية المعيارية والتراث الأخلاقي الإسلامي وبين الاستفادة النقدية من الأدلة النفسية دون خلط بين المرتبتين.',
      },
      {
        q: 'هل يغطي هذا المنهج الحالات التي يعيق فيها مرض أو اضطراب نفسي ممارسة سلوك معين؟',
        a: 'نعم من حيث الضابط الأخلاقي؛ فالبعد الثالث والبعد التاسع ينصّان صراحةً على التمييز بين السلوك الأخلاقي المختار وبين الأعراض السريرية أو العصبية التي تتطلب تشخيصًا وعلاجًا مهنيًا لا لومًا أخلاقيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Must every lesson or article give equal word count to all nine dimensions?',
        a: 'No. The framework works as a flexible checklist ensuring balanced coverage; educators and authors adapt emphasis to fit each topic, audience age, and practical context.',
      },
      {
        q: 'How does this Nine-Dimension Framework differ from positive-psychology virtue taxonomies?',
        a: 'Positive psychology empirically classifies observable strengths inside contemporary behavioral science, whereas Zahed’s model pairs normative revealed ethics and classical Islamic philosophy with critical empirical dialogue while keeping epistemic tiers strictly separate.',
      },
      {
        q: 'How does the framework handle clinical conditions that affect daily conduct?',
        a: 'Dimensions three and nine explicitly distinguish freely chosen moral conduct from clinical or neurobiological symptoms, guiding compassionate professional evaluation rather than moral shaming.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-004', 'REF-T-009', 'REF-P-110', 'REF-P-070', 'REF-I-001'],
  },
};
