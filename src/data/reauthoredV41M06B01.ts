import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M06.B01 (5 entries)
 * Foundations of Care, Ruqyah, Legitimate Care vs Superstition, Ethics, Separation Matrix, Patient Rights.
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

export const REAUTHORED_V41_M06_B01: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M06.B01.C01.S01.A05': {
    articleId: 'M06.B01.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يؤصل للرقية الشرعية الصحيحة بوصفها ذكرًا ودعاءً مطمئنًا لا بديلًا عن التشخيص الطبي أو النفسي.',
      importanceEn: 'Grounds authentic ruqyah as comforting prayer and remembrance, never as a substitute for clinical diagnosis or care.',
      scopeAr: 'الشروط الشرعية الثابتة، الفصل بين التداوي الطبي والسكينة الروحية، البحث العلمي في التكيف الديني، وحماية المريض من الاستغلال.',
      scopeEn: 'Authentic scriptural conditions, separation from medicine, empirical religious coping research, and safeguarding against exploitation.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل حساس يجمع الأمانة الشرعية والانضباط الطبي لحماية المرضى.',
      sizeRationaleEn: 'Sensitive care subtopic uniting scriptural accuracy and clinical safety.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'concept_and_boundary',
        headingAr: 'المفهوم المنضبط للرقية الشرعية وحدود دورها',
        headingEn: 'Defining Authentic Ruqyah and Its Proper Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'تُقصد بالرقية الشرعية في معناها الأصيل التضرع إلى الله بآيات القرآن الكريم والأذكار والأدعية المأثورة الصحيحة طلبًا للشفاء والسكينة والحفظ. ويأتي التأصيل الصحيح لهذا الباب لحماية المريض من خطأين شائعين في الواقع: خطأ إنكار أثر الدعاء والطمأنينة الروحية في تخفيف الكرب وتعزيز الصبر، وخطأ المبالغة التي تعطل الأسباب الطبية والنفسية المشروعة أو تحصر كل اضطراب وجداني وعقلي وجسدي في تفسيرات غيبية غير مثبتة. ولهذا يظل الموقف التحريري للزاهد واضحًا: الرقية عبادة وطلب عافية روحي مشروع، وليست أداة للتشخيص الطبي ولا بديلًا عن العلاج السريري المرخص.',
        bodyEn:
          'Authentic ruqyah refers strictly to supplicating God through Quranic recitation and verified Prophetic prayers seeking healing, calm, and protection. Accurate framing shields patients from two widespread distortions: dismissing the real comfort that prayer and spiritual steadiness provide during hardship, or overstretching devotional practice to halt legitimate medical and psychiatric care while forcing every bodily or emotional illness into unverified metaphysical claims. Zahed maintains an unambiguous boundary: ruqyah is a rightful act of worship and spiritual comfort, never a diagnostic instrument or substitute for licensed clinical treatment.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'scriptural_conditions',
        headingAr: 'الضوابط الشرعية المستقرة في القرآن والسنة الصحيحة',
        headingEn: 'Established Conditions in Quran and Authentic Sunnah',
        epistemicTag: 'S',
        bodyAr:
          'تؤكد السنة النبوية الصحيحة جواز الرقية ما لم تشتمل على شرك أو ألفاظ مبهمة أو مخالفات شرعية، كما في الإقرار النبوي الصريح لقراءة الفاتحة والأدعية المأثورة، مع التشديد المتوازي على طلب التداوي الطبي بقوله صلى الله عليه وسلم إن الله لم ينزل داء إلا أنزل له شفاء. ويضع العلماء لذلك ثلاثة شروط متفق عليها عمومًا: أن تكون بكلام الله أو أسمائه وصفاته والأدعية المشروعة، وأن تكون بلسان عربي أو معنى مفهوم لا طلاسم فيه، وأن يُعتقد أن الشفاء بيد الله وحده لا بتأثير ذاتي للراقي. كما يُنصح المسلم برقية نفسه وأهله ما استطاع، لتبقى العبادة قريبة من التوكل الصادق بعيدة عن الاحتكار المادي.',
        bodyEn:
          'Authentic Prophetic guidance permits ruqyah provided it remains free of polytheism, obscure incantations, or forbidden practices—endorsing recitation of the Quran and sound supplications while simultaneously validating medical treatment with the principle that God has placed remedies for illness. Classical scholars summarize three broad safeguards: relying solely on revelation, God’s names, or lawful prayer; using clear, intelligible language without mysterious codes; and firmly remembering that healing comes from God alone rather than any personal power of the reciter. Encouraging individuals to recite for themselves and close family preserves sincerity and reduces vulnerability to commercial exploitation.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'classical_medical_awareness',
        headingAr: 'وعي التراث الإسلامي بالتكامل بين الأسباب الروحية والبدنية',
        headingEn: 'Classical Heritage on Pairing Spiritual and Medical Causes',
        epistemicTag: 'T',
        bodyAr:
          'لم يروّج أئمة الفقه والطب النفسي المبكر في الحضارة الإسلامية للفصل العدائي بين العبادة والعلاج، بل أقر ابن قيم الجوزية وغيره من المحققين بأن للأدوية الطبيعية والنظام الغذائي وتهدئة النفس أثرًا حقيقيًا مقررًا في السنن الكونية جنبًا إلى جنب مع الدعاء والذكر. كما شدد المنهج العلمي عند الأطباء والعلماء المسلمين على التثبت من الأعراض الجسدية والنفسية قبل إطلاق التفسيرات الغيبية، محذرين من استغلال خوف المرضى أو قلة خبرتهم في الترويج لادعاءات لا برهان عليها. ويعيد هذا التوازن الاعتبار للفهم الإسلامي الأصيل للأسباب المادية والمعنوية معًا.',
        bodyEn:
          'Major jurists and early Muslim physicians rejected any hostile divide between devotion and medicine. Scholars such as Ibn al-Qayyim affirmed that physical remedies, restful routines, and psychological care operate as real God-ordained causes alongside prayer and spiritual reflection. Rigorous scholarly voices likewise stressed checking somatic and mental symptoms thoroughly before invoking unseen explanations, warning against preying on frightened patients with unsubstantiated claims. Recovering this heritage restores the authentic integration of material and spiritual causes.',
        citationIds: ['REF-T-007', 'REF-I-001'],
      },
      {
        key: 'empirical_religious_coping',
        headingAr: 'الدليل البحثي حول التكيف الديني الإيجابي والسلبي',
        headingEn: 'Empirical Research on Positive and Negative Religious Coping',
        epistemicTag: 'P',
        bodyAr:
          'تكشف الدراسات المحكمة في مجال الصحة النفسية والدين عن تمييز جوهري بين «التكيف الديني الإيجابي» و«التكيف الديني السلبي». فالأول يقوم على السكينة والطمأنينة بالصلة مع الله، والرجاء المتزن، والشعور بالمعنى والدعم الاجتماعي، وهو يرتبط في المتوسط بتخفيف حدة الضائقة النفسية وتحسين جودة الحياة مع متابعة العلاج. أما التكيف السلبي الذي يقوم على التهديد الدائم وتفسير المرض بوصفه عقابًا حتميًا أو علامة على فساد الإيمان أو العزلة عن الرعاية الطبية، فيرتبط بارتفاع القلق والاكتئاب وتدهور المآلات الصحية. ولا تدعي هذه البحوث قياس الغيب، بل ترصد الأثر النفسي الفعلي لكيفية فهم الإنسان لممارسته الروحية.',
        bodyEn:
          'Peer-reviewed studies in religion and health distinguish carefully between positive and negative religious coping. Positive coping—grounded in felt closeness to God, steady hope, meaning, and supportive community—tends to correlate with lower subjective distress and stronger life quality when paired with proper care. By contrast, negative coping—interpreting illness purely as divine punishment, questioning one’s worth as a believer, or avoiding medical help—associates with higher anxiety, depression, and worse outcomes. Such studies never claim to measure the unseen; they document how human interpretations of spiritual practice affect psychological well-being.',
        citationIds: ['REF-P-059', 'REF-P-028'],
      },
      {
        key: 'clinical_red_flags_safety',
        headingAr: 'المؤشرات التحذيرية ورفض تعطيل الدواء أو استغلال المريض',
        headingEn: 'Red Flags, Medication Safety, and Patient Protection',
        epistemicTag: 'I',
        bodyAr:
          'تقتضي الأمانة العلمية والأخلاقية وضع خط أحمر صارم ضد أي ممارسة تطلب من المريض التوقف عن دوائه النفسي أو العضوي، أو تخضع المريض للضرب أو الخنق أو العنف البدني، أو تشترط مبالغ مالية باهظة مقابل جلسات متكررة، أو تعتدي على خصوصية النساء والضعفاء. ومن المؤشرات التي تستوجب التوجه الفوري إلى طبيب أو اختصاصي طوارئ: النوبات العصبية، وفقدان الوعي، والهلوسات أو الضلالات الحادة، والتفكير في إيذاء النفس أو الآخرين، والهزال الجسدي السريع. وهكذا تصان كرامة الإنسان وصحته، وتبقى الرقية في موضعها الشريف عبادة مطمئنة مساندة لا ذريعة لضرر.',
        bodyEn:
          'Ethical integrity draws a hard red line against any practice that urges stopping prescribed medical or psychiatric medication, employs striking, choking, or physical coercion, demands heavy fees for open-ended sessions, or compromises the privacy and safety of vulnerable individuals. Warning signs—seizures, loss of consciousness, acute hallucinations or delusions, thoughts of self-harm or harming others, or rapid physical decline—require urgent medical or psychiatric evaluation. Clear safeguards preserve both dignity and health, keeping authentic ruqyah safely honored as peaceful supportive worship rather than a pretext for harm.',
        citationIds: ['REF-P-028', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-007', 'REF-P-059', 'REF-P-028'],
  },

  'M06.B01.C01.S01.A06': {
    articleId: 'M06.B01.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفصل بوضوح حاسم بين الرعاية الصحية والعلاج النفسي المشروع وبين الدجل والشعوذة واستغلال الألم.',
      importanceEn: 'Draws a decisive boundary between legitimate clinical care and superstition or exploitation of suffering.',
      scopeAr: 'المعايير الشرعية، العلامات العملية للشعوذة والدجل، المخاطر السريرية والقانونية لتأخير العلاج، وحقوق الأسرة والمريض.',
      scopeEn: 'Scriptural clarity, practical indicators of fraud, clinical risks of delayed care, and family safeguards.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لحماية الجمهور من الاستغلال المالي والنفسي والبدني.',
      sizeRationaleEn: 'High-sensitivity protective subtopic guarding readers from exploitation.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'cost_of_confusion',
        headingAr: 'خطورة الخلط بين الرعاية المشروعة وأدعياء الكشف والشفاء',
        headingEn: 'The Real Cost of Confusing Care with Unfounded Claims',
        epistemicTag: 'I',
        bodyAr:
          'يتفاقم الضرر النفسي والجسدي حين يتأخر المريض وأسرته في طلب الرعاية الصحيحة بسبب الانخداع بشعارات دينية زائفة أو ادعاءات علاجية غير مرخصة. فالألم والخوف يضعفان القدرة على التمييز، مما يجعل الأسرة المرهقة فريسة سهلة لأشخاص يقدمون تشخيصات سريعة ووعودًا قاطعة بالشفاء الفوري. ويوضح هذا المدخل المعايير العملية التي تفصل بين الطب النفسي والعضوي والعلاج المرخص والرقية المشروعة من جهة، وبين الدجل والشعوذة والاستغلال التجاري من جهة أخرى، حفاظًا على سلامة الأبدان والعقول وكرامة الإنسان.',
        bodyEn:
          'Emotional and physical suffering escalates dramatically when patients and families delay real care after trusting pseudo-religious claims or unlicensed healers. Distress and fear cloud critical judgment, leaving exhausted households easy targets for quick diagnoses and sweeping guarantees of instant cure. Establishing clear, plain-language criteria separating licensed medicine, psychotherapy, and sound devotional support from fraud and superstition protects bodily health, mental stability, and basic human dignity.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'sharia_rejection_of_superstition',
        headingAr: 'الموقف الصريح للقرآن والسنة الصحيحة من السحر والكهانة',
        headingEn: 'Clear Scriptural Rejection of Sorcery and Fortune-Telling',
        epistemicTag: 'S',
        bodyAr:
          'يغلق الوحي الباب بوضوح تام أمام ادعاء معرفة الغيب أو استثمار الخوف والكهانة والتنجيم، كما تنهى السنة النبوية الصحيحة عن إتيان العرافين وتصديقهم وتأمر بالاعتماد على الأسباب الصحيحة والوسائل المشروعة وحدها. ويوضح العلماء أن إلصاق آية قرآنية أو سبحة أو لباس تقليدي بطقس غامض لا يحوّل الشعوذة إلى علاج ديني، بل يضاعف خطورتها عبر تلبيس الباطل بالحق. كما يؤكد المنهج الفقهي والأخلاقي حفظ الأنفس والأموال والعقول بوصفها مقاصد كلية لا يجوز تعريضها لممارسات عبثية أو مضرة.',
        bodyEn:
          'Revelation unequivocally rejects claims of occult knowledge, fortune-telling, and sorcery, while authentic Prophetic guidance warns firmly against consulting diviners and directs believers toward transparent, lawful remedies. Classical scholars stress that attaching Quranic verses or pious appearances to opaque rituals never legitimizes fraud; it magnifies harm by disguising deception in sacred imagery. Islamic legal ethics prioritize safeguarding life, mind, property, and honor—barring reckless or deceptive practices.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-007'],
      },
      {
        key: 'identifying_warning_signs',
        headingAr: 'العلامات العملية لتمييز الدجل والادعاء الزائف',
        headingEn: 'Practical Indicators of Exploitation and Superstitious Fraud',
        epistemicTag: 'T',
        bodyAr:
          'تتكرر في ممارسات الشعوذة والدجل مؤشرات ملموسة يمكن للأسرة رصدها بسرعة قبل فوات الأوان: كطلب اسم الأم أو آثار خاصة من الملابس والشعر والصور، أو كتابة طلاسم ومربعات وأحرف مقطعة غير مفهومة، أو الجزم بمعرفة سبب خفي لكل مشكلة أسرية ومرض عضوي لإيقاع العداوة بين الأقارب، أو استدراج المريض إلى خلوة مريبة وتجاوز حدود الحياء والخصوصية. وتدخل ضمن العلامات المحذورة كذلك المبالغة المالية والاستنزاف المتكرر وإقناع الأسرة بأن فشل التحسن سببه ضعف إيمان المريض أو الحاجة إلى جلسة أغلى ثمنًا. فكلما اجتمعت السرية والغموض والتكسب والخوف كان الفرار منه واجبًا.',
        bodyEn:
          'Exploitative fraud displays recognizable patterns households can spot early: asking for personal tokens such as clothing, hair, photos, or lineage details; producing indecipherable symbols, grids, or secret talismans; claiming instant unseen knowledge that pins blame on relatives and fractures families; or insisting on isolated private contact that violates modesty and personal safety. Heavy financial extraction paired with blaming stalled recovery on weak faith or demanding costlier repeat visits compounds the red flags. Wherever secrecy, intimidation, mystery, and profit converge, stepping away immediately protects everyone involved.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'empirical_evidence_vs_false_promises',
        headingAr: 'الفارق العلمي بين العلاج المبني على الدليل والوعود المقطوعة',
        headingEn: 'Evidence-Based Care Versus Sweeping Unlicensed Guarantees',
        epistemicTag: 'P',
        bodyAr:
          'يتميز الطب والاختصاص النفسي الموثوق بالشفافية والتواضع العلمي؛ فالطبيب أو المعالج المرخّص يوضح حدود المعرفة الحالية، ويشرح خطة التقييم والعلاج وبدائله ومخاطره، ويطلب موافقة المريض المستنيرة، ويخضع لمراقبة مهنية وقانونية، ولا يعد بشفاء سحري مضمون في جلسة واحدة. أما الممارسات الزائفة فتعتمد على التخويف والضغط العاطفي وإبعاد المريض عن أي رأي طبي ثانٍ حتى تحتكر قراره وتستغل ضعفه. وتكشف مراجعات الأخلاقيات الصحية أن تأخير التدخل المبكر في حالات الاكتئاب الشديد أو الذهان أو الأورام والصرع يرفع خطر المضاعفات الدائمة بدرجة بالغة.',
        bodyEn:
          'Legitimate medicine and licensed psychotherapy rest on transparency and intellectual honesty: practitioners explain what is known and uncertain, outline assessment steps, alternatives, and risks, seek informed consent, operate under regulatory oversight, and avoid guaranteeing miraculous one-visit cures. Fraudulent providers rely on fear, urgency, and isolating patients from second opinions. Health-ethics reviews document how delaying timely treatment for conditions such as severe depression, psychosis, epilepsy, or organic disease dramatically raises risks of lasting complications.',
        citationIds: ['REF-P-006', 'REF-I-001'],
      },
      {
        key: 'community_protection_steps',
        headingAr: 'واجبات الأسرة والمجتمع في حماية المتضررين وإحالتهم للرعاية الصحيحة',
        headingEn: 'Protective Action for Families and Communities',
        epistemicTag: 'I',
        bodyAr:
          'إذا وقعت الأسرة أو أحد أفرادها في دائرة الاستغلال، تبدأ المعالجة بقطع الصلة بالممارس فورًا دون جدال أو استحياء، مع حفظ كرامة الضحية وتجنب توبيخها على بحثها عن الشفاء وسط ألمها. ويُستحب توثيق التجاوزات المالية أو التهديدات وإبلاغ الجهات التنظيمية أو الأمنية المختصة لحماية الآخرين من الوقوع في الشرك نفسه، ثم توجيه المريض برفق نحو تقييم طبي ونفسي معتمد مع استبقاء المساندة الروحية الصادقة والدعاء المشروع والاحتواء الأسري الدافئ.',
        bodyEn:
          'When a household discovers exploitation, the immediate priority is ending contact calmly and decisively without shaming a distressed person for having sought relief. Where financial fraud, abuse, or threats occurred, preserving documentation and alerting relevant regulatory or legal authorities helps prevent harm to others. Gently transitioning the patient toward qualified medical and psychological evaluation—while keeping sincere family warmth and lawful spiritual comfort intact—restores trust and opens the safest path to recovery.',
        citationIds: ['REF-P-006', 'REF-T-009'],
      },
    ],
    refIds: ['REF-I-001', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-007', 'REF-T-009', 'REF-P-006'],
  },

  'M06.B01.C01.S01.A07': {
    articleId: 'M06.B01.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي المعايير المهنية والأخلاقية والشرعية الحاكمة لعمل المعالج والمرشد النفسي صيانةً للمستفيد.',
      importanceEn: 'Establishes core professional, ethical, and moral standards governing therapists and counselors.',
      scopeAr: 'الكفاءة والترخيص، السرية والموافقة المستنيرة، الحياد المهني وحدود العلاقة، والجمع بين الأمانة الدينية والمعايير الحديثة.',
      scopeEn: 'Competence and licensure, confidentiality and informed consent, boundary ethics, and moral accountability.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل مهني وأخلاقي يضبط ممارسات الرعاية والمساعدة النفسية.',
      sizeRationaleEn: 'Foundational ethics subtopic guiding trustworthy therapeutic practice.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'ethical_trust_foundation',
        headingAr: 'المسؤولية المضاعفة للعلاقة العلاجية القائمة على الأمانة',
        headingEn: 'Heightened Responsibility Within the Therapeutic Trust',
        epistemicTag: 'I',
        bodyAr:
          'يجلس المستفيد أمام المعالج أو المرشد في حالة من الانكشاف العاطفي والثقة العميقة، مما يجعل أي تجاوز في السلوك أو الخصوصية أو حدود الدور مضاعف الأذى. ولا تكفي النية الطيبة أو العاطفة الصادقة لحماية المريض، بل لا بد من ميثاق أخلاقي صارم يجمع بين الكفاءة العلمية المثبتة، والترخيص النظامي في النطاق المسموح به، والشفافية في وصف القدرات والحدود، واحترام القيم الثقافية والدينية للمراجع دون فرض قناعات شخصية أو إصدار أحكام أخلاقية قاسية.',
        bodyEn:
          'Clients enter therapy and counseling in moments of emotional vulnerability, placing uncommon trust in a practitioner’s integrity. That asymmetry magnifies the harm of any lapse in judgment, privacy, or role boundaries. Warm intention alone never safeguards a patient; trustworthy practice demands verified competence, appropriate licensure, honest disclosure of scope and limits, and respectful attentiveness to a client’s personal and spiritual values without imposing private agendas or harsh moral verdicts.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'moral_anchor_amanah',
        headingAr: 'الأمانة وحفظ الأسرار وعدم الضرر في التأصيل الشرعي والتراثي',
        headingEn: 'Trustworthiness, Discretion, and Non-Harm in Islamic Ethics',
        epistemicTag: 'Q',
        bodyAr:
          'يلتقي الإطار الأخلاقي الإسلامي بعمق مع مبادئ أخلاقيات المهن الصحية المعاصرة عبر قواعد كبرى مثل الأمانة والستر والعدل ورفع الضرر. فكشف أسرار الناس أو التهاون في توثيقها، أو التلاعب بمشاعر الضعفاء، أو تصدّر التطبيب بلا علم كافٍ كلها مخالفات صريحة توجب المسؤولية. وقد حذّر التراث الفقهي والطبي من المتطبب الجاهل وأقر بمساءلته عن الضرر الذي يسببه. وتؤكد هذه القراءة التراثية أن التحلي بالتقوى المهنية يعني إتقان العلم، وملازمة التواضع عند الحدود، والإحالة الصادقة عند الحاجة.',
        bodyEn:
          'Islamic moral principles align closely with modern healthcare ethics through core pillars: trustworthiness, safeguarding privacy, fairness, and strict avoidance of harm. Carelessly disclosing client secrets, manipulating vulnerable emotions, or claiming to treat conditions beyond one’s training constitutes a serious ethical breach. Classical jurists and physicians explicitly warned against unqualified practitioners and affirmed accountability for avoidable injury. Professional integrity therefore unites rigorous competence, humility at the edge of one’s expertise, and timely referral.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'confidentiality_and_informed_consent',
        headingAr: 'السرية المهنية والموافقة المستنيرة وحدود الاستثناء النظامي',
        headingEn: 'Confidentiality, Informed Consent, and Narrow Safety Exceptions',
        epistemicTag: 'P',
        bodyAr:
          'تشترط الأخلاقيات المهنية المعتمدة توضيح قواعد السرية بدقة منذ اللقاء الأول، بحيث يعلم المستفيد أن تفاصيل حديثه محفوظة ولا تُشارك مع الأسرة أو جهة العمل أو أي طرف آخر إلا برضاه الصريح. كما يُفصح المعالج بوضوح عن الاستثناءات القانونية والمهنية الضيقة لحفظ الأرواح، مثل الخطر الوشيك على حياة المريض أو غيره أو وقائع الإساءة للأطفال والفئات الضعيفة. وتُعد الموافقة المستنيرة التزامًا متواصلًا يشرح فيه المختص طبيعة المنهج العلاجي، ومدته التقريبية، وتكلفته، والبدائل المتاحة، وحق المستفيد في السؤال أو التوقف دون ضغط.',
        bodyEn:
          'Established clinical standards require explaining confidentiality rules transparently at the outset so clients know their disclosures remain protected and will not be shared with family, employers, or outside parties without explicit permission. Practitioners also state the narrow legal exceptions required to preserve life—imminent risk of serious harm to self or others, or abuse of children and protected persons. Informed consent functions as an ongoing conversation covering therapeutic approach, expected timeline, fees, viable alternatives, and the client’s freedom to ask questions or discontinue care.',
        citationIds: ['REF-P-006', 'REF-P-008'],
      },
      {
        key: 'boundaries_and_non_exploitation',
        headingAr: 'حماية حدود العلاقة ومنع العلاقات المزدوجة والاستغلال',
        headingEn: 'Boundary Integrity and Preventing Dual Relationships',
        epistemicTag: 'P',
        bodyAr:
          'تقتضي سلامة العملية العلاجية تجنب العلاقات المزدوجة التي تخلط بين الدور المهني وبين الصداقة الخاصة أو المصالح المالية المشتركة أو الروابط العاطفية، لأن هذا الخلط يربك الحياد ويفتح الباب لاستغلال النفوذ العاطفي. كما يحظر استثمار جلسات العلاج في تسويق منتجات غير معتمدة أو فرض معتقدات شخصية أو إطالة مدة الجلسات بغير حاجة سريرية. ويحرص المختص المنضبط على الإشراف المهني الدوري، ومراقبة تحيزاته الشخصية، وإجراء الإحالة الكريمة متى شعر بتعارض مصالح أو تجاوز الحالة لنطاق خبرته.',
        bodyEn:
          'Safe therapy avoids dual relationships that blur clinical responsibility with personal friendship, business dealings, or romantic involvement, since overlapping roles erode objectivity and invite subtle abuse of power. Practitioners must equally refrain from pitching unverified products, pushing ideological views, or extending sessions beyond genuine clinical need. Conscientious clinicians seek regular peer supervision, monitor personal blind spots, and arrange dignified referrals whenever conflicts of interest or unfamiliar complexity emerge.',
        citationIds: ['REF-P-008', 'REF-P-016'],
      },
      {
        key: 'respecting_values_without_preaching',
        headingAr: 'الكفاءة الثقافية واحترام القيم الإيمانية دون وعظ قسري',
        headingEn: 'Cultural Humility and Respecting Values Without Coercion',
        epistemicTag: 'I',
        bodyAr:
          'في المجتمعات المسلمة والمتنوعة ثقافيًا ينجح المعالج الأمين حين يتعامل مع المعتقد الروحي بوصفه موردًا شخصيًا محترمًا يستحق الفهم، لا عائقًا يجب محوه ولا عصا تُستخدم للتخويف واللوم. فلا يجوز له إصدار فتاوى دينية غير مختص بها أو إكراه المستفيد غير المتدين على شعائر محددة أو إشعار المتدين بأن لجوءه للدواء ضعف في الإيمان. وتظل الغاية المثلى توفير مساحة آمنة تحفظ إنسانية الإنسان وعقله وقيمه وتعاونه على التعافي بخطوات واقعية راشدة.',
        bodyEn:
          'Across Muslim and pluralistic communities alike, trustworthy therapists engage a client’s faith as a respected personal framework worth understanding—neither a defect to erase nor a club for shaming. Clinicians should never issue religious rulings outside their competence, pressure less-observant clients into rituals, or imply that accepting medication betrays weak faith. The core objective stays steady: holding an honest, safe workspace that honors human dignity, intellect, and values while supporting practical, sustainable recovery.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-P-008', 'REF-P-016'],
  },

  'M06.B01.C02.S01.A01': {
    articleId: 'M06.B01.C02.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يقدم المرجع التطبيقي المركزي للفصل المنهجي بين التزكية الروحية والإرشاد التربوي والعلاج النفسي والطب النفسي.',
      importanceEn: 'Provides the flagship operational matrix separating spiritual formation, counseling, psychotherapy, and psychiatry.',
      scopeAr: 'تعريف كل نطاق ومؤهله وحدوده، مؤشرات التصعيد والإحالة، مخاطر الخلط بين الأدوار، ونموذج التعاون الآمن حول المريض.',
      scopeEn: 'Scope, training, and boundaries of each layer; escalation signs; risks of role confusion; and safe collaborative care.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي حاكم لحوكمة الرعاية والتكامل في المجلد السادس.',
      sizeRationaleEn: 'Major governance entry anchoring safe integration across Volume VI.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'why_matrix_matters',
        headingAr: 'الحاجة الملحّة إلى مصفوفة واضحة تفصل الأدوار دون عزلها',
        headingEn: 'Why a Clear Separation Matrix Protects Both Patients and Helpers',
        epistemicTag: 'I',
        bodyAr:
          'يتضرر الإنسان كثيرًا حين تتداخل الوظائف الرعائية دون حدود واضحة: فقد يتصدى واعظ غير مؤهل لإدارة اكتئاب شديد أو ذهان حاد، أو يُهمِل معالجٌ طبي البعدَ القيمي والأسري الذي يمنح المريض معنى للبقاء والتماسك، أو يعتمد مرشد تربوي على اجتهاده الفردي في اضطراب يستلزم تدخلًا دوائيًا عاجلًا. وجاءت هذه المصفوفة العملية لترسم حدودًا شفافة بين أربعة مسارات متميزة ومتكاملة: التزكية الروحية، والإرشاد التربوي والأسري، والعلاج النفسي التخصصي، والطب النفسي السريري. والفصل هنا ليس قطيعة عدائية، بل تنظيم أخلاقي يحفظ كرامة المريض ويضع كل كفاءة في موضعها الصحيح بحيث يتكامل النفع ولا تتداخل الصلاحيات.',
        bodyEn:
          'Patients suffer whenever helping roles blur together without clear boundaries: a well-meaning preacher attempts to manage severe depression or acute psychosis alone, a purely biomedical encounter overlooks the family and spiritual anchors giving someone reason to persevere, or a school counselor tries to shoulder a disorder requiring urgent medical evaluation. This operational matrix maps transparent borders across four distinct yet complementary pathways: spiritual care and character cultivation, educational or family counseling, licensed psychotherapy, and clinical psychiatry. Clear separation creates no hostility; it establishes ethical order so each form of competence serves safely inside its lane while cooperating seamlessly for the whole person.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'layer_one_spiritual_care',
        headingAr: 'النطاق الأول: التزكية الروحية والرعاية الإيمانية وحدودها الصريحة',
        headingEn: 'Layer One: Spiritual Care and Moral Cultivation',
        epistemicTag: 'T',
        bodyAr:
          'يُعنى نطاق التزكية بعمارة القلب، وتهذيب النية والأخلاق، وتعميق الصلة بالله عبر العبادة المتزنة والذكر والدعاء والصبر والرضا، ومعالجة مشكلات الغفلة والقسوة والتعلق المذموم بالدنيا. ويؤدي هذا الدور العلماء والمربون الموثوقون الذين يجمعون بين سلامة الاعتقاد وفقه الرحمة والاعتدال، مع استحضار تراث المحاسبي والغزالي وابن القيم في قراءة أمراض القلوب ضمن ضوابطه العلمية. غير أن حدود هذا النطاق قاطعة: فلا يصدر أهل التزكية تشخيصًا طبيًا أو نفسيًا، ولا يعدلون جرعات الأدوية، ولا يعزون الهلوسات أو النوبات العصبية أو الاكتئاب السريري الجسيم إلى مجرد تقصير ديني، بل يوجّهون المريض فورًا للتقييم المختص مع بقاء الدعم الروحي مرفقًا ومطمئنًا.',
        bodyEn:
          'Spiritual formation focuses on nourishing the heart, refining intention and character, deepening connection with God through balanced worship, remembrance, patience, and gratitude, and addressing moral restlessness or excessive attachment to worldly status. Qualified religious educators guide this layer with sound scholarship, compassion, and sober readings of classical works such as those by al-Muhasibi and Ibn al-Qayyim. Its borders remain unambiguous: spiritual mentors do not issue psychiatric or medical diagnoses, alter prescribed medications, or reduce hallucinations, seizures, or severe clinical depression to weak faith. They accompany the person warmly with lawful comfort while urging appropriate specialist care.',
        citationIds: ['REF-T-002', 'REF-T-009'],
      },
      {
        key: 'layer_two_counseling',
        headingAr: 'النطاق الثاني: الإرشاد النفسي والتربوي والأسري ومجال تطبيقه',
        headingEn: 'Layer Two: Educational, Vocational, and Family Counseling',
        epistemicTag: 'P',
        bodyAr:
          'يتعامل الإرشاد التربوي والأسري مع التحديات الحياتية والنمائية الشائعة لدى الأصحاء نسبيًا أو أصحاب الضغوط المعتدلة، مثل تنظيم الوقت والدراسة، واختيار التخصص، ومهارات التواصل الزوجي أو التربوي، والتأقلم مع انتقالات العمل أو الفقد العادي، وضبط عادات الاستخدام الرقمي. ويقدمه مرشدون مؤهلون يستخدمون المقابلة المنظمة، وبناء المهارات العملية، وحل المشكلات، وتوسيع شبكات الدعم دون ادعاء علاج الاضطرابات العقلية المعقدة. وتظهر حدود هذا النطاق بمجرد رصد أعراض شديدة أو طويلة الأمد تعيق الأداء اليومي بصورة حادة أو تشير إلى صدمات معقدة أو إيذاء نفس؛ عندئذ يصبح الانتقال المنظم إلى العلاج النفسي المتخصص أو الطب النفسي واجبًا مهنيًا لا خيارًا.',
        bodyEn:
          'Counseling serves everyday developmental and situational stressors encountered by broadly functioning individuals: academic planning, career transitions, communication skills for spouses or parents, adjusting to ordinary loss, and reshaping daily routines. Trained counselors apply structured listening, practical problem-solving, psychoeducation, and goal setting without claiming to treat severe psychiatric pathology. This layer reaches its boundary whenever distress becomes intense, chronic, or disabling—or reveals complex trauma, compulsive rituals dominating daily life, or risk of self-harm. At that point, smooth referral upward to licensed psychotherapy or psychiatry fulfills an essential duty of care.',
        citationIds: ['REF-P-008', 'REF-I-001'],
      },
      {
        key: 'layer_three_psychotherapy',
        headingAr: 'النطاق الثالث: العلاج النفسي التخصصي المبني على الدليل العلمي',
        headingEn: 'Layer Three: Evidence-Based Specialized Psychotherapy',
        epistemicTag: 'P',
        bodyAr:
          'يُنفّذ العلاج النفسي المتخصص بواسطة اختصاصيين نفسيين سريريين أو معالجين مرخّصين يستخدمون مناهج مدعومة بالأدلة المحكمة، مثل العلاج المعرفي السلوكي وعلاجات الصدمات والقلق والوسواس القهري والاكتئاب واضطرابات التنظيم الانفعالي. وتقوم هذه الجلسات على صياغة حالة دقيقة، وقياس موضوعي لتقدم الأعراض، والتعامل مع الأنماط الفكرية والسلوكية والصدمات العميقة بسرية تامة وموافقة مستنيرة. ولا يصدر المعالج النفسي غير الطبيب وصفات دوائية، بل يراقب مؤشرات الحاجة لتدخل بيولوجي أو عضوي ويحافظ على تواصل مهني مرخص مع الطبيب المعالج عند اقتضاء الحالة.',
        bodyEn:
          'Specialized psychotherapy is delivered by licensed clinical psychologists or credentialed psychotherapists deploying empirically supported modalities—including cognitive behavioral approaches, exposure-based interventions for obsessive-compulsive or phobic symptoms, and trauma-focused therapies. Practice rests on careful case formulation, outcome tracking, strict confidentiality, and ongoing informed consent while addressing entrenched cognitive patterns, emotional dysregulation, and traumatic distress. Non-physician therapists do not prescribe medication; they monitor markers indicating biological or somatic factors and coordinate transparently with physicians whenever combined care benefits the patient.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'layer_four_psychiatry',
        headingAr: 'النطاق الرابع: الطب النفسي السريري والتقييم العضوي والدوائي',
        headingEn: 'Layer Four: Clinical Psychiatry and Medical Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'يمارس الطب النفسي أطباء متخصصون مؤهلون لتشخيص الاضطرابات النفسية والعصبية المعقدة، واستبعاد الأسباب العضوية والمختبرية المشابهة لها كاختلال الغدة الدرقية أو نقص الفيتامينات أو الصرع، ووصف الأدوية النفسية ومراقبة آثارها الجانبية وتفاعلاتها، وإدارة حالات الطوارئ الحادة كالذهان أو نوبات الهوس أو الاكتئاب الانتحاري الشديد. ولا ينفي التدخل الطبي أهمية العلاج الكلامي أو السند الروحي والأسري، بل يثبت التقدم السريري كثيرًا أن الجمع المنسق بين الدواء المناسب والعلاج النفسي والاحتواء الاجتماعي والقيمي يمنح المريض أفضل فرص الاستقرار والعودة إلى حياته الطبيعية.',
        bodyEn:
          'Psychiatry is practiced by licensed physicians trained to diagnose complex psychiatric and neurobehavioral disorders, rule out medical mimics such as thyroid dysfunction, nutritional deficiencies, or seizure activity, prescribe and monitor psychotropic medications safely, and manage acute crises including psychosis, mania, or severe suicidal depression. Medical treatment never cancels out psychotherapy, family warmth, or spiritual resilience; clinical outcomes frequently confirm that coordinated care combining appropriate medication, evidence-based therapy, and steady social and moral support yields the strongest pathway back to stability.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'safe_collaborative_workflow',
        headingAr: 'آلية التعاون الآمن ومؤشرات الإحالة بين المسارات الأربعة',
        headingEn: 'Coordinated Workflow and Clear Escalation Triggers',
        epistemicTag: 'I',
        bodyAr:
          'يعمل المسار الآمن عبر احترام الترتيب الزمني للأولويات وموافقة المريض الصريحة على أي تواصل بين المختصين. فكلما ظهر خطر على الحياة أو تغير حاد في الإدراك والواقع أو عجز عن الرعاية الذاتية الأساسية، تقدّم المسار الطبي فورًا دون أي تأجيل. ومع استقرار الحالة الحرجة يتقدم العلاج النفسي لبناء مهارات التعافي والوقاية من الانتكاس، بينما ينهض الإرشاد الأسري بتهيئة بيئة منزلية رحيمة ومنظمة، وتستمر التزكية الروحية في مدّ المريض بالسكينة والمعنى والأمل ضمن ضوابط الصدق والتواضع. وبذلك تتحول المصفوفة من رسم نظري إلى مظلة حماية عملية تحفظ كرامة الإنسان وتضاعف فاعلية الرعاية.',
        bodyEn:
          'Safe collaboration respects both clinical urgency and explicit patient consent before teams share information. Whenever imminent danger to life, sharp disruption in reality testing, or inability to maintain basic self-care appears, medical and psychiatric evaluation takes immediate priority without delay. As acute risk stabilizes, psychotherapy builds durable coping and relapse-prevention skills, family counseling cultivates a calmer home environment, and sincere spiritual care offers meaning, patience, and hope inside clear boundaries of honesty and humility. Thus the matrix operates not as abstract theory but as a practical shield protecting dignity and improving recovery.',
        citationIds: ['REF-I-001', 'REF-T-009', 'REF-P-008'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-008', 'REF-T-002', 'REF-T-009', 'REF-P-001', 'REF-P-002'],
  },

  'M06.B01.C02.S01.A02': {
    articleId: 'M06.B01.C02.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يرسي حقوق المريض النفسي بوصفها التزامًا أخلاقيًا وشرعيًا وقانونيًا لا تفضلًا عابرًا، ويصون كرامته وسريته وإرادته.',
      importanceEn: 'Establishes psychiatric patient rights—dignity, confidentiality, and informed consent—as binding duties rather than charity.',
      scopeAr: 'الكرامة ومناهضة الوصمة، السرية وأمن المعلومات، الموافقة المستنيرة وحق الرأي الثاني، الحماية من الإساءة والاستثناءات الطارئة.',
      scopeEn: 'Dignity and anti-stigma, privacy and records security, informed consent and second opinions, protection from coercion, and narrow emergency duties.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي عالي الحساسية لحقوق الإنسان وكرامة المريض في المجلد السادس.',
      sizeRationaleEn: 'Major high-sensitivity rights charter anchoring ethical care in Volume VI.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'rights_not_charity',
        headingAr: 'حقوق المريض النفسي بوصفها واجبًا ثابتًا لا منّة إنسانية',
        headingEn: 'Patient Rights as Binding Duty Rather Than Optional Courtesy',
        epistemicTag: 'I',
        bodyAr:
          'يتعرض المريض النفسي أحيانًا لخطر مزدوج: معاناة المرض نفسه من جهة، ومصادرة رأيه أو كرامته تحت ذريعة العطف أو الخوف أو الوصمة الاجتماعية من جهة أخرى. وتؤسس هذه الموسوعة لمبدأ صريح لا يقبل المساومة: إن الإصابة باضطراب نفسي أو عقلي لا تُسقط إنسانية الفرد ولا أهليته الأخلاقية ولا حقه في المعاملة العادلة والمحترمة. فصيانة الكرامة والسرية والمشاركة في قرار العلاج حقوق أصيلة تلتزم بها المؤسسات الطبية والأسر والمجتمع، وليست منحة اختيارية تمنح حين يسهل الأمر وتُسحب عند ظهور الخلاف أو الإرهاق.',
        bodyEn:
          'People living with psychological or psychiatric conditions frequently face a double burden: the distress of illness itself and the loss of voice or dignity under the guise of pity, fear, or social stigma. This encyclopedia rests on an uncompromising premise: experiencing mental illness never diminishes a person’s humanity, moral worth, or claim to respectful, equitable treatment. Dignity, confidentiality, and active participation in care decisions stand as binding obligations resting upon clinics, families, and communities—not optional favors granted when convenient and revoked whenever discomfort arises.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'dignity_and_anti_stigma',
        headingAr: 'التأصيل الشرعي والتراثي لكرامة المريض ورفع الحرج عنه',
        headingEn: 'Human Dignity and Freedom from Stigma in Islamic Ethics',
        epistemicTag: 'Q',
        bodyAr:
          'يرسّخ القرآن الكريم تكريم الإنسان بوصفه أصلًا عامًا ثابتًا لا يرتبط بخلوّه من المرض أو الضعف، كما يرفع الحرج واللوم عن المريض والعاجز، وتأمر السنة النبوية الصحيحة بحفظ أعراض الناس وستر عيوبهم والرفق بأهل الابتلاء. ولهذا فإن وصم المريض النفسي بالجنون أو ضعف الإيمان أو نقصه الديني أو تداوله مادةً للضحك والسخرية يعد ظلمًا أخلاقيًا صريحًا ومخالفة لروح الرحمة والإنصاف. كما تبيّن المقاصد الشرعية أن حماية العقل والنفس والكرامة غايات متكاملة تدعو الأسرة إلى احتضان المريض وحفظ مكانته الاجتماعية أثناء العلاج وبعد التعافي.',
        bodyEn:
          'The Quran anchors human honor unconditionally rather than tying dignity to freedom from illness or vulnerability, explicitly lifting blame from the afflicted, while authentic Prophetic ethics command mercy, discretion, and protecting people’s reputations during hardship. Branding a patient as weak in faith, inherently defective, or an object of gossip violates compassion and basic justice. Safeguarding mind, life, and honor operates as an integrated moral mandate calling families to uphold a patient’s standing throughout both treatment and recovery.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'confidentiality_and_records',
        headingAr: 'حق السرية وحماية السجلات الطبية والنفسية من التداول',
        headingEn: 'Confidentiality and Security of Personal Mental Health Records',
        epistemicTag: 'P',
        bodyAr:
          'تعد السرية الركيزة الأساسية التي تسمح للمريض بأن يتكلم بصدق عن مخاوفه وأفكاره المؤلمة دون رعب من أن تتحول معاناته إلى سلاح اجتماعي أو عائق مهني. ويشمل هذا الحق حماية جميع الملاحظات السريرية والتقارير والمحادثات الهاتفية أو الإلكترونية وتقييد الاطلاع عليها بالمختصين المباشرين فقط، وعدم إبلاغ الأقارب أو الأصدقاء أو جهات العمل بأي معلومة إلا بموافقة خطية ومحددة النطاق من المريض نفسه متى كان مكتمل الأهلية. ويدعم هذا الوضوح تشجيع المرضى على طلب المساعدة مبكرًا بدل التكتم المرهق خوفًا من الفضيحة.',
        bodyEn:
          'Confidentiality forms the bedrock enabling patients to speak candidly about painful memories or distressing thoughts without fearing that vulnerability will become social leverage or a workplace liability. It covers clinical notes, diagnostic reports, digital records, and phone exchanges, limiting access strictly to directly involved providers and prohibiting disclosure to relatives, friends, or employers without explicit, scope-specific permission from a decision-capable patient. Dependable privacy encourages earlier care rather than prolonged silence born of shame.',
        citationIds: ['REF-P-006', 'REF-P-008'],
      },
      {
        key: 'informed_consent_and_autonomy',
        headingAr: 'الموافقة المستنيرة وحق المعرفة وطلب الرأي الطبي الثاني',
        headingEn: 'Informed Consent, Clear Explanation, and Second Opinions',
        epistemicTag: 'P',
        bodyAr:
          'للمريض كامل الحق في أن يُشرح له تشخيصه بلغة واضحة خالية من التعالي أو التخويف، وأن يتعرف على الأسباب المحتملة والخيارات الدوائية وغير الدوائية المتوفرة، والآثار الجانبية المتوقعة ومدة المتابعة والتكلفة التقريبية. وبناءً على هذا الفهم يمارس حقه في القبول أو التفاوض أو الرفض أو طلب رأي طبي ثانٍ مستقل دون تعرض لأي ضغط أو تهديد. كما تُحترم قدرته على اختيار الشخص الموثوق الذي يشاركه حضور الجلسات عند رغبته، مما يعزز الشعور بالشراكة الفعلية في رحلة التعافي بدل الإكراه السلبي.',
        bodyEn:
          'Every patient holds the right to understand a proposed diagnosis in clear, respectful language free of condescension or alarm, alongside honest discussion of medication and non-medication options, expected benefits, side effects, realistic timelines, and costs. Armed with that understanding, the patient exercises genuine choice—accepting, questioning, declining, or seeking an independent second opinion without coercion or retaliation. Honoring a patient’s right to designate which trusted person may join consultations transforms treatment from passive compliance into collaborative partnership.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'safety_exceptions_and_anti_abuse',
        headingAr: 'الاستثناءات الطارئة الضيقة والحماية من الاحتجاز أو العنف',
        headingEn: 'Narrow Emergency Safeguards and Protection Against Abuse',
        epistemicTag: 'P',
        bodyAr:
          'لا يجوز اللجوء إلى التدخل الطبي غير الطوعي أو تقييد الحركة إلا في أضيق الحدود القانونية والمهنية المقررة حين يثبت خطر وشيك وجسيم على حياة المريض أو سلامة الآخرين نتيجة اضطراب حاد يعطّل إدراكه مؤقتًا، مع إخضاع هذا الإجراء لمراجعة مستقلة وسريعة وإنهائه فور زوال الخطر. وتُحرَّم تمامًا أي صورة من صور العنف البدني أو الإهانة اللفظية أو السجن المنزلي العشوائي أو استغلال ضعف المريض في انتزاع أمواله وممتلكاته. وللمريض وأسرته الحق في التظلم الرسمي أمام الجهات الصحية والحقوقية متى وقع أي إخلال بهذه الضمانات.',
        bodyEn:
          'Involuntary clinical intervention or restriction may occur solely within the narrowest lawful thresholds when an acute condition temporarily impairs judgment and poses an imminent, serious threat to the patient’s life or the safety of others—always subject to prompt independent oversight and lifted the moment acute danger recedes. Physical violence, verbal humiliation, informal home confinement, and financial exploitation of vulnerable adults stand strictly prohibited. Patients and advocates retain clear rights to file formal complaints with health-oversight bodies whenever safeguards are breached.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'inclusive_recovery_horizon',
        headingAr: 'تهيئة البيئة الأسرية والمجتمعية للاندماج الكريم بعد الاستقرار',
        headingEn: 'Supporting Dignified Reintegration Beyond Acute Care',
        epistemicTag: 'I',
        bodyAr:
          'لا تنتهي حقوق المريض عند مغادرة العيادة أو استقرار الأعراض؛ إذ يمثل الحق في مواصلة التعليم والعمل المناسب والمشاركة الاجتماعية الكريمة جزءًا لا يتجزأ من التعافي الكامل. وتسهم الأسرة الواعية في تخفيف الضغوط الزائدة، واحترام خصوصية القصة العلاجية، والامتناع عن التعامل مع الشخص بعد تعافيه بنظرة ريبة أو شفقة خانقة. وعندما يتعاون القانون والأخلاقيات المهنية والرحمة الأسرية، يصبح طريق العلاج مساحة لاسترداد الأمل والكفاءة والمكانة الإنسانية دون انكسار.',
        bodyEn:
          'Patient rights do not expire at the clinic door once symptoms ease. Fair access to education, suitable work, and dignified community participation anchors full recovery. Supportive families cushion unnecessary stress, keep treatment history private, and resist treating a recovering loved one with lingering suspicion or suffocating pity. When sound law, clinical ethics, and household mercy align, care becomes a space for reclaiming hope, capability, and full human belonging without shame.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-P-008', 'REF-P-001', 'REF-P-002'],
  },
};
