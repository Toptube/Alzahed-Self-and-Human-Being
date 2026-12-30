import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B02 (Part B: A05–A08)
 * Emotional Needs, Marital Communication, Disagreements, Conflict Resolution.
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

export const REAUTHORED_V41_M07_B02_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B02.C01.S01.A05': {
    articleId: 'M07.B02.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الاحتياجات العاطفية الجوهرية داخل الزواج وسبل تلبيتها بصدق وإنصاف دون تحميل الشريك فوق طاقته.',
      importanceEn: 'Clarifies essential emotional needs in marriage and healthy reciprocity without overloading one partner.',
      scopeAr: 'الأمان والقبول والتقدير، التنوع بين الأشخاص لا القوالب الجندرية، الإنصات والوجود الحاضر، وحدود الاستقلال الذاتي.',
      scopeEn: 'Safety, acceptance, appreciation, individual variation beyond gender stereotypes, presence, and healthy balance.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وجداني وتطبيقي مركزي لصيانة الدفء الزوجي.',
      sizeRationaleEn: 'Applied emotional literacy subtopic supporting lasting marital closeness.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'emotional_needs_real_core',
        headingAr: 'الحاجات العاطفية أساس الإحساس بالسكن والانتماء في الزواج',
        headingEn: 'Emotional Needs as the Living Core of Marital Shelter',
        epistemicTag: 'E',
        bodyAr:
          'لا يقتصر الزواج الصحي على تأمين المسكن والطعام وتغطية الالتزامات المادية، بل يظل القلب محتاجًا إلى غذاء معنوي متواصل قوامه أن يشعر الإنسان بأنه مرئي ومقدَّر وآمن ومحبوب لشخصه لا لمجرد ما يقدمه من خدمات. وحين تهمل هذه الحاجات سنوات طويلة قد يبقى البيت قائمًا في الظاهر بينما تتسلل إليه برودة صامتة وغربة داخلية مؤلمة تجعل الشريكين يتشاركان السقف نفسه دون لقاء حقيقي.\n\nولا يعد التعبير عن هذه الاحتياجات دلالًا مفرطًا أو ضعفًا عاطفيًا، بل صراحة ناضجة تحفظ حيوية الميثاق الزوجي وتقي الطرفين من التآكل الصامت.',
        bodyEn:
          'Healthy marriage extends far beyond shelter, meals, and timely bills; human hearts remain hungry for steady emotional nourishment—feeling genuinely seen, appreciated, safe, and cherished for who they are rather than reduced solely to practical output. When emotional needs go ignored across years, households can appear orderly on the outside while deep loneliness quietly chills the space between two people sharing one roof.\n\nVoicing these needs openly is never pettiness or fragility; it reflects honest stewardship protecting warmth from quiet decay.',
        citationIds: ['REF-E-001', 'REF-P-029'],
      },
      {
        key: 'four_universal_needs',
        headingAr: 'أربع حاجات عاطفية مشتركة بين الزوجين رغم اختلاف أسلوب التعبير',
        headingEn: 'Four Shared Emotional Needs Beneath Differing Styles',
        epistemicTag: 'P',
        bodyAr:
          'تشير المراجعات النفسية إلى تقاطع الرجال والنساء بقوة في أربع حاجات أساسية داخل الشراكة: أولها الأمان والولاء الذي يطمئن القلب إلى عدم الخيانة أو السخرية أو التهديد المفاجئ بالهجر. وثانيها التقدير المرئي والاعتراف بالجهود اليومية سواء داخل المنزل أو خارجه. وثالثها القرب والإصغاء الصادق في أوقات الضيق دون مقاطعة أو تصغير للمشاعر.\n\nورابعها مساحة الخصوصية والاحترام الشخصي التي تحفظ لكل شريك أنفاسه وهويته دون اختناق أو مراقبة مريبة. والفرق الفردي يظهر في الأولوية والأسلوب لا في وجود الحاجة نفسها.',
        bodyEn:
          'Empirical synthesis highlights strong overlap between men and women across four core relational needs: dependable safety and loyalty free of betrayal, mockery, or abandonment threats; visible gratitude acknowledging everyday labor inside and outside the home; attentive closeness during hardship without hurried dismissal; and dignified breathing room safeguarding personal identity without intrusive policing.\n\nIndividual differences shape pacing and expression—never whether those basic human hungers exist.',
        citationIds: ['REF-P-029', 'REF-E-001'],
      },
      {
        key: 'quranic_tranquility_emotional_care',
        headingAr: 'السكن والمودة القرآنيان بوصفهما استجابة رحيمة للفطرة الوجدانية',
        headingEn: 'Quranic Tranquility as Compassionate Care for Human Feeling',
        epistemicTag: 'Q',
        bodyAr:
          'يتجلّى لطف الخطاب القرآني حين يسمّي الزواج «سكنًا»؛ إذ يوحي السكن بطمأنينة النفس بعد تعب اليوم، وبالرفق الذي يُغني عن الخوف والتوجس، وبالمودة والرحمة اللتين ترطبان قسوة الحياة الخارجية. وتؤكد هذه الرؤية أن تلبية الاحتياج العاطفي للزوجين ليست أمرًا هامشيًا ترفيهيًا، بل مقصد أخلاقي وإنساني أصيل تتوازن فيه الروح والجسد معًا.',
        bodyEn:
          'The Quran names marriage a place of tranquility—evoking calm rest after exhausting days, tenderness that dissolves dread, and affection softening life’s harsh edges. Honoring emotional care therefore stands not as frivolous luxury but as a central moral purpose weaving body, heart, and dignity together.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'avoiding_gender_shortcuts',
        headingAr: 'تجاوز التعميمات الجاهزة نحو السؤال المباشر عن ما يريح الشريك',
        headingEn: 'Moving Beyond Clichés to Ask What Actually Nourishes Your Spouse',
        epistemicTag: 'I',
        bodyAr:
          'تروّج بعض الكتب التجارية لفكرة أن كل الرجال يريدون كذا فقط وأن كل النساء يحتجن كذا فقط، مما يحوّل الفهم الإنساني إلى وصفات سطحية تفشل كثيرًا في الواقع. فالزوجة المنهكة من عملها قد تتوق لإنصات صامت ومشاركة في أعباء المطبخ أكثر من باقة ورد، والزوج المضغوط قد يحتاج لاعتراف صادق بحزنه وإرهاقه أكثر من مديح شكلي. والسؤال المباشر المهذب يبقى أصدق طريق لاكتشاف حاجات الإنسان الحقيقية.',
        bodyEn:
          'Pop manuals love selling neat formulas insisting every man wants one script and every woman craves another—formulas that regularly miss living people. An exhausted spouse may ache far more for shared evening chores and calm listening than flowers, while a stressed husband may crave safe space to admit grief more than surface praise. Candid, affectionate curiosity always outperforms canned scripts.',
        citationIds: ['REF-I-001', 'REF-P-029'],
      },
      {
        key: 'shared_responsibility_not_rescue',
        headingAr: 'توازن الرعاية المتبادلة: الشريك داعم لا معالج أو منقذ وحيد',
        headingEn: 'Balanced Reciprocity: Spouse as Partner, Not Sole Rescuer',
        epistemicTag: 'I',
        bodyAr:
          'رغم محورية الحضور العاطفي للزوجين، يظل من الظلم تحميل شريك الحياة وحده مسؤولية إصلاح كل جراح الماضي أو تعويض كل حرمان أسري قديم أو معالجة اكتئاب وقلق سريري حاد. فالعلاقة الصحية تتقوى حين يمتلك كل إنسان موارد دعم متوازنة تشمل الصداقات الطيبة والعناية الذاتية والنوم الكافي واللجوء إلى مختص نفسي أو طبيب متى اشتد الثقل الداخلي.',
        bodyEn:
          'Warm as spousal love may be, expecting one partner to erase every childhood wound, carry all emotional identity alone, or treat acute clinical depression creates crushing strain. Resilient marriages thrive when each person also draws on healthy friendships, rest, personal meaning, and licensed clinical care whenever inner distress grows heavy.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'small_expressions_of_attunement',
        headingAr: 'مظاهر عملية بسيطة تغذّي الأمان العاطفي كل يوم',
        headingEn: 'Everyday Gestures That Steadily Feed Emotional Security',
        epistemicTag: 'I',
        bodyAr:
          'يزدهر الشعور بالأمان العاطفي بتفاصيل صادقة متكررة: التواصل البصري الهادئ أثناء الحديث، وتذكّر المواعيد المهمة للشريك ودعمه فيها، وتقديم الشكر المحدد على عمل معين بدل العبارات المبهمة، والاعتذار السريع عن نبرة قاسية قبل تراكم الجفاء، وطمأنة الآخر بأننا فريق واحد أمام ضغوط الحياة لا خصمان يتنافسان على الفوز.',
        bodyEn:
          'Felt security grows from modest, reliable moments: steady eye contact during conversation, remembering a spouse’s stressful appointment, naming specific gratitude for everyday labor, apologizing quickly for sharp tone, and reaffirming we stand on the same team facing life’s pressure together.',
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
      {
        key: 'addressing_chronic_neglect',
        headingAr: 'التحرك الباكر حين يطول الجفاف أو الإهمال العاطفي داخل البيت',
        headingEn: 'Responding Constructively When Emotional Neglect Lingers',
        epistemicTag: 'I',
        bodyAr:
          'متى استشعر أحد الزوجين برودة ممتدة وغيابًا للحضور والتقدير، تصبح المصارحة الهادئة المبكرة أجدى بكثير من الصمت المُرّ أو الانفجار المتأخر أو البحث عن تعويض مؤذٍ خارج البيت. وإذا تعثر الطرفان في إعادة بناء الجسر بمفردهما، فإن الاستعانة بإرشاد زوجي مهني وامين تساعدهما على استكشاف الجذور واستعادة لغة الدفء والكرامة.',
        bodyEn:
          'When lasting emotional chill sets in, calm early honesty accomplishes far more than silent martyrdom, delayed explosions, or harmful distractions outside marriage. If self-guided repair stalls, confidential couples counseling offers structured tools to uncover root hurt and rebuild warmth safely.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-E-001', 'REF-P-029', 'REF-Q-001', 'REF-I-001'],
  },

  'M07.B02.C01.S01.A06': {
    articleId: 'M07.B02.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي مهارات التواصل الزوجي الفعال لحماية المودة وتحويل الخلاف اليومي إلى حوار مثمر وآمن.',
      importanceEn: 'Builds dependable marital communication skills protecting affection and turning daily friction into safe dialogue.',
      scopeAr: 'بداية النقاش اللينة، الإصغاء والتعاطف، إشارات التهدئة، إدارة الهواتف، ومتى يصبح الإرشاد مفيدًا.',
      scopeEn: 'Softened startups, reflective listening, repair bids, protecting screen-free talk, and counseling thresholds.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي ومهاري رئيسي في كتاب الزواج.',
      sizeRationaleEn: 'Applied marital communication subtopic grounded in longitudinal research.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'soft_startup_principle',
        headingAr: 'كيف تحسم الدقائق الأولى مسار النقاش الزوجي كله',
        headingEn: 'How the Opening Minutes Often Decide an Entire Conversation',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث جون غوتمان وليفنسون أن الطريقة التي يفتتح بها أحد الزوجين موضوعًا حساسًا تتنبأ بدرجة عالية بكيفية انتهائه. فالنقاش الذي يبدأ بهجوم لاذع أو اتهام عام — مثل أنت لا تهتم أبدًا أو أنت دائمًا مقصر — يرفع دفاعية الآخر فورًا ويحول الجلسة إلى معركة تبادل اتهامات. أما البداية اللينة الواضحة التي تصف الموقف المحدد وتشارك الشعور الشخصي وتطلب تعديلًا واقعيًا فتسمح للطرف الآخر بالإنصات دون استنفار.\n\nوبهذه المهارة البسيطة يمكن للزوجين خفض حدة عدد كبير من المشادات اليومية المرهقة قبل اشتعالها.',
        bodyEn:
          'Gottman and Levenson’s observations reveal that how a spouse opens a sensitive topic strongly predicts where it lands. Harsh startups bursting with blame or sweeping generalizations—you never care or you always fail—immediately spike defensiveness and turn discussion into combat. Softened startups stating a concrete situation, sharing personal impact, and making one realistic request invite listening rather than armor.\n\nMastering gentle openings alone diffuses countless needless household blowups before they ignite.',
        citationIds: ['REF-P-030', 'REF-P-020'],
      },
      {
        key: 'state_of_union_rhythm',
        headingAr: 'عادة الحوار الدوري الهادئ قبل تراكم الضغوط والشكاوى',
        headingEn: 'Regular Calm Check-Ins Before Tension Piles Up',
        epistemicTag: 'I',
        bodyAr:
          'يقع كثير من الأزواج في خطأ تأجيل كل الموضوعات الحساسة حتى تفيض الكأس أثناء شجار حاد أو تعب شديد. وتنجح البيوت الأكثر استقرارًا حين تحجز وقتًا هادئًا أسبوعيًا أو نصف شهري يخصص لثلاث نقاط واضحة: شكر صادق على موقف طيب وقع هذا الأسبوع، ومراجعة سلسة للأمور المالية والتربوية القادمة، وطرح ملاحظة واحدة مزعجة برفق وبحث حل عملي لها.\n\nهذه الصيانة الدورية الهادئة تحمي العلاقة من تراكم الغضب المكبوت وتحافظ على صفاء القلوب.',
        bodyEn:
          'Couples routinely postpone delicate topics until resentment overflows during fatigue or late-night friction. Steady households schedule a calm weekly or biweekly check-in touching three plain anchors: genuine gratitude for one kindness, practical look-ahead at schedules and budget, and gentle space for one lingering concern before it grows heavy.\n\nRoutine maintenance clears dust quietly so bitterness never hardens behind silence.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'protecting_listening_presence',
        headingAr: 'أدب الحضور الكامل وإبعاد الشاشات أثناء المحادثات المهمة',
        headingEn: 'Undivided Presence and Screen-Free Listening',
        epistemicTag: 'I',
        bodyAr:
          'يبعث الاستماع إلى شريك الحياة بينما تظل العين معلّقة بهاتف ذكي أو تلفاز رسالة ضمنية باردة مفادها أن حديثك أقل أهمية من هذه الشاشة. وتقتضي اللياقة العلائقية وضع الأجهزة جانبًا أثناء الأوقات المشتركة المهمة، وتبادل التفاعل بالنظرات والنبرة الهادئة والأسئلة الصادقة التي تظهر الاهتمام الفعلي بما يقوله الآخر.\n\nويضاعف هذا الحضور غير المشتت شعور التقدير والألفة بأبسط جهد ممكن.',
        bodyEn:
          'Glancing repeatedly at a smartphone or television while a spouse speaks sends an unmistakable message that scrolling outranks them. Protecting screen-free windows during key conversations, offering gentle eye contact, and asking brief curious follow-ups show active respect with remarkably little effort—deepening closeness swiftly.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'handling_defensiveness_and_withdrawal',
        headingAr: 'كسر دورة الهجوم والانسحاب التي ترهق كثيرًا من الأزواج',
        headingEn: 'Breaking the Pursue-Withdraw Loop That Drains Marriages',
        epistemicTag: 'P',
        bodyAr:
          'تتكرر في علم نفس الأزواج حلقة مألوفة يُلاحق فيها أحد الطرفين النقاش بحدة وتوتر لشدة حاجته إلى الاطمئنان وحل المشكلة، بينما ينسحب الطرف الآخر بالصمت أو مغادرة الغرفة خوفًا من تصاعد الصراخ أو شعورًا بالعجز. وكلما زاد الانسحاب اشتد القلق والإلحاح، وكلما اشتد الإلحاح ازداد الصمت.\n\nويكمن الحل في كسر الدائرة باتفاق مسبق: يتعهد الملحّ بتخفيف النبرة وطرح سؤال واضح ولطيف، ويتعهد المنسحب بطلب استراحة محددة الوقت مع وعد صادق بالعودة وإكمال الحوار.',
        bodyEn:
          'Couples therapy frequently observes a looping dance: one spouse pursues discussion urgently seeking reassurance, while the other withdraws into silence fearing escalation or overwhelm. Greater withdrawal triggers louder urgency, which drives deeper shutdown.\n\nBreaking that cycle requires coordinated responsibility: the pursuer softens tone and pace, while the withdrawer replaces vanishing silence with a stated short pause and a reliable time to resume talk.',
        citationIds: ['REF-P-030'],
      },
      {
        key: 'quranic_fair_speech_marriage',
        headingAr: 'الضبط الأخلاقي للسان أثناء الشدّة الزوجية في هدي القرآن',
        headingEn: 'Ethical Restraint of Speech During Friction in Quranic Guidance',
        epistemicTag: 'Q',
        bodyAr:
          'يأمر القرآن الكريم بالقول الحسن والصبر على الأذى اليسير وتجنب تتبع العيوب والهمز، وهي آداب تتضاعف قيمتها داخل جدران البيت حيث يشتد القرب وتنكشف نقاط الضعف البشرية. فالكلمة القاسية عند الغضب مثل المعايرة بأسرة الشريك أو التهديد المتسرع بالطلاق تترك أثرًا قد يستمر سنوات طويلة حتى بعد انتهاء الموقف نفسه.\n\nويمنح حفظ اللسان في لحظة الشدة بيت الزوجية هيبةً ووقارًا يصعب ترميمهما إذا انكسرا.',
        bodyEn:
          'Quranic guidance elevating gracious, truthful speech grows twice as decisive inside marriage, where intimacy exposes every vulnerability. Stinging insults—mocking a spouse’s family, flaunting old mistakes, or carelessly tossing divorce threats—carve scars that outlast the argument by years.\n\nGuarding the tongue during heated moments shields dignity that is painfully difficult to rebuild once shattered.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'speaking_to_understand_not_win',
        headingAr: 'الانتقال من هدف هزيمة الشريك إلى هدف فهم الموقف معًا',
        headingEn: 'Aiming to Understand Together Rather Than Win Against Each Other',
        epistemicTag: 'I',
        bodyAr:
          'حين يضع أحد الزوجين هدفه إثبات أنه الأذكى أو الأكثر صوابًا في الجدال، ينتصر الحُجّة أحيانًا بينما يخسر البيت كله المودة والأمان. أما الحوار الناضج فيضع الزوجين معًا في صف واحد في مواجهة المشكلة نفسها: كيف نحل ضغط المصاريف؟ كيف نقسم أعباء الدراسة والأبناء بعدل؟ وحين يشعر كلاهما بأنه شريك في الصياغة تتضاعف فرص الالتزام بالحل.',
        bodyEn:
          'When arguments turn into courtrooms designed to prove one spouse right and the other defeated, rhetoric may win while affection loses. Mature dialogue places both partners shoulder to shoulder against the shared challenge itself—budget stress, schedule crunch, parenting tension—boosting goodwill and genuine follow-through.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'when_dialogue_needs_mediation',
        headingAr: 'الاستعانة بإرشاد زوجي آمن حين تتكرر حلقات سوء الفهم',
        headingEn: 'Welcoming Qualified Counseling When Loops Refuse to Shift',
        epistemicTag: 'P',
        bodyAr:
          'إذا شعر الزوجان أن كل محادثة جدية تنحدر سريعًا إلى الشجار أو الصمت البارد رغم صدق النوايا، فإن اللجوء إلى مرشد زوجي مرخص وموثوق ليس عيبًا بل وعي وقائي مبكر يعيد تدريب لغة التواصل في بيئة آمنة ومحايدة، شريطة خلو العلاقة من خطر العنف النشط أو الترهيب.',
        bodyEn:
          'Whenever earnest attempts at conversation repeatedly collapse into shouting or icy shutdown, seeking a licensed couples counselor provides a safe, neutral setting to relearn constructive tools early—provided active violence or coercive intimidation is absent.',
        citationIds: ['REF-P-020', 'REF-P-030'],
      },
    ],
    refIds: ['REF-P-030', 'REF-P-020', 'REF-I-001', 'REF-Q-001'],
  },

  'M07.B02.C01.S01.A07': {
    articleId: 'M07.B02.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يطبع وجود الخلاف الزوجي المعتاد ويزيل ذعر الأزواج الجدد، مع التمييز الصارم عن النزاع المدمر أو الإساءة.',
      importanceEn: 'Normalizes ordinary marital disagreements while strictly distinguishing healthy friction from destructive hostility.',
      scopeAr: 'طبيعة الخلاف في البيوت السليمة، أسبابه الشائعة، حفظ الأطفال أثناء النقاش، ومنع التراكم وتدخل الأقارب الضار.',
      scopeEn: 'Ordinary disagreements, common stress triggers, shielding children, avoiding third-party escalation, and healthy limits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وقائي وتطبيقي لرفع وعي الأزواج بطبيعة الخلاف الصحي.',
      sizeRationaleEn: 'Preventive subtopic clarifying healthy disagreement boundaries.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'normalizing_ordinary_disagreement',
        headingAr: 'الخلاف المعتدل جزء طبيعي من العيش المشترك لا نذير انهيار',
        headingEn: 'Ordinary Disagreements Are Normal, Not Signs of Doomed Marriage',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد البحوث الطولية التي استعرضها كارني وبرادبوري وغوتمان أن عدم وقوع خلافات قط بين زوجين نادرًا ما يدل على سعادة مثالية، بل قد يعكس أحيانًا خوفًا من المصارحة أو برودًا وانفصالًا صامتًا. فحين يشترك شخصان مستقلان في سكن واحد ومال واحد وقرارات يومية متشابكة، فمن الطبيعي تمامًا أن تختلف وجهات النظر حول الترتيب أو الميزانية أو المواعيد.\n\nوالفرق الحقيقي بين البيت الصحي والبيت المتصدع لا يكمن في غياب الخلاف، بل في سلامة القواعد الأخلاقية والنفسية التي تحكم لحظة الاختلاف نفسها.',
        bodyEn:
          'Longitudinal marital research reviewed by Karney, Bradbury, and Gottman shows that total absence of disagreement rarely reflects idyllic bliss; it often signals quiet avoidance or emotional disengagement. Two thoughtful adults sharing one roof, budget, and schedule naturally clash over pacing, priorities, and routines.\n\nHealthy homes differ from distressed ones less by having zero disagreements than by the fairness, restraint, and kindness guarding those moments.',
        citationIds: ['REF-P-031', 'REF-P-030'],
      },
      {
        key: 'common_real_world_triggers',
        headingAr: 'أكثر موضوعات الخلاف شيوعًا خلف التوتر اليومي الظاهري',
        headingEn: 'Frequent Pressure Points Beneath Everyday Marital Friction',
        epistemicTag: 'I',
        bodyAr:
          'تتركز الغالبية العظمى من الخلافات الاعتيادية في محاور متكررة: إدارة المال والادخار والإنفاق، وتوزيع مهام المنزل ورعاية الصغار، والحدود مع الأهل والأقارب، وترتيب الوقت بين العمل والراحة والعائلة، واختلاف أساليب التربية والحزم. وكثيرًا ما يشتعل النقاش حول تفصيل صغير كإطفاء نور أو تأخير وجبة، بينما يكون الجرح الحقيقي هو الإرهاق المتراكم أو الإحساس بعدم الإنصاف.',
        bodyEn:
          'Most recurring disagreements cluster around familiar pressure points: finances and savings, dividing chores and childcare, boundaries with extended relatives, balancing work and rest, and differing parenting styles. Arguments often spark over tiny trivia—an unwashed dish or late reply—while deeper tension reflects fatigue, overwhelm, or perceived unfairness.',
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
      {
        key: 'stress_spillover_effect',
        headingAr: 'كيف يتسلل إرهاق الخارج إلى داخل البيت دون انتباه',
        headingEn: 'How Outside Stress Spills Unnoticed Into Household Friction',
        epistemicTag: 'P',
        bodyAr:
          'أظهرت الدراسات الزوجية ظاهرة واضحة تُعرف بانتقال الضغط: حين يمر أحد الزوجين بيوم عمل خانق أو أزمة مالية أو قلة نوم أو مرض عابر، تتراجع سعته الذهنية لضبط النبرة والصبر، فيُفسّر عبارة عابرة من شريكه على أنها هجوم أو استخفاف. والوعي بهذه الآلية يمنح الطرفين رحمة مسبقة وقدرة على القول الصريح أنا منهك جدًا اليوم وأحتاج نصف ساعة هدوء قبل أن نتحدث.',
        bodyEn:
          'Research documents a strong stress-spillover effect: when work strain, tight finances, poor sleep, or bodily fatigue wear someone down, tolerance shrinks sharply and innocent remarks register as hostile. Naming depletion plainly—I am wiped out today and need thirty quiet minutes before talking—prevents needless battles against the wrong enemy.',
        citationIds: ['REF-P-031', 'REF-P-030'],
      },
      {
        key: 'keeping_conflicts_private_and_safe',
        headingAr: 'حفظ خصوصية الخلاف ومنع تدخلات الأقارب غير المتزنة',
        headingEn: 'Protecting Privacy and Avoiding Polarizing Outside Spillover',
        epistemicTag: 'Q',
        bodyAr:
          'تتضخم الخلافات الصغيرة سريعًا حين يُشرك الطرفان كل العائلة والأصدقاء في تفاصيل كل شجار؛ فالأقارب يسمعون رواية واحدة من زاوية واحدة، وغالبًا ما يصفو قلب الزوجين سريعًا بينما تبقى الضغينة حية في نفوس الأهل شهورًا طويلة. وتوجّه الحكمة القرآنية والأسرية إلى معالجة الخلافات الاعتيادية بهدوء داخل البيت، وعدم توسيع الدائرة إلا عند عجز واضح أو حاجة لحماية عادلة ومحايدة.',
        bodyEn:
          'Modest disagreements balloon fast when instantly broadcast to extended relatives or friends. Outsiders absorb only one stressed viewpoint and often nurse resentment long after spouses forgive each other. Wise discretion keeps ordinary friction private inside the home, widening the circle solely when neutral help or genuine protection becomes necessary.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'shielding_children_from_tension',
        headingAr: 'حماية الأطفال من حمل أعباء الخلافات بين الوالدين',
        headingEn: 'Shielding Children from Carrying Adult Disagreements',
        epistemicTag: 'I',
        bodyAr:
          'لا ينهار أمان الطفل لمجرد رؤية والديه يختلفان بهدوء ثم يتصالحان باحترام؛ بل يتأذى بشدة حين يشهد الصراخ أو التحقير أو التهديد بالطلاق أو يُستعمل رسولًا ومُحَكَّمًا بين أمه وأبيه. وتقتضي مسؤولية الأبوة والأمومة إبعاد الخلافات الساخنة عن مسمع الصغار، وطمأنتهم بوضوح حين يشعرون بوجود توتر بأن الأمر بين الكبار وأن حبنا لكم ثابت وآمن.',
        bodyEn:
          'Children rarely lose safety from witnessing parents disagree calmly and repair respectfully; real harm comes from shouting, insults, divorce threats, or pulling kids into taking sides. Responsible parents move heated debates out of earshot and reassure children plainly that adult issues belong to adults while love and safety remain firm.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'never_weaponize_separation',
        headingAr: 'خطر التلويح بالانفصال أو الطرد في كل خلاف عادي',
        headingEn: 'Why Threatening Separation Destroys Long-Term Trust',
        epistemicTag: 'I',
        bodyAr:
          'يحفر التهديد المتكرر بالطلاق أو مغادرة البيت عند أي خلاف اعتيادي صدعًا عميقًا في إحساس الأمان الداخلي، ويحوّل النقاش من بحث عن حل إلى خوف مستمر من الانهيار. فاستقرار العلاقة يستلزم قاعدة متفقًا عليها تمنع وضع مصير البيت على طاولة المساومة أثناء الشدّة، وتجعل القرار المصيري خارج دائرة الانفعال اللحظي.',
        bodyEn:
          'Throwing divorce threats or packing bags during ordinary arguments cracks foundational safety, turning normal disagreement into lingering dread. Enduring couples uphold a clear rule keeping the future of the marriage off the table during heated moments.',
        citationIds: ['REF-Q-001', 'REF-P-031'],
      },
      {
        key: 'learning_from_disagreements',
        headingAr: 'المراجعة الهادئة بعد هدوء الخلاف لتحسين التفاهم القادم',
        headingEn: 'Gentle Post-Disagreement Review to Strengthen Next Time',
        epistemicTag: 'I',
        bodyAr:
          'بعد عودة الهدوء والصفاء، يكفي حوار قصير من خمس دقائق يسأل فيه الطرفان: ما الذي أثار توترنا حقًا؟ وما الكلمة التي كان يمكن استبدالها بأسلوب ألطف؟ وبذلك يتحول كل خلاف اعتيادي إلى خبرة بنّاءة تقرّب القلوب بدل أن تراكم الشروخ الصامتة.',
        bodyEn:
          'Once tempers settle, a brief five-minute debrief asks honestly what truly spiked tension and what kinder phrasing might work next time—transforming ordinary friction into steady learning rather than silent scar tissue.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
    ],
    refIds: ['REF-P-031', 'REF-P-030', 'REF-I-001', 'REF-Q-001'],
  },

  'M07.B02.C01.S01.A08': {
    articleId: 'M07.B02.C01.S01.A08',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم منهجًا عمليًا لإدارة النزاعات الزوجية العالقة بعدل وتدرج مع التمييز الصارم عن العنف والخطر.',
      importanceEn: 'Provides a fair, structured approach to resolving entrenched marital conflict while distinguishing unsafe abuse.',
      scopeAr: 'مؤشرات التصعيد، قاعدة التهدئة المؤقتة، إعادة التفاوض العادل، الإصلاح والاعتذار، وحدود الوساطة المهنية.',
      scopeEn: 'Escalation warning cues, structured time-outs, fair problem solving, sincere repair, and mediation safety limits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل مهاري حساس لإدارة النزاعات الأسرية بإنصاف وأمان.',
      sizeRationaleEn: 'Sensitive conflict-management subtopic safeguarding fairness and peace.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'escalation_physiology',
        headingAr: 'إدراك لحظة الفيضان الانفعالي قبل تحول النزاع إلى أذى',
        headingEn: 'Recognizing Emotional Flooding Before Conflict Turns Hurtful',
        epistemicTag: 'P',
        bodyAr:
          'عندما يتصاعد النزاع سريعًا تتسارع ضربات القلب ويرتفع ضغط التوتر وتضيق قدرة العقل على الاستماع المنطقي والحلول المرنة، وهي حالة تصفها أبحاث غوتمان بـ«الفيضان الانفعالي». في هذه اللحظة يصبح الإصرار على إكمال النقاش مهما طال الوقت قرارًا خاطئًا يضاعف الصراخ والأذى اللفظي دون أي أمل في الوصول إلى اتفاق سليم.\n\nوتتمثل علامة النضج في الاعتراف الصريح بهذه الحالة وتفعيل هدنة مؤقتة محترمة لإعادة الهدوء الجسدي والعقلي.',
        bodyEn:
          'When conflict heats sharply, heart rate jumps, muscles brace, and working memory narrows—a state Gottman describes as emotional flooding. Forcing conversation onward while flooded almost guarantees harsher words and zero durable solution.\n\nMaturity reads those early bodily cues honestly and activates a calm, agreed pause so reasoning can return.',
        citationIds: ['REF-P-030', 'REF-P-020'],
      },
      {
        key: 'structured_timeout_rule',
        headingAr: 'بروتوكول الاستراحة المؤقتة المنظمة غير العقابية',
        headingEn: 'How to Take a Respectful, Non-Punitive Time-Out',
        epistemicTag: 'I',
        bodyAr:
          'تختلف الاستراحة الصحية كليًا عن الهجر الغاضب أو الصمت العقابي الذي يترك الشريك في حيرة وتوتر أيامًا طويلة. ولنجاحها يجب أن تقوم على ثلاث ضمانات بسيطة: طلبها بأدب دون إهانة، وتحديد مدة معلومة غالبًا بين عشرين دقيقة وساعة لاسترجاع الهدوء بالتنفس أو المشي، والتزام حقيقي بالعودة في الموعد المتفق عليه لمواصلة الحل بهدوء.\n\nوهذه القاعدة وحدها تحمي كرامة الطرفين وتمنع تراكم القطيعة داخل البيت الواحد.',
        bodyEn:
          'A healthy time-out stands worlds apart from punitive silent treatment stretching for days. Three simple elements keep it trustworthy: requesting it courteously, naming a clear window—often twenty to sixty minutes—to cool down through breathing or walking, and faithfully returning on time to finish solving the issue calmly.\n\nReliability turns distance from threat into shared protection.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'focused_problem_solving',
        headingAr: 'حصر النقاش في قضية واحدة ومغادرة نبش أرشيف الماضي',
        headingEn: 'Staying on One Issue Instead of Reopening Old Archives',
        epistemicTag: 'I',
        bodyAr:
          'تتحول كثير من الجلسات إلى معارك مستحيلة الحل لأن كل طرف يستحضر أثناء الحديث عشرة مواقف قديمة من سنوات مضت لإثبات سوء نية الآخر. وتقتضي الإدارة العادلة الالتزام بقاعدة القضية الواحدة: ما المشكلة المحددة التي نعالجها الآن؟ وما البديل العملي الذي يضمن مصلحة البيت والإنصاف لكلا الطرفين؟ أما الملفات القديمة المتراكمة فتُراجَع على حدة في جلسة منظمة أو عبر إرشاد هادئ.',
        bodyEn:
          'Conversations collapse swiftly when both sides haul out years of old grievances mid-debate to prove global fault. Fair conflict management holds strictly to one topic at a time: which concrete problem sits before us right now, and which practical step honors fairness for both sides? Longstanding hurts deserve calm separate sessions rather than ambush.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'fair_mediation_principles',
        headingAr: 'التأصيل التراثي والأخلاقي للصلح العادل والحوار الموزون',
        headingEn: 'Balanced Reconciliation and Justice in Islamic Moral Heritage',
        epistemicTag: 'T',
        bodyAr:
          'تؤكد القيم القرآنية والمقاصد الفقهية في حفظ النفس والحقوق أن الإصلاح المنشود بين المتخاصمين ليس تغطية الظلم أو إجبار الضعيف على التنازل، بل إحقاق العدل برفق وتقريب القلوب بإنصاف وشفافية. كما ترشّد إلى الاستعانة بحكمين أمينين يتحليان بالعدل والحكمة وحفظ السر حين يعجز الزوجان عن تجاوز النزاع بمفردهما.',
        bodyEn:
          'Islamic ethics and legal goals protecting life and rights clarify that true reconciliation never silences the vulnerable or sweeps injustice under a rug; it unites fairness with compassion and recommends impartial, discreet arbitration whenever couples cannot unlock deadlock alone.',
        citationIds: ['REF-T-009', 'REF-E-003'],
      },
      {
        key: 'sincere_apology_and_repair',
        headingAr: 'أركان الاعتذار الصادق وإصلاح الأثر المترتب على الخطأ',
        headingEn: 'Genuine Apology and Repairing Harm Beyond Words',
        epistemicTag: 'I',
        bodyAr:
          'لا يحلّ الاعتذار الشكلي المتبوع بتبرير — مثل آسف ولكنك استفززتني — جذر النزاع بل يفاقم الاستياء. والاعتذار المرمِّم يقرّ بوضوح بالخطأ وأثره في مشاعر الطرف الآخر، ويطلب المسامحة بتواضع، ثم يرفق الكلمة بخطوة عملية ملموسة تؤكد الجدية في عدم التكرار.',
        bodyEn:
          'Empty apologies wrapped in blame—I’m sorry, but you pushed me—deepen hurt instead of healing it. Real repair names the specific lapse and its impact, takes ownership without excuses, and backs words with steady changed conduct.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'when_conflict_is_unsafe',
        headingAr: 'خط أحمر: النزاع المصحوب بالعنف أو التهديد ليس خلافًا عاديًا',
        headingEn: 'Red Line: Abuse and Coercion Are Never Ordinary Conflict',
        epistemicTag: 'P',
        bodyAr:
          'تفترض أدوات إدارة النزاعات التكافؤ النسبي والأمان الجسدي والنفسي للطرفين. أما حين يوجد عنف بدني، أو تهديد بالسلاح أو الفضح، أو حرمان قسري من المال والأهل، أو خوف مزمن من ردود فعل الشريك، فلا تُطبَّق الجلسات المشتركة ولا يُضغَط على المتضرر للتفاوض مع المعتدي؛ بل تتقدم أولوية الأمان والحماية والإحالة إلى الجهات المتخصصة والقانونية فورًا.',
        bodyEn:
          'Conflict-resolution tools assume relative safety and roughly balanced agency. Wherever physical violence, threats, coercive isolation, financial strangulation, or chronic fear operate, joint negotiation pauses immediately and safety, protective shelter, and qualified external support take urgent priority.',
        citationIds: ['REF-E-003', 'REF-T-009'],
      },
      {
        key: 'knowing_when_to_seek_help',
        headingAr: 'مؤشرات طلب الدعم المهني المبكر قبل استنزاف البيت',
        headingEn: 'Recognizing When Early Outside Support Saves Health',
        epistemicTag: 'P',
        bodyAr:
          'كلما عاد النزاع إلى نقطة الصفر نفسه رغم تكرار المحاولات، أو بدأ يضر بنوم الزوجين وعملهما وأمان الأبناء، يصبح الإرشاد الأسري المرخّص أو الوساطة المحايدة قرارًا حكيمًا يوفر شهورًا من الإنهاك والمرارة ويعيد توجيه العلاقة نحو الإنصاف أو نحو قرارات واضحة وكريمة.',
        bodyEn:
          'Whenever recurring disputes keep looping back to square one or wear down sleep, work, and children’s calm, licensed family counseling or neutral mediation saves months of exhaustion and restores clarity and fairness.',
        citationIds: ['REF-P-020', 'REF-E-003'],
      },
    ],
    refIds: ['REF-P-030', 'REF-P-020', 'REF-I-001', 'REF-T-009', 'REF-E-003'],
  },
};
