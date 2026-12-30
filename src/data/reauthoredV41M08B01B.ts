import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M08.B01 (Part B: A06–A10)
 * Respect, Trust, Forgiveness, Apology, Reconciliation — Completing ALL 87 Phase 41 Targets!
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع ربط فلسفة الزهد وأخلاق الفرسان والرحمة بالسلوك العملي دون وعظ جاف أو تكرار.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, tying disciplined restraint (zuhd), chivalrous ethics, and mercy directly to practical social conduct without preachiness.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو الاجتماعية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and social specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M08_B01_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M08.B01.C01.S01.A06': {
    articleId: 'M08.B01.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل الاحترام العام لكل إنسان قاعدة أخلاقية مدنية تمنع الاستعلاء والازدراء في المجتمع والعمل.',
      importanceEn: 'Establishes universal civic respect barring arrogance or contempt across diverse workplaces and communities.',
      scopeAr: 'التكريم القرآني لبني آدم، أبحاث التواصل بين الجماعات، أخلاق الفرسان مع الضعفاء، وصيانة الكرامة عند الاختلاف.',
      scopeEn: 'Quranic universal dignity, Pettigrew & Tropp evidence, chivalry toward lower-power individuals, and dignified dissent.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل مدني وأخلاقي محوري لكتاب العلاقات الاجتماعية.',
      sizeRationaleEn: 'Civic-ethics subtopic anchoring universal human dignity in Volume VIII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'respect_inherent_not_earned_by_status',
        headingAr: 'الاحترام حق إنساني عام لا يرتبط بالمنصب أو الثراء أو الشهرة',
        headingEn: 'Respect as Inherent Human Right Independent of Wealth or Rank',
        epistemicTag: 'Q',
        bodyAr:
          'يتجلّى الامتحان الأصدق لأخلاق الإنسان لا في احترامه لمن يملك نفوذًا ومالًا، بل في أسلوب خطابه مع عامل النظافة، والموظف المبتدئ، والكبير الضعيف، والغريب المختلف عنه في اللغة أو القناعات. ويقرر القرآن الكريم تكريم الإنسان بوصفه إنسانًا قبل أي اعتبار طبقي أو عرقي أو وظيفي.\n\nوتتجسد فلسفة الزهد وأخلاق الفرسان هنا في التحرر من أسر المظاهر والتصنيف الفوقي، ومعاملة كل نفس بما يحفظ ماء وجهها وكرامتها دون تملّق للقوي ولا احتقار للضعيف.',
        bodyEn:
          'True character shows up far less in politeness toward powerful figures than in how someone addresses a janitor, junior clerk, frail elder, or stranger from another background. Quranic dignity honors humanity itself ahead of rank, wealth, or fame.\n\nDisciplined restraint (zuhd) and chivalrous conduct strip away status snobbery—never flattering power while never looking down on vulnerability.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'reducing_contempt_evidence',
        headingAr: 'كيف يخفض التواصل المتكافئ الاحتقار والأحكام المسبقة',
        headingEn: 'Equal-Status Respect in Pettigrew and Tropp’s Evidence',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد مراجعة بيتيغرو وتروب التلوية أن الاحترام المتكافئ والتعاون المشترك في بيئات العمل والدراسة والأحياء يقللان التمييز والعداء المتبادل بدرجة عالية، ويبنيان ثقة مدنية ترفع جودة الإنتاجية والسلام النفسي للمجتمع كله. وعلى النقيض، يخلق الاستعلاء والتهميش بيئة توتر وحقد صامت تهدد تماسك المؤسسات والأسر.',
        bodyEn:
          'Pettigrew and Tropp’s meta-analytic synthesis shows equal-status respect paired with shared goals measurably softens bias and strengthens civic trust—lifting morale across schools, workplaces, and neighborhoods.',
        citationIds: ['REF-P-045'],
      },
      {
        key: 'civility_in_public_and_digital',
        headingAr: 'مظاهر الاحترام اليومي في الشارع والعمل والفضاء الرقمي',
        headingEn: 'Everyday Respect Across Workplaces, Streets, and Online Spaces',
        epistemicTag: 'I',
        bodyAr:
          'يُترجم الاحترام إلى ممارسات ملموسة: حفظ المواعيد وعدم إضاعة وقت الناس، وخفض الصوت في الأماكن المشتركة، والإنصات للزميل دون مقاطعة فجة، والامتناع عن السخرية الرقمية أو نشر صور الناس بغير إذن، وشكر كل من يؤدي لك خدمة وإن كانت بأجر.',
        bodyEn:
          'Lived civility shows inside concrete habits: arriving on time, keeping voices modest in shared rooms, letting colleagues finish thoughts, refusing online mockery or non-consensual photos, and thanking every person whose labor helps your day.',
        citationIds: ['REF-I-001', 'REF-P-045'],
      },
      {
        key: 'respect_during_disagreement',
        headingAr: 'فصل الفكرة المخالفة عن كرامة صاحبها عند النقاش العام',
        headingEn: 'Respecting People Even While Firmly Disputing Their Ideas',
        epistemicTag: 'T',
        bodyAr:
          'لا يعني الاحترام إلغاء حق النقد الفكري أو الموافقة الصامتة على الخطأ؛ بل يعني مناقشة الحجة بالحجة بأدب وهدوء دون تسفيه شخصية المخالف أو تخوينه أو التشفي به. وهذه الروح الحوارية تحمي المجتمع من الاستقطاب الأعمى وتسمح بالتعلم المتبادل.',
        bodyEn:
          'Respect never silences honest critique; it confronts weak arguments squarely with reason while refusing to demonize, mock, or dehumanize the person holding them—keeping public discourse sane and teachable.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
      {
        key: 'self_respect_and_fair_limits',
        headingAr: 'احترام الذات بوصفه شرطًا لمنح الآخرين احترامًا صادقًا',
        headingEn: 'Self-Respect and Firm Limits Against Disrespect',
        epistemicTag: 'I',
        bodyAr:
          'من يحترم كرامته لا يرضى بأن يُهان بصمت ولا يقبل التنمر أو التلاعب؛ بل يضع حدودًا مهذبة وثابتة توقف التعدي بأدب حازم دون رد الإساءة بإساءة أحط منها. وهذا التوازن بين التواضع وعزة النفس هو جوهر الفروسية الأخلاقية.',
        bodyEn:
          'Self-respect never submits meekly to bullying or contempt; it sets calm, firm boundaries that halt mistreatment without sinking into retaliation—the quiet heart of chivalrous dignity.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'respect_as_social_capital',
        headingAr: 'أثر الثقافة المحترمة في خفض القلق العام وبناء السكينة',
        headingEn: 'How Everyday Respect Lowers Collective Stress',
        epistemicTag: 'I',
        bodyAr:
          'حين يطمئن الناس في الأسواق والمدارس والعيادات إلى أن كرامتهم مصونة من السخرية والإهانة، يهبط منسوب الدفاعية والغضب العام، وتزدهر المبادرة والثقة والتكافل الإنساني.',
        bodyEn:
          'When clinics, offices, and shops protect basic dignity consistently, public irritability softens and generosity blooms naturally.',
        citationIds: ['REF-P-045', 'REF-I-001'],
      },
      {
        key: 'humility_closing_reflection',
        headingAr: 'التواضع الهادئ بوصفه تاج الاحترام الحقيقي',
        headingEn: 'Quiet Humility as the True Crown of Respect',
        epistemicTag: 'Q',
        bodyAr:
          'أرفع صور الاحترام تنبع من نفس متصالحة مع ضعفها الإنساني لا تتعالى بما وهبها الله، بل ترى كل لقاء فرصة لإكرام إنسان آخر وصيانة سلام قلبه.',
        bodyEn:
          'Deepest respect flows from a humble heart comfortable with its own limits—treating every human meeting as an opportunity to honor another soul.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-045', 'REF-I-001'],
  },

  'M08.B01.C01.S01.A07': {
    articleId: 'M08.B01.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفصل مكونات الثقة العلمية والعملية (القدرة والنزاهة والخير) ويوازن بين حسن الظن واليقظة العاقلة.',
      importanceEn: 'Unpacks practical trust into ability, integrity, and benevolence—balancing goodwill with prudent discernment.',
      scopeAr: 'نموذج ماير وديفيس وسكورمان، أدب الأمانة التراثي، التدرج في منح الثقة، والترميم بعد الخلل.',
      scopeEn: 'Mayer-Davis-Schoorman integrative trust model, heritage ethics of honesty, staged trust, and careful repair.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل اجتماعي ومؤسسي عملي لبناء الثقة الراشدة.',
      sizeRationaleEn: 'Applied social-trust subtopic within Volume VIII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'trust_social_currency',
        headingAr: 'الثقة العملة غير المرئية التي يقوم عليها المجتمع كله',
        headingEn: 'Trust as the Invisible Currency Carrying Civic and Personal Life',
        epistemicTag: 'I',
        bodyAr:
          'لا يستطيع فرد واحد أن يتحقق بنفسه من كل شيء في العالم؛ فالحياة الأسرية والعملية والمدنية تستند في استقرارها إلى قدر مدروس من الثقة بالأصدقاء والزملاء والمهنيين. وحين تتآكل الثقة العامة ترتفع كلفة القلق والرقابة والتقاضي، ويغرق المجتمع في ارتياب متبادل يرهق الجميع.\n\nغير أن الثقة الناضجة لا تعني السذاجة العمياء ولا تسليم المال أو الأسرار لمن لا يُعرف صدقه، بل تعني ميزانًا متدرجًا يسترشد بالأخلاق والأدلة العملية.',
        bodyEn:
          'No single person can verify everything personally; families, workplaces, and neighborhoods rely on calibrated trust. When trust erodes, monitoring costs skyrocket and mutual dread exhausts civic life.\n\nMature trust avoids both naive gullibility and paralyzing paranoia—growing steadily through observed honesty and sound discernment.',
        citationIds: ['REF-I-001', 'REF-P-047'],
      },
      {
        key: 'mayer_integrative_trust_model',
        headingAr: 'الركائز الثلاث للثقة في نموذج ماير وديفيس وسكورمان',
        headingEn: 'Three Pillars of Trust: Ability, Benevolence, and Integrity',
        epistemicTag: 'P',
        bodyAr:
          'قدّم روجر ماير وجيمس ديفيس وديفيد سكورمان النموذج العلمي الأشهر لتفسير بناء الثقة بين البشر والمؤسسات عبر ثلاثة أبعاد مترابطة: «القدرة» أي الكفاءة الحقيقية لإنجاز ما يعد به الطرف الآخر، و«الإحسان وحسن النية» أي حرصه الصادق على مصلحتك لا استغلالك، و«النزاهة» أي اتساق مبادئه وأفعاله وصدقه حتى حين لا يراقبه أحد.\n\nوفقدان أي بُعد واحد يهز الثقة بوضوح؛ فقد يكون شخص أمينًا لكنه غير كفء لمهمة دقيقة، أو ماهرًا للغاية لكنه أناني لا يؤمَن جانبه.',
        bodyEn:
          'Roger Mayer, James Davis, and David Schoorman’s classic integrative model anchors interpersonal and organizational trust in three distinct pillars: ability (genuine competence for the task), benevolence (sincere goodwill toward your well-being), and integrity (consistent fairness and truthfulness even when unobserved).\n\nWhen any pillar slips, trust weakens accurately: a kind friend may lack medical skill, or a brilliant specialist may lack ethical restraint.',
        citationIds: ['REF-P-047'],
      },
      {
        key: 'amanah_and_prudence_heritage',
        headingAr: 'الأمانة والفطنة في القرآن الكريم والتراث الأخلاقي',
        headingEn: 'Trustworthiness Paired with Prudence in Revelation and Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يرسخ القرآن الكريم حفظ الأمانات وأداءها لأهلها وصدق الوعد والعدل في الشهادة بوصفها ركائز قيام المجتمعات، بينما ينبه التراث الأخلاقي عند ابن حزم وغيره إلى الجمع بين حسن الظن العاقل وبين التثبت والتوثيق في الأموال والعقود وعدم تعريض الحقوق للضياع تحت شعار المجاملة أو الخجل.',
        bodyEn:
          'The Quran elevates honoring trusts and fair witness as civic bedrock, while classical ethicists like Ibn Hazm pair gracious goodwill with calm verification and written clarity in financial or binding affairs—never sacrificing fairness to awkward politeness.',
        citationIds: ['REF-Q-001', 'REF-T-004'],
      },
      {
        key: 'building_personal_trustworthiness',
        headingAr: 'كيف يصبح الإنسان محل ثقة راسخة في عيون محيطه',
        headingEn: 'Cultivating Steady Personal Trustworthiness Every Day',
        epistemicTag: 'I',
        bodyAr:
          'تُكتسب المصداقية بوضوح مدهش عبر عادات متكررة: الالتزام بالمواعيد، وعدم إطلاق وعود أكبر من الطاقة الحقيقية، وإبلاغ الآخر مبكرًا عند حدوث طارئ يعيق التنفيذ، وحفظ الأسرار دون نقلها لغير أهلها، والإقرار السريع عند الخطأ بدل التبرير الملتوي.',
        bodyEn:
          'Credibility accrues cleanly through everyday follow-through: honoring schedules, promising only what you can deliver, communicating hiccups promptly, keeping confidences sealed, and admitting lapses plainly without spin.',
        citationIds: ['REF-P-047', 'REF-I-001'],
      },
      {
        key: 'staged_trust_calibration',
        headingAr: 'التدرج الذكي في منح الثقة بدل الكل أو لا شيء',
        headingEn: 'Granting Trust Gradually Instead of All-or-Nothing',
        epistemicTag: 'I',
        bodyAr:
          'يمارس العاقل توزيع الثقة في درجات متدرجة؛ فيبدأ بالتعامل اللطيف والتعاون الصغير، ويراقب الاتساق بين القول والفعل عبر المواقف المختلفة قبل أن يفتح باب الأسرار العميقة أو الشراكات المالية الكبرى. وهذه الواقعية تحمي القلب من الصدمات القاسية وتحفظ العلاقات من الارتياب الظالم.',
        bodyEn:
          'Wise trust climbs in calibrated steps—warm fairness first, small collaborations next, deeper confidences or major financial ties only after sustained reliability proves itself across real seasons.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
      {
        key: 'repairing_vs_misplaced_trust',
        headingAr: 'التمييز بين خلل عابر قابل للترميم وبين خيانة متكررة',
        headingEn: 'Distinguishing Honest Mistakes from Repeated Betrayal',
        epistemicTag: 'P',
        bodyAr:
          'يشير نموذج ماير وزملائه إلى أن خلل الكفاءة العابر يُرمَّم بالتدريب والوضوح أسرع بكثير من خرق النزاهة والكذب المتعمد الذي يضرب أصل الأمان. ومتى تكرر الخداع والاستغلال رغم الفرص، تصبح مراجعة العلاقة وحفظ الحقوق قرارًا عاقلًا لا قسوة فيه.',
        bodyEn:
          'As trust research notes, an honest skill slip repairs far faster than deliberate deceit violating core integrity. Recognizing repeated betrayal and tightening boundaries reflects prudence rather than bitterness.',
        citationIds: ['REF-P-047', 'REF-Q-001'],
      },
      {
        key: 'chivalry_of_trust',
        headingAr: 'الثقة الهادئة بوصفها ثمرة الزهد في التلاعب وأخلاق الفرسان',
        headingEn: 'Quiet Reliability as the Mark of Chivalrous Character',
        epistemicTag: 'I',
        bodyAr:
          'من أجلّ أخلاق الفرسان أن يأمنك الناس على أموالهم وكرامتهم وأعراضهم حتى حين يختلفون معك. هذه الشهادة الصامتة أثمن ميراث يحمله الإنسان في مجتمعه.',
        bodyEn:
          'One highest mark of noble character arrives when even opponents know you will never betray a trust, smear a reputation, or play unfair behind closed doors.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-047', 'REF-Q-001', 'REF-T-004'],
  },

  'M08.B01.C01.S01.A08': {
    articleId: 'M08.B01.C01.S01.A08',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل التسامح قوة حرية وشهامة تشفي القلب من الضغينة دون إجبار الضحية أو إسقاط العدل.',
      importanceEn: 'Frames forgiveness as liberating moral strength freeing hearts from bitterness without erasing justice or safety.',
      scopeAr: 'مراجعات ماكولو، العفو القرآني المقترن بالإصلاح، الفارق عن السكوت عن الأذى، ومسار التحرر التدريجي.',
      scopeEn: 'McCullough research, Quranic forgiveness with justice, distinction from enabling harm, and gradual pacing.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل أخلاقي ونفسي دقيق لصيانة الصفاء والعدالة الاجتماعية.',
      sizeRationaleEn: 'Balanced civic subtopic honoring both grace and accountability.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'forgiveness_as_freedom',
        headingAr: 'التسامح قوة اختيارية تحرر القلب من أسر المرارة',
        headingEn: 'Forgiveness as Free Moral Strength Releasing Corrosive Bitterness',
        epistemicTag: 'P',
        bodyAr:
          'يختزل البعض التسامح في ضعف يجبر المظلوم على نسيان الجرح وقبول الإهانة المتكررة. غير أن علم النفس الأخلاقي — ومن أبرز مراجعه بحوث مايكل ماكولو وزملائه — يوضح أن التسامح قرار شخصي شجاع يتخلى فيه المجروح تدريجيًا عن الرغبة في الانتقام وحبس روحه داخل حدث مضى، مما يخفض ضغط الغضب المزمن ويعيد للقلب سكينته وحريته.\n\nولا يشترط التسامح تبرير الخطأ أو تسمية الظلم خيرًا، بل يعني رفض السماح للأذى بأن يظل يحكم يومك ومستقبلك.',
        bodyEn:
          'Forgiveness often gets misread as weak submission telling harmed people to pretend wounds never hurt. Research led by Michael McCullough reframes forgiveness cleanly: a free, courageous decision gradually releasing vengeful hatred so past injury stops owning today’s peace.\n\nGenuine forgiveness never calls wrong right or erases real loss; it simply refuses to drink bitterness forever.',
        citationIds: ['REF-P-043', 'REF-I-001'],
      },
      {
        key: 'quranic_mercy_and_justice',
        headingAr: 'مكانة العفو وكظم الغيظ المقترنين بالعدل في القرآن الكريم',
        headingEn: 'Quranic Grace and Restraint Anchored Beside Justice',
        epistemicTag: 'Q',
        bodyAr:
          'يرفع القرآن الكريم شأن كظم الغيظ والعفو عن الناس والصفح الجميل، ويربط هذا العفو دومًا بالحكمة والإصلاح لا بتعطيل الحقوق أو تشجيع الظالم على التمادي. وتمنح مقاصد الشريعة الإنسان كامل الحق في ردّ الظلم بالعدل والقانون عند الحاجة، بينما يبقى العفو فضيلة اختيارية شريفة متى أفضى إلى خير وسكينة حقيقية.',
        bodyEn:
          'The Quran honors restraining anger and forgiving generously while keeping forgiveness bound firmly to betterment and justice—never licensing ongoing oppression. Seeking fair redress remains fully rightful whenever needed; forgiving stands as a noble free gift.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'forgiveness_vs_reconciliation',
        headingAr: 'فصل جوهري بين التسامح القلبي وبين استعادة العلاقة السابقة',
        headingEn: 'Separating Inner Forgiveness from Unsafe Reconciliation',
        epistemicTag: 'I',
        bodyAr:
          'يمكن للإنسان أن يعفو في قلبه ليجد سلامه الشخصي ويودّع الضغينة، ومع ذلك يختار بحكمة وضع حدود ثابتة أو إنهاء علاقة مستمرة الأذى حتى تتوفر أدلة حقيقية على الأمان والتغيير. وهذا التمييز يرفع عذاب الضمير عن كثير من المتألمين الذين ظنوا أن الحذر المشروع يتنافى مع التسامح.',
        bodyEn:
          'Someone may freely release inner hatred for their own peace while still keeping clear distance from an unsafe or unrepentant person. Separating forgiveness from forced reconciliation liberates survivors from unfair guilt.',
        citationIds: ['REF-I-001', 'REF-P-043'],
      },
      {
        key: 'chivalry_and_zuhd_in_pardoning',
        headingAr: 'أخلاق الفرسان والزهد عن الانتصار للنفس عند القدرة',
        headingEn: 'Chivalry and Restraint When Holding the Power to Retaliate',
        epistemicTag: 'T',
        bodyAr:
          'تبلغ شهامة النفس أوجها حين يعفو الإنسان عن خطأ غير مقصود أو زلة ندم صاحبها، وهو قادر تمامًا على الرد والإيلام. فذلك العفو لا يُملي خوفًا أو ضعفًا بل يعكس زهدًا رفيعًا في التشفي ورفعةً لا تليق إلا بمن يملك زمام قلبه.',
        bodyEn:
          'Chivalrous grace shines brightest when someone holds every ability to hit back yet chooses restraint over small vengeance—revealing inner mastery rather than fear.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'pacing_deep_wounds',
        headingAr: 'احترام الزمن اللازم عند معالجة الجراح العميقة لا فرضه بقسوة',
        headingEn: 'Honoring Realistic Time for Deep Wounds Without Pressure',
        epistemicTag: 'P',
        bodyAr:
          'تُسامَح الهفوات العابرة بسهولة خلال دقائق، أما الخيانات الكبرى أو الإساءة الطويلة فتحتاج إلى مسار حداد واعتراف وتدرج قد يمتد شهورًا وسنوات. وإجبار المجروح على إعلان الصفح قبل استيعاب ألمه يضر بصدقه الداخلي ويعطل التعافي الفعلي.',
        bodyEn:
          'Small slips fade within minutes; deep betrayals and prolonged abuse take honest grief, safety, and months or years before peace ripens naturally. Hurrying forgiveness wounds authenticity.',
        citationIds: ['REF-P-043'],
      },
      {
        key: 'forgiving_oneself_too',
        headingAr: 'توسيع معنى الرحمة ليشمل التسامح الواقعي مع الذات بعد التوبة والإصلاح',
        headingEn: 'Healthy Self-Forgiveness Paired with Honest Repair',
        epistemicTag: 'I',
        bodyAr:
          'يعجز كثير من الناس عن التحرر من أخطائهم الماضية رغم الندم الصادق وإصلاح ما أمكن إصلاحه. والتسامح الواعي مع الذات هنا لا يبرر الاستمرار في الخطأ، بل يخرج الإنسان من جلد الذات القاتل نحو عمل صالح متجدد يخدم الحاضر.',
        bodyEn:
          'True mercy includes releasing endless self-condemnation once sincere regret and concrete repair are complete—turning energy from shame back toward constructive living.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'civic_peace_fruit',
        headingAr: 'التسامح الواعي بوصفه صمام أمان يمنع توارث الثأر في المجتمع',
        headingEn: 'Measured Forgiveness as Civic Barrier Against Endless Feuds',
        epistemicTag: 'Q',
        bodyAr:
          'الأسر والمجتمعات التي تتعلم الجمع بين إيقاف الظلم بعدل وبين فتح باب العفو عند الصدق تقطع سلاسل الثأر الممتدة عبر الأجيال وتمنح الأبناء هواءً نقيًا ينمون فيه بسلام.',
        bodyEn:
          'Communities uniting fair justice with generous room for honest forgiveness break multi-generational cycles of retaliation and gift younger generations cleaner air.',
        citationIds: ['REF-Q-001', 'REF-P-043'],
      },
    ],
    refIds: ['REF-P-043', 'REF-I-001', 'REF-Q-001', 'REF-T-009'],
  },

  'M08.B01.C01.S01.A09': {
    articleId: 'M08.B01.C01.S01.A09',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل الاعتذار الصادق مهارة شهامة وشجاعة تداوي الجراح عبر مكوناتها الستة المثبتة علميًا.',
      importanceEn: 'Frames sincere apology as courageous repair grounded in the six empirical elements that genuinely restore trust.',
      scopeAr: 'دراسة ليويكي وبولين ولاونت، الأخطاء المفسدة للاعتذار، التواضع والإنصاف التراثي، وجبر الضرر العملي.',
      scopeEn: 'Lewicki-Polin-Lount structure of effective apologies, common bad apologies, classical humility, and tangible repair.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عملي ودقيق لإصلاح الأخطاء الشخصية والمهنية.',
      sizeRationaleEn: 'Applied repair subtopic grounded in empirical apology research.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'apology_as_courage',
        headingAr: 'الاعتذار الصادق علامة شجاعة ونبل لا ضعف ولا انكسار',
        headingEn: 'Sincere Apology as Quiet Courage Rather Than Humiliation',
        epistemicTag: 'I',
        bodyAr:
          'يهرب كثيرون من كلمة أعتذر ظنًّا منهم أنها تسقط الهيبة أو تشجع الآخرين على الاستخفاف بهم، مع أن الواقع الإنساني يكشف العكس تمامًا: فالمكابرة على خطأ واضح تكشف هشاشة الأنا وتفقد صاحبها احترام المحيطين، بينما يرفع الاعتذار الرزين الصادق مقام الإنسان ويُشعر الناس بأنه شخص مسؤول يُوثَق بعدله ونضجه.\n\nوتعبّر أخلاق الفرسان والزهد عن هذا المعنى بوضوح: الحق أعظم من حفظ صورة الكمال المصطنعة.',
        bodyEn:
          'Many dodge saying I am sorry fearing lost dignity—yet stubbornly defending an obvious mistake reveals brittle pride and quietly shreds credibility. Calm, honest apology actually raises regard, showing someone steady enough to put truth above ego.\n\nNoble character values fairness far above pretending infallibility.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
      {
        key: 'lewicki_six_elements',
        headingAr: 'العناصر الستة للاعتذار الفعال في أبحاث ليويكي وبولين ولاونت',
        headingEn: 'Six Elements of Effective Apologies in Lewicki, Polin, and Lount',
        epistemicTag: 'P',
        bodyAr:
          'أثبتت دراسات روي ليويكي وبيث بولين وروبرت لاونت حول بنية الاعتذار الفعال أن أكثر الاعتذارات قدرةً على ترميم الثقة تضم مزيجًا صادقًا من ستة عناصر واضحة، تتقدمها جميعًا: الإقرار الصريح بتحمّل المسؤولية دون تملّص، والعرض العملي لإصلاح الضرر وجبر الخاطر، ثم التعبير عن الندم الحقيقي، وتوضيح سبب وقوع الخطأ بموضوعية لا بتبرير مخادع، والتعهد الملموس بعدم التكرار، وطلب المسامحة بتواضع.',
        bodyEn:
          'Roy Lewicki, Beth Polin, and Robert Lount’s empirical study of apology effectiveness highlights six trust-building elements—led decisively by candid acknowledgment of responsibility and concrete offers to repair harm, alongside sincere regret, transparent explanation free of excuses, credible commitment to change, and humble request for forgiveness.',
        citationIds: ['REF-P-048'],
      },
      {
        key: 'bad_apologies_to_avoid',
        headingAr: 'الاعتذارات الزائفة التي تضاعف الألم بدل مداواته',
        headingEn: 'Hollow Apologies That Deepen Hurt Instead of Healing It',
        epistemicTag: 'I',
        bodyAr:
          'يفشل الاعتذار فورًا حين يُلغَم بلفظة «لكن» أو يُلقى العبء على مشاعر المتضرر نفسه — مثل آسف إن كنت قد أسأت فهمي أو اعتذرت فقط لتصمتوا أو آسف ولكنك استفززتني. فهذه الصيغ المراوغة تبعث رسالة باردة بأنك لست نادمًا على فعلك بل ضجرًا من رد الفعل.',
        bodyEn:
          'Apologies collapse the moment a defensive but slips inside—sorry if you got upset, sorry you took it wrong, or sorry, though you provoked me. Listeners immediately hear resentment over being called out rather than sincere regret.',
        citationIds: ['REF-I-001', 'REF-P-048'],
      },
      {
        key: 'sunnah_and_classical_repair',
        headingAr: 'أدب الاعتراف بالحق ورد المظالم في السنة النبوية والتراث',
        headingEn: 'Prompt Repair and Humility in Sunnah and Classical Ethics',
        epistemicTag: 'S',
        bodyAr:
          'تحث السنة النبوية الصحيحة على المبادرة السريعة إلى التحلل من حقوق الناس وردّ المظالم وطيب الكلمة في الدنيا قبل تراكم الخصومات، ويكتب ابن حزم أن شرف العاقل أن يرجع إلى الصواب فور تبينه دون أن يثنيه عناد قديم أو نظرة الناس.',
        bodyEn:
          'Authentic Sunnah urges settling wrongs promptly and restoring dignity directly, and Ibn Hazm reminds readers that true honor gladly returns to truth the instant error becomes plain.',
        citationIds: ['REF-S-001', 'REF-T-004'],
      },
      {
        key: 'matching_weight_of_offense',
        headingAr: 'تناسب أسلوب الاعتذار وعلنيته مع حجم الخطأ ومكانه',
        headingEn: 'Matching Apology Medium and Scale to the Actual Harm',
        epistemicTag: 'I',
        bodyAr:
          'من تمام الإنصاف أن يُعتذر عن الخطأ الذي وقع علنًا أمام الآخرين برد الاعتبار بالعلانية نفسها كلما أمكن، وأن يخص الخطأ المادي بتعويض عملي، وألا يُختصر جرح كبير في رسالة نصية عابرة. وحضور المبادرة الهادئة يضاعف صدق الموقف.',
        bodyEn:
          'Proportional repair clears a public slight openly, addresses material loss tangibly, and replaces hasty texts with calm face-to-face honesty whenever wounds run deep.',
        citationIds: ['REF-I-001', 'REF-P-048'],
      },
      {
        key: 'receiving_apologies_with_grace',
        headingAr: 'أدب قبول الاعتذار الصادق دون إذلال المخطئ أو تعجّل',
        headingEn: 'Receiving Honest Apologies with Grace and Clarity',
        epistemicTag: 'I',
        bodyAr:
          'تتجلى الفروسية المتقابلة حين يقابل المجروح الاعتذار الصادق بتقدير وتواضع، فإن كان جاهزًا للغفران قبله ببشاشة، وإن احتاج وقتًا لشفاء الجرح أو لمراقبة استمرارية التغيير عبّر عن ذلك بلطف وصدق دون إهانة أو سحق للمعتذر.',
        bodyEn:
          'Reciprocal nobility meets sincere apology with dignity—accepting it warmly when ready, or calmly naming needed time for healing without humiliating someone stepping forward humbly.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
      {
        key: 'daily_repair_culture',
        headingAr: 'كيف يصنع الاعتذار البسيط بيوتًا وفرق عمل أكثر أمانًا',
        headingEn: 'Building Low-Ego Repair Culture at Home and Work',
        epistemicTag: 'P',
        bodyAr:
          'عندما تصبح كلمة أخطأتُ وأنا أعمل على إصلاح ذلك مألوفةً بين الوالدين والزملاء والقادة، يختفي الخوف من الفضيحة، وتقل الأكاذيب الدفاعية، وترتفع الثقة الجماعية بسرعة مذهلة.',
        bodyEn:
          'Wherever owning error calmly feels normal across homes and teams, defensive cover-ups fade and collective trust strengthens remarkably.',
        citationIds: ['REF-P-048', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-T-004', 'REF-P-048', 'REF-S-001'],
  },

  'M08.B01.C01.S01.A10': {
    articleId: 'M08.B01.C01.S01.A10',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يختتم الكتاب الأول من المجلد الثامن بمفهوم المصالحة العادلة التي تلبي حاجات الطرفين ولا تغطي الظلم.',
      importanceEn: 'Closes M08.B01 with durable reconciliation addressing distinct needs of both sides without sacrificing justice.',
      scopeAr: 'نموذج شنابل ونادلر القائم على الحاجات، الوساطة عند إيمري، الإصلاح القرآني، وحدود المصالحة الآمنة.',
      scopeEn: 'Shnabel & Nadler needs-based reconciliation, Emery mediation insights, Quranic peacemaking, and safety boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل ختامي تكاملي لكتاب العلاقات الاجتماعية في المجلد الثامن.',
      sizeRationaleEn: 'Closing integrative subtopic completing M08.B01 and all 87 Phase 41 targets.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'reconciliation_needs_based',
        headingAr: 'المصالحة المستدامة تعالج الحاجات النفسية المختلفة للطرفين',
        headingEn: 'Durable Reconciliation Meets Distinct Emotional Needs',
        epistemicTag: 'P',
        bodyAr:
          'تفشل كثير من جلسات الصلح المتسرعة لأنها تفرض مصافحة باردة دون أن تفهم ما يفتقده كل قلب فعلًا بعد النزاع. ويوضّح نموذج نوريت شنابل وآري نادلر القائم على الحاجات أن الطرف المتضرر يحتاج أولًا إلى الاعتراف بظلمه واسترداد الإحساس بالكرامة والقوة والأمان، بينما يحتاج الطرف المخطئ الذي أقرّ بذنبه إلى فرصة أخلاقية صادقة لإثبات أنه ليس محصورًا للأبد في خطئه وأنه قادر على القبول الاجتماعي عبر الإصلاح العملي.\n\nوحين تُلبَّى هذه الحاجات بعدل وصدق تتحول المصالحة من هدنة شكلية إلى سلام حي قابل للاستمرار.',
        bodyEn:
          'Rushed peacemaking fails whenever it compels polite handshakes without healing what each side truly lost. Nurit Shnabel and Arie Nadler’s needs-based model shows that harmed parties ache primarily for acknowledgment, restored dignity, and safety, while accountable offenders seeking repair long for genuine moral standing to prove change matters.\n\nAddressing both needs truthfully turns fragile truce into living, durable peace.',
        citationIds: ['REF-P-049', 'REF-P-044'],
      },
      {
        key: 'quranic_peacemaking_ethics',
        headingAr: 'الإصلاح ذات البين في القرآن الكريم ومقاصد العدل والرحمة',
        headingEn: 'Peacemaking Anchored in Fairness and Mercy in the Quran',
        epistemicTag: 'Q',
        bodyAr:
          'يمجد القرآن الكريم الإصلاح الصادق بين الناس ويعده من أعظم الأعمال النافعة، لكنه يقرنه دومًا بالقسط والعدل وإطفاء أسباب البغي لا بتلميع الظالم وإجبار المظلوم على التنازل القهري. وبهذا التوازن تصبح المصالحة عملًا أخلاقيًا رفيعًا يشفي الصدوع دون إهدار الحقوق أو كتم الحقائق.',
        bodyEn:
          'The Quran elevates honest peacemaking among humanity’s highest virtues while binding it strictly to equity and halting aggression—never polishing injustice or silencing the wronged.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'mediation_conditions_emery',
        headingAr: 'شروط الوساطة الناجحة في أبحاث روبرت إيمري وزملائه',
        headingEn: 'Structured Conditions for Safe Mediation from Emery et al.',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد مراجعة روبرت إيمري وزملائه أن تدخل الوسيط المحايد ييسّر اتفاقات واقعية وواضحة حول الخطوات القادمة متى توفرت السلامة الجسدية وتوازن الإرادة والالتزام الصريح بالسرية وعدم الانتقام. كما يضمن الاتفاق المكتوب أو المحدد واضحًا عدم عودة التوتر عند أول خلاف جديد.',
        bodyEn:
          'Emery and colleagues confirm impartial mediation guides durable, concrete agreements whenever physical safety, balanced agency, and confidentiality are secured.',
        citationIds: ['REF-P-044'],
      },
      {
        key: 'shared_action_after_truce',
        headingAr: 'الانتقال من الكلمات إلى خطوات تعاون عملية صغيرة تبني الثقة',
        headingEn: 'Moving From Promises Into Small Cooperative Steps',
        epistemicTag: 'I',
        bodyAr:
          'لا تصمد المصالحة بالتمنيات وحدها؛ بل تتوطد حين يتفق الطرفان على خطوة عملية متدرجة — قواعد تواصل واضحة، وشفافية حول التزام مالي أو أسري، ولقاء مراجعة قصير بعد شهر للاطمئنان على الالتزام. فكل تجربة صدق صغيرة تضمد جزءًا من الذاكرة القديمة.',
        bodyEn:
          'Lasting peace grows through modest verifiable steps—clear communication agreements, transparent follow-through, and brief check-ins confirming promises hold steady.',
        citationIds: ['REF-I-001', 'REF-P-049'],
      },
      {
        key: 'zuhd_and_chivalry_in_peacemaking',
        headingAr: 'الزهد في لذة الانتصار الشخصي وأخلاق الفرسان في جمع القلوب',
        headingEn: 'Letting Go of Ego-Driven Victory to Mend Broken Ties',
        epistemicTag: 'I',
        bodyAr:
          'كثير من المصالحات تتعطل بسبب رغبة كل طرف في انتزاع كلمة انتصار أخيرة تذل الخصم. وتُظهر روح الزهد وأخلاق الفرسان رفعةً تجعل حفظ سلام القلوب والعدل أسمى من إثبات الغلبة الشخصية أو التباهي أمام الشهود.',
        bodyEn:
          'Peacemaking stalls wherever pride insists on humiliating concessions to prove victory. Disciplined restraint (zuhd) and chivalry value fairness and restored peace far above winning the crowd.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'safety_limits_on_reconciliation',
        headingAr: 'حدود الأمان: متى يُؤجَّل الصلح أو يُستبدل بمسافة عادلة آمنة؟',
        headingEn: 'Safety Boundaries When Reconciliation Must Wait or Step Back',
        epistemicTag: 'T',
        bodyAr:
          'لا تصح المصالحة القسرية في ظل تهديد مستمر أو عنف أو استغلال نشط أو إنكار كامل للأذى؛ بل تظل الحماية والمساءلة القانونية والانفصال الآمن خيارات مشروعة تحمي الأرواح والكرامة حتى يثبت تغيير حقيقي قابل للتحقق.',
        bodyEn:
          'Coerced reunion never belongs amid ongoing violence, threats, or stubborn denial; protective boundaries and fair legal accountability remain indispensable until real verified change takes place.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
      {
        key: 'closing_m08_b01_horizon',
        headingAr: 'خلاصة الكتاب: شبكة أخلاق مترابطة تحمي الإنسان والمجتمع',
        headingEn: 'Closing Horizon: Interwoven Ethics Sustaining Humane Society',
        epistemicTag: 'I',
        bodyAr:
          'يُختتم الكتاب الأول من المجلد الثامن بخلاصة مضيئة تربط مفرداته العشر في نسيج واحد: تعارف كريم يفتح الأبواب، وصداقة وصحبة ترفع الهمة، وجوار وصلة رحم تحمي الأمان، واحترام وثقة يثبتان القواعد، ثم تسامح واعتذار ومصالحة تعيد ترميم الشروخ برحمة وعدل.',
        bodyEn:
          'Book one of Volume VIII unites its ten pillars into one living fabric: gracious acquaintance, uplifting friendship and company, protective neighborliness and kinship, steady respect and trust, and courageous forgiveness, apology, and fair reconciliation whenever bonds fracture.',
        citationIds: ['REF-I-001', 'REF-P-049'],
      },
    ],
    refIds: ['REF-P-049', 'REF-P-044', 'REF-Q-001', 'REF-T-009', 'REF-I-001'],
  },
};
