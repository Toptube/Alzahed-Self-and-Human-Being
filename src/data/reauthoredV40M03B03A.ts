import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B03 Emotions (Part A: A01, A02, A03, A04)
 */

const PHASE40_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ج من المرحلة الأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع ربط مباشر للمراجع داخل المتن وتكييف البنية مع طبيعة الموضوع.';
const NOTE_EN =
  'Re-authored in Phase 40 Batch 2C (v40.0.0) under the flexible encyclopedic quality standard established in v39.0.0, with topic-adapted structure and direct in-text citation binding.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 40 quality verification; human Sharia, psychological, and linguistic specialist reviews have not started yet.';
const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V40_M03_B03_A: Record<string, FullArticleContent> = {
  'M03.B03.C01.S01.A01': {
    articleId: 'M03.B03.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'المدخل الأول في كتاب المشاعر؛ يؤسس لفهم الحب كرباط إنساني متعدد الطبقات يجمع المودة والرحمة والعدل.',
      importanceEn: 'Opens the Book of Emotions, framing love as a multilayered bond uniting affection, mercy, and justice.',
      scopeAr: 'مراتب الحب وأشكاله، التعلق الصحي مقابل التعلق المرضي، المودة والرحمة في القرآن، والتوازن بين الحب والكرامة.',
      scopeEn: 'Varieties of love, attachment research, healthy affection vs. controlling dependency, and Quranic mercy and dignity.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي فاتح لفهم المشاعر الإيجابية والعلائقية في المجلد الثالث.',
      sizeRationaleEn: 'Major opening entry anchoring relational emotions across Volume III.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الحب ليس انفعالًا واحدًا بل نسيج عاطفي وأخلاقي متعدد الطبقات',
        headingEn: 'Love Is Not a Single Feeling, but a Layered Bond',
        epistemicTag: 'I',
        bodyAr:
          'تُظلم حقيقة الحب حين تُختزل في ومضة شغف عابرة أو في اندفاع رومانسي تصوّره الدراما على أنه ذوبان كامل يلغي العقل والحدود. فالحب الإنساني الناضج تجربة مركّبة تتنوع صورها ومقتضياتها باختلاف العلاقة: حب الله ورسوله الذي يوجّه البوصلة الأخلاقية والروحية، وحب الوالدين والأبناء القائم على البر والرعاية المتبادلة، والمودة الزوجية القائمة على السكينة والأمانة والشراكة، وحب الأصدقاء والإنسانية الواسع القائم على الرحمة والتعاون. وفي كل هذه الصور يجمع الحب السوي بين شعور وجداني صادق وبين التزام عملي يحمي كرامة المحبوب ويدعم نموه.\n\nويكشف التناول المتزن الفارق العميق بين الحب الناضج وبين التملك أو الاعتمادية الخائفة. فالحب الصحي يفرح بنمو الطرف الآخر واستقلاله المشروع، ويقبل الاختلاف دون محاولة السيطرة أو المساومة العاطفية، ويظل وفيًا للمعروف حتى عند الخلاف العارض. أما التملك فيتنكّر في ثوب الغيرة أو «شدة المحبة» بينما يحجب الأنفاس، ويجعل قيمة العلاقة رهينة الطاعة العمياء أو الخوف الدائم من الهجر.',
        bodyEn:
          'Love is diminished whenever reduced to a fleeting spark of passion or dramatic fantasy equating affection with losing reason and boundaries. Mature human love spans distinct, meaningful domains: love of God and moral truth orienting conscience; filial and parental love rooted in care and faithfulness; marital affection built on tranquility, trust, and partnership; and friendship and broader human compassion grounded in mercy and solidarity. Across each layer, healthy love unites honest emotion with practical commitment honoring the dignity and growth of the other person.\n\nBalanced reflection also separates mature love from possessiveness or anxious dependency. Healthy love welcomes the other’s legitimate autonomy and growth, navigates disagreement without threats or guilt-tripping, and protects decency even during conflict. Possessiveness disguises control as intense devotion, shrinking freedom and tying affection to anxious compliance or fear of abandonment.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'أبحاث التعلق والروابط الإنسانية ودور التعاطف الرحيمي',
        headingEn: 'Attachment Science, Social Bonds, and Compassionate Love',
        epistemicTag: 'P',
        bodyAr:
          'في دراستهما التأسيسية حول الحب الرومانسي بوصفه عملية تعلق، بيّن سيندي هازان وفيليب شيفر أن أنماط الأمان والقلق والتجنب التي يكتسبها الإنسان في طفولته تمتد تأثيراتها إلى توقعاته في العلاقات الوثيقة خلال الرشد، دون أن تحبس الفرد نهائيًا في نمطه الأول. وتُبرز أبحاث باومايستر وليري أن الحاجة إلى روابط دافئة مستقرة حاجة إنسانية أصلية ترتبط ارتباطًا وثيقًا بالسلامة النفسية والصحية. كما يضيف تحليل تانيا سينغر وأولغا كليميكي تفرقة دقيقة بين «العدوى الانفعالية» التي قد تُنهك الإنسان حين يذوب تمامًا في ألم المحبوب، وبين «الرحمة والتعاطف النشط» الذي يبقي القلب دافئًا وقادرًا على المساندة الحكيمة دون احتراق نفسي. وفي منظور هولت-لونستاد وزملائها، تتأكد الآثار الوقائية الطويلة الأمد لجودة العلاقات الداعمة على العافية الجسدية والعمر الصحي.',
        bodyEn:
          'In their classic conceptualization of romantic love as an attachment process, Cindy Hazan and Phillip Shaver showed that early security, anxiety, or avoidance expectations shape adult intimacy—while still remaining open to growth through trustworthy bonds. Baumeister and Leary underscored dependable belonging as a core human imperative tightly linked to emotional well-being. Tania Singer and Olga Klimecki added a vital distinction between empathic distress—getting swept helplessly into another’s pain—and active compassion, which sustains warmth and effective help without burnout. Epidemiological syntheses by Holt-Lunstad and colleagues further confirm the long-term health protection offered by steady, supportive social ties.',
        citationIds: ['REF-P-084', 'REF-P-065', 'REF-P-078', 'REF-P-046'],
      },
      {
        key: 'islamic_grounding',
        headingAr: 'المودة والرحمة والعدل في التوجيه القرآني والنبوي',
        headingEn: 'Affection, Mercy, and Justice in Islamic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'يتألق الخطاب القرآني في ربط الحب بالمودة والرحمة والسكينة؛ فالعلاقة الأسرية السوية تُوصف بأنها ميثاق غليظ يقوم على السكن واللطف والتقدير المتبادل لا على القهر والاستغلال. وفي الهدي النبوي تتجلى المحبة الصادقة فعلًا ملموسًا: تبسمًا وملاطفة ومساعدة وتواضعًا ووفاءً حتى بعد فراق المحبوب. وقد فصّل ابن القيم في مدارج السالكين وروضة المحبين مراتب المحبة وضوابطها الأخلاقية، موضحًا أن اعتدال القلب يقع حين تكون محبة المخلوقين مندرجة في عدل الله ورحمته، فلا تطغى على الحق ولا تدفع إلى الظلم أو إهانة الكرامة.',
        bodyEn:
          'Quranic language anchors enduring love in affection, mercy, and tranquility—describing healthy family partnership as a sacred bond resting on mutual shelter and kindness rather than dominance. Authentic Prophetic example translated love directly into gentle presence, everyday fairness, humor, shared work, and lasting loyalty. In classical heritage, Ibn Qayyim mapped love’s layers and ethical boundaries, explaining that the heart stays balanced when affection for people unfolds inside fairness and moral truth rather than eclipsing conscience or dignity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008'],
      },
      {
        key: 'practice',
        headingAr: 'علامات الحب الناضج في السلوك اليومي',
        headingEn: 'Everyday Markers of Mature, Dignified Love',
        epistemicTag: 'I',
        bodyAr:
          'يمكن قياس نضج المحبة بأربع علامات عملية بسيطة: الأمان في التعبير عن الرأي والخطأ دون خوف من الإذلال؛ والصدق في المواعيد والالتزامات الصغيرة؛ والقدرة على الاختلاف الكريم والاعتذار عند التقصير؛ واحترام خصوصية الطرف الآخر وحياته الصحية وأسرته. أما حين يُطالب أحد الطرفين بالتنازل المستمر عن كرامته أو أمانه لإثبات «صدقه في الحب»، فهذا ناقوس خطر يستدعي وضع حدود واضحة وطلب مشورة أمينة أو مساندة متخصصة.',
        bodyEn:
          'Four simple signs distinguish mature love in daily life: safety to voice disagreement or admit mistakes without humiliation; reliability in ordinary promises; respectful conflict paired with sincere apology; and honoring each other’s privacy, health, and family ties. Whenever one person is pressured to sacrifice safety or dignity to "prove love," that warning warrants clear boundaries and wise counsel or professional support.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الغيرة الخانقة والرقابة المستمرة دليلًا على شدة الحب وصدقه.',
      'الظن بأن الحب الحقيقي ينفي وقوع الخلاف أو يزيل الحاجة إلى الحدود الواضحة.',
      'تصور أن حب الله يتنافى مع محبة الأسرة والصداقة والجمال المشروع.',
    ],
    misconceptionsEn: [
      'Viewing suffocating jealousy and constant monitoring as proof of deep love.',
      'Assuming genuine love prevents disagreement or removes the need for healthy boundaries.',
      'Thinking devotion to God excludes warm family love, friendship, and lawful joy.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن يتجدد الحب بعد فترات الفتور؟',
        a: 'نعم، متى توفّر الأمان والاحترام وتوقف الأذى، ثم بُذل جهد متبادل في الإصغاء والتقدير والوقت المشترك الصادق.',
      },
      {
        q: 'ما الفرق بين التضحية الكريمة وإهدار الذات؟',
        a: 'التضحية الكريمة اختيار واعٍ ومؤقت في إطار محبة متبادلة، أما إهدار الذات فعلاقة أحادية تستهلك الكرامة والصحة دون احترام أو تقدير.',
      },
    ],
    faqsEn: [
      {
        q: 'Can affection renew after seasons of emotional distance?',
        a: 'Yes, once safety and respect are intact and both sides invest intentionally in listening, appreciation, and genuine shared time.',
      },
      {
        q: 'How does generous sacrifice differ from self-erasure?',
        a: 'Generous sacrifice is a chosen, mutual act preserving dignity; self-erasure is one-sided depletion that steadily erodes health and respect.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-046', 'REF-P-065', 'REF-P-078', 'REF-P-084', 'REF-Q-001', 'REF-S-001', 'REF-T-008'],
  },

  'M03.B03.C01.S01.A02': {
    articleId: 'M03.B03.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يفصل بين الخوف الوقائي الطبيعي وبين الخوف المرضي المعوّق وتدخله في القرارات والصحة.',
      importanceEn: 'Separates protective healthy fear from disabling anxiety and clarifies safe regulation.',
      scopeAr: 'الوظيفة الحيوية للخوف، الدوائر العصبية والتعرض التدريجي، التراث والبلخي، والحدود بين الخوف الطبيعي والهلع والرهاب.',
      scopeEn: 'Adaptive fear function, inhibitory learning exposure, al-Balkhi’s heritage insight, and clinical boundaries with phobia or panic.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي أساسي في كتاب المشاعر يمهد لفهم القلق والرهاب في المجلد الخامس.',
      sizeRationaleEn: 'Major emotion entry laying groundwork for anxiety and phobia topics in Volume V.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الخوف بوصفه حارسًا فطريًا لا عدوًا يجب محوه',
        headingEn: 'Fear as a Protective Alarm Rather Than an Enemy to Erase',
        epistemicTag: 'I',
        bodyAr:
          'يُعَدُّ الخوف من أقدم الانفعالات البشرية وأكثرها أهمية لحفظ الحياة؛ فهو النظام الإنذاري الذي يوقظ الانتباه أمام الخطر الحقيقي، ويدفع الإنسان إلى التوقف عند حافة الهاوية، والاحتماء عند الحريق، والتأني أمام العقود المريبة. ولا يكتسب الخوف صفته المرضية من مجرد وجوده، بل من انطلاق جرس الإنذار بدرجة مفرطة أو متواصلة في غياب خطر متناسب، أو من سيطرته التامة على القرارات بحيث يحاصر صاحبه في دائرة التجنب والانكماش. ولذا يفرّق هذا المدخل بوضوح بين «الخوف الوقائي» الذي يحفظ الإنسان، و«الخوف المعطّل» الذي يسلبه حركته وطمأنينته، وبين «الخشوع والخوف الأخلاقي» الذي يورث الرحمة والعدل والاستقامة.',
        bodyEn:
          'Fear is one of humanity’s oldest and most essential survival emotions. As an innate warning system, it sharpens focus around real danger—halting someone at a cliff edge, triggering escape from fire, or prompting caution around reckless commitments. Fear turns problematic not by existing, but when the alarm rings continuously or disproportionately without matching hazard, trapping daily life inside shrinking avoidance. This entry therefore distinguishes protective fear preserving safety, disabling fear eroding freedom and peace, and reverent moral awe inspiring humility, justice, and care.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'بيولوجيا الاستجابة للتهديد ومبدأ التعلم الكابح بالتعرض التدريجي',
        headingEn: 'Threat Biology and Inhibitory Learning in Modern Psychology',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم الأعصاب المعرفي التي يستعرضها غازانيجا وإيفري أن استجابة الخوف تُدار عبر شبكات عصبية سريعة تهيئ الجسد خلال أجزاء من الثانية لمواجهة الخطر أو الهرب أو التجمّد، وهو ما يفسر تسارع النبض وضيق النفس وتشتت التركيز في ذروة الفزع. لكن الخبرة السريرية التي وثّقتها ميشيل كراسك وزملاؤها في نظرية التعلم الكابح تكشف حقيقة جوهرية: التجنب الدائم للشيء المخيف يمنح راحة لحظية سريعة، غير أنه يقوّي الخوف على المدى الطويل لأنه يحرم الدماغ من تعلم أن الموقف الآمن لا يؤدي إلى كارثة. ومن هنا يُعدّ الاقتراب التدريجي المنظّم والمأمون — لا الإكراه الصادم القاسي — السبيل العلمي الأنجح لإعادة معايرة الإنذار عند تحول الخوف إلى عائق يومي.',
        bodyEn:
          'Cognitive neuroscience syntheses by Gazzaniga and colleagues explain that fear runs through rapid threat networks preparing the body within fractions of a second to fight, flee, or freeze—accounting for pounding pulse, shallow breath, and narrowed focus. Yet clinical research reviewed by Michelle Craske and colleagues on inhibitory learning highlights a pivotal paradox: continual avoidance delivers brief instant relief while strengthening fear over time, because the brain never gets to learn that an ordinary situation is actually safe. Gradual, supported approach—never harsh forced flooding—therefore represents the most reliable evidence-based path to recalibrating an overactive alarm.',
        citationIds: ['REF-P-005', 'REF-P-023', 'REF-P-051'],
      },
      {
        key: 'islamic_heritage',
        headingAr: 'سبْق البلخي والسكينة الإيمانية في معالجة المخاوف',
        headingEn: 'Al-Balkhi’s Insight and Spiritual Tranquility Against Fear',
        epistemicTag: 'T',
        bodyAr:
          'يمثّل أبو زيد البلخي في القرن الثالث الهجري نموذجًا مبهرًا للتمييز الواقعي بين المخاوف المبالغ فيها؛ فقد وثّقت الدراسة التاريخية المقارنة لرانيا عواد وسارة علي سبق البلخي في وصف الفزع والمخاوف الموضعية التي تعرقل الحياة دون وجود خطر مادي مكافئ، واقتراح خطوات تدريجية لمواجهتها بالوعي والاعتياد والتفكير المنظم. وعلى الصعيد القرآني، يقرّر الوحي أن السكينة والأمن الحقيقي يرتبطان بالتوحيد والعدل والعمل الصالح، وأن الإيمان لا يلغي الشعور البشري اللحظي بالخوف — كما ظهر في مشاعر الأنبياء أنفسهم عند المواقف الشديدة — بل يحوّله إلى لجوء صادق وثبات ووضوح خطوة.',
        bodyEn:
          'Ninth-century physician and scholar Abu Zayd al-Balkhi offers a remarkable historical milestone in distinguishing disproportionate fears from real threat; comparative scholarship by Rania Awaad and Sara Ali documents how his treatise described phobic fear accurately and recommended gentle cognitive grounding alongside gradual familiarization. Quranic narrative likewise honors ordinary human fear without shaming it—even depicting prophets feeling natural alarm during intense moments—while guiding that vulnerability toward sincere refuge, steadiness, and principled action rather than despair.',
        citationIds: ['REF-P-051', 'REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'practice',
        headingAr: 'خطوات عملية لطمأنة الإنذار المفرط دون إنكار',
        headingEn: 'Practical Steps for Calming an Overactive Fear Alarm',
        epistemicTag: 'I',
        bodyAr:
          'ابدأ بالتفريق بين سؤالين: هل يوجد خطر مادي فوري الآن يقتضي حماية عاجلة، أم أن الذهن يتخيل تهديدًا مستقبليًا أو اجتماعيًا؟ في الحالة الأولى اتخذ إجراء الأمان فورًا؛ وفي الثانية هدئ الجسد أولًا بتنفس بطيء منتظم وحركة خفيفة، ثم جزّئ المواجهة إلى خطوات صغيرة محتملة دون قسوة على النفس. ولا تتردد في طلب رعاية طبية أو نفسية متخصصة متى صاحبت الخوف نوبات هلع متكررة أو تجنب معطّل للعمل والدراسة والأسرة.',
        bodyEn:
          'Start with one clear filter: is there an immediate physical hazard demanding swift safety action right now, or is the mind anticipating a future or social threat? If immediate danger exists, act for safety at once; otherwise slow the body first through steady breathing and light grounding, then break safe re-engagement into gentle manageable steps. Whenever recurring panic attacks or widening avoidance disrupt work, study, or family life, licensed medical or psychological care offers structured relief.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
    ],
    misconceptionsAr: [
      'وصف الخوف الطبيعي بأنه جبن أو ضعف إيمان مع أن الفزع الفطري استجابة جسدية مشروعة.',
      'استعمال أسلوب الإغراق المفاجئ القاسي في الخوف الشديد بحجة «كسر الرهبة دفعة واحدة».',
      'الاعتقاد بأن التجنب الكامل للموقف المخيف يحقق الشفاء والاستقرار الطويل.',
    ],
    misconceptionsEn: [
      'Shaming natural fear as cowardice or weak faith rather than recognizing a normal protective alarm.',
      'Forcing harsh sudden flooding to "break fear overnight," which often deepens distress.',
      'Assuming lifelong avoidance brings lasting peace rather than shrinking daily freedom.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ الشعور بالخوف من الموت أو المرض مرضًا نفسيًا دائمًا؟',
        a: 'لا؛ القلق العابر أمام الأمراض والانتقالات طبيعي. يصبح اضطرابًا يستدعي تقييمًا حين يصير دائمًا ومسيطرًا ويمنع الحياة اليومية أو الفحوص المتزنة.',
      },
      {
        q: 'لماذا يخاف الإنسان رغم اقتناعه منطقيًا بعدم وجود خطر؟',
        a: 'لأن دوائر الخوف الجسدية تتعلم بالتجربة والاعتياد التدريجي أكثر مما تستجيب للمحاضرات المنطقية وحدها.',
      },
    ],
    faqsEn: [
      {
        q: 'Is fear of illness or mortality always a disorder?',
        a: 'No. Brief concern during transitions or health scares is normal; it warrants professional review when persistent dread dominates daily living.',
      },
      {
        q: 'Why does fear linger even when I logically know I am safe?',
        a: 'Threat circuits update primarily through gentle repeated safe experience rather than logical reassurance alone.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-005', 'REF-P-023', 'REF-P-051', 'REF-Q-001', 'REF-S-001'],
  },

  'M03.B03.C01.S01.A03': {
    articleId: 'M03.B03.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يعالج انفعال الغضب بوصفه طاقة مزدوجة: حماية للعدالة والكرامة عند انضباطها، ودمارًا للأسر عند انفلاتها.',
      importanceEn: 'Frames anger as dual-edged energy: protecting fairness when disciplined, harming homes when unleashed.',
      scopeAr: 'وظيفة الغضب الدفاعية، المشاعر المختبئة تحته، الهدي النبوي في كظم الغيظ والعدل، ومهارات التهدئة الجسدية والتوكيد السلمي.',
      scopeEn: 'Protective signal of anger, underlying emotions, Prophetic restraint and fairness, cooling strategies, and calm assertiveness.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي أساسي لسلامة الأسرة والمجتمع وإدارة الانفعالات.',
      sizeRationaleEn: 'Major cornerstone entry safeguarding family communication and emotional regulation.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الغضب كإشارة حدود لا كرخصة للأذى والظلم',
        headingEn: 'Anger as a Boundary Signal, Never a License to Harm',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ الغضب في النفوس صورتين متقابلتين: قد يكون رد فعل نبيلًا ينبّه الإنسان إلى وقوع ظلم أو تعدٍ على الحقوق والكرامة فيوقظ شجاعة الإصلاح وحماية الضعفاء؛ وقد ينقلب إلى موجة هدامة تكسر الروابط وتُهين الأبرياء وتُورث ندمًا ثقيلًا حين يخرج عن لجام العقل والعدل. وغالبًا لا يظهر الغضب وحده معزولًا، بل يعمل غطاءً سريعًا لمشاعر أعمق وأكثر هشاشة مثل الإرهاق المزمن، أو الإحساس بالإهمال، أو الخوف من فقدان السيطرة، أو الشعور بالظلم المتراكم دون منصت. ولهذا يفشل نهج «كبت الغضب تمامًا» كما يفشل نهج «التنفيس الانفجاري العنيف»؛ إذ ينحصر النضج الحقيقي في قراءة الرسالة خلف الغضب والتعبير عنها بحزم كريم وألفاظ منضبطة.',
        bodyEn:
          'Anger carries two opposite faces: it can serve as a principled alarm alerting conscience to injustice, crossed boundaries, or harm toward the vulnerable—or turn into a destructive storm injuring innocent people and leaving heavy regret once unchecked. Rarely does anger stand alone; beneath its sharp surface often rest quieter vulnerabilities such as exhaustion, grief, feeling unheard, or prolonged stress. That is why both rigid swallowing and explosive venting fail. Genuine maturity reads the signal underneath anger and expresses legitimate concerns with calm firmness and dignified language.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'تنظيم الغضب وخرافة التفريغ العنيف وقيمة التوكيد الصحي',
        headingEn: 'Anger Regulation, the Venting Myth, and Healthy Assertiveness',
        epistemicTag: 'P',
        bodyAr:
          'تشير أبحاث تنظيم الانفعال التي راجعها جيمس غروس إلى أن لحظة الوقوف المبكر قبل انفجار الاستثارة — عبر تعديل التفسير أو تغيير السياق المكاني أو تهدئة الجسد — تقلل الضرر السلوكي والفسيولوجي بدرجة تفوق محاولة ضبط اللسان بعد بلوغ الذروة. وعلى خلاف الاعتقاد الشعبي الشائع بأن الصراخ أو ضرب الوسائد «يفرّغ الشحنة ويهدئ الأعصاب»، تؤكد أدلة علم النفس أن التنفيس العدواني يعزّز عادة ربط الغضب بالاستثارة الجسدية ويبقي الدماغ مهيأ لمزيد من الحدة. وفي المقابل، يُثبت استعراض سبيد وغولدشتاين وغولدفريد حول التدريب على التوكيد الذاتي أن التعبير الواضح والمباشر عن الحدود والاحتياجات — بلا إذلال للآخر ولا خضوع مذل للنفس — يخفض الاحتقان المزمن ويحفظ جودة العلاقات.',
        bodyEn:
          'James Gross’s integrative work on emotion regulation confirms that intervening early—cooling the body, pausing before speaking, or stepping out of the heated room—protects judgment and physiology far better than trying to stay civil after arousal peaks. Contrary to popular advice urging people to scream or punch pillows to "let off steam," psychological evidence indicates aggressive venting tends to rehearse arousal and prime further anger rather than resolving it. Meanwhile, Speed, Goldstein, and Goldfried’s review of assertiveness training shows that direct, respectful expression of needs and limits prevents silent resentment while preserving relational dignity.',
        citationIds: ['REF-P-083', 'REF-P-076', 'REF-P-004'],
      },
      {
        key: 'islamic_guidance',
        headingAr: 'كظم الغيظ والشدة الحقيقية في الهدي النبوي والتراث',
        headingEn: 'Restraining Anger and True Strength in Prophetic Teaching',
        epistemicTag: 'T',
        bodyAr:
          'أعاد الحديث النبوي الصحيح تعريف القوة حين قرّر أن «ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب»، نقلًا لميزان الشجاعة من البطش الجسدي إلى قيادة النفس وضبط اللسان واليد. واقترن ذلك بتوصيات عملية شديدة الواقعية: الوصية المتكررة «لا تغضب»، وتغيير الوضعية الجسدية من القيام إلى الجلوس، والسكوت لحظة الفوران حتى ينحسر اللهب الانفعالي، والإنصاف في الحكم فلا يُتخذ قرار عقابي أو طلاق أو قطيعة في ذروة الفورة. ويمدح القرآن الكريم الكاظمين الغيظ والعافين عن الناس، وهو كظم نشط ينتهي إلى عدل وحكمة لا إلى ذلٍ أو تمكين للظالم.',
        bodyEn:
          'Authentic Prophetic wisdom redefined strength entirely, declaring that the truly strong person is not the one who throws others down, but the one who governs self during anger. Accompanying practical counsel remains remarkably grounded: resisting escalation, altering posture from standing to sitting, choosing brief silence while heat spikes, and declining punitive verdicts, harsh words, or impulsive breaks in peak fury. Quranic praise for those who restrain anger and forgive reflects active moral command ending in justice and dignity—never passive surrender to abuse.',
        citationIds: ['REF-S-001', 'REF-Q-001', 'REF-T-003'],
      },
      {
        key: 'practice',
        headingAr: 'بروتوكول التبريد قبل الحسم والتواصل',
        headingEn: 'A Practical Cooling Protocol Before Speaking or Acting',
        epistemicTag: 'I',
        bodyAr:
          'عند أول إشارة جسدية للغضب — حرارة الوجه، شد الفك، تسارع الصوت — أعلن استراحة محترمة قصيرة: «أحتاج عشر دقائق لأهدأ ثم نكمل بوضوح». استثمر الدقائق العشر في غسل الوجه والجلوس والتنفس البطيء لا في إعادة سرد الموقف بعقل منتقم. وعند العودة، عبّر عن الأثر والطلب المحدد بجملة هادئة دون سباب أو تعميم. وإذا تحول الغضب إلى انفجارات متكررة أو تهديد جسدي أو لفظي، فالحماية العاجلة للأسرة وطلب التدخل المهني المتخصص واجب أخلاقي وشرعي لا يُؤجَّل.',
        bodyEn:
          'At the earliest bodily sign—flushed face, clenched jaw, rising volume—request a respectful brief pause: "I need ten minutes to cool down so we can talk fairly." Use that pause for slow breathing, sitting, and cooling water rather than rehearsing angry speeches. Return describing the concrete issue and clear request without insults or absolutes. Whenever anger crosses into recurring rage, intimidation, or physical threat, ensuring family safety immediately and seeking licensed clinical intervention is an urgent moral duty.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الصراخ والتهديد علامة على الهيبة والرجولة أو قوة الشخصية.',
      'ترويج فكرة أن الضرب على الوسائد والتنفيس العنيف يعالجان جذور الغضب.',
      'الخلط بين كظم الغيظ الكريم وبين قبول الإهانة أو السكوت عن الظلم الموثق.',
    ],
    misconceptionsEn: [
      'Treating yelling or intimidation as authority or strength rather than loss of command.',
      'Assuming screaming or striking objects resolves underlying anger.',
      'Confusing dignified restraint with tolerating ongoing abuse or injustice.',
    ],
    faqsAr: [
      {
        q: 'كيف أعتذر بعد نوبة غضب أضرت بمن حولي؟',
        a: 'بالاعتراف الصريح دون تبرير، وتسمية الأثر الذي وقع، والالتزام بخطة عملية لتجنب تكراره، وإصلاح الضرر المادي أو المعنوي.',
      },
      {
        q: 'هل توجد أسباب جسدية تزيد قابلية سرعة الغضب؟',
        a: 'نعم؛ مثل الحرمان المزمن من النوم، والإرهاق الشديد، وهبوط السكر، وبعض الحالات الهرمونية أو الاكتئاب، مما يستدعي الانتباه الطبي عند التغير المفاجئ.',
      },
    ],
    faqsEn: [
      {
        q: 'How should someone apologize after anger hurt loved ones?',
        a: 'With direct ownership free of excuses, naming the harm caused, committing to concrete cooling steps, and pursuing genuine repair.',
      },
      {
        q: 'Can physical factors heighten irritability and anger?',
        a: 'Yes—chronic sleep loss, severe exhaustion, hormonal shifts, low blood sugar, or underlying mood conditions can amplify irritability and merit medical attention if sudden.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-076', 'REF-P-083', 'REF-Q-001', 'REF-S-001', 'REF-T-003'],
  },

  'M03.B03.C01.S01.A04': {
    articleId: 'M03.B03.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يردّ للحزن إنسانيته ومشروعيته مع وضع علامات دقيقة للتفريق بينه وبين الاكتئاب السريري.',
      importanceEn: 'Restores dignity to natural sorrow while clarifying markers distinguishing it from clinical depression.',
      scopeAr: 'الحزن الإنساني الطبيعي، نموذج المعالجة المزدوجة للفقد، الفارق عن الاكتئاب، والأسوة النبوية في البكاء والرحمة.',
      scopeEn: 'Normal sadness and grief, dual-process model of bereavement, sadness vs. depression, and Prophetic tears alongside calm faith.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي أساسي يرفع الوصم عن الحزن وعن طلب الدعم في الاكتئاب.',
      sizeRationaleEn: 'Major entry easing stigma around both natural grief and clinical mood care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الحزن شاهد على صدق المحبة لا دليل على ضعف الإيمان',
        headingEn: 'Sadness Witnesses Genuine Love, Never Weak Faith',
        epistemicTag: 'I',
        bodyAr:
          'يتعرّض الحزين كثيرًا لضغط اجتماعي مزدوج: إما أن يُستعجَل للخروج من ألمه وكأن الصبر يعني تجمد القلب وانقطاع الدمعة، وإما أن يُخاف عليه من الحزن فيُوصم كل ألم طبيعي بأنه اكتئاب مرضي يستدعي تشخيصًا فوريًا. والحقيقة أن الحزن استجابة فطرية نبيلة يولّدها فقد عزيز أو تغير مؤلم أو خيبة أمل ذات معنى؛ فهو إعلان صامت بأن ما فقدناه كان يستحق التقدير والمحبة. ولذا فإن القراءة الناضجة تحتفي بمساحة الحزن المشروع وتمنحه وقته وكرامته، وتفرّق في الوقت ذاته بأمانة علمية بين الحزن الطبيعي المؤقت والمتدرج وبين حالة الاكتئاب السريري أو الحداد المعقّد الذي يعطّل الحياة ويحتاج إلى رعاية مهنية.',
        bodyEn:
          'Those who grieve often face a double pressure: either urged to rush past sorrow as though faith meant freezing the heart dry, or prematurely labeled clinically depressed for expressing ordinary human grief. In truth, sadness is a dignified, healthy response to meaningful loss, illness, or disappointment—a quiet witness that what was lost truly mattered. Mature understanding gives lawful sorrow room and gentle pacing while keeping clear, honest boundaries distinguishing natural grief from clinical depression or prolonged grief disorder requiring specialized care.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'grief_and_depression',
        headingAr: 'نموذج المعالجة المزدوجة والفروق العملية عن الاكتئاب السريري',
        headingEn: 'Dual-Process Grief Science vs. Clinical Depression',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت مارغريت ستروبي وهينك شوت نموذج المعالجة المزدوجة للتكيف مع الفقد، موضحَتَين أن المتألم السوي يتأرجح بطبيعته بين لحظات مواجهة مباشرة للألم والبكاء والذكرى، وبين لحظات انشغال بإعادة ترتيب الحياة والعمل وأدوار المستقبل — دون أن يُلزم بجدول زمني صارم أو بمراحل خطية جامدة. وتؤكد أدبيات الفقد لويليام ووردن وأدلة التصنيف التشخيصي أن الفروق الجوهرية بين الحزن الطبيعي والاكتئاب السريري تظهر في اتساع التأثير واستمراره: ففي الحزن الطبيعي يأتي الألم على هيئة موجات تتخللها لحظات تواصل ودفء مع الحفاظ على تقدير الذات، بينما في الاكتئاب يطغى الثبات الكثيف للانطفاء واليأس، واحتقار الذات القاسي، واضطراب النوم والشهية والتركيز، وتعطّل الأداء اليومي لأسابيع متصلة أو ظهور أفكار بإيذاء النفس.',
        bodyEn:
          'Margaret Stroebe and Henk Schut’s dual-process model of bereavement shows that healthy grief naturally oscillates between moments confronting loss, sorrow, and memory, and moments attending to everyday restoration, tasks, and future roles—without obeying rigid step-by-step timetables. Clinical guides including Worden’s grief framework and diagnostic criteria further clarify core distinctions between sadness and depression: normal grief generally arrives in waves permitting moments of warmth while keeping self-worth intact, whereas major depression tends to bring persistent pervasive emptiness, harsh self-condemnation, disrupted sleep and appetite, sustained functional impairment, or thoughts of self-harm.',
        citationIds: ['REF-P-040', 'REF-P-027', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'prophetic_model',
        headingAr: 'دموع الرحمة والرضا في الهدي النبوي والتوجيه القرآني',
        headingEn: 'Merciful Tears and Steady Faith in Prophetic Example',
        epistemicTag: 'T',
        bodyAr:
          'يمثّل الموقف النبوي عند وفاة ابنه إبراهيم الذروة الإنسانية في الجمع بين صدق الحزن وتمام التسليم لله؛ حين دمعت عيناه الشريفتان وقال: «إن العين تدمع والقلب يحزن، ولا نقول إلا ما يرضي ربنا». وفي هذا القول الصحيح تصحيح صريح لكل فهم قاسٍ يحرم المتألم من البكاء الطبيعي. كما يحكي القرآن حزن يعقوب عليه السلام بأدب بالغ دون توبيخ على ألمه بل مع توجيه شكواه وحزنه إلى الله وحده. وبذلك يفرّق الإسلام بصفاء بين الحزن الرحيمي السوي وبين السخط اليائس أو أذى النفس.',
        bodyEn:
          'The Prophetic response upon the passing of his young son Ibrahim stands as a luminous union of honest sorrow and spiritual peace: weeping openly, he said, "The eyes shed tears and the heart grieves, yet we say only what pleases our Lord." That authentic counsel gently corrects harsh attitudes forbidding ordinary tears. Quranic storytelling likewise honors Jacob’s deep sorrow without shaming it, guiding grief directly toward compassionate trust in God—cleanly separating tender sorrow from hopeless despair or self-harm.',
        citationIds: ['REF-S-001', 'REF-Q-001'],
      },
      {
        key: 'practice',
        headingAr: 'مرافقة الحزين بصدق وتمييز لحظة طلب الرعاية المختصة',
        headingEn: 'Accompanying the Grieving and Knowing When to Seek Care',
        epistemicTag: 'I',
        bodyAr:
          'عند مواساة شخص حزين، قدّم حضورًا هادئًا وإصغاءً دون شعارات مستعجلة أو مقارنات تقلل من فقده؛ ساعده في تفصيل عملي بسيط كوجبة أو قضاء مشوار أو مرافقة صامتة. وللحزين نفسه: اسمح لموجات الحزن بالمرور دون لوم للذات، وحافظ على ركائز الجسد الأساسية من نوم وغذاء ومشي خفيف وصلة بأشخاص أمناء. ومتى استمر الانطفاء أو تعطّل العمل والنوم لأكثر من أسابيع متصلة، أو حضرت أفكار بإيذاء النفس، فإن التوجه الفوري إلى طبيب أو مختص نفسي مرخّص خطوة حفظ للحياة والكرامة.',
        bodyEn:
          'When sitting with someone grieving, offer quiet presence rather than hurried slogans or comparisons minimizing loss; practical care—a warm meal, an errand, or unhurried company—speaks louder than speeches. For the mourner, allow waves of sorrow without shame while keeping simple anchors in sleep, nourishment, light walks, and trustworthy friends. Whenever heavy numbness or disrupted functioning persists for weeks—or thoughts of self-harm appear—reaching out promptly to licensed medical or mental health care protects life and dignity.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
    ],
    misconceptionsAr: [
      'الزعم بأن المؤمن الصادق لا يبكي ولا يحزن عند الفقد والمرض.',
      'استعجال المتألم بعبارات التسكين الفوري ومطالبته بتجاوز ألمه خلال أيام معدودة.',
      'ترك الاكتئاب السريري الشديد دون تقييم طبي بحجة أنه مجرد حزن عابر سيمر وحده.',
    ],
    misconceptionsEn: [
      'Claiming a faithful person never cries or feels deep grief after loss.',
      'Pressuring mourners with hurried clichés to "move on" within days.',
      'Leaving persistent clinical depression untreated under the assumption it is merely ordinary sadness.',
    ],
    faqsAr: [
      {
        q: 'هل توجد مدة ثابتة يجب أن ينتهي بعدها الحزن؟',
        a: 'لا؛ يتفاوت الناس كثيرًا بحسب عمق الفقد والسياق والدعم. المعيار الأهم هو ملاحظة هل تتحسن القدرة على التوازن تدريجيًا أم يتعمق الانطفاء والتعطل.',
      },
      {
        q: 'ماذا أقول لصديق يمر بحزن عميق؟',
        a: 'كلمات صادقة بسيطة تكفي: «قلبي معك، أنا موجود إن أردت الحديث أو الصمت»، مع مبادرة عملية لطيفة بدل الوعظ المطول.',
      },
    ],
    faqsEn: [
      {
        q: 'Is there a fixed timeline when grief should end?',
        a: 'No. Grief varies widely by loss and support. What matters most is whether balance gradually returns or numbness and impairment keep deepening.',
      },
      {
        q: 'What is helpful to say to a friend in deep sorrow?',
        a: 'Simple honest words work best—"I am here with you whether you want to talk or just sit quietly"—paired with small practical help.',
      },
    ],
    refIds: ['REF-E-002', 'REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-P-027', 'REF-P-040', 'REF-Q-001', 'REF-S-001'],
  },
};
