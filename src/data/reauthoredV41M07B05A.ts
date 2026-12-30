import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B05 (Part A: A01–A04)
 * Family Crises — Divorce, Bereavement in the Family, Domestic Violence (Major), Chronic Conflicts.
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

export const REAUTHORED_V41_M07_B05_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B05.C01.S01.A01': {
    articleId: 'M07.B05.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج أزمة الطلاق بعدل وواقعية تحفظ الحقوق المالية والنفسية وتمنع استخدام الأطفال سلاحًا أو وصم المطلقين.',
      importanceEn: 'Addresses divorce fairly and realistically, safeguarding legal/financial rights, child safety, and freedom from stigma.',
      scopeAr: 'التسريح بإحسان، أبحاث أماتو وفاينبرغ وهارولد، إدارة الإجراءات بلا انتقام، ودعم التعافي بعد الفراق.',
      scopeEn: 'Dignified parting, Amato/Feinberg/Harold findings, peaceful logistics, and post-divorce stabilization.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لكتاب الأزمات الأسرية في المجلد السابع.',
      sizeRationaleEn: 'Opening crisis-care subtopic for M07.B05.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'divorce_honest_framing',
        headingAr: 'قراءة الطلاق بواقعية رحيمة بعيدًا عن التشهير أو التهويل',
        headingEn: 'Viewing Divorce Honestly Beyond Stigma or Panic',
        epistemicTag: 'Q',
        bodyAr:
          'مع أن استقرار الأسرة مقصد كريم يستحق بذل الصبر والإصلاح العادل، إلا أن الطلاق يبقى خيارًا مشروعًا ورحيمًا متى انقطع الأمان أو تحوّلت الحياة المشتركة إلى أذى نفسي وجسدي مقيم أو استحالت المعاشرة بالمعروف. ويوجّه القرآن الكريم عند وصول العلاقة إلى هذا المنعطف إلى حفظ الحقوق المالية والكرامة والتسريح بإحسان ومنع التشهير المتبادل.\n\nكما ترفض الموسوعة النظرة المجتمعية القاسية التي تجرّم المطلّقة أو تحكم على حياة الأبناء بالضياع الحتمي بمجرد انفصال الأبوين.',
        bodyEn:
          'While lasting family harmony merits sincere care and fair repair, divorce stands as an honorable, lawful release whenever safety breaks down or life together turns relentlessly harmful. Quranic guidance explicitly urges dignified parting, full honoring of rights, and refusing spite or defamation.\n\nZahed rejects harsh stigma targeting divorced women or men and rejects fatalistic claims dooming every child of separation.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'amato_and_conflict_evidence',
        headingAr: 'نتائج البحوث حول تأثير الطلاق مقارنة بأثر الصراع المزمن',
        headingEn: 'Evidence Comparing Divorce Stress with Chronic Parental Conflict',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي مراجعة بول أماتو حول عواقب الطلاق مع أبحاث هارولد وسيلرز حول صراع الوالدين على نتيجة حاسمة: إن العامل الأقوى الذي يؤلم الأطفال طويلًا ليس واقعة الانفصال القانوني في حد ذاتها، بل بقاء العداء الحاد والنزاع المالي والقانوني المستمر وتحويل الأبناء إلى ساحة انتقام بين البيتين. وفي البيوت المليئة بالعنف أو الإهانة اليومية، يحمل الخروج الآمن غالبًا تخفيفًا حقيقيًا للضائقة النفسية على الكبار والصغار معًا.',
        bodyEn:
          'Paul Amato’s research joins Harold and Sellers’ findings on one decisive point: ongoing hostile warfare and pulling kids into adult battles inflict far greater lasting harm than peaceful legal separation itself. Exiting chronic violence or daily degradation often measurably restores calm.',
        citationIds: ['REF-P-032', 'REF-P-034'],
      },
      {
        key: 'protecting_children_coparenting',
        headingAr: 'أولوية حماية الأطفال وتنظيم الرعاية المشتركة بعد الطلاق',
        headingEn: 'Prioritizing Children Through Clear, Steady Co-Parenting',
        epistemicTag: 'P',
        bodyAr:
          'يشير نموذج فاينبرغ للتربية المشتركة إلى أهمية طمأنة الأبناء بوضوح أن الطلاق قرار بين الكبار ولا علاقة له بأخطائهم، وتثبيت جدول منتظم للقاءات والمدارس والنفقة بعيدًا عن المساومة. كما يُحظر تمامًا استجواب الطفل عن أسرار الطرف الآخر أو إجباره على اختيار أحد والديه. وفي حالات العنف الموثق تُصان سلامة الطفل بترتيبات قانونية منظمة تحول دون التعرض للأذى.',
        bodyEn:
          'Informed by Feinberg’s framework, steady co-parenting reassures children they never caused divorce, locks predictable schedules and support reliably into place, and bans using kids as spies or leverage. Where abuse is documented, legal protective arrangements shield children safely.',
        citationIds: ['REF-P-033', 'REF-P-032'],
      },
      {
        key: 'fair_rights_and_no_retaliation',
        headingAr: 'حفظ الحقوق المالية والوثائقية والعدل بعيدًا عن الكيد',
        headingEn: 'Honoring Financial and Legal Rights Free of Retaliation',
        epistemicTag: 'T',
        bodyAr:
          'يُعد حبس النفقة أو التلاعب بالأملاك المشتركة أو إخفاء الأوراق الرسمية أو تعطيل حق الرؤية للانتقام من أشنع صور الظلم التي تمس الكبار والأبناء معًا. وتدعو مقاصد حفظ المال والنفس والكرامة إلى توثيق الاتفاقات بوضوح، والاستعانة بمختصين قانونيين ومحكمين أمناء لضمان عدالة القسمة والتزام الجميع بواجباتهم.',
        bodyEn:
          'Withholding child support, hiding assets, seizing documents, or weaponizing visitation inflicts severe injustice on children and adults alike. Transparent legal documentation and fair impartial oversight secure rights without spite.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
      {
        key: 'rebuilding_stability_step_by_step',
        headingAr: 'التكيف العملي والنفسي خلال العام الأول بعد الطلاق',
        headingEn: 'Steady Emotional and Practical Stabilization in Year One',
        epistemicTag: 'I',
        bodyAr:
          'يحمل العام الأول عادةً أعباء السكن والميزانية والروتين الجديد وتقلبات المشاعر بين الحزن والارتياح والخوف. ويساعد التدرج في ترتيب الحياة اليومية، وقبول الدعم الأسري المحترم غير المتطفل، والحفاظ على النوم والعمل، ومراجعة مختص نفسي عند ثقل الاكتئاب أو القلق، على عبور الأزمة بأمان نحو استقرار متجدد.',
        bodyEn:
          'Year one brings housing, budget, routine, and grief adjustments all at once. Steady daily habits, respectful support, protected sleep, and clinical help whenever heavy distress lingers guide safe transition into renewed footing.',
        citationIds: ['REF-I-001', 'REF-P-032'],
      },
      {
        key: 'avoiding_social_shaming',
        headingAr: 'واجب المجتمع والأسرة الممتدة في إيقاف اللوم والفضول الجارح',
        headingEn: 'Community Duty to Replace Gossip with Respectful Support',
        epistemicTag: 'I',
        bodyAr:
          'لا تحتاج الأسرة المفجوعة بالانفصال إلى محققين يسألون عن التفاصيل الحساسة أو إلى مقارنات تقلل من فرص البداية الجديدة، بل إلى احترام للخصوصية وكلمات دافئة ومساعدة عملية في رعاية الأطفال أو توفير فرص العمل والاستقرار.',
        bodyEn:
          'Families navigating separation need discretion, practical help, and dignified respect—never invasive curiosity or stinging labels narrowing future hope.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'honest_hope_ahead',
        headingAr: 'نهاية عقد لا تعني نهاية الحياة الكريمة أو إغلاق أبواب الخير',
        headingEn: 'An Ended Marriage Never Closes a Dignified Future',
        epistemicTag: 'I',
        bodyAr:
          'يحمل الطلاق ألمًا حقيقيًا لكنه يفتح أحيانًا أيضًا بابًا للنجاة واسترداد الكرامة والهدوء. وحين تُدار المرحلة بعدل ورحمة ووعي، يعبر الطرفان والأبناء إلى حياة متزنة أكثر صفاءً وأمانًا.',
        bodyEn:
          'Divorce carries undeniable ache, yet handled with mercy and justice it also protects peace and opens space for steadier, safer living ahead.',
        citationIds: ['REF-P-032', 'REF-I-001'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-032', 'REF-P-034', 'REF-P-033', 'REF-I-001'],
  },

  'M07.B05.C01.S01.A02': {
    articleId: 'M07.B05.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يساند الأسرة مجتمعةً في عبور الفقد والموت برحمة تراعي اختلاف إيقاع الحزن بين الكبار والصغار.',
      importanceEn: 'Supports whole families moving through bereavement while respecting differing grief rhythms across adults and children.',
      scopeAr: 'نموذج العملية المزدوجة لستروبي وشوت، مهام ووردن، الصدق الرحيم مع الأطفال، ودعم الأسرة الممتدة.',
      scopeEn: 'Dual process model (Stroebe & Schut), Worden tasks, honest child grief talk, and respectful community presence.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل إنساني تطبيقي لاحتواء الفقد داخل الأسرة.',
      sizeRationaleEn: 'Compassionate family bereavement subtopic for M07.B05.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'family_grief_waves',
        headingAr: 'كيف يمر كل فرد في البيت الواحد بالفقد بإيقاعه الخاص',
        headingEn: 'How Each Family Member Grieves on a Different Timeline',
        epistemicTag: 'P',
        bodyAr:
          'عندما يفقد البيت أحد أفراده لا تتطابق ردود فعل الجميع في التوقيت نفسه ولا الشكل نفسه؛ فقد يغلب على أحد الزوجين البكاء الصامت، بينما ينشغل الآخر بالترتيبات العملية، وقد يعود الطفل إلى اللعب بعد دقائق من الحزن ثم يسأل فجأة عن الفقيد بعد أسابيع. وكثيرًا ما يسيء أفراد الأسرة فهم هذه الاختلافات فيظن أحدهم أن الآخر غير مهتم أو بارد المشاعر، مع أن لكل قلب طريقته الخاصة في استيعاب الصدمة وحماية نفسه من الانهيار.',
        bodyEn:
          'After a death strikes home, relatives rarely mourn on matching clocks: one member weeps openly, another plunges into paperwork, and a child returns to play ten minutes after tears only to ask sharp questions weeks later. Misreading those differing rhythms breeds painful blame, even though each nervous system absorbs shock in its own way.',
        citationIds: ['REF-P-027', 'REF-P-040'],
      },
      {
        key: 'dual_process_model',
        headingAr: 'نموذج العملية المزدوجة للتكيف: التذبذب الصحي بين الحزن والحياة',
        headingEn: 'The Dual Process Model: Healthy Shifting Between Loss and Renewal',
        epistemicTag: 'P',
        bodyAr:
          'يوضّح نموذج مارغريت ستروبي وهينك شوت أن التأقلم الصحي مع الفقد يتأرجح تلقائيًا بين مسارين متكاملين: الانشغال بمشاعر الخسارة والحنين والحداد من جهة، والعودة التدريجية إلى مهام الحياة اليومية وتنظيم الأدوار الجديدة وأوقات الراحة من جهة أخرى. وهذا التبادل ليس تناقضًا ولا قلة وفاء؛ بل هو صمام أمان نفسي يحول دون الغرق المستمر في الألم أو الإنكار المطلق للواقع.',
        bodyEn:
          'Margaret Stroebe and Henk Schut’s dual process model reveals that resilient bereavement naturally oscillates between confronting loss—tears, longing, remembering—and engaging restoration tasks such as daily routines, shifted roles, and brief moments of relief. Moving back and forth guards against both drowning in sorrow and denying reality.',
        citationIds: ['REF-P-040'],
      },
      {
        key: 'prophetic_and_quranic_mercy',
        headingAr: 'الدمعة الصادقة والسكينة والوفاء للفقيد في القرآن والسنة الصحيحة',
        headingEn: 'Tenderness, Honest Tears, and Enduring Loyalty in Revelation',
        epistemicTag: 'S',
        bodyAr:
          'ترسخ السنة النبوية الصحيحة شرعية الدمعة وحزن القلب رحمةً طبيعيةً لا تخدش الرضا، بينما يعمر القرآن الكريم الصبر بالرجاء والطمأنينة. ويفتح هذا الميزان باب المواساة الصادقة دون الضغط على المكلومين لتمثيل التماسك القاسي أو كتم آلامهم أمام الأقارب.',
        bodyEn:
          'Authentic Sunnah affirms heartfelt tears as God-given mercy while Quranic peace anchors endurance in hope—welcoming authentic grief without forcing brittle masks.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-Q-001'],
      },
      {
        key: 'honest_talk_with_children',
        headingAr: 'كيف نُخبر الأطفال بالموت بصدق ولطف يحمي أمانهم',
        headingEn: 'Speaking Truthfully and Gently About Death with Children',
        epistemicTag: 'P',
        bodyAr:
          'تنصح أدبيات ووردن بالابتعاد عن الاستعارات المربكة مثل سافر بعيدًا أو نام نومًا طويلًا لأنها قد توقع الصغير في رعب النوم أو وهم العودة الغاضبة. والأنفع استخدام لغة واضحة رقيقة تناسب العمر تؤكد حقيقة الموت، وتجيب عن أسئلة الطفل بصراحة متزنة، وتسمح له بحضور لحظات الوداع الآمنة إن رغب، وتطمئنه بوضوح عمّن سيبقى لرعايته وحبه.',
        bodyEn:
          'Worden’s grief guidance cautions against confusing euphemisms like went to sleep or traveled far, which stir bedtime dread or prolonged confusion. Plain, tender, age-fit honesty paired with reassurance of who stays to love and care builds steadier safety.',
        citationIds: ['REF-P-027', 'REF-I-001'],
      },
      {
        key: 'avoiding_unfair_roles_for_kids',
        headingAr: 'حماية الأبناء من تحميلهم دور البديل العاطفي عن الفقيد',
        headingEn: 'Shielding Children from Replacing the Lost Parent’s Role',
        epistemicTag: 'I',
        bodyAr:
          'يُعاني بعض الأطفال بعد وفاة الأب أو الأم من عبارات ثقيلة مثل أنت الآن رجل البيت أو صرت بديلًا عن أمك، مما يسرق منهم حقهم في الحزن والطفولة. ويبقى من العدل والرحمة أن يتحمل الكبار مسؤوليات الأسرة وأن يظل الطفل طفلًا له مساحته للبكاء واللعب والتعلّم.',
        bodyEn:
          'Calling a grieving child the new man of the house or stand-in parent strips away childhood and blocks genuine mourning. Adults carry adult responsibilities while kids remain free to grieve, play, and learn.',
        citationIds: ['REF-I-001', 'REF-P-040'],
      },
      {
        key: 'long_term_community_presence',
        headingAr: 'الدعم العملي المستمر بعد انقضاء الأيام الأولى للعزاء',
        headingEn: 'Sustaining Quiet Presence Long After Ceremonies End',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ الصمت الأثقل بعد مغادرة المعزين بأسبوعين أو ثلاثة؛ وحينئذ يظهر الوفاء الحقيقي عبر زيارة لطيفة متكررة، ووجبة طعام جاهزة، ومساعدة عملية في أوراق الأسرة والمدرسة، وإحياء ذكرى الفقيد بخير وطمأنينة في الأعياد والمناسبات دون استعجال تخطّي الحزن.',
        bodyEn:
          'Deepest silence arrives weeks after gatherings disperse. Loyal relatives keep checking in, bring practical meals, assist with school or paperwork, and honor the loved one’s memory naturally without rushing closure.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
      {
        key: 'recognizing_complicated_family_grief',
        headingAr: 'مؤشرات الحاجة لدعم إرشادي أو علاجي متخصص',
        headingEn: 'When Family Grief Benefits from Specialist Care',
        epistemicTag: 'P',
        bodyAr:
          'متى استمر الانغلاق التام أو الغضب المدمر أو العجز عن رعاية الأبناء أو الأرق والاكتئاب الحاد أو الرغبة في إيذاء النفس أشهرًا دون تحسن تدريجي، تصبح استشارة اختصاصي نفسي أو طبيب خطوة رحيمة تساند الأسرة على استعادة توازنها وحمل الذكرى بسلام.',
        bodyEn:
          'Whenever frozen despair, severe anger, inability to care for children, crushing insomnia, or self-harm wishes linger without easing across months, specialist grief counseling or medical support helps carry loss peacefully.',
        citationIds: ['REF-P-027', 'REF-P-040'],
      },
    ],
    refIds: ['REF-P-027', 'REF-P-040', 'REF-S-001', 'REF-S-002', 'REF-Q-001', 'REF-I-001'],
  },

  'M07.B05.C01.S01.A03': {
    articleId: 'M07.B05.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يدين العنف الأسري بكل صوره بوضوح قاطع، ويفند أي تبرير ديني أو عرفي، ويرسم مسارات الحماية والأمان والتعافي.',
      importanceEn: 'Condemns domestic violence unambiguously, refutes religious or cultural excuses, and maps safety and recovery.',
      scopeAr: 'أشكال العنف الجسدي والنفسي والمالي، آثار كامبل وهيرمان الصحية، إدانة لوم الضحية، خطة الأمان والإحالة العاجلة.',
      scopeEn: 'Physical/emotional/financial abuse patterns, Campbell & Herman health research, zero blame, safety planning, and protection.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي عالي الحساسية لحماية الأرواح والكرامة داخل الأسرة.',
      sizeRationaleEn: 'Major high-sensitivity protection charter anchoring M07.B05.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'zero_tolerance_charter',
        headingAr: 'العنف الأسري ظلم وجريمة أخلاقية لا تسوّغها أي ذريعة',
        headingEn: 'Domestic Violence as Grave Injustice Never Excused by Any Claim',
        epistemicTag: 'I',
        bodyAr:
          'تعلن موسوعة الزاهد موقفًا أخلاقيًا وإنسانيًا قاطعًا لا يحتمل المواربة أو المجاملة: إن العنف الأسري بجميع أشكاله — الجسدي والنفسي واللفظي والجنسي والمالي — اعتداء صريح على حرمة النفس الإنسانية وكرامتها، ولا يجوز أبدًا تبريره بغضب طارئ أو ضغوط عمل أو قوامة مساء فهمها أو عادات اجتماعية موروثة.\n\nولا يقع هذا الظلم على طرف واحد فقط وإن كانت النساء والأطفال وكبار السن من أكثر الفئات تعرضًا لآثاره الجسيمة؛ بل تظل كرامة كل إنسان داخل البيت محميةً بغير استثناء، والمسؤولية عن العنف تقع كاملةً على المعتدي وحده لا على من تعرض للأذى.',
        bodyEn:
          'Zahed states an unmistakable ethical mandate free of hedging: domestic violence in every form—physical, emotional, verbal, sexual, or financial—constitutes a grave violation of human life and dignity. No stressful job, sudden temper, warped reading of religious roles, or inherited custom ever excuses it.\n\nWhile women, children, and frail elders disproportionately bear its worst toll, every person inside a household holds equal right to physical and emotional safety—and full moral accountability for violence rests strictly with the perpetrator, never the survivor.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'scriptural_rejection_of_harm',
        headingAr: 'مناهضة الظلم والإيذاء في القرآن والسنة الصحيحة والمقاصد الكلية',
        headingEn: 'Unambiguous Rejection of Harm in Revelation and Ethical Goals',
        epistemicTag: 'S',
        bodyAr:
          'يتنافى العنف المنزلي بصورة جذرية مع صميم المقاصد الشرعية الكلية القائمة على حفظ النفس والعقل والكرامة والمال، ومع القاعدة النبوية الجامعة لا ضرر ولا ضرار. كما لم يضرب النبي صلى الله عليه وسلم امرأة ولا طفلًا ولا خادمًا قط، وأمر بالمعاشرة بالمعروف وحفظ الأمانة ورفع الظلم. وإن أي محاولة لاجتزاء نصوص أو توظيف تأويلات متشددة لشرعنة الإذلال أو الإيذاء البدني داخل البيوت تعد تشويهًا جسيمًا للدين وإعانةً مباشرة على الظلم.',
        bodyEn:
          'Domestic harm collides head-on with the foundational ethical mandate of no harm and with the protection of life, mind, honor, and property. Authentic Prophetic biography testifies plainly that the Prophet never struck a wife, child, or servant—anchoring marriage in gracious partnership and dignity. Extracting partial texts to license hitting or intimidation severely corrupts religion into cover for cruelty.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'patterns_of_coercive_control',
        headingAr: 'التمييز بين أشكال العنف المتعددة ونمط السيطرة القهرية',
        headingEn: 'Recognizing All Forms of Abuse and Coercive Control',
        epistemicTag: 'P',
        bodyAr:
          'لا ينحصر العنف الأسري في الضرب الظاهر والكسور؛ بل يتخذ في كثير من البيوت صورًا أخرى شديدة الخطورة منها الإذلال اللفظي المتكرر والتهديد بالقتل أو الفضح أو الطرد، والعزل الاجتماعي الممنهج بمنع الضحية من زيارة أهلها أو صديقاتها، والاستحواذ القسري على راتبها أو هويتها ومنعها من العلاج والعمل، وملاحقتها رقميًا ومراقبة كل تحركاتها.\n\nوتكشف الأبحاث أن هذه «السيطرة القهرية» تخلق بيئة خوف خانقة تشلّ قدرة الإنسان على الدفاع عن نفسه وتضاعف احتمالات الخطر الجسدي الجسيم مع مرور الوقت.',
        bodyEn:
          'Abuse extends well past visible bruises into persistent verbal degradation, threats of harm or eviction, forced isolation cutting victims off from relatives or friends, seizing income or identity papers, blocking medical care, and relentless digital tracking.\n\nClinical literature identifies this pattern of coercive control as a cage of fear that erodes autonomy and strongly elevates risk of grave physical escalation.',
        citationIds: ['REF-P-041', 'REF-P-026'],
      },
      {
        key: 'campbell_health_consequences',
        headingAr: 'الأثر الصحي والنفسي الجسيم الذي وثقته بحوث جاكلين كامبل',
        headingEn: 'Health Consequences Documented by Jacquelyn Campbell’s Research',
        epistemicTag: 'P',
        bodyAr:
          'أثبتت مراجعة جاكلين كامبل المرجعية حول العواقب الصحية لعنف الشريك الحميم ارتفاعًا حادًا وموثقًا في الإصابات الجسدية والألم المزمن واضطرابات الجهاز الهضمي والقلب والصحة الإنجابية، إلى جانب آثار نفسية عميقة تشمل الاكتئاب الشديد واضطراب ما بعد الصدمة والقلق المزمن ومخاطر إيذاء النفس. كما تنبّه أبحاث جوديث هيرمان إلى أثر الرعب المستمر في إضعاف الذاكرة والتركيز وإرباك ثقة الناجي بنفسه والعالم.',
        bodyEn:
          'Jacquelyn Campbell’s landmark review documents severe, far-reaching health tolls from intimate partner violence—spanning physical injuries, chronic pain, gynecological and gastrointestinal illness, cardiac strain, depression, post-traumatic stress, and suicidal risk. Herman’s trauma work underscores how prolonged fear fractures memory, concentration, and trust in basic safety.',
        citationIds: ['REF-P-041', 'REF-P-026'],
      },
      {
        key: 'impact_on_children_witnessing',
        headingAr: 'أطفال يشاهدون العنف يتأذون حتى لو لم يمسّهم الضرب مباشرة',
        headingEn: 'Why Children Who Witness Violence Are Direct Survivors Too',
        epistemicTag: 'I',
        bodyAr:
          'لا يحمي بقاءُ الضرب موجهًا لأحد الزوجين فقط الأطفالَ داخل المنزل؛ فالصغير الذي يسمع الصراخ والتحطيم أو يرى أمه أو أباه خائفًا ومُهانًا يعيش حالة صدمة يومية تؤثر في نومه ودراسته وعلاقاته وتضاعف مخاطر معاناته من القلق والعدوان لاحقًا. ولذلك فإن السكوت بدعوى الحفاظ على استقرار البيت لأجل الأطفال غالبًا ما يُبقيهم في قلب الخطر النفسي المباشر.',
        bodyEn:
          'Children living beneath shouting, smashing objects, or watching a parent humiliated endure real trauma even when hands never strike them. Staying silently inside ongoing violence in the name of keeping a home for kids often keeps children trapped right inside active injury.',
        citationIds: ['REF-I-001', 'REF-P-041'],
      },
      {
        key: 'safety_planning_and_no_joint_mediation',
        headingAr: 'أولوية خطة الأمان ومنع الوساطة المشتركة في ظل الخطر القائم',
        headingEn: 'Safety Planning First and Halting Unsafe Joint Mediation',
        epistemicTag: 'P',
        bodyAr:
          'لا تجوز أبدًا جلسات المصالحة أو العلاج الزوجي المشترك في وجود عنف نشط أو تهديد أو خوف؛ لأن انكشاف الضحية أمام المعتدي يعرضها لانتقام لاحق أشد خطورة. وتتقدم خطوات الأمان الفورية: حفظ الوثائق المهمة والأموال الضرورية في مكان أمين، وتحديد أشخاص موثوقين وخطوط حماية طارئة ومراكز إيواء رسمية، وتوثيق الإصابات والتهديدات طبيًا وقانونيًا متى أمكن بأمان.',
        bodyEn:
          'Joint counseling or informal reconciliation must halt immediately wherever active violence or threat operates, as candid disclosures routinely trigger harsh retaliation. Urgent steps focus on discreet safety planning—securing critical documents and emergency contacts, leaning on trusted allies or official hotlines and shelters, and safely documenting injuries or threats when feasible.',
        citationIds: ['REF-P-026', 'REF-P-041'],
      },
      {
        key: 'rejecting_victim_blame_and_false_patience',
        headingAr: 'إسقاط ثقافة لوم الضحية وتحرير الصبر من التستر على الأذى',
        headingEn: 'Rejecting Victim Blame and False Calls to Silent Endurance',
        epistemicTag: 'I',
        bodyAr:
          'تُدين هذه الموسوعة أي عبارة تطلب من المعنَّف أن يصمت لأجل سمعة العائلة أو أن يتحمل الضرب حتى يرضى الله عنه أو تسأله ماذا فعلت حتى استفززته. فالرحمة الحقيقية تنحاز لسلامة المظلوم وحقه في الحياة الكريمة وتأخذ بيده إلى ملاذ آمن ومرافقة نفسية وقانونية تحميه دون عار.',
        bodyEn:
          'Zahed condemns every line telling survivors to endure beating for family honor, divine reward, or asking what they did to provoke rage. True mercy stands decisively beside safety, justice, and dignified protection free of shame.',
        citationIds: ['REF-I-001', 'REF-S-001'],
      },
      {
        key: 'recovery_and_accountability',
        headingAr: 'طريق التعافي للناجي ومساءلة المعتدي وعلاجه المنفصل',
        headingEn: 'Survivor Healing and Separate Accountability for Perpetrators',
        epistemicTag: 'P',
        bodyAr:
          'بعد تأمين النجاة تبدأ رحلة التعافي المتدرج عبر العلاج النفسي المختص بالصدمات والدعم الاجتماعي الدافئ والحماية القانونية. أما المعتدي فلا يُعفى من المساءلة، ولا يكفي الاعتذار السريع المتكرر المسمى بدورة الندم؛ بل يلزم إقرار كامل بالذنب وخضوع منفصل وطويل الأمد لبرامج تأهيل متخصصة ومراقبة حقيقية تضمن التوقف التام عن الأذى قبل التفكير في أي تقارب مستقبلي إن اختاره المتضرر بحرية.',
        bodyEn:
          'Once physical safety settles, trauma-informed therapy, warm allies, and legal protection anchor steady survivor recovery. Perpetrators meanwhile owe full accountability beyond empty remorse cycles—sustained separate intervention and verifiable behavioral change before any future contact is ever considered.',
        citationIds: ['REF-P-026', 'REF-P-041'],
      },
    ],
    refIds: ['REF-I-001', 'REF-T-009', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-041', 'REF-P-026'],
  },

  'M07.B05.C01.S01.A04': {
    articleId: 'M07.B05.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج الخلافات الممتدة التي تستنزف الأسرة سنوات طويلة ويشرح كيف تتكسر الحلقة عبر الوساطة العادلة أو الفصل الكريم.',
      importanceEn: 'Addresses chronic entrenched family conflicts and pathways out through fair mediation, boundaries, or honest closure.',
      scopeAr: 'التصعيد المزمن، أبحاث غوتمان وهارولد وإيمري، كلفة الاستنزاف النفسي والجسدي، ومخارج واقعية عادلة.',
      scopeEn: 'Chronic escalation loops, Gottman/Harold/Emery evidence, health toll, and realistic resolution pathways.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي لفك عقد النزاعات المزمنة داخل الأسر.',
      sizeRationaleEn: 'Applied subtopic untangling long-standing household conflicts.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'anatomy_of_chronic_conflict',
        headingAr: 'كيف يتحول خلاف قديم إلى حالة استنزاف دائمة تستهلك البيت',
        headingEn: 'How Unresolved Friction Hardens Into Exhausting Chronic Conflict',
        epistemicTag: 'P',
        bodyAr:
          'تختلف الخلافات الممتدة عن النقاشات العابرة في أنها تتكرر بالشكل نفسه والنبرة القاسية نفسها أشهرًا وسنوات دون تقدم حقيقي نحو حل أو تفاهم. ومع الزمن تتراكم مشاعر الخيبة والاحتقار والدفاعية حتى يفقد الطرفان القدرة على تذكّر سبب الشجار الأول، ويصبح كل موضوع يومي بسيط شرارة جاهزة لتفجير أرشيف الماضي كله.\n\nويورث هذا النمط المزمن إنهاكًا نفسيًا وجسديًا عميقًا يتسلل إلى النوم والمناعة والعمل وصحة الأطفال جميعًا.',
        bodyEn:
          'Chronic conflict separates itself from ordinary friction by looping endlessly through the same sharp scripts for months or years without resolution. Bitterness, contempt, and fatigue pile up until nobody recalls the original spark, and everyday trivia detonates the whole archive.\n\nEnduring that steady attrition corrodes sleep, immunity, work focus, and children’s calm alike.',
        citationIds: ['REF-P-030', 'REF-P-034'],
      },
      {
        key: 'empirical_toll_evidence',
        headingAr: 'الأثر التراكمي للنزاع المزمن على الزوجين والأطفال في الأبحاث',
        headingEn: 'Cumulative Health and Child Toll Documented in Research',
        epistemicTag: 'P',
        bodyAr:
          'توثق بحوث غوتمان وليفنسون وهارولد وسيلرز أن بقاء الأسرة داخل مناخ عداء متواصل يرفع بقوة احتمالات الاكتئاب والقلق وتوتر القلب وضغط الدم لدى الكبار، ويرتبط مباشرةً بارتفاع اضطرابات السلوك والانفعال لدى الأبناء. وتوضح هذه الأدلة أن تأجيل الحسم إلى أجل غير مسمى باسم الخوف من المواجهة يفرض ثمنًا صحيًا باهظًا على الجميع.',
        bodyEn:
          'Gottman, Levenson, Harold, and Sellers converge on one stark finding: lingering household warfare steadily drives adult stress, cardiovascular load, depression, and youth emotional strain. Postponing honest action out of dread quietly taxes the whole family’s health.',
        citationIds: ['REF-P-030', 'REF-P-034', 'REF-P-020'],
      },
      {
        key: 'quranic_call_to_clarity',
        headingAr: 'ميزان الوضوح والعدل: إما إصلاح مخلص أو معاملة كريمة بالمعروف',
        headingEn: 'Quranic Clarity Between Sincere Repair and Dignified Resolution',
        epistemicTag: 'Q',
        bodyAr:
          'لا يشجع القرآن الكريم على إبقاء العلاقات معلّقة في عذاب مستمر وإضرار مقصود؛ بل يرسم مسارين واضحين شريفين: إما إصلاح صادق يقوم على العدل وتغيير السلوك والإمساك بمعروف، وإما إنهاء النزاع أو العلاقة بإحسان ووضوح يصون الكرامة ويحفظ الحقوق. ويقطع هذا الميزان دابر الإهمال المعلق الذي يستهلك أعمار الناس دون رحمة.',
        bodyEn:
          'Quranic ethics never praise keeping households suspended in endless torment: it points squarely toward sincere, accountable repair on fair terms—or honorable closure safeguarding rights and dignity.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'structured_mediation_emery',
        headingAr: 'دور الوساطة المهنية المحايدة كما تبيّن أبحاث روبرت إيمري',
        headingEn: 'Role of Neutral Mediation in Robert Emery’s Research',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر مراجعة روبرت إيمري وزملائه حول الوساطة الأسرية أن تدخل طرف ثالث محايد ومؤهل يساعد كثيرًا في خفض حدة العداء القانوني والعاطفي، وتوجيه الطرفين من استرجاع الاتهامات الماضية نحو صياغة اتفاقات عملية ملموسة وقابلة للقياس حول المال والمواعيد ورعاية الأطفال، متى خلت الحالة من العنف أو السيطرة القهرية.',
        bodyEn:
          'Research reviewed by Robert Emery and colleagues shows qualified neutral mediation markedly cools adversarial escalation and helps parties replace old blame loops with concrete, practical agreements—provided violence and coercion are absent.',
        citationIds: ['REF-P-044'],
      },
      {
        key: 'breaking_pattern_personally',
        headingAr: 'خطوة شخصية حاسمة: كيف تتوقف عن تغذية الحلقة المفرغة',
        headingEn: 'One Personal Shift: Refusing to Feed the Endless Loop',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب استمرار الشجار الدائم طرفين يتبادلان التراشق بالحدة نفسها. ويمكن لأحد الطرفين — متى كان في مأمن — أن يبطل تصاعد المعركة بالتوقف عن الرد على الاستفزاز الساخر، وحصر الكلام في النقاط العملية القصيرة والمهذبة، والالتزام بطلب وساطة محايدة أو تحديد سقف زمني واقعي لتقييم ما إذا كان التغيير يحدث فعلًا أم لا.',
        bodyEn:
          'Where safe, one grounded person can lower heat significantly by stepping out of baiting arguments, keeping speech brief and businesslike, and setting a calm honest timeframe to observe whether genuine change arrives.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'protecting_children_during_stalemate',
        headingAr: 'تحييد الأطفال ودعمهم النفسي أثناء استمرار التوتر الأسري',
        headingEn: 'Protecting Children’s Daily Peace During Extended Friction',
        epistemicTag: 'I',
        bodyAr:
          'أثناء السعي لحل النزاع المزمن يجب حفظ روتين الأطفال الدراسي والنومي واللعب بأقصى قدر ممكن، وتجنب إخبارهم بتفاصيل الاتهامات أو إرغامهم على كراهية أحد الطرفين، وتوفير شخص داعم موثوق أو مرشد مدرسي يساعد الصغار على تفريغ قلقهم بأمان.',
        bodyEn:
          'Even while adults untangle stubborn stalemates, protecting kids’ bedtime, school rhythm, freedom from loyalty traps, and safe adult mentors cushions emotional fallout immediately.',
        citationIds: ['REF-P-034', 'REF-I-001'],
      },
      {
        key: 'honest_assessment_of_viability',
        headingAr: 'متى يصبح الاستمرار المعلق أشد ضررًا من القرار الحاسم؟',
        headingEn: 'When Indefinite Stalemate Costs More Than Clear Decisions',
        epistemicTag: 'I',
        bodyAr:
          'إذا مرّ وقت طويل مع تدخل الوسطاء وغياب أي استعداد عملي للاعتراف بالأخطاء أو التغيير، يصبح اتخاذ قرار هادئ واضح حول حدود العلاقة أو إنهائها بعدل وحماية أرحم بالصحة النفسية والأبناء من البقاء سنوات إضافية في حرب صامتة لا تنتهي.',
        bodyEn:
          'When generous attempts and neutral mediation meet stubborn refusal to change, a calm, clear decision around firm boundaries or honorable parting proves kinder than years more of silent trench warfare.',
        citationIds: ['REF-P-044', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-P-030', 'REF-P-034', 'REF-P-020', 'REF-Q-001', 'REF-P-044', 'REF-I-001'],
  },
};
