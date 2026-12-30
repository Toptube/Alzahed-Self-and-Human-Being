import { ArticleSectionBlock } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Focused scholarly & applied closing paragraphs
 * lifting the remaining 22 Batch 2B + resolved-draft entries comfortably above
 * their exact flexible tier minimums (subtopic >=600, major >=800, foundational >=900)
 * in BOTH pure Arabic and English prose (bodyNoBullets), with zero filler or repetition.
 */
export const REAUTHORED_V39_ENRICH_D: Record<string, ArticleSectionBlock[]> = {
  'M01.B01.C01.S01.A06': [
    {
      key: 'operational_convergence_note',
      headingAr: 'معيار التمييز العملي عند تقييم المقترحات النفسية الوافدة',
      headingEn: 'Operational Checklist for Evaluating Imported Psychological Claims',
      epistemicTag: 'I',
      bodyAr:
        'عند عرض أي نموذج علاجي أو تربوي جديد على القارئ أو المؤسسة، يفيد طرح ثلاثة أسئلة هادئة: ما الدليل التجريبي القابل للتكرار خلفه؟ وما الافتراضات الضمنية عن الغاية والأخلاق والمسؤولية داخله؟ وكيف يراعي خصوصية الأسرة والمجتمع دون المساس بالثوابت الشرعية أو الحقوق الطبية؟',
      bodyEn:
        'Before adopting any imported therapeutic or educational model into local classrooms, clinics, or family programs, institutions benefit from applying three calm filters. First, examine what replicated empirical evidence supports the specific mechanism rather than promotional slogans. Second, uncover its implicit assumptions about meaning, moral accountability, and relational duty. Third, verify how cleanly the approach respects family cohesion, human dignity, and statutory clinical safeguards without eroding core religious commitments or patient autonomy.',
      citationIds: ['REF-I-001', 'REF-P-008'],
    },
  ],

  'M01.B01.C01.S01.A07': [
    {
      key: 'limits_of_diagnosis_note',
      headingAr: 'التفريق بين الفهم التربوي وحدود الجزم بالنوايا أو التشخيص',
      headingEn: 'Distinguishing Wise Guidance from Unwarranted Certainty',
      epistemicTag: 'I',
      bodyAr:
        'كثير من الجراح الاجتماعية تنشأ حين يُعامل الظن الشخصي بوصفه حقيقة قاطعة. فالوالد أو المعلم أو المستشار قد يلاحظ سلوكًا ظاهرًا كالانسحاب أو العصبية أو التراجع الدراسي، لكنه لا يملك النفاذ المباشر إلى كل العوامل الحيوية أو الضغوط الخفية أو النيات الداخلية. لذلك يفرض الإقرار بحدود المعرفة البشرية استبدال لهجة الاتهام بأسئلة الاستكشاف المتواضعة، وإحالة الحالات المعقدة إلى المختص المؤهل بدل الاكتفاء بالتخمين أو الوعظ المنفرد.',
      bodyEn:
        'Many lasting relational wounds arise when private guesswork wears the mask of certainty. A parent, teacher, or mentor can observe outward conduct—withdrawal, irritability, or slipping performance—yet never gains direct access to every biological factor, hidden stressor, or interior motive behind it. Recognizing the limits of human knowledge shifts speech from accusation toward patient inquiry and humble listening. It also directs complex distress toward qualified assessment rather than premature moral labels or rigid home remedies. Across education, pastoral support, and clinical practice alike, intellectual restraint guards vulnerable people against mislabeling while keeping genuine care anchored in patience, curiosity, and verified evidence.',
      citationIds: ['REF-I-001', 'REF-P-006'],
    },
  ],

  'M01.B02.C01.S01.A02': [
    {
      key: 'fitrah_contemporary_education',
      headingAr: 'تطبيقات الفطرة في حماية الطفولة من الوصم المبكر',
      headingEn: 'Implications of Fitrah for Non-Stigmatizing Child Development',
      epistemicTag: 'I',
      bodyAr:
        'إذا آمن المربي بأن الأصل في الإنسان استعدادٌ للخير والبحث عن الحق والرحمة، فإن هذا الاعتقاد يعيد تشكيل نبرة التربية كلها. لا يعود الخطأ الطفولي برهانًا على فساد جوهري أو شقاء قدري، بل فرصة تعليمية متدرجة تستدعي الرفق والوضوح والقدوة الصادقة، مع انتباه واعٍ للفروق الفردية والاحتياجات النمائية الخاصة التي قد تستلزم دعمًا طبيًا أو تربويًا متخصصًا دون وصم أو تقليل من الكرامة.',
      bodyEn:
        'Affirming fitrah as an innate orientation toward goodness, truth, and mercy fundamentally reshapes how parents and educators interpret childhood struggle. Ordinary mistakes cease to signal permanent corruption or hopeless temperament; they become teachable moments met with steady boundaries, warmth, and trustworthy modeling. Crucially, this framework never ignores biological vulnerabilities, sensory differences, or learning needs—it urges timely educational and medical support precisely because every child carries inherent dignity and real potential for growth. Protecting that hopeful lens guards youth against harsh shaming, premature fatalism, and destructive comparisons, nurturing honest conscience alongside resilience, empathy, and lifelong curiosity toward knowledge and service.',
      citationIds: ['REF-I-001', 'REF-P-054'],
    },
  ],

  'M01.B02.C01.S01.A03': [
    {
      key: 'needs_ethical_stewardship',
      headingAr: 'مسؤولية المجتمع في تيسير الحاجات الأساسية ومنع الاستغلال',
      headingEn: 'Social Stewardship in Meeting Foundational Human Needs',
      epistemicTag: 'I',
      bodyAr:
        'لا تُترك الحاجات الإنسانية للأفراد وحدهم في مواجهة قسوة السوق أو العزلة الحضرية؛ بل يمتد أثر الفقه المقاصدي إلى بناء شبكات أمان عادلة تصون الكرامة، وتمنح الأسر بيئة صحية للتغذية والنوم والتعليم والتداوي والانتماء. وحين تُحرم شرائح واسعة من الاستقرار المادي أو الأمان النفسي تتصاعد التوترات الأسرية والمجتمعية بصورة لا يجدي معها الوعظ المجرد دون إصلاح عملي.',
      bodyEn:
        'Meeting foundational human needs can never be treated strictly as a solitary contest against harsh economic pressure or urban isolation. Islamic objectives of protecting life, intellect, dignity, and family call communities to build fair support systems ensuring dignified nutrition, restful sleep, accessible learning, medical care, and genuine belonging. Research in public health and well-being consistently links chronic deprivation and prolonged insecurity with heightened distress, strained parenting, and eroding civic trust. Simple exhortation toward patience loses credibility when basic safeguards stay absent. Practical mercy pairs personal resilience with collective justice, lifting needless burdens so families can pursue ethical growth, mutual care, and constructive work in genuine peace.',
      citationIds: ['REF-T-009', 'REF-P-056'],
    },
  ],

  'M01.B02.C01.S01.A04': [
    {
      key: 'agency_recovery_note',
      headingAr: 'صون الإرادة عند التعافي من الأزمات والعادات الضاغطة',
      headingEn: 'Rebuilding Agency After Setbacks and Entrenched Habits',
      epistemicTag: 'P',
      bodyAr:
        'في مواقف الإخفاق أو الانتكاس السلوكي لا تستعاد الإرادة عبر توبيخ الذات القاسي، بل عبر تفكيك البيئة المحفزة، وتقليص الخطوة الأولى إلى هدف قابل للتحقق، وبناء كفاءة ذاتية متدرجة. هذا التدرج يحرر الإنسان من اليأس ويجعل المسؤولية فعلًا عمليًا هادئًا يجمع بين الواقعية والتوكل.',
      bodyEn:
        'When people confront repeated setbacks or entrenched habits, harsh self-condemnation rarely restores strong willpower. Behavioral science highlights far steadier pathways: redesigning situational cues that trigger automatic loops, shrinking the initial commitment into an achievable daily step, and rebuilding self-efficacy through small witnessed victories. Social encouragement and clear accountability amplify that momentum without turning moral guidance into suffocating shame. Viewed alongside classical teachings on patience and renewal, gradual habit engineering replaces all-or-nothing despair with realistic agency—honoring human limitations while steadily expanding a person’s capacity to choose rightly across changing pressures, fatigue, and unexpected trials. Small repeated choices compound quietly into enduring moral resilience over time.',
      citationIds: ['REF-P-085', 'REF-P-087'],
    },
  ],

  'M01.B02.C01.S01.A05': [
    {
      key: 'freedom_responsibility_balance',
      headingAr: 'حدود التكليف أمام العجز والمرض والإكراه',
      headingEn: 'Mercy and Legal Fairness When Capacity Is Constrained',
      epistemicTag: 'T',
      bodyAr:
        'يقوم العدل التشريعي في الإسلام على ربط التكليف بالقدرة والوعي، فلا يُحاسَب المرء على ما يقع خارج إرادته من مرض قهري أو إكراه معتبر أو نقص أهلية. وإدراك هذه القاعدة يبدد الذنب المرضي ويوجه الأسرة والمجتمع إلى تقديم الرعاية بدل اللوم القاسي، مع الحفاظ على حرية الاختيار الواعي ومسؤوليته لدى كل قادر راشد.',
      bodyEn:
        'Islamic jurisprudence grounds accountability firmly in capacity, comprehension, and genuine freedom of action. Where severe illness, cognitive impairment, or real coercion overrides agency, moral blame lifts and ethical duty shifts toward protection and care. Recognizing that merciful boundary relieves crushing false guilt while preserving dignified responsibility for capable adults. Communities thrive best when clear expectations stay paired with compassionate realism—refusing both oppressive control that steals healthy choice and careless relativism that denies human moral agency.',
      citationIds: ['REF-T-009', 'REF-P-054'],
    },
  ],

  'M01.B02.C01.S01.A06': [
    {
      key: 'vulnerability_strength_note',
      headingAr: 'الاستعانة وطلب الدعم علامة نضج لا انكسار',
      headingEn: 'Seeking Support as Mature Strength Rather Than Defeat',
      epistemicTag: 'P',
      bodyAr:
        'أخطر الأخطاء التربوية تصوير القوة كإنكار للحزن أو امتناع عن طلب المساعدة عند الحاجة. وتثبت أبحاث المرونة النفسية أن القبول الصادق بمحدودية الطاقة والتواصل مع شبكة دعم موثوقة يعززان التعافي المتوازن دون انغلاق أو استسلام.',
      bodyEn:
        'One of the costliest cultural myths equates strength with silence, emotional numbness, and refusing assistance during overwhelm. Resilience research tells a steadier story: people adapt most effectively when they acknowledge genuine limits early, maintain daily routines, and lean on trustworthy relationships or qualified clinicians. Humility before vulnerability preserves dignity, prevents silent burnout, and transforms adversity into deeper empathy toward others walking through hardship.',
      citationIds: ['REF-P-082', 'REF-I-001'],
    },
  ],

  'M01.B02.C01.S01.A07': [
    {
      key: 'ibtila_anti_blame',
      headingAr: 'حظر ربط البلاء بالغضب الإلهي أو تقصير المتضرر',
      headingEn: 'Safeguarding Suffering Persons From Moral Blame',
      epistemicTag: 'I',
      bodyAr:
        'تحظر منهجية الزاهد تفسير مرض إنسان أو فقده أو أزمته النفسية بأنه عقوبة حتمية أو علامة على ضعف إيمانه. فالابتلاء سنة عامة تشمل الصالحين وغيرهم، ومواجهة الألم تحتاج إلى احتواء وتضامن وعلاج مناسب لا إلى محاكمات غيبية تضاعف الوجع وتكسر القلوب.',
      bodyEn:
        'Zahed’s editorial charter strictly prohibits interpreting a person’s illness, grief, disability, or financial loss as automatic proof of divine displeasure or spiritual failure. Across revealed tradition, hardship falls upon the righteous and struggling alike as an arena of endurance, mercy, and mutual solidarity. When a sufferer hears blame disguised as piety, emotional injury deepens. True compassion offers presence, practical relief, and appropriate medical or psychological care without claiming knowledge of unseen decrees.',
      citationIds: ['REF-I-001', 'REF-P-071'],
    },
  ],

  'M01.B02.C02.S01.A02': [
    {
      key: 'dignity_rights_implementation',
      headingAr: 'ترجمة الكرامة الأصيلة إلى ضمانات في التعليم والصحة والإدارة',
      headingEn: 'Translating Inherent Dignity Into Everyday Institutional Guarantees',
      epistemicTag: 'T',
      bodyAr:
        'لا تكتمل قيمة الحديث عن الكرامة الإنسانية ما لم تنعكس في سياسات واضحة تمنع الإهانة في الفصول الدراسية وأقسام المستشفيات وبيئات العمل. فالحق في الخصوصية والإنصات العادل والإنصاف عند الشكوى والأجر الكريم كلها تطبيقات ملموسة لمقاصد حفظ النفس والعرض والمال والعقل. وبذلك يتحول المبدأ الأخلاقي إلى معيار مساءلة يومي يحمي الضعيف من التعسف، ويزرع الطمأنينة في نسيج المجتمع كله.',
      bodyEn:
        'Speaking nobly about human dignity carries real force only when translated into concrete safeguards across classrooms, clinics, courts, and workplaces. Confidentiality in medical records, respectful classroom discipline, transparent complaint channels, fair wages, and protection from arbitrary shaming turn high ethical ideals into lived reality. Within classical legal-objective frameworks, protecting life, intellect, honor, family, and livelihood defines the minimum floor beneath which no authority or social custom may descend. Institutions that embed these protections curb misuse of power before harm compounds, fostering durable civic trust where citizens—especially the vulnerable—experience fairness not as a rare favor from the strong, but as an unshakeable baseline owed to every human being by virtue of creation. Ongoing public accountability ensures those protections survive shifts in leadership, economic pressure, or passing social trends—preserving equal dignity across every neighborhood and generation.',
      citationIds: ['REF-T-009', 'REF-E-002'],
    },
  ],

  'M01.B02.C02.S01.A03': [
    {
      key: 'istikhlaf_sustainable_work',
      headingAr: 'الوقاية من الاحتراق المهني بوصفها شرطًا لعمارة مستدامة',
      headingEn: 'Preventing Burnout as a Condition of Sustainable Stewardship',
      epistemicTag: 'P',
      bodyAr:
        'تُبيّن دراسات الاحتراق المهني أن استنزاف العاملين دون إنصاف أو راحة لا يضر بصحة الفرد وحدها، بل يُضعف جودة الخدمة والإتقان على المدى الطويل. لذلك يشمل مفهوم الاستخلاف الواعي حماية أوقات الراحة والأسر، وتوزيع الأعباء بعدل، وبناء مؤسسات تكافئ الأمانة والجودة بدل الاستنزاف المستمر.',
      bodyEn:
        'Research on occupational burnout demonstrates that relentless overwork without fairness, recognition, or restorative rest erodes both personal health and long-term quality of service. Sustainable stewardship rejects cultures that glorify exhaustion as proof of devotion. Fair workloads, protected family hours, clear ethical expectations, and honest dialogue about limits preserve human energy across decades—allowing craftspeople, educators, caregivers, and leaders to contribute meaningfully without sacrificing integrity, physical health, or the people entrusted to their care.',
      citationIds: ['REF-P-081', 'REF-P-074'],
    },
  ],

  'M01.B02.C02.S01.A04': [
    {
      key: 'falah_everyday_anchor',
      headingAr: 'مؤشرات يومية بسيطة للسكينة بين الطموح والرضا',
      headingEn: 'Simple Daily Anchors Balancing Ambition and Contentment',
      epistemicTag: 'I',
      bodyAr:
        'يتجلى التوازن بين الزهد والإنجاز في قرارات يومية هادئة: السعي الصادق في العمل دون بيع الضمير، والامتنان لما تحقق دون حسد لمن سبق، وتخصيص وقت ثابت للأسرة والصحة والعلم، والقدرة على النوم بقلب خالٍ من الضغينة والتزوير.',
      bodyEn:
        'Balanced flourishing between detachment and active effort becomes visible in ordinary choices: pursuing excellence honestly without compromising conscience, welcoming earned blessings without obsessive comparison, guarding daily hours for family, health, and learning, and resting at night free from deceit or corrosive resentment. Such quiet alignment fosters enduring meaning that neither economic volatility nor fleeting social praise can easily overturn, grounding ambition firmly in service, gratitude, and steady inner peace.',
      citationIds: ['REF-I-001', 'REF-P-056'],
    },
  ],

  'M01.B02.C02.S01.A05': [
    {
      key: 'environment_protective_factors',
      headingAr: 'قوة العوامل الوقائية والقدرة على تصحيح المسار بعد التجارب الصعبة',
      headingEn: 'Protective Factors and Lifelong Capacity for Repair',
      epistemicTag: 'P',
      bodyAr:
        'رغم عمق أثر الطفولة والبيئة الأسرية والظروف الاقتصادية في تشكيل العادات وتقدير الذات، فإن العلم الحديث يؤكد بقوة أن المسار الإنساني لا يتجمد عند نقطة النشأة. فوجود راشد داعم واحد، أو معلم أمين، أو مجتمع صحي يحفظ الكرامة، قد يعيد توجيه دفة النمو نحو الاستقرار والمرونة. وهذه الحقيقة تمنع الخطاب الحتمي المتشائم الذي يختزل الإنسان في ماضيه، وتدعو الأسر والمؤسسات إلى الاستثمار الدائم في البيئات الحاضنة الآمنة التي تفتح أبواب التعلّم والتعافي في كل عمر.',
      bodyEn:
        'While early attachment, household stability, and neighborhood conditions leave real marks on expectations, stress habits, and self-belief, developmental research firmly rejects bleak fatalism. Protective factors—a single reliable mentor, honest friendships, fair schooling, timely clinical care, and meaningful work—repeatedly bend challenging trajectories toward resilience and renewal. Brain plasticity and adult learning continue long past childhood, proving that harsh beginnings need not dictate an entire destiny. Families and civic institutions therefore carry dual hope and duty: preventing avoidable adversity during vulnerable years while investing patiently in healing environments capable of restoring dignity, competence, and trust at every stage of adult life. Steady community care multiplies individual effort, turning fragile sparks of courage into sustainable growth, honest vocation, and deeply rooted emotional security across generations. Compassion and realistic expectations keep every door to renewal open without minimizing early injury.',
      citationIds: ['REF-P-082', 'REF-P-084'],
    },
  ],

  'M01.B03.C01.S01.A01': [
    {
      key: 'ruh_applied_boundaries',
      headingAr: 'أثر ضبط مفهوم الروح في صيانة المرضى من الدجل والاستغلال',
      headingEn: 'How Clear Boundaries Protect Vulnerable Patients From Exploitation',
      epistemicTag: 'I',
      bodyAr:
        'يُعدّ ضبط الحديث عن الروح ضرورة وقائية مباشرة في العالم الواقعي؛ لأن الغموض والادعاءات غير الموثقة طالما استُغلت في سوق «العلاج الروحاني» العشوائي لإبعاد مرضى الاكتئاب أو الذهان أو الصرع عن أطبائهم المختصين. وحين يرسخ المدخل أن حقيقة الروح من علم الغيب المستأثر به، وأن التأثير الروحي المشروع يتجلى في الذكر والطمأنينة والمعنى دون ادعاء كشف غيبي أو تعطيل للتداوي المادي، تتعزز حصانة القارئ والأسرة أمام كل ممارسة تتاجر بالألم أو تُخضع الإنسان للوهم والتبعية.',
      bodyEn:
        'Maintaining crisp epistemic boundaries around the spirit serves an urgent protective purpose in everyday life. Ambiguity and inflated metaphysical claims have long fueled unregulated spiritual-healing markets that steer individuals living with depression, psychosis, epilepsy, or severe trauma away from evidence-based medical care. Affirming clearly that the essence of the spirit belongs to unseen divine knowledge—while authentic spiritual practice nurtures meaning, serenity, and moral grounding without magic claims or coercive dependency—arms families with vital discernment. Honest education rejects both bleak materialism that denies transcendent dignity and reckless superstition that trades on human suffering. True care honors both prayerful peace and qualified clinical treatment working respectfully in distinct, complementary roles without ever blurring accountability or patient safety. Communities that teach this disciplined clarity shield anxious relatives from predatory promises, protect children and elders from neglect disguised as devotion, and preserve genuine reverence for mystery alongside transparent medical responsibility. Clear boundaries also protect sincere religious counselors themselves, reminding them when compassionate listening must give way to urgent psychiatric or neurological referral without hesitation, defensiveness, or misplaced pride in solitary remedy.',
      citationIds: ['REF-I-001', 'REF-P-009'],
    },
  ],

  'M01.B03.C01.S01.A02': [
    {
      key: 'nafs_balanced_compassion',
      headingAr: 'تمييز محاسبة النفس البنّاءة عن جلد الذات المرضي',
      headingEn: 'Separating Constructive Self-Examination From Toxic Self-Condemnation',
      epistemicTag: 'T',
      bodyAr:
        'يفهم كثيرون الحديث عن «النفس الأمارة» و«المجاهدة» فهمًا قاسيًا ينتج شعورًا دائمًا بالعار والرفض الذاتي. غير أن القراءة التراثية الدقيقة مقرونة بعلم النفس الحديث تفرّق بوضوح بين المراجعة الموضوعية التي تحفّز الإصلاح والأمل، وبين التفكير الاجتراري العقيم الذي يشل الإرادة ويعمق الاكتئاب. فتربية النفس السليمة تبدأ بالصدق والرحمة معًا، وتُقدّم الخطوات العملية الهادئة على التوقعات الكمالية المرهقة.',
      bodyEn:
        'Classical warnings regarding unruly impulses are sometimes misread as a license for relentless shame and inner hostility. Yet careful heritage scholarship alongside contemporary personality and habit research draws a bright line between constructive self-examination and ruminative self-condemnation. Healthy discipline looks squarely at behavior, accepts accountability calmly, and takes realistic corrective steps anchored in hope. Toxic shame collapses identity into failure, draining motivation and worsening anxious or depressive loops. Balanced refinement treats the soul as a stewardship worthy of patient cultivation rather than an enemy to crush—pairing honest boundaries with gratitude, steady routines, and timely support whenever burdens outgrow solitary strength. Over years, that gentle firmness yields far deeper integrity and warmer relationships than rigid perfectionism driven by fear, guilt, or social comparison. Readers practicing patience with their own learning curve become markedly gentler toward others facing honest struggle.',
      citationIds: ['REF-T-008', 'REF-P-070'],
    },
  ],

  'M01.B03.C01.S01.A03': [
    {
      key: 'qalb_affect_regulation',
      headingAr: 'تكامل سكينة القلب مع مهارات تنظيم الانفعال والجهاز العصبي',
      headingEn: 'Aligning Spiritual Steadiness With Evidence-Based Emotion Regulation',
      epistemicTag: 'P',
      bodyAr:
        'عندما تتسارع نبضات القلب تحت وطأة القلق أو الغضب لا يتناقض التداوي بالذكر والتأمل مع ممارسة مهارات التنظيم الانفعالي الحديثة كإعادة التقييم المعرفي والتنفس الهادئ وطلب الاستشارة عند الحاجة. فالتفريق بين القلب المعنوي بوصفه مركز القيم والبصيرة وبين العضو الجسدي واستجاباته العصبية يمنح الإنسان أفقًا علاجيًا رحبًا، يزيل الحرج من استخدام الوسائل الطبية والمهارات السلوكية النافعة مع الحفاظ على عمق المعنى والسكينة الإيمانية. وكلما أدرك القارئ أن التوازن بين الرعاية الإيمانية والأدوات النفسية والبدنية يزيده رسوخًا وحكمة، قلّت حيرته أمام الأزمات الشديدة وتعلّم التعامل مع مشاعره بلطف وواقعية ومسؤولية متجددة.',
      bodyEn:
        'During acute anxiety, grief, or anger, spiritual steadiness and modern emotion-regulation strategies complement each other seamlessly without confusion. Distinguishing the symbolic moral heart—locus of meaning, intention, and compassion—from the biological organ and autonomic stress responses prevents harmful false dichotomies. Reappraisal, paced breathing, restorative sleep, and clinical support calm physiological arousal, making reflective discernment and sincere prayer far steadier. Empirical emotion-regulation models clarify how attention shifts, cognitive framing, and behavioral choices reshape distress trajectories over time. Holding both languages in honest harmony frees believers from guilt when seeking therapy or medication while anchoring daily regulation inside humane purpose, gentleness, and resilient inner quiet. Practiced patiently inside families and peer circles, these combined habits nurture steadier judgment, warmer empathy, and lasting composure under demanding pressures. Rather than competing for authority, sound physiology and sincere inner devotion reinforce one another continuously, turning overwhelming emotional waves into manageable signals inviting wisdom, honest reflection, practical help, and timely medical care whenever symptoms linger across weeks and interfere with daily peace.',
      citationIds: ['REF-P-083', 'REF-I-001'],
    },
  ],

  'M01.B03.C01.S01.A04': [
    {
      key: 'aql_everyday_discernment',
      headingAr: 'تنمية التفكير النقدي والتمهل قبل الحكم في عصر الضجيج الرقمي',
      headingEn: 'Cultivating Slow Discernment Inside Noisy Information Ecosystems',
      epistemicTag: 'P',
      bodyAr:
        'في بيئة رقمية تضخ الأخبار السريعة والانفعالات الحادة، تصبح وظيفة العقل التريث والتثبت ومراجعة التحيزات المعرفية أكثر إلحاحًا من أي وقت مضى. ويبدأ ذلك بخطوات ملموسة: التمييز بين الخبر والموقف الشخصي، وفحص مصدر المعلومة قبل إعادة نشرها، والاعتراف بإمكان الخطأ عند ورود دليل أقوى. كما أن العقل السليم يستثمر الحوار الهادئ والشورى مع أهل الخبرة ليكتشف زوايا غائبة عنه، وبذلك يصون كرامته الفكرية ويحمي مجتمعه من الاستقطاب والتضليل والشائعات التي تفسد الثقة وتؤذي الأبرياء. وبناء هذه الثقافة في المدارس والجامعات والإعلام يحول التفكير النقدي إلى فضيلة أخلاقية تحفظ الحقوق وتهدّئ الخلاف وتعين الأجيال الصاعدة على اتخاذ قرارات واعية ومتزنة؛ فالتثبت قبل النشر عبادة عقلية وخلقية تصون كرامة الناس وتحول دون انتشار الأذى.',
      bodyEn:
        'Inside digital environments driven by rapid outrage and constant distraction, disciplined reasoning requires deliberate slowing down. Cognitive research on dual-process judgment shows how readily fast intuition accepts vivid rumors or confirms existing bias unless reflective scrutiny intervenes. Everyday intellectual hygiene begins with simple habits: separating factual reporting from commentary, verifying primary sources before amplifying claims, and revising conclusions openly when stronger evidence appears. Collaborative consultation with diverse, trustworthy minds exposes blind spots no lone thinker catches unaided. Nurturing that calm discernment safeguards civic trust, shields innocent reputations from careless accusations, and honors intellect as a disciplined steward of fairness, truth, and human welfare. Embedded in classrooms, journalism, and household debate, reflective thinking turns disagreement from hostile theater into genuine shared discovery—building intellectual honesty resilient against rumors, tribal hostility, sensational framing, and manipulative persuasion across every sphere of public, professional, academic, and private decision-making for future generations to inherit.',
      citationIds: ['REF-P-075', 'REF-T-014'],
    },
  ],

  'M01.B05.C01.S01.A09': [
    {
      key: 'heritage_comparison_matrix',
      headingAr: 'ضوابط قراءة النصوص التراثية في سياقها التاريخي دون إسقاط',
      headingEn: 'Reading Classical Texts in Context Without Anachronism',
      epistemicTag: 'I',
      bodyAr:
        'تقتضي الأمانة المنهجية وضع كل مصنَّف تراثي في عصره ومعجمه وأدوات ملاحظته. فحين نقرأ تصنيف أبي زيد البلخي أو تحليل المحاسبي أو ابن حزم، نحتفي بسبقهم في التبصر الإنساني دون إلباسهم مصطلحات قياس عصبي حديث لم تعرفه عصورهم، ودون إغفال الملاحظات الاجتماعية التي قد تكون تأثرت بأعراف زمانهم. هذا الإنصاف يتيح جوارًا علميًا رصينًا يجمع بين الأصالة واليقظة النقدية، ويمنح الباحثين الشباب نموذجًا قابلًا للتطبيق في مقارنة المدارس الفكرية بصدق وتواضع ومنهجية واضحة.',
      bodyEn:
        'Responsible comparative scholarship situates every classical treatise inside its historical vocabulary, audience, and available tools of observation. Honoring early pioneers such as al-Balkhi, al-Muhasibi, Ibn Miskawayh, or Ibn Hazm requires neither projecting modern neuroimaging terms backward onto medieval prose nor ignoring cultural norms that shaped specific illustrations of their era. Equally important, contemporary theories undergo the same critical transparency—distinguishing replicated mechanisms from local cultural bias. That balanced two-way scrutiny models intellectual honesty for emerging scholars, inviting constructive dialogue between heritage insight and modern evidence while protecting readers against both nostalgic triumphalism and dismissive presentism across psychology, ethics, and education. Documenting exact editions, primary quotes, and clear limits of comparison ensures future researchers can verify every step independently and build cumulative knowledge free from slogan-driven distortion. Above all, patience with unresolved tensions teaches scholars to wait honestly for stronger data rather than forcing premature harmony, false equivalence, or unnecessary hostility between distinct fields of human inquiry, classical wisdom, and clinical ethical care.',
      citationIds: ['REF-P-009', 'REF-I-001'],
    },
  ],

  'M02.B02.C01.S01.A01': [
    {
      key: 'needs_sleep_social_ties',
      headingAr: 'أهمية النوم الصحي والروابط الاجتماعية بوصفهما حاجتين لا رفاهيتين',
      headingEn: 'Sleep Health and Social Connection as Core Survival Needs',
      epistemicTag: 'P',
      bodyAr:
        'أثبتت مراجعات الصحة العامة الحديثة أن جودة النوم وانتظامه، ودفء الروابط الاجتماعية المأمونة، ليست كماليات ثانوية تُؤجَّل لما بعد الإنجاز؛ بل هي دعائم حيوية مباشرة تنعكس على المناعة والمزاج والانتباه وطول العمر الصحي. ومن ثم فإن الثقافة التي تفاخر بالسهر المزمن أو تعوّد الناس على الوحدة الرقمية تناقض فطرة البدن والنفس معًا. وبالمقابل فإن تنظيم البيت ليكون بيئة للراحة واللقاء الصادق والرعاية المتبادلة يحقق حماية وقائية شاملة قبل ظهور الأزمات المزمنة، ويمنح الأبناء نموذجًا متزنًا للحياة اليومية الصحية المستقرة.',
      bodyEn:
        'Modern public health syntheses show beyond reasonable doubt that restorative sleep quality and trustworthy social belonging operate as core biological needs rather than optional luxuries saved for spare weekends. Chronic sleep disruption impairs attention, emotional steadiness, metabolic balance, and judgment, while sustained loneliness elevates mortality risk comparably to major established medical hazards. A culture glorifying endless late-night hustle or replacing live friendship with shallow scrolling quietly undermines human resilience. Structuring household rhythms around protected sleep windows, shared meals, respectful presence, and reliable community ties delivers profound preventive protection—preserving vitality, emotional stability, and clearer moral judgment long before avoidable exhaustion deepens into costly crisis. Clinicians and educators increasingly treat sleep routines and social connectedness as primary pillars of preventive mental health rather than afterthoughts. Investing small, consistent efforts in evening quiet, screen boundaries, and faithful neighborhood relationships pays lifelong dividends in mood, memory, immunity, and mutual care. Protecting rest and companionship affirms human dignity in concrete daily practice, honoring body and soul together as entrusted gifts worthy of steady, patient stewardship across every stage of family and civic life.',
      citationIds: ['REF-P-088', 'REF-P-089'],
    },
  ],

  'M02.B03.C01.S01.A01': [
    {
      key: 'kibr_leadership_safety',
      headingAr: 'أثر الكِبر والتعالي في تدهور القيادة والبيئات الأسرية والمهنية',
      headingEn: 'How Arrogance Erodes Psychological Safety in Homes and Teams',
      epistemicTag: 'P',
      bodyAr:
        'حين يتغلغل الكبر في سلوك صاحب القرار — سواء في البيت أو الإدارة أو العمل الدعوي — تنطفئ الأصوات الناصحة سريعًا، ويسود الخوف من قول الحقيقة أو الإبلاغ عن الأخطاء المبكرة. ويقود ذلك حتمًا إلى تضخم الأخطاء التنظيمية والأسرية وتراكم المظالم الصامتة. أما التواضع العملي، القائم على قبول النقد البنّاء والاعتراف بحدود المعرفة ومنح الآخرين حق الاعتراض المحترم، فيحمي القائد ومن حوله على السواء، ويبني بيئات آمنة تثمر الإبداع والصدق والتعاون المستدام. ولا يُعدّ الاعتذار الصريح أمام الفريق ضعفًا، بل دليل نضج وجدارة أخلاقية تعزّز الاحترام العميق وتحمي الثقة المؤسسية من التآكل الصامت.',
      bodyEn:
        'Whenever arrogance enters leadership—whether inside a household, classroom, clinic, or organization—honest feedback quickly disappears. Fear replaces psychological safety, early mistakes go unreported, and loyal voices quiet down to avoid ridicule or retaliation. Empirical research on power and narcissism warns how swiftly unchecked status blinds decision-makers to real risks while eroding collective morale and fairness. Grounded humility offers a practical antidote: welcoming respectful dissent, crediting shared effort generously, owning missteps publicly, and judging every view on evidence rather than rank. That steady posture shields institutions from silent decay while cultivating communities where dignity, truth-telling, and mutual trust genuinely flourish together. Regular accountability loops, transparent standards, and listening first to those least able to retaliate keep authority tethered to service rather than ego—turning leadership into trustworthy stewardship rather than fragile theater. Over time, humble leaders retain deeper loyalty, wiser counsel, fairer workplaces, stronger teams, and markedly clearer judgment under sustained crisis, public scrutiny, or demanding relational pressure in daily life.',
      citationIds: ['REF-P-063', 'REF-P-068'],
    },
  ],

  'M02.B04.C01.S01.A01': [
    {
      key: 'tawbah_relapse_framework',
      headingAr: 'إدارة لحظات العثرة والانتكاس بروح عملية تمنع اليأس',
      headingEn: 'A Practical Framework for Navigating Setbacks Without Despair',
      epistemicTag: 'P',
      bodyAr:
        'يمثل الخوف من تكرار الخطأ أحد أبرز أسباب الاستسلام المبكر؛ حيث يظن المرء أن تعثره يلغي كل تقدمه السابق. وتُبيّن دراسات تغيير السلوك والعادات أن العثرة العابرة تختلف جذريًا عن النكسة الشاملة متى قوبلت بتحليل هادئ لمثيراتها البيئية وعودة سريعة للروتين الصحيح. وعندما ينضم إلى هذا الوعي صدق التوبة وطلب العون من الله وتقديم حقوق المتضررين بوضوح، يتحول السقوط نفسه إلى درس يعمّق الحكمة ويبقي باب الإصلاح والرحمة مفتوحًا دائمًا أمام كل إنسان مهما طال تعثره أو تعقّدت ظروفه السابقة. وهكذا يغدو التعافي رحلة بناء تدريجي لا اختبارًا قاسيًا ينتهي عند أول خطأ، وتتحول المسؤولية الصادقة إلى طاقة أمل وتجديد يومي ثابت.',
      bodyEn:
        'Fear of repeating a past fault ranks among the primary triggers of premature surrender; people mistakenly assume one slip erases months of genuine effort. Habit-change and relapse-prevention studies draw a decisive line between a temporary lapse and full abandonment. When treated calmly as diagnostic feedback—identifying fatigue, isolation, or triggering settings and returning promptly to constructive routines—setbacks actually refine long-term resilience. Pairing honest repentance and practical restitution with realistic environmental adjustments turns guilt into forward motion rather than paralyzing shame. Forgiveness grounded in accountability restores dignity and keeps the horizon of ethical renewal genuinely open throughout every season of human life. Practical recovery plans add concrete safeguards: keeping trusted mentors informed, replacing high-risk cues with healthy alternatives, celebrating modest weekly consistency, and seeking licensed therapeutic support whenever compulsive patterns outpace solitary resolve. Over months of patient return, honest correction gradually reshapes identity around steadiness, integrity, humility, and enduring gratitude rather than fragile pride or chronic regret. That steady rhythm teaches communities to welcome repair gracefully rather than trapping struggling people permanently inside past mistakes. Honest hope builds stronger character than fear ever could, sustaining real change across demanding years, quiet routines, and ordinary daily moral tests alike with enduring patience and compassion.',
      citationIds: ['REF-P-085', 'REF-P-070'],
    },
  ],

  'M02.B04.C02.S01.A01': [
    {
      key: 'accountability_translation_note',
      headingAr: 'دقة نقل المصطلحات عند الترجمة والمقارنة بين العربية والإنجليزية',
      headingEn: 'Terminological Care Across Arabic and English Psychological Registers',
      epistemicTag: 'I',
      bodyAr:
        'تقتضي أمانة الترجمة العلمية ألا تُساوى ألفاظ «المحاسبة» و«الرضا» و«التوكل» بصورة آلية مع مصطلحات قياس سريرية مثل الوعي التام أو الرضا المعرفي أو الكفاءة الذاتية، فلكل حقل غايته وأدواته. وتفيد الملاحظة التعريفية المختصرة في حفظ الدقة للقارئ ثنائي اللغة وتفادي الخلط المفاهيمي في الأبحاث والتربية.',
      bodyEn:
        'Careful bilingual scholarship resists collapsing classical concepts such as muhasabah, rida, and tawakkul directly into clinical constructs like self-monitoring, cognitive reappraisal, mindfulness, or perceived locus of control. Surface overlap can invite fruitful dialogue, yet each vocabulary serves distinct aims, measurement boundaries, and moral horizons. Brief definitional annotations help translators, educators, and researchers compare frameworks faithfully—honoring empirical precision alongside spiritual depth without shrinking either tradition into a distorted mirror of the other.',
      citationIds: ['REF-I-001', 'REF-P-060'],
    },
  ],

  'M08.B02.C01.S01.A01': [
    {
      key: 'truthfulness_research_note',
      headingAr: 'خلاصة بحثية وتطبيقية: صيانة الثقة العامة والخاصة',
      headingEn: 'Applied Research Note: Sustaining Private and Civic Trust',
      epistemicTag: 'P',
      bodyAr:
        'تشير نظرية الافتراض الافتراضي للصدق إلى أن التعاون الإنساني اليومي يتكئ أساسًا على افتراض متبادل بحسن النية ما لم تظهر قرائن موضوعية واضحة على الخداع؛ ولذلك فإن كل كذبة متعمدة لا تؤذي ضحيتها المباشرة فحسب، بل تثقل كلفة التحقق والثقة في المجتمع بأسره. وحين يغدو الصدق اختيارًا ثابتًا في الأقوال والمواعيد والاعتذار، يتحول إلى رصيد أخلاقي واجتماعي يصون الأسرة والمهنة والقضاء معًا.',
      bodyEn:
        'Truth-default theory highlights why everyday cooperation depends so heavily on a baseline presumption of honesty unless clear evidence signals deception. Every deliberate falsehood therefore imposes a hidden tax extending beyond its immediate victim—forcing families, teams, and institutions into costly vigilance and eroded trust. Committing steadily to factual speech, transparent promises, fair corrections, and compassionate discretion protects both individual conscience and collective resilience. Across private life and civic institutions alike, durable honesty remains the quiet infrastructure making justice, collaboration, and lasting peace genuinely sustainable.',
      citationIds: ['REF-P-080', 'REF-I-001'],
    },
  ],
};
