/**
 * Phase 10 — Two new structured tracks inside «مكتبة كبار العلماء»:
 * 1. «نصوص تراثية مختارة» (Selected Heritage Texts) with strict verification tags.
 *    HONESTY RULE: Zero fabricated verbatim classical quotes or invented print page numbers.
 *    Only genuinely verified short scriptural anchors carry `verified_primary_source`;
 *    heritage paraphrases carry `analytical_paraphrase` with explicit note that verbatim
 *    edition inspection remains pending human verification (`needs_verification`).
 * 2. «من أين أبدأ القراءة؟» (Guided Progressive Reading Path — 8 books inside the library).
 */

export type HeritageTextKind =
  | 'verified_primary_source'
  | 'analytical_paraphrase'
  | 'needs_verification';

export interface SelectedHeritageText {
  id: string;
  scholarId: string;
  workId: string;
  refId: string;
  titleAr: string;
  titleEn: string;
  kind: HeritageTextKind;
  /** Only populated when `kind === 'verified_primary_source'` and genuinely verified. */
  verbatimTextAr?: string;
  verbatimTextEn?: string;
  /** Original encyclopedic explanation or paraphrase — NEVER presented as verbatim quote. */
  explanationAr: string;
  explanationEn: string;
  sourceVerificationAr: string;
  sourceVerificationEn: string;
  editionNoteAr: string;
  editionNoteEn: string;
}

export interface GuidedReadingStep {
  stepNum: number;
  stageLabelAr: string;
  stageLabelEn: string;
  scholarId: string;
  workId: string;
  whyReadAr: string;
  whyReadEn: string;
  whatYouGainAr: string;
  whatYouGainEn: string;
  prerequisiteAr: string;
  prerequisiteEn: string;
  nextStepAr: string;
  nextStepEn: string;
  nextWorkId?: string;
}

