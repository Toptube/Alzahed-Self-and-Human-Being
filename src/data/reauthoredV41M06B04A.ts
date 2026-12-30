import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M06.B04 (Part A: A01–A04)
 * Worship Supporting Recovery, Hope & Patience, Social Support, Specialized Psychotherapy.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع فصل معرفي صارم بين التأصيل الشرعي والرؤية النفسية والدليل الطبي والتوجيه الروحي.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, enforcing strict separation across scriptural framing, psychology, clinical evidence, and spiritual care.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو الطبية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and clinical specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M06_B04_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M06.B04.C01.S01.A01': {
    articleId: 'M06.B04.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح كيف تدعم العبادة المتوازنة الطمأنينة والتعافي دون تحويلها إلى بديل عن الطب أو أداة لوم للمريض.',
      importanceEn: 'Explains how balanced worship nourishes calm and recovery without substituting for clinical care or shaming patients.',
      scopeAr: 'السكينة الإيمانية، الدليل البحثي في الدين والصحة، الرخص الشرعية للمتعبين، والحدود الواضحة عن العلاج السريري.',
      scopeEn: 'Inner stillness, religion-and-health evidence, compassionate exemptions during illness, and clear clinical boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لكتاب مساندة التعافي والتكامل العلاجي في المجلد السادس.',
      sizeRationaleEn: 'Opening subtopic for holistic recovery supports in Volume VI.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'worship_as_support_not_substitute',
        headingAr: 'العبادة بوصفها رافد طمأنينة مساندًا لا بديلًا عن العلاج الطبي',
        headingEn: 'Worship as a Supportive Anchor, Never a Clinical Substitute',
        epistemicTag: 'I',
        bodyAr:
          'تمثل العبادة المتزنة — بما تحمله من ذكر هادئ ودعاء صادق وصلاة منتظمة وصلة بالمعنى — موردًا روحيًا وإنسانيًا بالغ القيمة في مرافقة المريض أثناء أزماته الصحية والنفسية. غير أن النهج العلمي والشرعي المتزن يفصل بوضوح بين دور العبادة بوصفها ركيزة للسند القلبي والمعنى وبين دور التشخيص والعلاج الطبي والنفسي المبني على الدليل. فلا يجوز مطالبة مصاب باكتئاب حاد أو اضطراب ثنائي القطب أو وسواس قهري بأن يستغني بزيادة الأذكار عن طبيبه، ولا يجوز في المقابل إهمال الأثر العميق للصلة الروحية الصادقة في تعزيز الصمود.\n\nوحين تُحترم هذه الحدود تتكامل الطمأنينة القلبية مع الرعاية السريرية لخدمة الإنسان بكامله دون تناقض أو استنزاف.',
        bodyEn:
          'Balanced worship—uniting quiet remembrance, sincere prayer, steady daily rhythm, and connection to meaning—offers deep spiritual and human nourishment during illness or distress. Responsible scholarship keeps an unambiguous boundary between worship as a source of inner steadiness and licensed medical or psychological treatment grounded in evidence. Asking someone facing severe depression, bipolar disorder, or obsessive-compulsive illness to replace doctors with extra recitations harms health; ignoring the genuine comfort of faith equally overlooks a vital human strength.\n\nHonoring each lane allows spiritual peace and clinical care to reinforce one another without contradiction.',
        citationIds: ['REF-I-001', 'REF-P-028'],
      },
      {
        key: 'quranic_tranquility_context',
        headingAr: 'طمأنينة الذكر في القرآن الكريم ضمن فهم رحيم ومنضبط',
        headingEn: 'Quranic Peace Through Remembrance Read with Mercy',
        epistemicTag: 'Q',
        bodyAr:
          'يقرر القرآن الكريم أن القلوب تجد طمأنينتها بذكر الله، ويكشف عن قيمة اللجوء الهادئ في لحظات الضيق والاضطراب. بيد أن الفهم الراسخ يقرأ هذه الحقيقة الإيمانية بوصفها هداية للقلب لا بوصفها معادلة سحرية تلغي الألم العضوي أو تجعل المؤمن محصّنًا ضد المرض النفسي. فكما يمرّ الصالحون بارتفاع الحرارة أو الكسور أو أمراض القلب دون أن يطعن ذلك في صدق إيمانهم، قد يختبرون القلق أو الاكتئاب أو آثار الصدمة.\n\nويحرّر هذا الوعي المريض من القلق المزدوج: أن يشعر بالألم ثم يعذب نفسه متسائلًا لماذا لم يختفِ الألم فور قراءة آية أو أداء صلاة.',
        bodyEn:
          'The Quran affirms that hearts discover deep tranquility in remembrance of God, lighting a steady refuge during grief and uncertainty. Mature reading honors that truth as spiritual grounding rather than a mechanical formula that instantly erases biological illness or shields believers from psychological suffering. Faithful people experience fevers, fractures, and heart conditions without diminished devotion—and they may equally face anxiety, depression, or trauma.\n\nClarifying this protects hurting believers from double anguish: suffering symptoms while accusing themselves because distress did not vanish immediately after prayer.',
        citationIds: ['REF-Q-001', 'REF-P-028'],
      },
      {
        key: 'empirical_religion_health',
        headingAr: 'ما تقوله المراجعات المحكمة حول العبادة والصحة النفسية',
        headingEn: 'What Peer-Reviewed Evidence Shows About Worship and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'توثق المراجعات المرجعية في موسوعة الدين والصحة — مثل أعمال هارولد كونيغ وتايلر فاندرويل وجون بيتيت — ارتباط الممارسة الدينية المتزنة والمنفتحة على الرعاية الصحية بارتفاع مؤشرات الأمل والرضا عن الحياة والدعم الاجتماعي وتراجع بعض مظاهر الضائقة والشعور بالوحدة في المتوسط عبر عينات سكانية واسعة. ويعزى جزء مهم من هذا الأثر النفسي والاجتماعي إلى الإيقاع اليومي المنظم، والشعور بالمعنى المتجاوز للذات، والانتماء إلى جماعة تساند الفرد في الشدة.\n\nكما تنبه المراجعات ذاتها إلى أن القراءة البحثية هنا ترصد ارتباطات إحصائية ومتغيرات مساندة لا بديلًا عن الفردية السريرية، وأن الإكراه الديني أو الخطاب التخويفي يعكس النتيجة ويزيد القلق والاغتراب.',
        bodyEn:
          'Comprehensive reference syntheses in religion and health—including work by Harold Koenig, Tyler VanderWeele, and John Peteet—document average associations between balanced, supportive religious engagement and stronger hope, life satisfaction, social connection, and buffered loneliness across diverse populations. Key measurable pathways include steadying daily structure, enduring purpose beyond immediate strain, and supportive community belonging.\n\nThe same scholarship underscores strict scientific caution: population-level correlations clarify supportive resources rather than proving guaranteed individual cures, and harsh, coercive, or fear-driven religiosity reverses benefits by intensifying anxiety and alienation.',
        citationIds: ['REF-P-028', 'REF-P-008'],
      },
      {
        key: 'compassionate_exemptions_during_illness',
        headingAr: 'فقه التيسير والرخصة عند إنهاك المرض النفسي والجسدي',
        headingEn: 'Gentle Pacing and Compassionate Exemptions During Exhaustion',
        epistemicTag: 'I',
        bodyAr:
          'قد يعجز المريض أثناء ذروة الاكتئاب الشديد أو نوبة الوسواس أو الإرهاق الصدمي عن الحفاظ على وتيرته المعتادة في النوافل والعبادات الطويلة. وفي مثل هذه الفترات يكون الضغط على النفس بعنف خطأً تربويًا يضاعف الشعور بالعجز؛ بل تتسع رحمة الشريعة للأخذ بالرخص والتخفيف والتركيز على اليسر والاستمرارية الهادئة حتى تسترد النفس عافيتها تدريجيًا.\n\nوعندما يدرك المرشد والأسرة أن القليل الدائم المريح أولى في زمن المرض من الكثير المرهق القاطع، يتحول الدين في قلب المريض من عبء يثقل عجزه إلى حضن رحيم يحتويه.',
        bodyEn:
          'During peak depressive exhaustion, obsessive torment, or post-traumatic burnout, individuals may temporarily struggle to sustain long voluntary devotional routines. Forcing harsh expectations at such moments deepens collapse and guilt. Authentic religious mercy embraces gentler pacing, minimal sustainable rhythms, and compassionate flexibility while strength gradually returns.\n\nWhen families and mentors affirm that modest, comforting consistency outweighs punishing intensity during illness, faith transforms back into a gentle shelter rather than another demand the patient feels failing.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'healthy_rhythm_of_worship',
        headingAr: 'توظيف الإيقاع اليومي للعبادة في إعادة تنظيم اليوم',
        headingEn: 'Using Gentle Spiritual Rhythm to Steady Daily Routine',
        epistemicTag: 'P',
        bodyAr:
          'من الزوايا العملية اللافتة أن انتظام أوقات الصلاة والاستراحة القصيرة للذكر والامتنان يساعد كثيرًا من المتعافين على ترميم إيقاع النوم واليقظة، وكسر الساعات الطويلة المتصلة من العزلة والتصفح السلبي، ومنح اليوم فواصل صغيرة لإعادة التقاط الأنفاس والعودة إلى الحاضر. وحين تقترن هذه الفواصل الهادئة بأداء المهام العلاجية المنزلية والمشي اليومي والتواصل الأسري، تصنع بنية يومية متوازنة تدعم الاستقرار النفسي.\n\nوتبقى الأمانة التامة حاضرة: إن شعر الفرد بأن ممارسة محددة تزيد وسواسه أو توتره لحظيًا، يُنصح بمناقشة ذلك مع اختصاصي ومع عالم فقهي رفيق لإعادة ضبطها بما يحفظ صحته.',
        bodyEn:
          'Practically speaking, gentle daily anchors such as regular prayer times and brief pauses for gratitude or quiet reflection help many recovering people restore sleep-wake rhythm, interrupt long stretches of rumination or passive scrolling, and step briefly back into the calm present. Paired with therapeutic exercises, light walking, and family meals, these steady markers build resilient structure.\n\nHonest discernment remains vital: if a specific ritual intensifies obsessive distress or guilt, consulting both a licensed clinician and a compassionate religious scholar helps recalibrate practice safely.',
        citationIds: ['REF-P-028', 'REF-P-008'],
      },
      {
        key: 'rejecting_guilt_based_religiosity',
        headingAr: 'حماية المريض من خطاب التقريع ومراجعة التوقعات الواقعية',
        headingEn: 'Shielding Patients from Guilt-Driven Preaching',
        epistemicTag: 'I',
        bodyAr:
          'يقع أكبر أذى نفسي باسم الدين حين يُستخدم النص الشرعي لمحاكمة مريض متألم أو تبرير الامتناع عن الدواء والعيادة. ولهذا تُحذّر موسوعة الزاهد بوضوح من أي جلسات وعظية تحمّل المريض مسؤولية مرضه البيولوجي أو الصدمي، وتؤكد أن العبادة الصادقة تحرر الإنسان نحو الأمل والعلم والرحمة والعدل. فالسعي نحو العلاج الطبي المتاح ليس تناقضًا مع التوكل، بل هو من تمام الأدب مع السنن الإلهية في حفظ النفس البشرية.',
        bodyEn:
          'The sharpest spiritual harm occurs when sacred texts are wielded to scold a hurting patient or discourage legitimate clinical care. Zahed warns clearly against exhortation that blames biological illness or trauma on personal sin, affirming instead that genuine devotion moves people toward hope, knowledge, mercy, and fair treatment. Seeking proven medical and psychological care never contradicts trust in God; it faithfully honors the responsibility to safeguard human life.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-028', 'REF-Q-001', 'REF-P-008'],
  },

  'M06.B04.C01.S01.A02': {
    articleId: 'M06.B04.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم الفارق العميق بين الصبر الإيجابي الفاعل وبين الاستسلام السلبي، وبين الرجاء الواقعي والأماني الموهومة.',
      importanceEn: 'Separates resilient, active patience from passive resignation, and grounded hope from wishful denial.',
      scopeAr: 'التأصيل القرآني والنبوي للرجاء والصبر، بحوث التكيف والأمل، حماية المريض من الإرهاق النفسي، وربط الصبر بالعمل العلاجي.',
      scopeEn: 'Scriptural framing of hope and patience, empirical coping insights, avoiding toxic positivity, and pairing patience with action.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل داعم يغذي المرونة النفسية دون تجميل زائف للألم.',
      sizeRationaleEn: 'Resilience-building subtopic grounded in honest hope rather than forced cheer.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'active_patience_definition',
        headingAr: 'الصبر ليس احتمالًا سلبيًا للأذى بل ثباتًا فاعلًا على طريق التعافي',
        headingEn: 'Patience as Active Steadiness Rather Than Passive Surrender',
        epistemicTag: 'I',
        bodyAr:
          'يتشوه مفهوم الصبر أحيانًا في الوعي الشعبي حتى يبدو كأنه سكوت مستسلم عن المرض أو قبول صامت بالظلم أو إيقاف للسعي حتى تنقشع الأزمة وحدها. بيد أن المعنى الصحيح للصبر في مسيرة التعافي يقوم على الثبات الهادئ أثناء تقلب الأيام، ومواصلة الخطوات العملية الصغيرة رغم بطء النتائج، ورفض الاستسلام لليأس المطلق أو للقرارات المندفعة المدمرة.\n\nفالمريض الذي يحضر جلساته رغم ثقل الصباح، ويلتزم بدوائه ونومه ودعمه الأسري رغم تذبذب التحسن، يمارس أسمى صور الصبر الواعي والمسؤول.',
        bodyEn:
          'Popular misunderstanding frequently distorts patience into silent resignation—enduring untreated illness, absorbing ongoing harm, or halting effort while waiting passively for storms to pass. In authentic recovery, patience means active steadiness amid uneven progress: keeping up small, trustworthy daily steps even when relief arrives slowly, while refusing both despair and impulsive self-sabotage.\n\nSomeone who shows up for therapy on a heavy morning, maintains prescribed treatment, and steadies basic sleep while results unfold gradually embodies mature, courageous patience.',
        citationIds: ['REF-Q-001', 'REF-P-028'],
      },
      {
        key: 'scriptural_hope_horizon',
        headingAr: 'التوازن بين الرجاء والواقعية في القرآن والسنة الصحيحة',
        headingEn: 'Balanced Hope and Realism in Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يغلق القرآن الكريم باب اليأس المطلق بتأكيد سعة الرحمة وتبدّل الأحوال بعد العسر إلى يسر، وترشد السنة النبوية الصحيحة إلى إبقاء الأمل والعمل حيّين مع الإقرار بواقعية الابتلاء وشرعية التداوي وطلب الخير. ولا تصنع النصوص الشرعية هنا خطابًا ينكر صعوبة الطريق أو يشترط السعادة الفورية، بل تعلم الإنسان أن يحمل ألمه الصادق ورجاءه الثابت معًا في قلب واحد.\n\nولهذا يُعد اليقين بأن الليل يعقبه فجرٌ مع الالتزام بأسباب العلاج توازنًا راقيًا يحفظ النفس من الانهيار ومن السذاجة معًا.',
        bodyEn:
          'The Quran closes the door on total despair by emphasizing encompassing mercy and relief arriving alongside hardship, while authentic Prophetic guidance encourages steady hope and ongoing action paired with honest pursuit of remedies. Revealed texts never impose fake cheerfulness or deny how exhausting difficult chapters feel; they teach the human heart to carry truthful sorrow and resilient hope at the same time.\n\nUniting realistic effort with deep trust shields recovering individuals from both cynicism and naive denial.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'empirical_hope_and_coping',
        headingAr: 'علم نفس الأمل والقدرة على التكيف مع المسارات الصحية الطويلة',
        headingEn: 'Empirical Links Between Grounded Hope and Sustained Coping',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأبحاث في الصحة النفسية والتكيف الديني الإيجابي إلى أن الأمل العملي — المتمثل في الإيمان بإمكانية التحسن مع وضوح الخطوات الواقعية للوصول إليه — يرتبط ارتباطًا ملموسًا بتقليل شدة القلق والاكتئاب وتحسين الالتزام بالخطط العلاجية الطويلة. فالإنسان الذي يرى أن أمامه خيارات حقيقية وإرشادًا موثوقًا يتحمل أوقات التعب بصبر أكبر بكثير ممن يقتنع بأن وضعه حكم مؤبد بلا مخرج.\n\nويختلف هذا الرجاء الراشد عن التفاؤل السطحي الإلزامي الذي يرفض سماع أي حزن أو قلق فيدفع المريض إلى كتم معاناته وتمثيل القوة.',
        bodyEn:
          'Research in clinical coping and positive religious adaptation shows that practical hope—believing meaningful improvement is achievable while naming realistic pathways toward it—correlates consistently with lower distress and stronger follow-through during extended treatment. People who see viable steps and steady guidance weather tiring plateaus far better than those convinced their condition is a permanent prison.\n\nGrounded hope stands miles apart from rigid toxic positivity, which forbids voicing grief or exhaustion and forces sufferers behind brittle smiles.',
        citationIds: ['REF-P-028'],
      },
      {
        key: 'pacing_through_plateaus',
        headingAr: 'التعامل الهادئ مع فترات الثبات والتراجع المؤقت في التعافي',
        headingEn: 'Navigating Plateaus and Temporary Setbacks Calmly',
        epistemicTag: 'I',
        bodyAr:
          'نادرًا ما يسير التعافي من الأزمات النفسية في خط تصاعدي مستقيم؛ إذ تعترضه أيام نشاط وصفاء وأيام أخرى يشتد فيها الإرهاق وتعود بعض الأعراض القديمة بصورة أخف أو مؤقتة. وعندما يتوقع الإنسان هذه التموجات مسبقًا يقل ذعره، فلا يظن أن يومًا متعبًا واحدًا يهدم كل ما أنجزه خلال أشهر.\n\nوتساعد إعادة التركيز على مقياس أسبوعي أو شهري بدل الحكم على النفس من ساعة عابرة في ترسيخ صبر واقعي لطيف يمكّن المريض من مواصلة الطريق بثبات.',
        bodyEn:
          'Real healing rarely climbs in a smooth diagonal line; energizing weeks frequently alternate with heavy stretches where old fatigue briefly echoes back. Anticipating those normal fluctuations lowers panic so a single rough afternoon never masquerades as total defeat.\n\nMeasuring progress across weeks and months rather than harsh hour-by-hour verdicts nurtures gentler, sturdier patience that keeps people moving steadily forward.',
        citationIds: ['REF-S-001', 'REF-P-028'],
      },
      {
        key: 'protecting_against_passive_resignation',
        headingAr: 'حدود الصبر: متى يكون السكوت خطأً يستوجب طلب التغيير والرعاية',
        headingEn: 'When Patience Demands Action Rather Than Endurance',
        epistemicTag: 'I',
        bodyAr:
          'لا يكون الصبر فضيلة حين يُستعمل ذريعة للبقاء في بيئة عنف أو إذلال مستمر، ولا حين يمنع المريض من طلب استشارة طبية ثانية عند استمرار أعراضه دون تحسن. فالفصل الأخلاقي السليم يؤكد أن الصبر الحقيقي يعينك على تحمل ما لا تملك تغييره الآن بعد بذل الجهد، بينما يدفعك العقل والرحمة إلى تغيير ما يمكنك تغييره لحفظ صحتك وكرامتك وأسرتك.\n\nولذلك لا يتعارض رفع الشكوى عن الظلم أو تبديل خطة علاجية غير فعالة مع خلق الصبر بل يعبر عن فهمه العميق.',
        bodyEn:
          'Patience stops being a virtue the moment it is weaponized to trap someone inside ongoing abuse or keep a patient silent when a treatment plan fails to help. Healthy discernment anchors patience to bearing unavoidable strain after sincere effort, while calling courageously for change, protection, or a second clinical opinion wherever harm can be reduced.\n\nSpeaking up against mistreatment or updating ineffective care honors rather than violates mature patience.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'small_daily_anchors_of_hope',
        headingAr: 'وسائل عملية لتغذية الرجاء دون تحميل النفس ما لا تطيق',
        headingEn: 'Everyday Practices That Quietly Nourish Realistic Hope',
        epistemicTag: 'I',
        bodyAr:
          'يتعزز الرجاء بالأدلة الصغيرة الحية لا بالوعود الضخمة: كتدوين خطوة واحدة أنجزها الإنسان رغم تعبه اليوم، وتذكر أزمات سابقة ظن أنها لا تُحتمل ثم انفرجت وتعلّم منها، والبقاء قرب أشخاص يملكون نظرة متزنة تشجع دون ضغط. ومع تكرار هذه العادات الهادئة يستعيد العقل مرونته وتصبح رحلة التعافي مساحة لنمو إنساني صادق يستحق الصبر والأمل.',
        bodyEn:
          'Hope deepens through small living evidence rather than grand promises: noting one honest task accomplished despite fatigue, recalling earlier hard seasons that eventually shifted, and staying near grounded companions who encourage without pressure. Over time these quiet practices restore flexibility and turn recovery into genuine, sustainable growth.',
        citationIds: ['REF-P-028', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-028', 'REF-S-001', 'REF-S-002'],
  },

  'M06.B04.C01.S01.A03': {
    articleId: 'M06.B04.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الأثر الصحي والنفسي المثبت للدعم الاجتماعي الواعي ويميزه عن التدخل المتطفل أو الوصمة الأسرية.',
      importanceEn: 'Highlights the proven health and recovery power of thoughtful social support versus intrusive pressure or stigma.',
      scopeAr: 'العلاقات والصحة الجسدية والنفسية، التكافل والتعاطف القرآني والنبوي، حدود المساندة، وكيف تبني شبكة دعم حقيقية.',
      scopeEn: 'Social ties and health outcomes, mutual care ethics, supportive boundaries, and cultivating reliable circles.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل اجتماعي مساند لرحلة التعافي والصمود النفسي.',
      sizeRationaleEn: 'Relational recovery subtopic within Volume VI.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'social_support_health_impact',
        headingAr: 'الدعم الاجتماعي ليس رفاهية بل عاملًا مؤثرًا في الصحة والبقاء',
        headingEn: 'Social Support as a Core Determinant of Recovery and Health',
        epistemicTag: 'P',
        bodyAr:
          'تثبت الأدبيات الوبائية والنفسية أن شعور الإنسان بأن له من يسانده ويستمع إليه بصدق عند الضيق يرتبط بتحسن ملموس في الاستقرار النفسي والمناعة الجسدية والقدرة على التزام الخطط العلاجية الطويلة. وعلى العكس من ذلك، تضاعف العزلة المزمنة والانقطاع عن الروابط الدافئة مخاطر الاكتئاب وتدهور النوم وبطء التعافي بعد الأزمات المرضية والنفسية.\n\nولا تتوقف جودة الدعم عند كثرة المعارف والأصدقاء السطحيين، بل ترتبط بوجود عدد قليل موثوق من العلاقات التي تجمع بين الصدق والأمان والقدرة على المساعدة العملية وقت الحاجة.',
        bodyEn:
          'Epidemiological and clinical reviews confirm that feeling genuinely supported during hardship links powerfully with stronger psychological stability, bodily resilience, and follow-through in long-term treatment. Chronic isolation and fractured ties sharply elevate risks for depression, poor sleep, and slower recovery after major illness or loss.\n\nQuality outweighs crowd size: having even two or three dependable people who offer candor, warmth, and practical help matters far more than maintaining wide circles of shallow acquaintance.',
        citationIds: ['REF-P-020', 'REF-P-028'],
      },
      {
        key: 'scriptural_ethics_of_solidarity',
        headingAr: 'التكافل والرحمة وحفظ الستر في القرآن والسنة الصحيحة',
        headingEn: 'Solidarity, Mercy, and Discretion in Islamic Ethics',
        epistemicTag: 'S',
        bodyAr:
          'يرسّخ القرآن الكريم والسنة النبوية الصحيحة ثقافة التراحم والتعاون في أوقات الضعف والابتلاء؛ إذ تجعل عيادة المريض وتفريج الكربة وإغاثة الملهوف وستر عيوب الناس وحفظ أسرارهم من أجلّ القربات الأخلاقية والاجتماعية. وتقدّم هذه القيم حاضنة إنسانية رفيعة تحمي المتألم من مواجهة العاصفة وحيدًا.\n\nكما ترسم أدبًا رفيعًا في المساعدة يقوم على الكرامة لا المنّة أو التشهير أو الفضول، بحيث يتلقى المحتاج الدعم مرفوع الرأس دون شعور بالانكسار أمام أقاربه أو جيرانه.',
        bodyEn:
          'The Quran and authentic Sunnah anchor communal care in active mercy: visiting the sick, easing burdens, protecting privacy, and refusing to broadcast a neighbor’s vulnerability stand among the highest ethical duties. Such values create a humane safety net ensuring distressed people never walk through severe storms entirely alone.\n\nCrucially, revealed ethics wrap help in dignity rather than condescension, gossip, or intrusive curiosity—allowing recipients to accept care with honor intact.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'types_of_effective_support',
        headingAr: 'أنماط الدعم الأربعة: العاطفي والعملي والمعلوماتي والروحي',
        headingEn: 'Four Complementary Forms of Effective Support',
        epistemicTag: 'P',
        bodyAr:
          'تتعدد حاجات المريض تبعًا للمرحلة التي يمر بها، ومن ثم تتنوع أوجه المساندة النافعة بين دعم عاطفي يستمع بقلب رحيم دون استعجال للحكم، ودعم عملي يخفف الأعباء الثقيلة كتحضير الطعام أو مرافقة المريض لموعده أو العناية بالأبناء، ودعم معلوماتي ييسر الوصول إلى أطباء ومراكز موثوقة، ودعم روحي ومعنوي هادئ يعزز الأمل والصبر المتزن.\n\nويكفي في أحيان كثيرة أن يسأل الداعم بلطف ما أكثر شيء سيخفف عنك الآن، بدل فرض نوع من المساعدة يربك المريض أكثر مما يريحه.',
        bodyEn:
          'Recovering individuals draw on four complementary dimensions of care: emotional support offering patient, non-judgmental listening; practical help easing daily loads such as meals, errands, childcare, or transport to appointments; informational guidance connecting someone with credible clinics and options; and quiet spiritual encouragement strengthening patience and meaning.\n\nOften the most respectful gesture is asking simply what kind of help would genuinely lighten today’s load rather than assuming what someone needs.',
        citationIds: ['REF-P-020', 'REF-P-028'],
      },
      {
        key: 'support_vs_intrusion',
        headingAr: 'التمييز الدقيق بين الدعم الدافئ والتدخل المرهق أو الوصمة',
        headingEn: 'Distinguishing Warm Support from Intrusive Pressure',
        epistemicTag: 'I',
        bodyAr:
          'قد تنقلب النية الطيبة إلى عبء نفسي ثقيل حين تتحول الرعاية إلى مراقبة متواصلة، أو إلزام المريض بحكاية تفاصيل خصوصياته في جلسات عائلية مزدحمة، أو تسفيهِ قراره الطبي والضغط عليه بوصفات غير مختبرة. فالدعم الحقيقي يحترم حدود الاستقلالية، ويعطي المريض حق الاعتذار عند الإرهاق، ويصون سريته حتى أمام بقية العائلة.\n\nكما يُنتظر من الداعمين أن يرصدوا حدود طاقتهم الشخصية وأن يطلبوا مساندة إضافية عند العناية طويلة الأمد كي لا يتحول الحب إلى احتراق داخلي واستياء صامت.',
        bodyEn:
          'Good intentions sour into exhaustion whenever care turns into suffocating monitoring, demanding private disclosures inside crowded family rooms, dismissing medical plans, or pushing untested remedies. Genuine support honors autonomy, welcomes quiet no-thank-yous on low-energy days, and guards confidentiality even inside extended households.\n\nCaregivers likewise protect long-term warmth by respecting their own energy limits and sharing responsibility rather than drifting into silent burnout.',
        citationIds: ['REF-P-020', 'REF-Q-001'],
      },
      {
        key: 'building_support_circle',
        headingAr: 'كيف يعيد الإنسان المنعزل بناء دائرة دعم آمنة بالتدريج',
        headingEn: 'Rebuilding Safe Connection Step by Step After Isolation',
        epistemicTag: 'P',
        bodyAr:
          'يصعب على من أمضى فترة طويلة في الحزن أو القلق أو التعافي أن يعود فورًا إلى علاقات اجتماعية مزدحمة؛ بل يبدأ المسار الآمن بخطوات متدرجة وصغيرة كالرد على رسالة صديق موثوق، أو الخروج لمشي قصير مع قريب مريح، أو المشاركة في نشاط تعليمي أو تطوعي هادئ، أو الانضمام إلى مجموعة دعم مهنية بإشراف مختص.\n\nومع تراكم خبرات التواصل الآمن تسترد النفس ثقتها في الآخرين وتنحسر المخاوف من الرفض أو الإحراج.',
        bodyEn:
          'After long stretches of sorrow, anxiety, or recovery, jumping straight into crowded social arenas can feel overwhelming. Rebuilding trust works best in steady increments—replying to one safe friend, sharing a short walk with a calm relative, attending a modest volunteer or study group, or entering a clinician-facilitated peer circle.\n\nSmall positive encounters gradually renew confidence in others and loosen old fears of judgment or rejection.',
        citationIds: ['REF-P-020', 'REF-P-028'],
      },
      {
        key: 'boundaries_not_professional_care',
        headingAr: 'حدود الأصدقاء والأسرة مقارنةً بدور المختص النفسي والطبي',
        headingEn: 'Why Friends and Family Complement—Not Replace—Clinicians',
        epistemicTag: 'I',
        bodyAr:
          'مهما بلغ إخلاص الأسرة والأصدقاء ودفء محبتهم، فإنهم لا يحلون محل الطبيب النفسي أو المعالج المرخص عند وجود اضطراب سريري متوسط أو شديد، لأن الصديق لا يملك أدوات التقييم الموضوعي ولا التدخل العلاجي الآمن وقد يرهقه حمل الأزمة وحده. وتبلغ المساندة ذروتها حين تقف الدائرة الاجتماعية سندًا أمينًا يشجع على الرعاية المهنية ويواكب المريض فيها برفق واحترام.',
        bodyEn:
          'However loyal and loving family or friends may be, they cannot substitute for licensed clinicians or psychiatrists when moderate or severe disorders arise—carrying both emotional closeness and diagnostic responsibility overwhelms everyone. Social support shines brightest when loved ones stand beside professional care, encouraging check-ups and walking patiently alongside the recovering person.',
        citationIds: ['REF-S-001', 'REF-P-028'],
      },
    ],
    refIds: ['REF-P-020', 'REF-P-028', 'REF-Q-001', 'REF-S-001'],
  },

  'M06.B04.C01.S01.A04': {
    articleId: 'M06.B04.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يزيل الغموض والخوف حول العلاج النفسي المتخصص ويوضح كيف يختار المراجع مختصًا مرخصًا وموثوقًا.',
      importanceEn: 'Demystifies specialized psychotherapy and equips readers to recognize qualified, ethical care.',
      scopeAr: 'تعريف العلاج النفسي ومؤشراته، المدارس المدعومة بالدليل، سير الجلسة الأولى، ومعايير اختيار المختص أو طلب التغيير.',
      scopeEn: 'Definition and indications, evidence-based modalities, what first sessions look like, and choosing or changing providers.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تعريفي وتطبيقي يرفع الوعي الصحي ويسهّل الوصول للرعاية الآمنة.',
      sizeRationaleEn: 'Practical psychoeducational subtopic clarifying safe psychotherapy access.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'what_psychotherapy_actually_is',
        headingAr: 'ما هو العلاج النفسي المتخصص وما الذي ليس منه',
        headingEn: 'What Specialized Psychotherapy Is—and What It Is Not',
        epistemicTag: 'P',
        bodyAr:
          'العلاج النفسي المتخصص علاقة مهنية منظمة ومحمية بالسرية يقدمها اختصاصي مؤهل ومرخّص لمساعدة الفرد أو الأسرة على فهم الأنماط الفكرية والانفعالية والسلوكية المرهقة وبناء مهارات عملية للتعافي والتكيف. وهو يختلف تمامًا عن الفضفضة العفوية مع صديق أو عن جلسات النصائح الوعظية الجاهزة؛ لأنه يرتكز على تقييم علمي منهجي، وخطة أهداف واضحة قابلة للمتابعة، ومناهج علاجية مدعومة بأبحاث محكمة.\n\nولا يعني اللجوء إلى العلاج النفسي فقدان العقل أو العجز الشخصي؛ بل يعبّر عن وعي ومسؤولية عالية في العناية بصحة الإنسان كما يفعل حين يراجع طبيب الباطنية أو الأسنان.',
        bodyEn:
          'Specialized psychotherapy is a structured, confidential clinical partnership delivered by a trained, licensed practitioner to help individuals or families understand distressing thought, emotion, and behavior patterns and cultivate durable coping skills. It differs sharply from casual venting to a friend or one-way moralizing advice by resting on formal assessment, measurable treatment goals, and empirically tested methods.\n\nEntering therapy signals neither fragility nor failure; it reflects the same prudent stewardship someone demonstrates when consulting a physician or dentist.',
        citationIds: ['REF-P-021', 'REF-P-024'],
      },
      {
        key: 'evidence_based_modalities',
        headingAr: 'أبرز المناهج العلاجية المدعومة بالدليل العلمي المحكم',
        headingEn: 'Overview of Major Evidence-Based Modalities',
        epistemicTag: 'P',
        bodyAr:
          'تتعدد المناهج المعتمدة في الممارسة السريرية المعاصرة وتُختار وفق طبيعة المشكلة وتفضيلات المراجع. ويبرز العلاج المعرفي السلوكي بوصفه أحد أوسع الأساليب دراسةً وفاعليةً في علاج الاكتئاب والقلق والهلع والوسواس القهري والأرق، بجانب العلاجات المخصصة للصدمات، والعلاج النفسي التفاعلي بين الأشخاص، والعلاج الأسري والزوجي المنظم، والمهارات المبنية على القبول وتنظيم الانفعال.\n\nوتؤكد المراجعات المنهجية أن نجاح الجلسات يرتكز معًا على ملاءمة المنهج للحالة وعلى دفء التحالف العلاجي القائم على الاحترام والوضوح والتعاون الصادق.',
        bodyEn:
          'Modern clinical care draws upon multiple evidence-based modalities tailored to the presenting challenge and client preferences. Cognitive behavioral therapy stands among the most thoroughly researched options for depression, anxiety, panic, obsessive-compulsive symptoms, and insomnia, alongside trauma-focused approaches, interpersonal psychotherapy, structured family and couples therapy, and emotion-regulation frameworks.\n\nOutcome reviews consistently highlight both sound method selection and a warm, collaborative therapeutic alliance anchored in respect and shared direction.',
        citationIds: ['REF-P-021', 'REF-P-024'],
      },
      {
        key: 'what_to_expect_early',
        headingAr: 'ماذا يحدث في الجلسات الأولى وكيف تُبنى خطة العمل',
        headingEn: 'What to Expect During Early Sessions and Goal Setting',
        epistemicTag: 'I',
        bodyAr:
          'تخصص الجلسات الأولى غالبًا للتعارف المهني الآمن، وتوضيح قواعد السرية والاستثناءات القانونية الضيقة، والاستماع إلى قصة المراجع ومعاناته الحالية وتاريخه الصحي والنفسي بصورة لا تضغط عليه. ثم يتعاون الطرفان على صياغة أهداف واقعية ملموسة يمكن قياس التقدم نحوها، كتحسن جودة النوم أو خفض نوبات القلق أو استعادة القدرة على العمل والتواصل.\n\nوتبقى الجلسة مساحة مفتوحة للأسئلة؛ إذ يحق للمستفيد فهم منطق التمارين المنزلية والمدة التقديرية وتكرار المواعيد قبل الالتزام.',
        bodyEn:
          'Initial visits generally focus on establishing safety, reviewing confidentiality rules and narrow legal exceptions, and listening without rush to current concerns and relevant history. Practitioner and client then agree on concrete, realistic goals—steadier sleep, fewer panic interruptions, renewed work focus, or healthier family dialogue—so progress remains observable.\n\nQuestions are always welcome; clients deserve plain explanations of between-session exercises, expected cadence, and approximate duration.',
        citationIds: ['REF-P-006', 'REF-I-001'],
      },
      {
        key: 'choosing_qualified_therapist',
        headingAr: 'معايير اختيار المختص المرخص والتحقق من ملاءمته المهنية',
        headingEn: 'Criteria for Choosing a Qualified, Ethical Therapist',
        epistemicTag: 'P',
        bodyAr:
          'قبل البدء يُنصح بالتحقق من المؤهل الأكاديمي والترخيص المهني الرسمي في بلد الإقامة، وخبرة المختص الفعلية في التعامل مع نوع الصعوبة التي يعاني منها المراجع، والتزامه بوضوح الحدود المهنية والأتعاب وسياسة الإلغاء، واحترامه الصادق لقيم المريض ومعتقداته الثقافية والدينية دون سخرية أو فرض. ولا يُعد ارتفاع عدد المتابعين على منصات التواصل الاجتماعي معيارًا لكفاءة سريرية أو أمانة مهنية.\n\nكما يُشجع المراجع على تقييم شعوره بالارتياح والأمان بعد أول جلستين أو ثلاث، إذ يحق له دائمًا طلب مختص آخر إذا لم يتحقق التوافق المهني أو الانفتاح المريح.',
        bodyEn:
          'Before committing, verify formal academic training, active official licensure, genuine experience with the specific concern, transparent fee and cancellation terms, and sincere respect for personal and religious values free of mockery or imposition. Social media popularity never substitutes for clinical credentials or ethical oversight.\n\nAfter two or three visits, clients may calmly evaluate whether safety and trust feel present—and remain entirely free to seek a better professional fit whenever alignment is missing.',
        citationIds: ['REF-P-006', 'REF-P-021'],
      },
      {
        key: 'red_flags_in_sessions',
        headingAr: 'إشارات تحذيرية تستدعي التوقف والانتقال لمختص آخر',
        headingEn: 'Warning Signs That Warrant Stepping Away Safely',
        epistemicTag: 'I',
        bodyAr:
          'تشمل المؤشرات المهنية غير المقبولة: كسر سرية المستفيد دون سبب قانوني طارئ، أو السخرية من معتقداته أو آلامه، أو تشجيعه على قطع علاقاته بأهله كليًا دون مبرر حماية حقيقي، أو تقديم وعود سحرية بالشفاء السريع، أو إقامة علاقة شخصية أو تجارية مزدوجة، أو الطلب من المريض إيقاف دوائه النفسي من دون تنسيق مع طبيبه المعالج.\n\nورصد هذه الإشارات مبكرًا يحمي المريض من خسارة وقته وثقته ويوجهه إلى رعاية أكثر أمانًا وكرامة.',
        bodyEn:
          'Unacceptable red flags include breaching confidentiality without lawful safety grounds, mocking beliefs or suffering, urging arbitrary total cutoff from family without real safety cause, promising effortless miracle cures, blurring boundaries into personal or financial deals, or instructing a patient to halt prescribed psychiatric medication without physician coordination.\n\nSpotting these behaviors early protects time, trust, and safety—guiding clients swiftly toward trustworthy care.',
        citationIds: ['REF-P-006', 'REF-I-001'],
      },
      {
        key: 'therapy_and_medical_coordination',
        headingAr: 'تكامل العلاج النفسي مع الطب النفسي والحياة الواقعية',
        headingEn: 'Coordinating Therapy with Psychiatry and Everyday Life',
        epistemicTag: 'P',
        bodyAr:
          'يتعاون المعالج النفسي الماهر مع الطبيب النفسي أو طبيب الأسرة — بموافقة المريض الخطية — متى أظهرت الحالة أعراضًا بيولوجية شديدة أو حاجة لتقييم عضوي ودوائي موازٍ. كما يعمل على ربط ما يحدث داخل الغرفة بحياة المراجع الحقيقية في بيته وعمله ومجتمعه بحيث يكتسب الاستقلالية التدريجية لا التعلق الأبدي بالجلسات. وبذلك يغدو العلاج النفسي جسرًا رحيمًا يعبر به الإنسان من ثقل الأزمة إلى سعة الحياة الطبيعية.',
        bodyEn:
          'Skilled therapists coordinate—with explicit patient permission—alongside psychiatrists or primary physicians whenever biological symptoms warrant medical rule-out or medication. Crucially, sessions aim outward toward real family, work, and community life, cultivating growing independence rather than permanent reliance on the clinic. Viewed accurately, psychotherapy serves as a humane bridge back into full, steady living.',
        citationIds: ['REF-P-024', 'REF-P-021'],
      },
    ],
    refIds: ['REF-P-021', 'REF-P-024', 'REF-P-006', 'REF-I-001'],
  },
};
