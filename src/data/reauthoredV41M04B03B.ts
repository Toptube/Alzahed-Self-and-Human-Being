import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M04.B03 (Part B: A06–A10)
 * Adolescence & Youth — Peer Pressure, Responsibility, Decision Skills, Digital Life, Dialogue & Mentorship.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع الحفاظ على تاريخ البصمات السابقة وتحديث البنية العلمية والتوثيقية.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, preserving prior baseline history while upgrading scholarly depth and citation alignment.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M04_B03_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M04.B03.C01.S01.A06': {
    articleId: 'M04.B03.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح آليات ضغط الأقران الإيجابي والسلبي ويمد الشاب بمهارات الصمود الواعي.',
      importanceEn: 'Explains mechanisms of positive and negative peer influence and builds skills for principled refusal.',
      scopeAr: 'علم نفس الامتثال، التأصيل التراثي للثبات الأخلاقي، مهارات الرفض اللبق، ودور البيئة الأسرية.',
      scopeEn: 'Conformity psychology, classical ethics of moral steadiness, poised refusal skills, and family protective factors.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وقائي وتطبيقي محوري ضمن قضايا المراهقة والشباب.',
      sizeRationaleEn: 'Key preventive and applied subtopic for adolescent life.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'peer_influence_dual_nature',
        headingAr: 'قوة الأقران بين التأثير البنّاء والضغط الموجّه للانحراف',
        headingEn: 'Dual Nature of Peer Influence: Growth and Conformity Pressure',
        epistemicTag: 'I',
        bodyAr:
          'لا يصح التعامل مع تأثير الأقران بوصفه خطرًا خالصًا، إذ تدفع الجماعة الصالحة الشاب كثيرًا إلى الجد في الدراسة وممارسة الرياضة والعمل التطوعي والالتزام بالقيم النبيلة. غير أن الوجه السلبي يظهر حين يتحول قبول الجماعة إلى شرط قاهر يضطر الفرد معه إلى التخلي عن قناعاته أو المجازفة بسلامته لتجنب السخرية أو النبذ. وفهم هذه الطبيعة المزدوجة ينقل التربية من محاولة عزل اليافع عن مجتمعه — وهو مسعى غير واقعي ومضر — إلى تدريبه على فرز التأثيرات وتمييز المنافسة الإيجابية التي تبني الهمة من الضغط القسري الذي يستلب الإرادة.',
        bodyEn:
          'Peer influence should never be framed purely as a threat, because constructive groups powerfully encourage academic diligence, athletics, volunteer service, and steady ethics. Its harmful side emerges when belonging turns into a coercive price tag demanding that young people betray personal convictions or endanger their safety simply to evade mockery or exclusion. Recognizing this dual reality moves education beyond futile attempts at social isolation toward cultivating sharper discernment: teaching youth to distinguish energizing encouragement from manipulative conformity that erodes genuine agency.',
        citationIds: ['REF-I-001', 'REF-P-005'],
      },
      {
        key: 'psychology_of_conformity',
        headingAr: 'التفسير النفسي للامتثال الاجتماعي وتسرع القرار الجماعي',
        headingEn: 'Psychological Drivers of Conformity and Group Risk-Taking',
        epistemicTag: 'P',
        bodyAr:
          'تبيّن الأبحاث النمائية أن حضور الأقران يرفع من استجابة دوائر المكافأة في ذهن المراهق ويزيد احتمال المجازفة مقارنة بمواقف اتخاذ القرار المنفرد، لا لأن اليافع يجهل المخاطر نظريًا، بل لأن الوزن العاطفي للقبول الفوري والخشية من الظهور بمظهر الضعيف يتغلبان أحيانًا على التقدير الهادئ للعواقب. كما يعمل الضغط غير المباشر عبر محاكاة الأسلوب والمزاح الساخر أحيانًا بقوة أكبر من التحريض الصريح. ويعني هذا الفهم أن تذكير الشاب بالقواعد العامة وحده لا يكفي، بل لا بد من التمرّن المسبق على سيناريوهات واقعية تخفف المفاجأة لحظة الاختبار الاجتماعي.',
        bodyEn:
          'Developmental research shows that peer presence amplifies reward sensitivity and heightens risk-taking compared with solitary choice—not because adolescents fail to know the rules abstractly, but because the immediate emotional payoff of acceptance and fear of looking weak can override calm weighing of consequences. Subtle cues such as teasing, silent disapproval, or trend imitation often exert stronger pull than overt demands. Consequently, reciting abstract rules alone rarely protects youth; rehearsing realistic scenarios beforehand lowers surprise and bolsters composure right when social pressure peaks.',
        citationIds: ['REF-P-005', 'REF-P-017'],
      },
      {
        key: 'classical_moral_independence',
        headingAr: 'التمييز بين الثبات على المبدأ وبين التبعية العمياء في التراث',
        headingEn: 'Moral Steadiness Versus Blind Conformity in Classical Ethics',
        epistemicTag: 'T',
        bodyAr:
          'رسّخت كتب الأخلاق التراثية عند ابن مسكويه وابن حزم قاعدة واضحة مفادها أن كرامة الإنسان الحقيقية تقوم على تحرره من إغراء التقليد الفاسد وخضوعه لما يوافق العدل والحق ولو قلّ السائرون فيه. فالقوة المعنوية ليست في الصخب أو التظاهر بالصلابة أمام الناس، بل في القدرة على امتلاك زمام النفس حين يميل المحيط إلى العبث أو الأذى. ويغرس هذا التصور في نفس الشاب عزةً هادئة تقلل من رهبته أمام نظرات السخرية، وتحوله من مستقبل سلبي للتوجهات العابرة إلى عنصر مؤثر يحفظ ميزان مجموعته.',
        bodyEn:
          'Classical ethical treatises by thinkers such as Ibn Miskawayh and Ibn Hazm anchored true dignity in freedom from corrupt imitation, honoring fidelity to justice and truth even when standing apart from the crowd. Moral strength does not lie in loud bravado or tough posturing; it rests in quiet self-command when surrounding voices drift toward harm or carelessness. Internalizing that ideal nurtures calm self-respect that dulls the sting of ridicule, turning a young person from a passive mirror of passing trends into a steadying influence among peers.',
        citationIds: ['REF-T-003', 'REF-T-004'],
      },
      {
        key: 'practical_refusal_skills',
        headingAr: 'مهارات الرفض اللبق وبناء الجرأة الاجتماعية المنضبطة',
        headingEn: 'Practical Refusal Skills and Poised Assertiveness',
        epistemicTag: 'I',
        bodyAr:
          'تتطلب مقاومة الضغط الاجتماعي عبارات جاهزة وبسيطة يسهل نطقها بثقة دون الحاجة إلى الدخول في جدال حاد أو إهانة الآخرين. فالموقف الهادئ الذي يجمع بين قصر الجملة وثبات النبرة وتغيير الموضوع أو الانصراف المؤقت يحبط غالبًا محاولات الاستدراج الساخرة. كما يساعد الاتفاق الأسري المسبق على إشارة نجاة أو خطة خروج آمنة الشابَ في المغادرة دون حرج علني إذا تصاعد الخطر. ومع الممارسة المتكررة يكتشف اليافع أن احترام الذات يولد هيبة حقيقية تجبر الأقران في كثير من الأحيان على التراجع وتقدير موقفه.',
        bodyEn:
          'Resisting group pressure becomes far easier when young people carry concise, natural phrasing ready for tense moments—avoiding heated lecturing or insulting peers. A calm reply pairing brevity with steady tone, shifting the activity, or stepping away early defuses most teasing and persistence. Quiet pre-arranged family exit plans also allow youth to leave unsafe gatherings without public embarrassment. Over time, repeated practice reveals that consistent self-respect commands genuine regard, prompting many peers to back down and respect firm personal boundaries.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'family_shield_and_belonging',
        headingAr: 'دور الأسرة والبدائل الإيجابية في إضعاف قابلية الانقياد',
        headingEn: 'Strengthening Resistance Through Belonging and Positive Venues',
        epistemicTag: 'I',
        bodyAr:
          'كلما شعر الشاب بالقبول والمكانة داخل أسرته وفي محيط آمن من النوادي العلمية أو الرياضية أو التطوعية، قلّ جوعه العاطفي للبحث عن القبول بأي ثمن في مجموعات ضاغطة. وتبدأ الوقاية الحقيقية من الإنصات الدافئ الذي يتيح له رواية المواقف المحرجة التي تعرض لها دون خوف من العقاب السريع، بحيث يتحول المنزل إلى مرجع استشاري مأمون. وبذلك لا يواجه اليافع ضغط الأقران وحيدًا، بل محاطًا بقيم واضحة وثقة ذاتية متنامية وخيارات اجتماعية رحبة تحفظ كرامته وتدعم نموه.',
        bodyEn:
          'The more deeply a young person experiences belonging and significance within family life and constructive venues—science clubs, sports teams, or service initiatives—the less desperate they become for approval at any cost inside risky cliques. Real prevention begins with non-punitive listening that lets adolescents recount awkward pressures without fearing instant blowback, making home a trusted sounding board. Supported by steady values, growing self-confidence, and healthy communities, youth never face peer pressure alone.',
        citationIds: ['REF-I-001', 'REF-T-003'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-005', 'REF-P-017', 'REF-T-003', 'REF-T-004'],
  },

  'M04.B03.C01.S01.A07': {
    articleId: 'M04.B03.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسخ مفهوم المسؤولية الفردية والمجتمعية بوصفه عماد النضج الحقيقي والكفاءة الذاتية لدى الشباب.',
      importanceEn: 'Grounds personal and civic responsibility as the pillar of real maturity and self-efficacy in youth.',
      scopeAr: 'التكليف القرآني، ضبط النفس والكفاءة الذاتية، التراث الأخلاقي، التدرج العملي والوقاية من لوم الذات المدمر.',
      scopeEn: 'Moral accountability, self-control and self-efficacy, classical ethics, gradual ownership, and avoiding harsh self-blame.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تربوي تطبيقي يعزز النضج العملي والمبادرة.',
      sizeRationaleEn: 'Applied developmental subtopic building practical ownership and maturity.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'meaning_of_responsibility',
        headingAr: 'المسؤولية بين حمل الأمانة والوقوع في ثقافة الأعذار',
        headingEn: 'Responsibility as Stewardship Versus Habitual Blame-Shifting',
        epistemicTag: 'I',
        bodyAr:
          'تقاس مرحلة الشباب على وجه الحقيقة بمدى استعداد الإنسان لمغادرة موقع المتفرج الشاكي إلى موقع الفاعل الذي يقر بدوره في صناعة اختياراته وتصحيح أخطائه. ولا تعني المسؤولية الكمال المستحيل أو تحمل أعباء الآخرين بظلم، بل تعني وعي الفرد بما يملكه من قدرة فعلية على التصرف، ثم الوفاء بالالتزامات اليومية وتقبل النتائج بروح واقعية. ويتعاظم خطر التسويف ولوم الظروف حين يتأخر تدريب الشاب على المبادرة، فتبدو الحياة سلسلة من ردود الأفعال القلقة لا مسارًا واعيًا يصنعه باختيارات متزنة.',
        bodyEn:
          'Youthful maturity is genuinely measured by willingness to step out of passive complaint and into accountable action—owning one’s choices and repairing mistakes. Responsibility never demands impossible perfection or unfairly carrying burdens belonging to others; it means recognizing the sphere of action genuinely within one’s reach, honoring ordinary commitments, and accepting consequences realistically. When training in ownership is delayed, procrastination and habitual blame-shifting take root, shrinking life into anxious reactions instead of a purposeful path shaped by deliberate steps.',
        citationIds: ['REF-I-001', 'REF-P-015'],
      },
      {
        key: 'quranic_accountability_framework',
        headingAr: 'التأصيل القرآني لمبدأ الأمانة والمسؤولية الفردية',
        headingEn: 'Quranic Foundations of Trust and Personal Accountability',
        epistemicTag: 'Q',
        bodyAr:
          'يربط الخطاب القرآني كرامة الإنسان مباشرة بمبدأ المساءلة الحرة؛ فالنفس البشرية مكلفة بما في وسعها لا فوق طاقتها، وكل إنسان يحصد أثر سعيه ولا يُظلم بحمل وزر غيره. وهذا التأصيل المزدوج يجمع بين العظمة والرحمة معًا: إذ يرتفع بالشاب فوق التخاذل والاستصغار ليجعله أهلًا لحمل الأمانة والمشاركة في عمارة الأرض، وفي الوقت ذاته يرفع عنه القلق المرضي والكمال القهري بتقرير مبدأ الوسع والطاقة. ويفصل المنهج التحريري المنضبط هذا البعد الأخلاقي عن نظريات الدافعية الحديثة مع إظهار تكاملهما في دعم الصحة النفسية.',
        bodyEn:
          'The Quran links human dignity directly with fair moral accountability: people are entrusted only within their capacity and answer for their own striving rather than carrying another’s blame. This dual anchor marries elevation with mercy. It lifts young people above apathy by honoring them as trustworthy stewards capable of meaningful contribution, while relieving crushing perfectionism through explicit recognition of human limits. Careful editorial method honors this ethical framework alongside modern motivation science without collapsing one into the other.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'self_control_and_efficacy',
        headingAr: 'الكفاءة الذاتية وضبط النفس في الأدبيات النفسية المعاصرة',
        headingEn: 'Self-Efficacy and Self-Control in Empirical Psychology',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث الكفاءة الذاتية أن إيمان الشاب بقدرته على إنجاز المهام وإدارة التحديات لا يتكوّن عبر الشعارات التشجيعية الفارغة، بل عبر خبرات نجاح متدرجة وحقيقية يلمس فيها أثر مجهوده الشخصي. كما تشير دراسات نموذج ضبط النفس إلى أن تنظيم الرغبات وتأجيل الإشباع الفوري مهارة تُبنى وتُستنزف؛ فترتيب البيئة وتقليل المشتتات وأخذ قسط كافٍ من الراحة كلها عوامل ترفع القدرة على الالتزام اليومي. وكلما مارس الشاب هذه العادة في مهمات صغيرة واضحة، تعمقت ثقته في قدرته على مواجهة قرارات أكبر في الدراسة والعمل والحياة الأسرية.',
        bodyEn:
          'Self-efficacy research establishes that belief in one’s ability to handle challenges rarely grows from empty pep talks; it develops through real, graded mastery experiences where personal effort visibly produces results. Studies on self-control similarly reveal that regulating impulses and delaying immediate gratification draws on finite resources supported by smart habits—clearing distractions, structuring routines, and protecting rest all strengthen follow-through. As youth practice reliability across modest daily duties, confidence steadily expands to match larger academic, vocational, and family commitments.',
        citationIds: ['REF-P-087', 'REF-P-055'],
      },
      {
        key: 'classical_ethics_of_duty',
        headingAr: 'تربية الهمة وحفظ العهد في الفكر الأخلاقي الكلاسيكي',
        headingEn: 'Steadiness of Purpose and Honoring Commitments in Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يبرز في أدب الأخلاق التراثي اهتمام لافت بتحويل الفضيلة من معرفة نظرية إلى التزام عملي متكرر يرسخ في النفس كملكة ثابتة. فالوفاء بالمواعيد وإتقان العمل وحفظ الأمانة القولية والمادية والاعتذار عند التقصير ليست مجرد كماليات تجميلية، بل هي تمارين عملية تصقل الإرادة وتمنح صاحبها مصداقية اجتماعية راسخة. كما ينبّه التراث إلى مخاطر الغلو في تأنيب الذات عند الإخفاق، داعيًا إلى استبدال اليأس السلبي بمحاسبة هادئة تعقبها خطوة إصلاح محددة.',
        bodyEn:
          'Classical moral writing places unmistakable emphasis on moving virtue out of abstract theory into repeated daily conduct that matures into stable character. Keeping appointments, completing work diligently, honoring spoken and material trusts, and apologizing promptly for shortfalls serve as practical exercises that train willpower and earn lasting social credibility. At the same time, heritage authors warn against destructive self-loathing after setbacks, favoring calm self-review linked directly to concrete corrective action.',
        citationIds: ['REF-T-003', 'REF-P-017'],
      },
      {
        key: 'building_daily_ownership',
        headingAr: 'منهجية التدرج في بناء المسؤولية داخل البيت والمدرسة',
        headingEn: 'Practical Gradual Ownership at Home and School',
        epistemicTag: 'I',
        bodyAr:
          'يُعاق نمو المسؤولية حين يتدخل الكبار باستمرار لإنقاذ الشاب من كل نتيجة طبيعية لتقصيره البسيط، أو حين يُكلّف بمهام ضخمة تفوق استعداده دفعة واحدة. وتنجح التربية المتزنة حين توزع المهام بصورة واضحة ومحددة الزمن تشمل شؤون العناية الشخصية والالتزام الدراسي والمشاركة في مهام البيت وخدمة المجتمع. ومع كل التزام ينجزه الشاب تُعزَّز صورته بوصفه إنسانًا يُعتمد عليه ويستحق الاحترام، مما ينتقل به تدريجيًا من التبعية الطفولية إلى الرجولة والأنوثة الواعية النافعة.',
        bodyEn:
          'Ownership stalls whenever adults rush to shield youth from every modest consequence of neglect—or dump overwhelming duties on them without preparation. Balanced upbringing assigns clear, time-bound responsibilities spanning personal care, study discipline, household upkeep, and modest community service. Each faithfully completed obligation reinforces a young person’s identity as someone dependable and respected, smoothing the steady journey from childhood dependency into capable, generous adulthood.',
        citationIds: ['REF-I-001', 'REF-P-087'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-015', 'REF-Q-001', 'REF-T-009', 'REF-P-087', 'REF-P-055', 'REF-T-003', 'REF-P-017'],
  },

  'M04.B03.C01.S01.A08': {
    articleId: 'M04.B03.C01.S01.A08',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يزود الشباب بإطار عملي ومتوازن لاتخاذ القرارات الشخصية والدراسية والمهنية دون اندفاع أو شلل.',
      importanceEn: 'Equips youth with a practical, balanced framework for academic, personal, and career choices without impulse or paralysis.',
      scopeAr: 'التحيزات الإدراكية، المشورة والاستخارة ضمن الفصل المعرفي، إدارة الندم، وتدرج التدريب على الاختيار.',
      scopeEn: 'Cognitive biases, counsel and measured deliberation, handling regret, and staged decision practice.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل مهاري ومعرفي مهم لتأهيل الشباب لمفترقات الحياة.',
      sizeRationaleEn: 'Applied cognitive subtopic preparing youth for key life crossroads.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'crossroads_of_youth',
        headingAr: 'أهمية مهارة اتخاذ القرار في مفترقات الشباب الحاسمة',
        headingEn: 'Why Structured Decision Skills Matter at Youth Crossroads',
        epistemicTag: 'I',
        bodyAr:
          'يتزامن مطلع الشباب مع سلسلة متلاحقة من الاختيارات المؤثرة في التخصص الدراسي والرفقة وإدارة المال والوقت والمستقبل المهني. ويضيع كثير من الطاقات بين خطأين متقابلين: الاندفاع العاطفي السريع الذي يتبع الحماس اللحظي أو تقليد الأقران دون فحص للمعطيات، والتردد المزمن الذي يخشى أي مخاطرة فينتهي بالهروب أو ترك الآخرين يقررون نيابة عنه. ومهارة اتخاذ القرار ليست موهبة غامضة يولد بها البعض، بل نظام تفكير متعلم يجمع بين هدوء التقدير وواقعية المعلومات والمرونة في المراجعة بعد الاختيار.',
        bodyEn:
          'Early adulthood brings a rapid sequence of consequential choices around academic fields, friendships, finances, daily habits, and emerging vocations. Young people often lose momentum between two opposite traps: impulsive decisions chased under momentary enthusiasm or peer imitation, and chronic hesitation paralyzed by fear of choosing imperfectly until others decide by default. Sound decision-making is not a mysterious gift; it is a learnable practice uniting calm framing, realistic evidence, and readiness to adjust course thoughtfully as new facts appear.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'cognitive_limits_and_biases',
        headingAr: 'تأثير الانفعال والتحيزات المعرفية في جودة التقدير',
        headingEn: 'How Emotion and Cognitive Shortcuts Distort Judgment',
        epistemicTag: 'P',
        bodyAr:
          'تكشف دراسات الإدراك والسلوك أن العقل البشري تحت الضغط أو الاستعجال يلجأ إلى اختصارات ذهنية قد توقع صاحبه في أخطاء متكررة، مثل تعظيم المكسب العاجل على حساب المصلحة البعيدة، أو التحيز للمعلومات التي تؤيد رغبته المسبقة وإهمال المؤشرات المعاكسة، أو اتخاذ قرارات مصيرية في ذروة الغضب أو الإرهاق أو الحماس الزائد. وتفيد هذه المعرفة في بناء عادات وقائية بسيطة أبرزها قاعدة التمهل المؤقت قبل القرارات الكبيرة، وكتابة البدائل والنتائج المحتملة على الورق لإخراجها من ضجيج الخيال إلى وضوح المقارنة الموضوعية.',
        bodyEn:
          'Cognitive and behavioral science shows that minds under stress or urgency lean on mental shortcuts that reliably skew judgment: inflating immediate payoffs while discounting future costs, seeking only evidence that confirms preexisting wishes, or committing to major paths during spikes of anger, fatigue, or euphoria. Awareness of these predictable distortions supports straightforward safeguards—building a brief cooling-off pause before consequential choices and writing options alongside realistic pros, cons, and uncertainties on paper so crowded thoughts can be weighed more objectively.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'consultation_and_ethical_compass',
        headingAr: 'التوجيه الشرعي والتراثي إلى الشورى والموازنة المتزنة',
        headingEn: 'Counsel, Deliberation, and Ethical Balance in Tradition',
        epistemicTag: 'Q',
        bodyAr:
          'يرسخ القرآن الكريم مبدأ الشورى بوصفه ركنًا أساسيًا في ترشيد القرارات وتوسيع زاوية الرؤية قبل العزم والإقدام، وينبه التراث الأخلاقي الإسلامي إلى أن استشارة أهل الخبرة والنصح لا تنقص من استقلال الإنسان، بل تحفظه من العمى المعرفي والغرور. وبعد بذل الأسباب المعرفية والاستشارة الصادقة يغرس البعد الروحي في قلب الشاب طمأنينة التوكل التي تخفف الرعب من المستقبل دون تواكل أو استغناء عن التخطيط. وبذلك يتوازن العقل المخطط مع القلب المطمئن عند مواجهة المجهول.',
        bodyEn:
          'The Quran elevates mutual consultation as a safeguard that widens perspective and tempers unilateral haste before firm resolve. Classical Muslim ethicists likewise emphasized that seeking experienced, honest counsel never diminishes independence; it protects against blind spots and overconfidence. Once information gathering and truthful advice are complete, the spiritual discipline of principled reliance calms excessive dread of the unknown without excusing laziness or poor planning. Together, disciplined analysis and serene trust steady young adults when confronting genuine uncertainty.',
        citationIds: ['REF-Q-001', 'REF-T-004'],
      },
      {
        key: 'practical_decision_steps',
        headingAr: 'خطوات عملية لفرز الخيارات ومراجعة التبعات الواقعية',
        headingEn: 'A Practical Framework for Weighing Realistic Alternatives',
        epistemicTag: 'I',
        bodyAr:
          'يساعد اتباع منهج مبسط الشاب على تحويل القلق المشتت إلى خطوات ملموسة تبدأ بتحديد المشكلة الحقيقية بدقة لا أعراضها السطحية، ثم جمع المعلومات الموثوقة حول الخيارات المتاحة بعيدًا عن الشائعات والانطباعات العابرة. يلي ذلك اختبار كل خيار أمام ثلاثة معايير واضحة: توافقه مع القيم الأخلاقية الثابتة، وواقعيته مقارنة بالقدرات والموارد المتوفرة، وتأثيره القريب والبعيد في الصحة والعلاقات. وأخيرًا يحدد الشاب مؤشرًا بسيطًا يراجع من خلاله نتائج القرار بعد مدة معلومة، بحيث تظل إمكانية التعديل المبكر متاحة حين تظهر معطيات جديدة.',
        bodyEn:
          'A clear sequence turns swirling anxiety into workable steps: define the real decision rather than its loudest symptom, collect dependable facts about viable options instead of relying on rumors or surface impressions, and test each alternative against three filters—alignment with core ethics, realism given actual resources and capacities, and likely short- and long-term effects on health and relationships. Setting a modest checkpoint to review outcomes after a defined interval keeps early course correction open whenever fresh evidence emerges.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'learning_from_imperfect_outcomes',
        headingAr: 'التعامل الصحي مع الخطأ والندم بعد تنفيذ القرار',
        headingEn: 'Constructive Recovery from Disappointing Outcomes',
        epistemicTag: 'I',
        bodyAr:
          'لا يضمن أي تخطيط رشيد نتائج كاملة بنسبة مئة بالمئة في عالم متغير؛ ومن ثم فإن نضج الشاب يتجلى في أسلوب تعامله مع القرارات التي تأتي نتائجها دون المتوقع. فجلد الذات المستمر أو التمسك الأعمى بقرار خاسر بدافع الكبرياء كلاهما يستنزف الجهد ويعطل التقدم، بينما يحوّل النقد الموضوعي الهادئ كل إخفاق جزئي إلى رصيد خبرة يرفع دقة الاختيار التالي. وحين يُدرب اليافع على الفصل بين جودة العملية وقت القرار وبين تقلب النتيجة لاحقًا، يتخلص من الخوف المشلّ ويخطو بثبات وشجاعة راشدة.',
        bodyEn:
          'No thoughtful plan guarantees perfect outcomes in an unpredictable world; true maturity reveals itself in how a young person responds when results fall short. Relentless self-condemnation and stubborn clinging to a failing path out of pride both drain vitality and stall growth. Objective reflection converts partial setbacks into durable experience that sharpens future judgment. Learning to separate sound process at the moment of choice from unforeseen shifts afterward frees youth from paralyzing dread and builds steady, courageous agency.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-005', 'REF-Q-001', 'REF-T-004'],
  },

  'M04.B03.C01.S01.A09': {
    articleId: 'M04.B03.C01.S01.A09',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج أثر الحياة الرقمية في انتباه الشباب ونومهم وصورتهم الذاتية بعيدًا عن الرفض المطلق أو التساهل المفرط.',
      importanceEn: 'Addresses digital life impacts on youth attention, sleep, and self-image without panic or uncritical permissiveness.',
      scopeAr: 'تصميم المنصات والانتباه، النوم والمقارنات الاجتماعية، المواطنة الرقمية والأمان، وتنظيم العادات اليومية.',
      scopeEn: 'Attention design, sleep and comparison effects, digital ethics and safety, and realistic habit structuring.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل معاصر شديد الصلة بواقع الشباب وصحتهم النفسية.',
      sizeRationaleEn: 'High-relevance contemporary subtopic on youth digital well-being.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'digital_world_real_context',
        headingAr: 'الحياة الرقمية بين فرص التعلم وتحديات استنزاف الانتباه',
        headingEn: 'Digital Environments Between Learning Value and Attention Drain',
        epistemicTag: 'I',
        bodyAr:
          'لم تعد الأجهزة الذكية والمنصات الرقمية مجرد كماليات ترفيهية في حياة الشباب، بل أصبحت مساحة أساسية للدراسة والتواصل واستكشاف المهارات ومتابعة العالم. لذا فإن الخطاب التربوي القائم على التحريم الشامل أو التخويف غير الواقعي يفقد مصداقيته سريعًا أمام جيل يعتمد على هذه الوسائل يوميًا. والمقاربة الحكيمة تبدأ بالاعتراف بقيمتها الأداتية، ثم تكشف بوعي كيف صُممت كثير من التطبيقات الترفيهية لاستقطاب الانتباه لأطول مدة ممكنة، مما يستوجب إدارة واعية تحمي الوقت والتركيز والصحة النفسية.',
        bodyEn:
          'Smartphones and online platforms are no longer optional novelties for young people; they form core infrastructure for learning, communication, skill discovery, and civic awareness. Alarmist calls for blanket rejection quickly lose credibility with youth who rely on these tools daily. A mature educational stance acknowledges genuine utility while candidly explaining how many commercial feeds are engineered to capture and prolong attention as aggressively as possible—making intentional self-management essential to guard time, focus, and mental well-being.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
      {
        key: 'attention_sleep_and_comparison',
        headingAr: 'الأثر النفسي للمنبهات السريعة والمقارنة الرقمية على النوم والمزاج',
        headingEn: 'Effects of Rapid Feeds and Social Comparison on Sleep and Mood',
        epistemicTag: 'P',
        bodyAr:
          'توضح الأبحاث النفسية المعاصرة أن الإفراط في التنقل السريع بين المقاطع القصيرة يضعف قدرة الذهن على الصبر أمام القراءة المتأنية والتفكير العميق، كما أن استخدام الشاشات المضيئة والمحتوى المثير للانفعال قبل النوم يؤخر إفراز مؤشرات الراحة البيولوجية ويقلص جودة النوم ويزيد قابلية التوتر في اليوم التالي. وإضافة إلى ذلك تغذي المنصات البصرية مقارنة اجتماعية غير متكافئة حين يقيس الشاب واقعه اليومي العادي بلقطات منتقاة ومفلترة من حياة الآخرين، مما يورث قلقًا وتدنيًا في الرضا عن الذات خاصة لدى الفئات الأكثر حساسية.',
        bodyEn:
          'Contemporary psychological research indicates that heavy grazing on ultra-brief, high-novelty feeds fragments sustained attention needed for reflective reading and deep study, while glowing screens and emotionally arousing content close to bedtime disrupt sleep onset and quality, elevating next-day irritability. Visual platforms also skew upward social comparison as youth measure their ordinary, unedited lives against carefully curated highlight reels from thousands of strangers—fuelling discontent and lower self-regard, particularly among more emotionally sensitive adolescents.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-006'],
      },
      {
        key: 'digital_ethics_and_safety',
        headingAr: 'الأخلاق الرقمية وصيانة الخصوصية والسمعة الشخصية',
        headingEn: 'Digital Conduct, Privacy Stewardship, and Online Safety',
        epistemicTag: 'I',
        bodyAr:
          'تفرض الساحة الرقمية مسؤولية أخلاقية كاملة لا تقل جدية عن التعامل الواقعي؛ فالشعور بالاختفاء خلف الشاشة لا يسوّغ التنمر أو السخرية أو تداول الشائعات أو انتهاك خصوصيات الناس. كما يحتاج الشباب إلى مهارات عملية واضحة في حماية أمنهم الرقمي، مثل ضبط إعدادات الخصوصية، وتجنب مشاركة الصور والمعلومات الحساسة مع الغرباء، والتحقق من صحة الأخبار والادعاءات قبل تصديقها أو نشرها. وعند التعرض لمضايقة أو ابتزاز رقمي، تقتضي الحكمة حفظ الأدلة وعدم الرضوخ للخوف وإبلاغ الأسرة أو الجهات المختصة مبكرًا.',
        bodyEn:
          'Moral responsibility applies fully inside online spaces rather than fading behind a screen: perceived distance never excuses bullying, humiliation, spreading rumors, or invading privacy. Youth also need practical digital-safety fluency—hardening privacy controls, avoiding disclosure of sensitive images or personal details to strangers, and verifying dramatic claims before amplifying them. Whenever harassment, grooming, or digital extortion occurs, preserving evidence, refusing silent compliance, and alerting trusted adults or protective authorities promptly safeguard both safety and dignity.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
      {
        key: 'designing_healthy_habits',
        headingAr: 'تصميم عادات رقمية واقعية تعيد التوازن بين الشاشة والواقع',
        headingEn: 'Designing Sustainable Habits That Reclaim Offline Depth',
        epistemicTag: 'P',
        bodyAr:
          'نادرًا ما تنجح محاولات الإقلاع المفاجئ والرقابة القهرية المستمرة في تصحيح الاستخدام الرقمي؛ بل تثبت الأساليب السلوكية أن تعديل البيئة اليومية أكثر فاعلية واستدامة. ومن أنجح الخطوات العملية: إبقاء الأجهزة خارج غرف النوم أثناء الليل، وإطفاء الإشعارات غير الضرورية التي تقطع التركيز، وتخصيص أوقات خالية من الشاشات أثناء الوجبات واللقاءات الأسرية، واستبدال التصفح الآلي بهوايات واقعية تمنح متعة حقيقية وإحساسًا ملموسًا بالإنجاز كالرياضة والقراءة والحرف اليدوية والعمل التطوعي.',
        bodyEn:
          'Abrupt bans and intrusive surveillance rarely produce lasting digital balance; behavioral evidence consistently favors thoughtful environment design. Practical anchors include keeping devices out of bedrooms overnight, silencing nonessential alerts that fracture concentration, protecting screen-free meals and family conversations, and replacing aimless scrolling with rewarding offline pursuits—athletics, deep reading, hands-on crafts, or service work—that deliver tangible mastery and calm restoration.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'clinical_warning_signs',
        headingAr: 'متى يتحول الاستخدام الرقمي إلى نمط ضار يستدعي دعمًا متخصصًا',
        headingEn: 'When Heavy Use Signals Need for Structured Support',
        epistemicTag: 'P',
        bodyAr:
          'ينبغي الانتباه حين يتجاوز الأمر كثرة الترفيه المعتادة إلى اضطراب واضح في وظائف الحياة اليومية، مثل الانهيار الحاد في الأداء الدراسي، أو الانسحاب التام من الأسرة والأصدقاء الواقعيين، أو اضطراب السهر المزمن المصحوب بقلق شديد أو حدة مزاجية عند انقطاع الاتصال. ففي مثل هذه الحالات لا يُكتفى بتكرار اللوم أو مصادرة الهاتف بعنف، بل يُنصح بالتعاون الهادئ مع مرشد تربوي أو اختصاصي صحة نفسية لاستكشاف الدوافع الكامنة كالملل المزمن أو القلق الاجتماعي أو الحزن وبناء خطة تعافٍ متدرجة تحفظ كرامة الشاب.',
        bodyEn:
          'Focused concern is warranted when device use crosses beyond ordinary recreation into noticeable functional impairment—sharp academic decline, total withdrawal from offline family and friends, chronic sleep reversal, or intense distress whenever access pauses. At that stage, harsh shaming or aggressive confiscation alone rarely resolves the root issue; calm collaboration with a counselor or licensed mental health specialist helps uncover underlying drivers such as loneliness, social anxiety, or low mood and builds a dignified, gradual recovery plan.',
        citationIds: ['REF-P-005', 'REF-E-002'],
      },
    ],
    refIds: ['REF-I-001', 'REF-E-002', 'REF-P-004', 'REF-P-005', 'REF-P-006'],
  },

  'M04.B03.C01.S01.A10': {
    articleId: 'M04.B03.C01.S01.A10',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم معالم التوجيه والحوار الراقي الذي يستقبل أسئلة الشباب ومخاوفهم بصدق واحترام ورحمة.',
      importanceEn: 'Maps dignified dialogue and mentorship that welcome youthful questions and doubts with empathy and clarity.',
      scopeAr: 'الفرق بين الحوار والوعظ الفوقي، آداب الإصغاء، التعاطف المدعوم بالاستقلالية، ودور القدوة الصادقة.',
      scopeEn: 'Dialogue versus lecturing, attentive listening, autonomy-supportive empathy, and credible role modeling.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل ختامي تكاملي يجمع محاور كتاب المراهقة والشباب.',
      sizeRationaleEn: 'Integrating closing subtopic for Adolescence and Youth.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'dialogue_over_lecturing',
        headingAr: 'الفرق الجوهري بين الحوار التربوي والوعظ الفوقي',
        headingEn: 'Distinguishing Genuine Dialogue from Top-Down Lecturing',
        epistemicTag: 'I',
        bodyAr:
          'يخطئ كثير من الكبار حين يسمون جلسات اللوم والمحاضرات الطويلة من طرف واحد حوارًا؛ فالحوار الحقيقي يبدأ بفضول صادق لفهم كيف يفكر الشاب ولماذا يشعر بما يشعر به، ثم يطرح الرؤية الراشدة بلغة هادئة تحترم عقله وتترك له مساحة للمراجعة والاستيعاب. ويكتسب هذا المبدأ أهمية مضاعفة في زمن تتدفق فيه الأفكار والتساؤلات بلا حواجز، إذ لن يحفظ الشباب قمعُ أسئلتهم أو السخرية من حيرتهم، بل وجود مرافقة موثوقة تستمع بأمانة وتقدم إجابات صريحة تميز بين اليقين الثابت وبين محل الاجتهاد والبحث.',
        bodyEn:
          'Adults often label one-way lectures and reprimands as dialogue, even though true conversation begins with sincere curiosity to grasp how a young person thinks and why they feel as they do. Only afterward does wise guidance step in—calmly respecting emerging reason and allowing space for reflection. This discipline matters acutely in an era of unfiltered ideas: silencing tough questions or mocking confusion never preserves conviction. Youth stay anchored when trustworthy mentors welcome inquiry honestly, distinguishing settled principles from open questions worthy of patient study.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
      {
        key: 'prophetic_model_of_mentorship',
        headingAr: 'معالم التوجيه الرفيق والحوار المراعي للطباع في السنة النبوية',
        headingEn: 'Gentle Inquiry and Individualized Mentorship in Prophetic Guidance',
        epistemicTag: 'S',
        bodyAr:
          'تحفظ السنة النبوية الصحيحة نماذج تربوية راقية في محاورة الشباب ومخاطبة عقولهم ومشاعرهم دون استصغار أو فضيحة؛ إذ يظهر فيها الإصغاء للأسئلة الجريئة، واستعمال المنطق الهادئ والقياس القريب من التجربة اليومية، وإتاحة المجال للشاب لاكتشاف الجواب الصحيح بنفسه قبل تقديم التوجيه النهائي. كما يبرز الاهتمام بالفروق الفردية بين الأشخاص، فلا يُخاطَب المندفع كما يُخاطَب الخجول ولا المنكسر كما يُخاطَب المستعلي. وهذا الهدي يرسم للموجهين والآباء أسلوبًا يجمع بين هيبة المبدأ ودفء القرب الإنساني.',
        bodyEn:
          'Authentic Prophetic guidance preserves striking examples of mentoring young people without humiliation or dismissal: welcoming bold questions, walking through gentle everyday reasoning, and letting the learner recognize truth internally before offering concluding counsel. Equally clear is sensitivity to individual temperament—speaking differently to the impulsive, the shy, the brokenhearted, and the overconfident. This model gifts contemporary parents and mentors a posture uniting moral clarity with unmistakable human warmth.',
        citationIds: ['REF-S-001', 'REF-T-014'],
      },
      {
        key: 'empathy_and_autonomy_support',
        headingAr: 'الإصغاء التعاطفي ودعم الاستقلالية في أبحاث الإرشاد التربوي',
        headingEn: 'Empathy and Autonomy-Supportive Mentoring in Research',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد الدراسات في نظرية تقرير المصير وأبحاث التعاطف أن الشباب يستجيبون للتوجيه بقابلية أعلى بكثير حين يشعرون بأن الموجّه يفهم مشاعرهم ويقرّ بجهدهم ويحترم استقلالهم في التفكير، بدل استغلال سلطته لفرض الإذعان السريع. ويتطلب هذا النوع من التوجيه ضبطًا واعيًا لردود الفعل السريعة، وتجنب المقاطعة المتكررة، وإعادة صياغة كلام الشاب بهدوء للتأكد من فهمه قبل الانتقال إلى النصح. وعندما يختبر اليافع هذا النوع من الإصغاء الصادق تتراجع دفاعيته وتزداد قدرته على مراجعة أفكاره بنفسه بمرونة ومسؤولية.',
        bodyEn:
          'Research on self-determination and empathy consistently confirms that young people welcome mentorship far more openly when they sense genuine understanding, respect for their effort, and room for independent thought rather than pressure toward quick compliance. Delivering this posture demands resisting premature interruption, calming reactive facial expressions, and briefly checking that one truly understood the youth’s point before offering advice. When adolescents experience attentive respect, defensiveness recedes and genuine self-reflection grows.',
        citationIds: ['REF-P-054', 'REF-P-078'],
      },
      {
        key: 'ethics_of_trustworthy_mentorship',
        headingAr: 'أخلاقيات الموجه المأمون وحفظ حدود الدور والسرية',
        headingEn: 'Ethical Boundaries, Confidentiality, and Humility in Mentorship',
        epistemicTag: 'P',
        bodyAr:
          'لا يكون التوجيه نافعًا إلا حين يقترن بأمانة صارمة تصون أسرار الشباب من التداول الساخر أو الفضح، وتضع حدودًا مهنية وإنسانية واضحة تمنع التبعية المرضية أو الاستغلال العاطفي. كما يتحلى الموجّه الحكيم بالتواضع المعرفي الذي يجعله يقرّ بوضوح عندما لا يعرف الجواب، أو عندما يلاحظ أن حالة الشاب تجاوزت نطاق الإرشاد التربوي إلى حاجة طبية أو نفسية متخصصة تستدعي الإحالة الموثوقة. وبذلك يحمي المربي كرامة المسترشد ويمنعه من الوقوع في أيدي غير المختصين.',
        bodyEn:
          'Mentorship earns lasting trust only when grounded in strict integrity: guarding youthful confidences from gossip, upholding clear boundaries that prevent unhealthy dependency or emotional exploitation, and practicing intellectual humility. Wise mentors openly acknowledge when they lack an answer—and recognize when sustained distress exceeds educational guidance and merits confidential referral to a licensed physician or mental health specialist. Honoring those boundaries protects dignity and keeps guidance safely grounded.',
        citationIds: ['REF-P-016', 'REF-E-002'],
      },
      {
        key: 'credible_role_modeling',
        headingAr: 'أثر القدوة الصادقة في ترجمة القيم إلى واقع ملموس',
        headingEn: 'Credible Role Modeling as the Quiet Anchor of Guidance',
        epistemicTag: 'I',
        bodyAr:
          'تلتقط أعين الشباب التناقض بين القول والفعل بسرعة فائقة؛ ولذلك تفوق قدوة الراشد الذي يعترف بخطئه ويحفظ كرامة المخالف ويلتزم بالصدق والإنصاف أثرَ مئات الخطب الرنانة. وليس المطلوب من المربي أن يكون معصومًا لا يخطئ، بل أن يري الشباب كيف يُصلح الإنسان عثرته بتواضع وثبات وكيف يوازن بين التزامه الديني وعمله اليومي وعلاقاته الإنسانية. وحين يتكامل الحوار المحترم مع القدوة الواقعية، يجد الشاب طريقًا مضيئًا يعبر به من حيرة البدايات إلى رشد مسؤول متزن.',
        bodyEn:
          'Young eyes detect gaps between words and deeds with remarkable speed. Consequently, an adult who honestly owns mistakes, speaks respectfully during disagreement, and lives by steady fairness outweighs countless polished speeches. Credible mentorship never pretends infallibility; it shows youth in plain view how real people repair shortfalls with humility while balancing faith, work, and human care. Where dignified dialogue meets grounded example, adolescents discover a trustworthy path from youthful uncertainty into balanced adulthood.',
        citationIds: ['REF-I-001', 'REF-T-014'],
      },
    ],
    refIds: ['REF-I-001', 'REF-E-002', 'REF-S-001', 'REF-T-014', 'REF-P-054', 'REF-P-078', 'REF-P-016'],
  },
};
