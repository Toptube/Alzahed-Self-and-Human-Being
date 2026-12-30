import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B05 (Part B: A05–A07 & C02.A01)
 * Emotional Neglect, Rebuilding Relationships, Protecting Children During Conflict, Fair Family Mediation (Major Capstone).
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع مراعاة الرحمة والعدل والكرامة الإنسانية وحماية الضحايا دون أي تبرير للأذى.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, prioritizing victim safety, justice, compassion, and strict refusal to excuse abuse.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو القانونية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and protective-care specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M07_B05_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B05.C01.S01.A05': {
    articleId: 'M07.B05.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يسلط الضوء على الإهمال العاطفي باعتباره جرحًا غير مرئي خطيرًا لا يقل أثره عن الإساءة الظاهرة.',
      importanceEn: 'Illuminates emotional neglect as a serious invisible injury whose developmental toll rivals overt abuse.',
      scopeAr: 'إطار دانيا غلاسر، مراجعة نورمان التلوية، الرفق النبوي، آثار الإهمال في الصغر والزواج، ومسارات التعافي.',
      scopeEn: 'Danya Glaser framework, Norman et al. meta-analysis, Prophetic tenderness, child/adult impact, and healing.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لرصد الأذى الصامت وإعادة إحياء الدفء والأمان.',
      sizeRationaleEn: 'High-sensitivity subtopic clarifying silent neglect and compassionate repair.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'invisible_wound_definition',
        headingAr: 'الإهمال العاطفي: جرح صامت ينشأ مما غاب لا مما وقع',
        headingEn: 'Emotional Neglect: An Invisible Wound Shaped by What Was Missing',
        epistemicTag: 'P',
        bodyAr:
          'يصعب على كثيرين اكتشاف الإهمال العاطفي لأنه لا يترك كدمات ظاهرة ولا أصوات صراخ؛ فهو يعني غياب الاستجابة الحانية المستمرة لحاجة الطفل أو الشريك إلى الأمان والتقدير والاعتراف بمشاعره ووجوده. وقد يكون البيت ميسور الحال نظيفًا ومليئًا بالطعام والملابس والألعاب، ومع ذلك يشعر الإنسان داخله بفراغ قارس ووحدة موجعة لأن لا أحد يسأله بصدق كيف حاله أو يحتوي حزنه وخوفه.\n\nولا ينشأ هذا الإهمال دائمًا عن قسوة متعمدة، بل قد يتسلل نتيجة إرهاق الوالدين الشديد أو الاكتئاب أو الانغماس المزمن في العمل والشاشات.',
        bodyEn:
          'Emotional neglect hides easily because it leaves no bruises and breaks no furniture; it lives in the steady absence of warmth, curiosity, and comfort for a child’s or partner’s inner world. Homes may look prosperous, spotless, and stocked with every material necessity while quiet emptiness aches inside.\n\nNeglect does not always spring from cruelty; untreated parental depression, chronic exhaustion, or obsessive preoccupation with work and screens often create the same lonely silence.',
        citationIds: ['REF-P-042', 'REF-E-001'],
      },
      {
        key: 'glaser_and_norman_evidence',
        headingAr: 'التأصيل العلمي للإساءة والإهمال النفسي عند دانيا غلاسر ونورمان',
        headingEn: 'Empirical Grounding from Danya Glaser and Norman et al.',
        epistemicTag: 'P',
        bodyAr:
          'وضعت دانيا غلاسر إطارًا مفاهيميًا دقيقًا يميز أنماط الإساءة والإهمال العاطفي بوصفها عدم توفر وجداني مستمر، أو تحميل الطفل ما لا يطيق من توقعات، أو رفض مشاعره وتجاهل حاجته إلى التواصل الإنساني. وتؤكد المراجعة التلوية الكبرى لروزانا نورمان وزملائها أن الإهمال العاطفي يحمل عواقب صحية ونفسية ممتدة في الرشد تقارب خطورة الأشكال الأخرى من سوء المعاملة، بما يشمل ارتفاع مخاطر الاكتئاب والقلق وتدني تقدير الذات وصعوبة بناء علاقات آمنة.',
        bodyEn:
          'Danya Glaser’s conceptual framework defines psychological maltreatment and emotional neglect through persistent emotional unavailability, ignoring developmental needs, or denying basic warmth and belonging. Norman and colleagues’ meta-analysis confirms that childhood emotional neglect carries enduring adult risks for depression, anxiety, fragile self-worth, and relational difficulty rivaling overt abuse.',
        citationIds: ['REF-P-042', 'REF-P-037'],
      },
      {
        key: 'scriptural_mercy_against_coldness',
        headingAr: 'الرحمة والحنو النبوي ومناهضة القسوة والبرود في الأسرة',
        headingEn: 'Prophetic Tenderness Standing Against Emotional Coldness',
        epistemicTag: 'S',
        bodyAr:
          'ترسخ السنة النبوية الصحيحة أن إشعار الصغار والأهل بالمحبة والحضور الفعلي وتفقد خواطرهم من صميم الأمانة والرحمة لا من الكماليات الثانوية. كما يتأكد في الهدي القرآني أن الرعاية الحقة تشمل الكلمة الطيبة والسكن القلبي وتطمين الخائف وجبر المنكسر، وليس الاكتفاء برمي الطعام والمال ببرود وجفاء.',
        bodyEn:
          'Authentic Prophetic guidance treats visible tenderness, checking on family hearts, and welcoming vulnerable emotion as central moral trust—far beyond coldly paying bills without warmth or presence.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-Q-001'],
      },
      {
        key: 'hidden_signs_in_adults_and_kids',
        headingAr: 'أبرز العلامات التي تكشف أثر الإهمال العاطفي في السلوك اليومي',
        headingEn: 'Subtle Signs of Emotional Neglect in Children and Adults',
        epistemicTag: 'I',
        bodyAr:
          'يميل الطفل المهمل عاطفيًا إما إلى صمت مفرط وكمون غير طبيعي يحاول به ألا يزعج أحدًا، أو إلى سلوكيات صاخبة متكررة سعيًا لانتزاع أي نظرة انتباه. أما في الرشد فقد يظهر الأثر في صعوبة تسمية المشاعر الشخصية، والخجل الشديد من طلب المساعدة أو الراحة، والشعور الغامض بالفراغ رغم النجاح الظاهري، والخوف العميق من رفض الآخرين عند إبداء أي ضعف.',
        bodyEn:
          'Neglected children either shrink silently trying never to bother anyone or act out loudly craving any glance of notice. Adults carrying old neglect often struggle to name inner feelings, feel guilty requesting rest or support, carry chronic quiet emptiness despite outward success, and hide vulnerability fiercely.',
        citationIds: ['REF-I-001', 'REF-P-042'],
      },
      {
        key: 'healing_within_parenting_and_marriage',
        headingAr: 'كيف يرمم الوالدان أو الزوجان هذا الخلل بحضور واعٍ متدرج',
        headingEn: 'How Parents and Spouses Begin Rebuilding Emotional Presence',
        epistemicTag: 'I',
        bodyAr:
          'يمكن دائمًا تصحيح المسار حين يُستشعر الجفاء بصدق دون إنكار أو غضب: البدء بسؤال يومي صادق مع إنصات بلا هاتف، وتسمية المشاعر باحترام، والاعتراف البسيط بالانشغال السابق والاعتذار عنه، وطلب مساعدة خارجية إذا كان هناك إرهاق أو اكتئاب يعوق الوالد عن العطاء الوجداني.',
        bodyEn:
          'Course correction opens whenever people name emotional distance honestly without defensiveness: brief screen-free daily check-ins, naming feelings warmly, admitting past distraction humbly, and treating parental depression or burnout actively.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'therapy_for_childhood_neglect',
        headingAr: 'أهمية المساندة النفسية المتخصصة لمن كبروا في بيوت باردة',
        headingEn: 'Reclaiming Inner Emotional Voice Through Informed Support',
        epistemicTag: 'P',
        bodyAr:
          'يساعد العلاج النفسي الموثوق الأشخاص الذين نشؤوا في بيوت خالية من التفاعل الدافئ على استكشاف مشاعرهم بأمان، وفهم أن احتياجاتهم الإنسانية مشروعة وليست عبئًا، وتعلم مهارات الحدود والتواصل الواضح داخل علاقاتهم الحالية دون خوف أو انسحاب مزمن.',
        bodyEn:
          'Supportive psychotherapy equips adults raised in cold homes to reconnect with authentic feelings, trust that ordinary needs are never shameful burdens, and build warm, mutual bonds free of defensive hiding.',
        citationIds: ['REF-P-042', 'REF-P-037'],
      },
      {
        key: 'hopeful_future_warmth',
        headingAr: 'تحويل الوعي بالألم الصامت إلى بيت أكثر دفئًا للأجيال القادمة',
        headingEn: 'Turning Awareness Into Warmer Homes for the Next Generation',
        epistemicTag: 'I',
        bodyAr:
          'حين يدرك الإنسان قيمة ما افتقده دون غرق في لوم الماضي، يصبح أقدر الناس على منح أبنائه وشريكه حضورًا دافئًا وانتباهًا صادقًا يكسر سلسلة البرود العاطفي ويزرع الطمأنينة عبر الأجيال.',
        bodyEn:
          'Recognizing what went missing without drowning in bitterness empowers people to break generational chill—handing partners and children steady warmth and attentive belonging.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-P-042', 'REF-E-001', 'REF-P-037', 'REF-S-001', 'REF-S-002', 'REF-Q-001', 'REF-I-001'],
  },

  'M07.B05.C01.S01.A06': {
    articleId: 'M07.B05.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الشروط الأخلاقية والعملية لإعادة بناء العلاقات المتضررة بصدق وتدرج دون مساومة على الأمان.',
      importanceEn: 'Maps realistic, ethical conditions for rebuilding damaged relationships without pressuring unsafe reconciliation.',
      scopeAr: 'مراجعات ماكولو في الغفران، الإصلاح السلوكي قبل الكلامي، الصبر على عودة الثقة، والفرق بين الغفران والعودة القسرية.',
      scopeEn: 'McCullough forgiveness research, behavioral accountability first, pacing trust repair, and forgiveness versus forced reunion.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي متوازن للترميم المسؤول بعد الشروخ العلائقية.',
      sizeRationaleEn: 'Balanced repair subtopic honoring accountability and free choice.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'rebuilding_earned_not_demanded',
        headingAr: 'إعادة بناء الثقة مسار يُكتسَب بالأفعال الصادقة لا يُنتزَع باللوم',
        headingEn: 'Rebuilding Broken Trust Is Earned Through Deeds, Not Demanded',
        epistemicTag: 'I',
        bodyAr:
          'يتمنى كثير من الأسر بعد خلاف كبير أو خيانة أو جرح قديم أن يغلق الجميع الصفحة في يوم واحد وكأن شيئًا لم يحدث. غير أن التجربة الإنسانية والعلمية تؤكد أن العفو السطحي الذي يتجاهل عمق الألم لا يصنع سلامًا حقيقيًا، بل يدفن المرارة لتعود لاحقًا بصورة أشد انفجارًا.\n\nفالثقة المكسورة لا تُرمَّم بأمر أخلاقي أو ضغط اجتماعي، بل برغبة حرة من الطرفين والتزام طويل بالصدق والمسؤولية وتعديل السلوك الفعلي.',
        bodyEn:
          'After major hurts, families often push everyone to turn the page overnight and pretend nothing broke. Yet rushed forgiveness that skips real grief never restores safety; it simply buries resentment until it erupts harder later.\n\nFractured trust returns only through freely chosen willingness, honest ownership of harm, and sustained change over time.',
        citationIds: ['REF-I-001', 'REF-P-043'],
      },
      {
        key: 'mccullough_forgiveness_evidence',
        headingAr: 'تمييز الغفران الداخلي عن العودة الكاملة في بحوث مايكل ماكولو',
        headingEn: 'Insight on Interpersonal Forgiveness from McCullough et al.',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث مايكل ماكولو وزملائه حول التسامح بين الأشخاص في العلاقات القريبة أن الغفران عملية نفسية متدرجة تقل فيها الرغبة في الانتقام والقطيعة العدائية، وترتفع فيها قدرة المجروح على رؤية الإنسان المخطئ بموضوعية. وتنبّه الأدبيات بوضوح إلى التمييز الحاسم بين «الغفران» كتحرير للقلب من سم المرارة وبين «المصالحة» كعودة عملية لعلاقة قد تتطلب ضمانات أمان وتغييرًا سلوكيًا ملموسًا لم يتحقق بعد.',
        bodyEn:
          'Michael McCullough and colleagues’ work on interpersonal forgiveness clarifies that letting go of vengeful anger unfolds gradually rather than instantaneously. Importantly, psychological scholarship distinguishes internal forgiveness—releasing corrosive bitterness—from full reconciliation, which requires tangible safety and verified behavioral change before trust returns.',
        citationIds: ['REF-P-043', 'REF-P-030'],
      },
      {
        key: 'quranic_repair_with_justice',
        headingAr: 'الإصلاح القرآني يجمع بين العفو الكريم وإيقاف الظلم وحفظ الحقوق',
        headingEn: 'Quranic Reconciliation Pairs Generous Grace with Real Justice',
        epistemicTag: 'Q',
        bodyAr:
          'يثني القرآن الكريم على العفو والإصلاح الذي يثمر خيرًا وعدلًا ومودة، ويربط التوبة الصادقة في حقوق الناس بالاعتراف وردّ المظالم وإصلاح العمل لا بمجرد تحريك اللسان. ولذلك يصان مقام العفو حين يبقى اختيارًا شريفًا كريمًا لا إكراهًا يُستعمل لحماية المعتدي من تحمّل عواقب فعله.',
        bodyEn:
          'Quranic ethics praise forgiveness and reconciliation aimed at real betterment—linking genuine repentance for wrongs against others directly to making amends and changing course, never shielding harm from fair accountability.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'steps_for_the_person_who_harmed',
        headingAr: 'مسؤولية المخطئ: الاعتراف الصريح وإزالة سبب الأذى والصبر',
        headingEn: 'The Offender’s Duty: Ownership, Changed Conduct, and Patience',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ دور المخطئ بقول الحقيقة كاملة دون تبرير أو تقليل من الجرح أو لوم للمجروح، ثم تقديم اعتذار واضح يشمل إقرارًا بالأثر المؤلم، والالتزام بخطة تغيير واقعية يمكن ملاحظتها مع الوقت، والتحلي بالصبر تجاه أسئلة المتضرر وتقلّب مشاعره دون ضجر أو عجلة في طلب النسيان.',
        bodyEn:
          'Repair opens when the one who caused harm tells the full truth free of excuses, acknowledges actual pain inflicted, commits to observable change, and endures healing waves patiently without demanding instant amnesia.',
        citationIds: ['REF-I-001', 'REF-P-043'],
      },
      {
        key: 'pacing_for_the_injured_person',
        headingAr: 'حق المتضرر في الوتيرة الآمنة والحدود الواضحة',
        headingEn: 'Respecting the Injured Person’s Right to Pace and Safety',
        epistemicTag: 'P',
        bodyAr:
          'لا تسير عودة الثقة في خط مستقيم؛ إذ قد تظهر لحظات أمان يعقبها تذكر مؤلم يعيد الحذر مؤقتًا. ومن تمام العدل احترام حاجة المجروح إلى وقت واقعي ومراجعة الحدود واختبار اتساق الأفعال الجديدة عبر الأشهر. وتساعد جلسات الإرشاد الأسري أو الزوجي كثيرًا في إدارة هذا الإيقاع بإنصاف وهدوء.',
        bodyEn:
          'Rebuilding trust moves unevenly through calm weeks and sudden reminders of old hurt. Granting realistic pacing, clear boundaries, and months of observable consistency protects fragile progress—often aided greatly by skilled counseling.',
        citationIds: ['REF-P-030', 'REF-P-043'],
      },
      {
        key: 'when_not_to_reconcile',
        headingAr: 'متى تكون المسافة الكريمة أرحم وأصدق من مصالحة هشة؟',
        headingEn: 'When Respectful Distance Is Healthier Than Forced Reunion',
        epistemicTag: 'T',
        bodyAr:
          'إذا أصرّ الطرف المخطئ على الإنكار الكامل أو استمر في العنف والإهانة والتلاعب رغم الفرص المتكررة، فإن محاولة فرض عودة قسرية تحت شعار لمّ الشمل تعرض المتضرر لخطر متجدد. وفي هذه الحالة يختار الإنسان الواعي سلامته وكرامته وحدوده الآمنة بضمير مطمئن.',
        bodyEn:
          'When denial, deceit, or harm repeats despite clear chances, forcing reunion under family slogans simply restarts injury. Choosing calm, protective distance preserves dignity with a clear conscience.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
      {
        key: 'deepened_maturity_after_repair',
        headingAr: 'الثقة المرمّمة بصدق قد تثمر نضجًا أعمق مما كان قبل الأزمة',
        headingEn: 'Honest Repair Can Forge Deeper Honesty Than Before',
        epistemicTag: 'I',
        bodyAr:
          'حين يواجه الطرفان الجرح بشجاعة وعدل وتواضع حقيقي ويتعلمان أدوات تواصل وحماية جديدة، قد تخرج العلاقة بعد العاصفة أكثر وعيًا وصدقًا وتقديرًا للكرامة المتبادلة.',
        bodyEn:
          'Where two people meet rupture with candor, humility, and real accountability, repaired trust often grows sturdier and clearer than easy beginnings ever managed.',
        citationIds: ['REF-I-001', 'REF-P-043'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-043', 'REF-P-030', 'REF-Q-001', 'REF-T-009'],
  },

  'M07.B05.C01.S01.A07': {
    articleId: 'M07.B05.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل حماية الأطفال النفسية والجسدية خط الدفاع الأول في أي نزاع أو طلاق أو أزمة عائلية.',
      importanceEn: 'Makes protecting children’s physical and emotional safety the top priority throughout every family conflict.',
      scopeAr: 'بحوث هارولد وأماتو ونورمان، حظر تجنيد الأطفال في الصراع، رسائل الطمأنينة الواضحة، والدعم النفسي المبكر.',
      scopeEn: 'Harold/Amato/Norman evidence, banning triangulation, clear reassurance scripts, and early child support.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لصيانة الأطفال في قلب النزاعات الأسرية.',
      sizeRationaleEn: 'High-sensitivity child-protection subtopic for M07.B05.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'children_not_shields',
        headingAr: 'الأطفال أمانة محايدة لا يجوز استخدامهم سلاحًا أو وسطاء في النزاع',
        headingEn: 'Children Are Never Shields, Messengers, or Weapons in Adult Conflict',
        epistemicTag: 'E',
        bodyAr:
          'عندما تشتد الخصومات الأسرية أو إجراءات الطلاق، يصبح الأطفال الحلقة الأضعف والأشد تأثرًا بما يدور بين الكبار. وكثيرًا ما يقع الوالدان دون وعي — أو بدافع الغضب والانتقام — في أخطاء بالغة الأذى كتحويل الطفل إلى جاسوس ينقل أخبار الطرف الآخر، أو إكراهه على إعلان كراهية أمه أو أبيه، أو تفريغ مرارة الكبار على مسمعه ليلاً.\n\nوتؤكد المعايير الأخلاقية والإنسانية أن مصلحة الطفل وأمانه النفسي تتقدم على أي انتصار شخصي أو عناد عائلي.',
        bodyEn:
          'Whenever adult conflicts or divorces escalate, children bear the sharpest exposure with the smallest shield. Under stress or anger, parents sometimes accidentally draft kids as spies, force loyalty tests, or unload bitter adult pain onto young shoulders.\n\nCore ethics put children’s safety and peace decisively above winning any adult argument.',
        citationIds: ['REF-E-001', 'REF-P-034'],
      },
      {
        key: 'empirical_triangulation_harm',
        headingAr: 'الأدلة العلمية حول ضرر النزاع العدائي وتوريط الأطفال',
        headingEn: 'Evidence on Conflict Exposure from Harold, Amato, and Norman',
        epistemicTag: 'P',
        bodyAr:
          'تُجمع مراجعات هارولد وسيلرز وأماتو ونورمان وزملائها على أن تعرض الطفل المتكرر للنزاع العدائي، والتشويه المتبادل لصورة الأبوين، وتجربة الإهمال أو العنف المنزلي، كلها عوامل ترفع بقوة احتمالات القلق المزمن، والاكتئاب، وتراجع التركيز والتحصيل الدراسي، ومشكلات الثقة في العلاقات لاحقًا. وعلى العكس من ذلك يحمي الأمان المتوقع وجود شخص راشد دافئ واحد على الأقل مناعة الطفل النفسية بفاعلية عالية.',
        bodyEn:
          'Syntheses by Harold, Sellers, Amato, and Norman converge unmistakably: repeated exposure to hostile fights, parental vilification, neglect, or domestic violence strongly elevates youth anxiety, depression, school strain, and adult relationship distress. Conversely, reliable calm routines and even one deeply protective adult substantially boost resilience.',
        citationIds: ['REF-P-034', 'REF-P-032', 'REF-P-037'],
      },
      {
        key: 'quranic_ban_on_harming_via_child',
        headingAr: 'النهي القرآني الصريح عن المضارة بالصغار أثناء النزاع والفراق',
        headingEn: 'Explicit Quranic Principle Against Harming Parents or Children Through Spite',
        epistemicTag: 'Q',
        bodyAr:
          'وضع القرآن الكريم مبدأً أخلاقيًا وتشريعيًا رفيعًا في آيات الرضاع والأسرة يمنع الإضرار بالأم أو الأب بسبب الولد كما يمنع الإضرار بالولد نفسه أداةً للمكايدة. ويغرس هذا الأصل احترام كرامة الطفولة وحيادها الكامل عن معارك الكبار.',
        bodyEn:
          'The Quran explicitly bars using a child as leverage to injure either parent—guarding both child dignity and calm caregiving free of spite.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'three_reassurance_messages',
        headingAr: 'ثلاث رسائل طمأنة ضرورية يحتاج الطفل إلى سماعها بوضوح',
        headingEn: 'Three Clear Reassurances Every Child Needs to Hear',
        epistemicTag: 'I',
        bodyAr:
          'في كل أزمة أسرية يحتاج الطفل إلى سماع ثلاث حقائق بسيطة تتكرر بهدوء: أولًا أن الخلاف ليس سببه أنت ولا يقع عليك إصلاحه، وثانيًا أن حبنا ورعايتنا لك ثابتان ولن يتغيرا مهما حدث بين الكبار، وثالثًا أن الكبار يتولون حل المشكلة بأمان وأنك لست مضطرًا لاختيار طرف ضد الآخر.',
        bodyEn:
          'During family storms children deeply need three steady messages: this conflict is never your fault or job to fix; adult love and care for you remain solid; and adults are handling logistics so you never have to choose sides.',
        citationIds: ['REF-I-001', 'REF-P-032'],
      },
      {
        key: 'keeping_routines_and_safe_anchors',
        headingAr: 'حفظ الروتين اليومي والمدرسة والنوم بوصفها مرساة أمان',
        headingEn: 'Protecting Sleep, School, and Play as Living Anchors',
        epistemicTag: 'P',
        bodyAr:
          'حين تتغير ظروف السكن أو الدخل تظل التفاصيل اليومية الثابتة — موعد النوم، والمدرسة، واللقاءات المحترمة مع الجدّين والأصدقاء، واللعب المعتاد — طوق النجاة الذي يمنح عقل الطفل إحساسًا بالاستقرار وسط الفوضى المحيطة.',
        bodyEn:
          'When larger plans wobble, simple steady rhythms—consistent bedtimes, familiar schools, supportive teachers, and ordinary playtime—anchor a child’s sense of predictable safety.',
        citationIds: ['REF-P-020', 'REF-P-034'],
      },
      {
        key: 'warning_signs_child_needs_help',
        headingAr: 'مؤشرات تستدعي تدخلًا نفسيًا أو طبيًا لدعم الطفل مبكرًا',
        headingEn: 'Early Signs a Child Benefits from Professional Support',
        epistemicTag: 'P',
        bodyAr:
          'ينبغي الانتباه وطلب تقييم اختصاصي نفسي للأطفال عند استمرار الكوابيس والتبول اللاإرادي المتراجع أو الآلام الجسدية بلا سبب عضوي، أو الانسحاب الشديد من اللعب والأصدقاء، أو هبوط مفاجئ في المدرسة، أو نوبات غضب مفرطة وإشارات خوف دائم من العودة للمنزل.',
        bodyEn:
          'Watch warmly and consult a child specialist whenever nightmares, regression, unexplained stomachaches, abrupt school decline, deep withdrawal, persistent rage, or dread of going home linger.',
        citationIds: ['REF-P-037', 'REF-P-034'],
      },
      {
        key: 'urgent_protection_from_abuse',
        headingAr: 'حماية الطفل القانونية والطبية الفورية عند وقوع خطر مباشر',
        headingEn: 'Immediate Protection When Violence Threatens a Child',
        epistemicTag: 'I',
        bodyAr:
          'إذا ارتبط النزاع بضرب للطفل أو حرمانه من الغذاء والعلاج أو تحرش أو تهديد جسيم بسلامته، فلا يُترك الصغير في دائرة الخطر انتظارًا لهدوء مزاج المعتدي، بل تتدخل الأسرة الحامية والجهات الرسمية والصحية فورًا لتوفير مأوى آمن ومرافقة نفسية متخصصة.',
        bodyEn:
          'Where physical violence, severe deprivation, or abuse touches a child directly, waiting for tempers to cool is unsafe; immediate protective intervention through trusted guardians and official child-welfare services comes first.',
        citationIds: ['REF-I-001', 'REF-P-037'],
      },
    ],
    refIds: ['REF-E-001', 'REF-P-034', 'REF-P-032', 'REF-P-037', 'REF-Q-001', 'REF-I-001', 'REF-P-020'],
  },

  'M07.B05.C02.S01.A01': {
    articleId: 'M07.B05.C02.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'المدخل الختامي الحاكم للمجلد السابع: يضع قواعد الوساطة والإصلاح الأسري العادل ويحظرها قاطعًا عند انعدام الأمان.',
      importanceEn: 'Major Volume VII capstone defining fair family mediation standards and strictly prohibiting mediation where abuse makes it unsafe.',
      scopeAr: 'الفرق بين الصلح العادل والضغط الجائر، أبحاث إيمري وكامبل وهيرمان، شروط الوسيط الأمين، وقائمة موانع الوساطة القاطعة.',
      scopeEn: 'Fair repair versus coercive pressure, Emery/Campbell/Herman evidence, mediator ethics, and hard exclusion criteria.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي عالي الحساسية يغلق المجلد السابع بضمانات حماية كاملة.',
      sizeRationaleEn: 'Major high-sensitivity closing charter securing Volume VII safety ethics.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'fair_mediation_promise_and_limit',
        headingAr: 'الإصلاح الأسري أداة عدل ورحمة لا غطاء لإسكات المظلوم',
        headingEn: 'Family Mediation as an Instrument of Fairness, Never Silence',
        epistemicTag: 'I',
        bodyAr:
          'تحمل الوساطة الأسرية والإصلاح بين المتخاصمين مكانة أخلاقية واجتماعية رفيعة حين تجتمع فيها الأمانة والحياد وحفظ الكرامة؛ فهي تنجح في تبريد كثير من النزاعات التي تهدد بيوتًا متماسكة وتيسّر اتفاقات واقعية تحمي حقوق الجميع والأطفال. غير أن هذه الوسيلة النبيلة تنقلب إلى أداة ظلم خطيرة إذا جرى توظيفها بصورة آلية في جميع الحالات — خصوصًا عند وجود عنف أو قهر أو تهديد — لإجبار الطرف الأضعف على التنازل والتعايش مع الخطر بدعوى الستر ولمّ الشمل.\n\nويضع هذا المدخل الختامي للمجلد السابع ميزانًا صريحًا يفصل بين الحالات التي تصلح للوساطة العادلة وتلك التي يُمنَع فيها الإصلاح المشترك تمامًا لحماية الأرواح.',
        bodyEn:
          'Thoughtful family mediation holds honored place in human ethics whenever neutrality, candor, and dignity guide the room—cooling painful stalemates and crafting workable agreements that spare households needless ruin. Yet that noble tool twists into dangerous injustice the moment communities push it automatically onto cases marked by violence, terror, or coercion—pressuring the vulnerable side to surrender safety for appearances.\n\nThis Volume VII closing charter draws a razor-clear line between conflicts fit for fair mediation and dangerous situations where joint mediation must halt completely to protect life.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'scriptural_justice_in_arbitration',
        headingAr: 'الميزان القرآني والنبوي للتحكيم الأمين والإنصاف الكامل',
        headingEn: 'Quranic and Prophetic Standards of Honest Arbitration',
        epistemicTag: 'S',
        bodyAr:
          'تؤكد النصوص القرآنية والنبوية الصحيحة أن الإصلاح المنشود يقوم على العدل الصادق وإرادة الخير والحياد الكامل وعدم نصرة الظالم على المظلوم تحت أي اعتبار عائلي أو قبلي. فالحكَم الأمين يستمع لكل طرف بإنصاف ويحفظ الأسرار ولا يقبل الرشوة العاطفية ولا يهاب قول الحق لحماية الضعيف. ومتى ثبت الإضرار المستمر أو انعدام الأمان، تنص المقاصد الشرعية على رفع الضرر فورًا وتأمين الحماية العادلة بدل فرض تعايش مؤذٍ.',
        bodyEn:
          'Quranic and authentic Prophetic teaching ties reconciliation squarely to truthful justice, good intent, and impartiality—never siding with kin over right or pressuring harmed people into silent endurance. An honorable arbiter hears both voices fairly, guards privacy, and stands firmly beside safety whenever persistent harm occurs.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'emery_evidence_when_it_works',
        headingAr: 'متى تنجح الوساطة؟ نتائج أبحاث روبرت إيمري وزملائه',
        headingEn: 'When Mediation Succeeds: Evidence from Robert Emery et al.',
        epistemicTag: 'P',
        bodyAr:
          'تبيّن المراجعات العلمية لروبرت إيمري وديفيد سبارا وتارا غروفر حول الوساطة الأسرية أن الوساطة المنظمة تحقق نتائج متفوقة في خفض التصعيد القانوني والنفسي وتحسين التزام الطرفين بالاتفاقات المالية والتربوية متى توفرت ثلاثة شروط واضحة: توازن معقول في القوة والقدرة على التعبير الحر بين الطرفين، وغياب الخوف أو العنف النشط، واستعداد طوعي من الجميع للتفاوض بحسن نية للوصول إلى حل عملي منصف.',
        bodyEn:
          'Research by Robert Emery, David Sbarra, and Tara Grover confirms mediation substantially reduces adversarial stress and improves lasting compliance around finances and parenting schedules when three pillars hold: roughly balanced agency to speak freely, absence of active violence or intimidation, and voluntary good-faith willingness on both sides.',
        citationIds: ['REF-P-044'],
      },
      {
        key: 'screening_and_hard_contraindications',
        headingAr: 'الفحص المسبق وقائمة الموانع القاطعة للوساطة المشتركة',
        headingEn: 'Pre-Session Screening and Absolute Contraindications',
        epistemicTag: 'P',
        bodyAr:
          'تُشدّد إرشادات السلامة المهنية ودراسات كامبل وهيرمان على وجوب إجراء مقابلة فحص فردية سرية مع كل طرف على حدة قبل أي جلسة مشتركة. وتُعد الوساطة التقليدية غير مناسبة وممنوعة فورًا عند ظهور أي من الموانع التالية: عنف جسدي نشط أو حديث، أو تهديد بالقتل أو الفضح أو حرمان الأم من أطفالها، أو سيطرة قهرية ومراقبة مالية واجتماعية شديدة، أو اشتباه في إساءة جسدية أو جنسية للأطفال، أو تعاطٍ إدماني نشط أو ذهان حاد يعطّل الإدراك.',
        bodyEn:
          'Informed by Campbell’s violence research and Herman’s trauma standards, responsible mediators always screen each party privately before convening joint talk. Routine mediation is strictly contraindicated whenever active or recent physical violence, threats to kill or expose, severe coercive control, suspected child abuse, or acute psychosis or uncontrolled addiction makes safe candid negotiation impossible.',
        citationIds: ['REF-P-041', 'REF-P-026'],
      },
      {
        key: 'why_joint_sessions_endanger_victims',
        headingAr: 'لماذا تضاعف جلسة الصلح الخاطئة خطر الانتقام والصدمة؟',
        headingEn: 'Why Unsafe Joint Sessions Multiply Trauma and Retaliation',
        epistemicTag: 'P',
        bodyAr:
          'حين يجلس المعتدي أمام الضحية في غرفة واحدة أمام وسطاء أقارب يدعون إلى تناسي الماضي، تضطر الضحية غالبًا إلى كتم الحقيقة خوفًا مما سيحدث بعد إغلاق الباب ليلًا، أو تتعرض للإحراج وإعادة الإيذاء عند سرد تفاصيل جروحها دون حماية. وكم من ضحية تلقت عنفًا أشد مباشرةً بعد انتهاء جلسة صلح غير آمنة لأن المعتدي شعر بأن موقفه انكشف أمام الآخرين.',
        bodyEn:
          'Forcing a survivor to face an abusive partner beside relatives urging let bygones be bygones either coerces silence out of dread for what happens after doors close, or triggers sharp retaliation once the perpetrator feels exposed. Unsafe mediation actively deepens danger.',
        citationIds: ['REF-P-026', 'REF-P-041'],
      },
      {
        key: 'ethics_of_qualified_mediator',
        headingAr: 'المعايير الأخلاقية للوسيط الأمين والمؤهل مهنيًا',
        headingEn: 'Core Ethical Duties of a Trustworthy Family Mediator',
        epistemicTag: 'I',
        bodyAr:
          'يلتزم الوسيط المنضبط بالحياد الصادق ولو كان أحد الأطراف قريبًا له، ويضمن وقت حديث متكافئًا، ويحفظ السرية كاملة إلا في حدود الإبلاغ الواجب لحماية الحياة أو الأطفال، ويفصل بين دوره كوسيط وبين إصدار فتاوى أو تشخيصات نفسية غير مختص بها، ويصرح بوضوح أنه لا يفرض قرارًا قسريًا بل يساعد الطرفين على صياغة اتفاق عادل موثق وقابل للتنفيذ.',
        bodyEn:
          'Credible mediators uphold real impartiality regardless of kinship, protect balanced speaking time, guard confidentiality outside life-saving legal duties, avoid posing as clinicians or judges outside their mandate, and guide voluntary, documented, fair agreements rather than coercive rulings.',
        citationIds: ['REF-I-001', 'REF-P-044'],
      },
      {
        key: 'safe_alternatives_when_mediation_stops',
        headingAr: 'المسارات البديلة الآمنة حين تكون الوساطة غير مناسبة',
        headingEn: 'Protective Alternatives When Mediation Must Halt',
        epistemicTag: 'P',
        bodyAr:
          'عند تعذّر الوساطة المشتركة تتحول الأولوية فورًا إلى خيارات آمنة ومنفصلة: خطة أمان شخصية موثوقة، وتمثيل قانوني يحمي الحقوق المالية وحضانة الأطفال دون مواجهة مباشرة مؤذية، ووساطة قضائية منظمة بإشراف أمني عند الاقتضاء، وعلاج نفسي منفصل للناجي والأطفال، وإبقاء باب الحماية مفتوحًا بلا لوم أو ضغط عائلي.',
        bodyEn:
          'When joint mediation is unsafe, care shifts promptly toward separate protective channels: discreet safety planning, independent legal representation protecting children and rights without direct intimidation, supervised court procedures where needed, and separate trauma-informed care for survivors and children.',
        citationIds: ['REF-P-041', 'REF-P-044'],
      },
      {
        key: 'closing_volume_seven_compass',
        headingAr: 'خلاصة المجلد السابع: الرحمة والعدل والكرامة في كل علاقة',
        headingEn: 'Volume VII Closing Principle: Mercy, Justice, and Dignity',
        epistemicTag: 'I',
        bodyAr:
          'بهذا الميثاق يغلق المجلد السابع فصوله كلها على قاعدة واحدة جامعة: لا تكون الأسرة سكنًا كريمًا بالتغاضي عن الظلم ولا بحروب الاستعلاء، بل حين تتعانق الرحمة والعدل والكرامة الإنسانية في تربية الصغار وتكريم الكبار وبناء الزواج وحماية الضعفاء في كل حال.',
        bodyEn:
          'Volume VII concludes on one enduring truth: families become genuine sanctuaries neither by ignoring injustice nor chasing dominance, but wherever mercy, fairness, and human dignity unite across childhood, marriage, elder care, and protection of the vulnerable.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-T-009', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-044', 'REF-P-041', 'REF-P-026'],
  },
};