export const HERITAGE_SELECTED_TEXTS: SelectedHeritageText[] = [
  {
    id: 'HTX-001',
    scholarId: 'SCH-001',
    workId: 'WRK-001',
    refId: 'REF-S-001',
    titleAr: 'ميزان القصد في العمل الإنساني (حديث النية)',
    titleEn: 'The Measure of Intention in Human Conduct',
    kind: 'verified_primary_source',
    verbatimTextAr: '«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»',
    verbatimTextEn: '"Actions are judged by intentions, and every person receives what they intended."',
    explanationAr:
      'يضع هذا الأصل النبوي الثابت نقطة البداية لكل فهم نفسي وأخلاقي متزن: فالقيمة الحقيقية للفعل لا تنحصر في شكله الظاهر أو مدح الناس له، بل في الباعث الواعي المستقر في القلب. ولا يعني ذلك التفتيش القهري الموسوس في النيات، بل مراجعة هادئة صادقة تفرّق بين خدمة الحق وبين استجداء الثناء.',
    explanationEn:
      'This foundational Prophetic principle sets the starting line for balanced psychology and ethics: outward performance alone does not define an act; its conscious inner motive does. That calls for calm honesty rather than anxious scrupulosity.',
    sourceVerificationAr: 'نص نبوي صحيح موثّق ومتفق عليه (صحيح البخاري، كتاب بدء الوحي، رقم ١؛ صحيح مسلم، رقم ١٩٠٧).',
    sourceVerificationEn: 'Authenticated Prophetic tradition (Sahih al-Bukhari, Book of Revelation, #1; Sahih Muslim #1907).',
    editionNoteAr: 'قد يختلف ترقيم الحديث اختلافًا طفيفًا بين طبعات الصحيحين، والمتن متفق عليه في مفتتح صحيح البخاري.',
    editionNoteEn: 'Minor numbering differences exist across print editions; text stands famously at the opening of Sahih al-Bukhari.',
  },
  {
    id: 'HTX-002',
    scholarId: 'SCH-001',
    workId: 'WRK-001',
    refId: 'REF-S-001',
    titleAr: 'شرعية طلب الدواء وعدم تعارضه مع الإيمان',
    titleEn: 'The Legitimacy of Seeking Cure & Treatment',
    kind: 'verified_primary_source',
    verbatimTextAr: '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً»',
    verbatimTextEn: '"God has not sent down a disease except that He has sent down its cure."',
    explanationAr:
      'يكسر هذا التوجيه النبوي كل وهم يرى في طلب العلاج النفسي أو العضوي ضعفًا في التوكل. فالإيمان بالله لا يلغي الأخذ بالأسباب الطبية، بل يشجع على البحث العلمي والرعاية الرحيمة، ويمنح المريض أملًا واقعيًا في التخفيف والشفاء.',
    explanationEn:
      'This Prophetic teaching dispels the myth that seeking medical or psychological care reflects weak faith. Trust in God embraces careful scientific inquiry, compassionate treatment, and realistic hope.',
    sourceVerificationAr: 'نص نبوي صحيح (صحيح البخاري، كتاب الطب، رقم ٥٦٧٨).',
    sourceVerificationEn: 'Authenticated Prophetic tradition (Sahih al-Bukhari, Book of Medicine, #5678).',
    editionNoteAr: 'يُطابَق الترقيم مع طبعة واحدة معتمدة عند الإصدار المطبوع.',
    editionNoteEn: 'Exact edition page lock pending prior to print export.',
  },
  {
    id: 'HTX-003',
    scholarId: 'SCH-007',
    workId: 'WRK-007',
    refId: 'REF-T-002',
    titleAr: 'مبدأ تكامل العناية بالبدن والنفس (إعادة صياغة تحليلية)',
    titleEn: 'Balancing Care of Body & Soul (Analytical Paraphrase)',
    kind: 'analytical_paraphrase',
    explanationAr:
      'يوضّح أبو زيد البلخي في مفتتح قسم النفس من «مصالح الأبدان والأنفس» أن الإنسان مركّب من جسد ونفس متلازمين لا يفترق أثر أحدهما عن الآخر؛ فإذا أُرهق البدن ضاقت النفس، وإذا اشتدت هموم النفس وانفعالاتها كالحزن والفزع والغضب انعكس ذلك على صحة الجسد وقواه. وهذا شرح تحليلي أصلي لفكرة المؤلف، وليس اقتباسًا حرفيًا.',
    explanationEn:
      'Abu Zayd al-Balkhi argues at the outset of his section on the soul that body and mind continually affect each other: physical exhaustion narrows mood, while prolonged grief, panic, or anger weigh directly on bodily health. This is an original analytical paraphrase, not a verbatim quote.',
    sourceVerificationAr: 'إعادة صياغة تحليلية أصلية من دراسة الكتاب — لا يُعرض كنص حرفي.',
    sourceVerificationEn: 'Original analytical paraphrase from Zahed’s book study — not presented as verbatim wording.',
    editionNoteAr: 'أصل المخطوط ملكية عامة، بينما التحقيقات الحديثة (بدري وعشوي ٢٠٠٤ / المصري ٢٠٠٥) محمية بحقوق التحقيق والطباعة؛ مطابقة النص الحرفي قيد التحقق البشري.',
    editionNoteEn: 'Manuscript is public domain; modern critical editions carry editorial copyright. Verbatim excerpt inspection remains pending.',
  },
  {
    id: 'HTX-004',
    scholarId: 'SCH-014',
    workId: 'WRK-014',
    refId: 'REF-T-007',
    titleAr: 'كسر دائرة الوسوسة باليسر والقطع الحازم (إعادة صياغة تحليلية)',
    titleEn: 'Breaking Scrupulosity Through Ease (Analytical Paraphrase)',
    kind: 'analytical_paraphrase',
    explanationAr:
      'يقرّر ابن القيم في «إغاثة اللهفان» أن أخطر ما يُبقي الموسوس حبيس القلق هو محاولته إرضاء الشك بتكرار الوضوء أو التكبير طلبًا ليقين شعوري مستحيل لم يكلّفه الله به. وطريق الخلاص عنده هو قطع الاسترسال مع الفكرة المتكررة، والرضا بالظاهر المشروع والرفق النبوي. هذا شرح موسوعي لمعناه العام لا نقلًا حرفيًا لسطور الطبعة.',
    explanationEn:
      'Ibn al-Qayyim explains in Ighathat al-Lahfan that repeating rituals endlessly to silence doubt only strengthens the anxiety loop, whereas firm refusal to negotiate with intrusive demands alongside prophetic ease breaks the trap. Original paraphrase rather than verbatim text.',
    sourceVerificationAr: 'شرح موسوعي أصلي لمعنى المبحث — النص الحرفي الموثق بالصفحة بانتظار المراجعة الورقية.',
    sourceVerificationEn: 'Original analytical summary — print-locked verbatim quotation pending manual inspection.',
    editionNoteAr: 'الطبعة المرجعية: دار عالم الفوائد (مكة المكرمة)؛ لم تُثبَّت أرقام الصفحات بعد.',
    editionNoteEn: 'Reference edition: Dar Alam al-Fawaid (Makkah); print pagination pending.',
  },
  {
    id: 'HTX-005',
    scholarId: 'SCH-014',
    workId: 'WRK-015',
    refId: 'REF-T-008',
    titleAr: 'اتزان المحبة والخوف والرجاء في مسيرة القلب (إعادة صياغة تحليلية)',
    titleEn: 'Balance of Love, Awe & Hope (Analytical Paraphrase)',
    kind: 'analytical_paraphrase',
    explanationAr:
      'يعبّر ابن القيم في «مدارج السالكين» بتشبيه بليغ عن صحة المسير الداخلي: قلب تتقدمه المحبة ويحمله جناحا الخوف والرجاء بتوازن؛ فإن ضمر الرجاء سقط الإنسان في اليأس والانقباض، وإن زال الضابط تحوّل الأمل إلى تهاون وغرور. هذه إعادة صياغة لمعنى الفكرة الشهيرة دون اختلاق لفظ حرفي أو رقم صفحة.',
    explanationEn:
      'Ibn al-Qayyim compares the healthy heart to a bird led by love and carried on twin wings of hope and reverent awe—without hope comes despair, and without awe comes recklessness. Paraphrased faithfully without fabricating wording or page numbers.',
    sourceVerificationAr: 'إعادة صياغة تحليلية لمعنى مشهور — بانتظار توثيق الجزء والصفحة ورقيًا.',
    sourceVerificationEn: 'Analytical paraphrase of a well-known motif — volume and page lock pending.',
    editionNoteAr: 'يحتاج إلى مطابقة بشرية مع الطبعة المعتمدة قبل إدراج نص حرفي.',
    editionNoteEn: 'Requires human inspection against a locked edition prior to verbatim excerpting.',
  },
  {
    id: 'HTX-006',
    scholarId: 'SCH-016',
    workId: 'WRK-017',
    refId: 'REF-T-014',
    titleAr: 'أثر القسوة في كسر المروءة وإشاعة الكذب (إعادة صياغة تحليلية)',
    titleEn: 'How Harsh Discipline Erodes Courage & Honesty (Analytical Paraphrase)',
    kind: 'analytical_paraphrase',
    explanationAr:
      'يحذّر ابن خلدون في «المقدمة» من أن الإفراط في الشدة والقهر مع الصغار والمتعلمين لا ينتج أدبًا حقيقيًا، بل يذبل نشاط نفوسهم، ويعلمهم المكر والكذب خوفًا من العقاب، ويضعف شجاعتهم وحبهم للتعلم. ويعرض هذا الموضع تلخيصًا تحليليًا دقيقًا لمضمون الفصل دون تقديمه كاقتباس حرفي.',
    explanationEn:
      'Ibn Khaldun warns in the Muqaddimah that severe harshness toward children and students backfires: it flattens vitality, trains them in deceit to dodge punishment, and drains honesty and courage. Presented as a faithful analytical paraphrase.',
    sourceVerificationAr: 'إعادة صياغة تحليلية لفصل تربوي مشهور من المقدمة — النص الحرفي بانتظار المطابقة الورقية.',
    sourceVerificationEn: 'Analytical paraphrase of a famous pedagogical chapter — verbatim lock pending.',
    editionNoteAr: 'الطبعة المرجعية: بيت الفنون والعلوم والآداب (الدار البيضاء، ٢٠٠٥ م)؛ التحقق الورقي لم يبدأ بعد.',
    editionNoteEn: 'Reference edition: Casablanca 2005 critical edition; manual print check pending.',
  },
  {
    id: 'HTX-007',
    scholarId: 'SCH-017',
    workId: 'WRK-019',
    refId: 'REF-T-016',
    titleAr: 'الدفاع عن الاعتدال وراحة الجسد (قيد التحقق التوثيقي)',
    titleEn: 'Moderation & Rest Against Harsh Asceticism (Needs Verification)',
    kind: 'needs_verification',
    explanationAr:
      'ينتقد ابن الجوزي في مواضع متفرقة من «صيد الخاطر» الإفراط في حرمان الجسد من الراحة والنوم والغذاء الطيب، مبيّنًا أن ذلك يفسد العقل والمزاج. ولأن بيانات الطبعة المحققة المعتمدة للمشروع وأرقام الصفحات لم تُحسم بعد، يُصنَّف هذا البند بوضوح ضمن المواد التي تنتظر تحققًا بشريًا قبل نشر أي نص حرفي.',
    explanationEn:
      'In several reflections within Sayd al-Khatir, Ibn al-Jawzi critiques excessive deprivation of rest, sleep, and food as harmful to lucidity and mood. Because the locked edition and exact pagination are not yet finalized, this item remains transparently flagged as needing human verification.',
    sourceVerificationAr: 'تحتاج إلى تحقق — لم يُثبَت نص حرفي أو رقم صفحة بعد.',
    sourceVerificationEn: 'Needs verification — no verbatim quotation or page citation locked yet.',
    editionNoteAr: 'بانتظار حسم طبعة واحدة لـ«صيد الخاطر» ومطابقتها ورقيًا.',
    editionNoteEn: 'Pending single-edition lock and manual copy verification.',
  },
  {
    id: 'HTX-008',
    scholarId: 'SCH-018',
    workId: 'WRK-021',
    refId: 'REF-T-018',
    titleAr: 'التمييز بين أمراض الشبهات وأمراض الشهوات (قيد التحقق التوثيقي)',
    titleEn: 'Distinguishing Confusion From Compulsive Craving (Needs Verification)',
    kind: 'needs_verification',
    explanationAr:
      'تقسّم رسالة «أمراض القلوب وشفاؤها» اعتلال القلب الأخلاقي بين اضطراب في التصور والفهم يحتاج إلى علم وحوار، واضطراب في الميل والإرادة يحتاج إلى مجاهدة وتدرج وبيئة آمنة. يُحفظ هذا البند كشرح قيد التحقق حتى تُطابَق الفقرة الأصلية حرفيًا مع المجلد العاشر من مجموع الفتاوى.',
    explanationEn:
      'Amrad al-Qulub divides moral ailment between misguided perception needing calm clarification and unruly desire needing structure and patience. Kept transparently under verification pending exact verbatim check against volume 10 of Majmu al-Fatawa.',
    sourceVerificationAr: 'تحتاج إلى تحقق — شرح موضوعي فقط دون اقتباس حرفي.',
    sourceVerificationEn: 'Needs verification — thematic summary only, no verbatim quote.',
    editionNoteAr: 'الطبعة المرجعية: مجموع الفتاوى (المجلد العاشر — مجمع الملك فهد)؛ المطابقة الورقية لم تبدأ بعد.',
    editionNoteEn: 'Reference edition: Majmu al-Fatawa Vol. 10; manual copy inspection pending.',
  },
];

export const GUIDED_READING_PATH: GuidedReadingStep[] = [
  {
    stepNum: 1,
    stageLabelAr: 'الخطوة الأولى · ضبط اللغة والمفاهيم',
    stageLabelEn: 'Step 1 · Anchoring Vocabulary',
    scholarId: 'SCH-011',
    workId: 'WRK-011',
    whyReadAr: 'قبل أن نتحدث عن النفس والقلب والعقل، نحتاج إلى فهم معانيها الأصلية الدقيقة حتى لا نخلط بين المصطلحات أو نسقط عليها معاني عابرة.',
    whyReadEn: 'Before analyzing self, heart, and intellect, grounding their root meanings prevents careless drift and hasty equivalences.',
    whatYouGainAr: 'قدرة واضحة على التفريق بين النفس والروح والقلب والعقل والفطرة والفلاح، وقراءة أهدأ للنصوص التراثية والقرآنية.',
    whatYouGainEn: 'Clear distinctions across core Arabic terms of selfhood and flourishing, enabling calmer reading of classical texts.',
    prerequisiteAr: 'لا يتطلب معرفة مسبقة متخصصة؛ يكفي حب التثبت في المعاني.',
    prerequisiteEn: 'No specialized prerequisite required—only curiosity for exact meaning.',
    nextStepAr: 'الانتقال إلى الأساس النبوي في النية والانفعالات داخل «صحيح البخاري».',
    nextStepEn: 'Move to the Prophetic foundation of intention and emotion in Sahih al-Bukhari.',
    nextWorkId: 'WRK-001',
  },
  {
    stepNum: 2,
    stageLabelAr: 'الخطوة الثانية · المرجعية النبوية الحية',
    stageLabelEn: 'Step 2 · Prophetic Grounding',
    scholarId: 'SCH-001',
    workId: 'WRK-001',
    whyReadAr: 'لأن دراسة الإنسان في الإسلام تبدأ من واقع الرحمة والتوازن النبوي، لا من مثالية خيالية تنكر المشاعر أو تقمع الحاجات الطبيعية.',
    whyReadEn: 'Islamic understanding of human life starts from lived prophetic mercy and realism rather than harsh idealism.',
    whatYouGainAr: 'رؤية راسخة للنية والفطرة وضبط الغضب والتداوي والتوازن بين حقوق الله وحقوق الجسد والأسرة.',
    whatYouGainEn: 'Grounded perspective on intention, fitrah, anger regulation, healing, and balanced duties.',
    prerequisiteAr: 'يُستحسن الاطلاع أولًا على مدخل المفردات لضبط ألفاظ القلب والنفس.',
    prerequisiteEn: 'Helpful after Step 1 for crisp understanding of core terminology.',
    nextStepAr: 'قراءة أقدم رسالة تراثية تفصل بوضوح بين آلام الجسد وعوارض النفس.',
    nextStepEn: 'Proceed to an early classical treatise separating bodily and emotional distress.',
    nextWorkId: 'WRK-007',
  },
  {
    stepNum: 3,
    stageLabelAr: 'الخطوة الثالثة · وعي الجسد والنفس',
    stageLabelEn: 'Step 3 · Body & Emotion Together',
    scholarId: 'SCH-007',
    workId: 'WRK-007',
    whyReadAr: 'يكشف أبو زيد البلخي منذ القرن الرابع الهجري كيف يترابط الجسد والانفعال، ويعلّمك أن القلق والحزن والغضب أعراض مفهومة لها سبل رعاية.',
    whyReadEn: 'Al-Balkhi shows centuries early how body and feeling interact—normalizing care for grief, anger, and worry.',
    whatYouGainAr: 'نظرة هادئة تخفف الوصم والذعر تجاه الآلام النفسية وتفرّق بين العرض العابر والحالة التي تحتاج دعمًا.',
    whatYouGainEn: 'A calmer lens that reduces shame around distress and recognizes when structured support helps.',
    prerequisiteAr: 'قراءة الخطوتين السابقتين تمنحك أرضية مصطلحية ونبوية متزنة.',
    prerequisiteEn: 'Benefits naturally from the previous lexical and Prophetic steps.',
    nextStepAr: 'الانتقال إلى فحص الدوافع الخفية برفق مع الحارث المحاسبي.',
    nextStepEn: 'Move to gentle inner reflection on hidden motives with al-Muhasibi.',
    nextWorkId: 'WRK-005',
  },
  {
    stepNum: 4,
    stageLabelAr: 'الخطوة الرابعة · صدق المحاسبة دون قسوة',
    stageLabelEn: 'Step 4 · Honest Introspection',
    scholarId: 'SCH-005',
    workId: 'WRK-005',
    whyReadAr: 'يدرّبك المحاسبي على ملاحظة خداع الذات وحب المدح داخل الأعمال الطيبة، في لغة منظمة هادئة تفحص النية قبل الفعل.',
    whyReadEn: 'Al-Muhasibi teaches calm awareness of rationalization and approval-seeking inside daily conduct.',
    whatYouGainAr: 'بصيرة أعمق بدوافعك الخفية، وقدرة على المحاسبة البنّاءة دون الوقوع في الوسواس أو جلد الذات.',
    whatYouGainEn: 'Sharper awareness of inner motives without slipping into toxic guilt or scrupulosity.',
    prerequisiteAr: 'وعي أساسي بالفرق بين الضمير الصحي والوسوسة القهرية.',
    prerequisiteEn: 'Best read remembering the boundary between healthy reflection and scrupulosity.',
    nextStepAr: 'متابعة رحلة شفاء القلب وكسر الوسواس في «إغاثة اللهفان».',
    nextStepEn: 'Continue into relief from doubt loops and formalism in Ighathat al-Lahfan.',
    nextWorkId: 'WRK-014',
  },
  {
    stepNum: 5,
    stageLabelAr: 'الخطوة الخامسة · كسر الوسواس والحيل الشكلية',
    stageLabelEn: 'Step 5 · Freedom From Scrupulosity',
    scholarId: 'SCH-014',
    workId: 'WRK-014',
    whyReadAr: 'لأنه يخاطب القلق الديني والتشدد النفسي بلهجة طبيب رحيم، ويفكك الحيل التي تفرّغ الأخلاق من مضمونها الحقيقي.',
    whyReadEn: 'It meets religious anxiety and self-deception with rare compassion, restoring substance over empty form.',
    whatYouGainAr: 'أدوات فهم واقعية للتخلص من إعادة الطقوس القلقة، وميزان صادق لكشف التبرير وتزيين الأخطاء.',
    whatYouGainEn: 'Clear insight into breaking doubt loops and unmasking self-excusing rationalizations.',
    prerequisiteAr: 'قراءة «الرعاية» تساعد في تمييز الصدق عن القلق الزائد.',
    prerequisiteEn: 'Reading al-Riaya first highlights the difference between sincerity and anxiety.',
    nextStepAr: 'توسيع العدسة من الفرد إلى البيئة والتربية والمجتمع مع ابن خلدون.',
    nextStepEn: 'Widen the lens from inner life to family, pedagogy, and society with Ibn Khaldun.',
    nextWorkId: 'WRK-017',
  },
  {
    stepNum: 6,
    stageLabelAr: 'الخطوة السادسة · الإنسان داخل بيئته ومجتمعه',
    stageLabelEn: 'Step 6 · Environment & Society',
    scholarId: 'SCH-016',
    workId: 'WRK-017',
    whyReadAr: 'يذكّرك ابن خلدون بأن الإنسان لا يُفهم معزولًا عن بيئته وعوائده ومعلمه ومصدر رزقه، وبأن القسوة التربوية تفسد الصدق والشجاعة.',
    whyReadEn: 'Ibn Khaldun anchors character inside surroundings, livelihood, and habit—exposing how harshness breaks honesty.',
    whatYouGainAr: 'رؤية واقعية ناضجة في التربية والإصلاح والتمحيص النقدي للأخبار والظواهر الاجتماعية.',
    whatYouGainEn: 'Mature realism for parenting, education, and critical scrutiny of social claims.',
    prerequisiteAr: 'لا يتطلب تخصصًا؛ قراءته ممتعة بعد فهم الفرد من الداخل.',
    prerequisiteEn: 'Accessible to general readers, especially after inner-focused works.',
    nextStepAr: 'فتح حوار رصين مع رواد علم النفس الحديث بدءًا من ويليام جيمس.',
    nextStepEn: 'Open a calm dialogue with modern psychology beginning with William James.',
    nextWorkId: 'WRK-024',
  },
  {
    stepNum: 7,
    stageLabelAr: 'الخطوة السابعة · الوعي والعادة في العلم الحديث',
    stageLabelEn: 'Step 7 · Habit & Will in Modern Study',
    scholarId: 'SCH-020',
    workId: 'WRK-024',
    whyReadAr: 'يمثّل جيمس جسرًا لطيفًا وإنسانيًا إلى المدرسة الحديثة، ويشرح بوضوح كيف تعمل العادات والانتباه في تشكيل اليوميات والإرادة.',
    whyReadEn: 'James offers a humane bridge to modern psychology, illuminating stream of thought, attention, and daily habit.',
    whatYouGainAr: 'قواعد عملية متزنة لبناء عادات نافعة وتعديل المسارات المتعبة دون شعارات مفرغة.',
    whatYouGainEn: 'Practical, tested rules for reshaping daily habits and guarding focused attention.',
    prerequisiteAr: 'التمييز بين الملاحظات النفسية النافعة وبين الإطار الفلسفي الذرائعي.',
    prerequisiteEn: 'Keep empirical insight distinct from James’s broader pragmatic philosophy.',
    nextStepAr: 'ختام المسار بأداة تطبيقية حديثة لفحص الأفكار المرهقة مع آرون بيك.',
    nextStepEn: 'Close the journey with practical cognitive clarity in Aaron Beck’s work.',
    nextWorkId: 'WRK-030',
  },
  {
    stepNum: 8,
    stageLabelAr: 'الخطوة الثامنة · أدوات عملية لفحص الأفكار',
    stageLabelEn: 'Step 8 · Practical Cognitive Tools',
    scholarId: 'SCH-031',
    workId: 'WRK-030',
    whyReadAr: 'يربط بيك بين الأفكار التلقائية القاسية وبين الحزن والقلق، ويعلمك فحص الاستنتاجات المبالغ فيها بإنصاف وهدوء وواقعية.',
    whyReadEn: 'Beck connects harsh automatic thoughts to distress and demonstrates fair, evidence-based reflection.',
    whatYouGainAr: 'قدرة عملية على رصد التعميم والتهويل، مع فهم واضح لحدود التفكير وحده وأهمية الرعاية المتخصصة عند الحاجة.',
    whatYouGainEn: 'Skill in noticing overgeneralization and catastrophizing alongside respect for professional care.',
    prerequisiteAr: 'استيعاب التكامل بين المعرفة العلمية والقيم الإيمانية دون خلط بين الأدوار.',
    prerequisiteEn: 'Hold therapeutic tools cleanly alongside faith without confusing professional roles.',
    nextStepAr: 'الانتقال من المكتبة إلى كتاب «تكوين الشخصية» في المجلد الثالث لتطبيق كل ما سبق على بناء الذات.',
    nextStepEn: 'Move into Volume III’s Formation of Personality to synthesize these foundations.',
  },
];
