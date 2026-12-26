import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 26 — Volume VI, Book 1 (M06.B01): فقه التداوي
 * (Fiqh & Ethics of Healing) — Opening Volume VI (M06.B01: 9/9 internally published)
 *
 * All 9 immutable topics discovered from the live M06 structure:
 *   Chapter 1 (M06.B01.C01.S01 — المحور الأساسي: فقه التداوي — 7 foundational entries):
 *     - M06.B01.C01.S01.A01 — مفهوم المرض والابتلاء (Illness & Trial)
 *     - M06.B01.C01.S01.A02 — التوكل والأخذ بالأسباب (Trust & Taking Means)
 *     - M06.B01.C01.S01.A03 — مشروعية التداوي (Legitimacy of Medical Care)
 *     - M06.B01.C01.S01.A04 — حدود الرقية (Boundaries of Ruqyah) [HIGH SENSITIVITY]
 *     - M06.B01.C01.S01.A05 — الرقية الشرعية (Authentic Ruqyah) [ELEVATED]
 *     - M06.B01.C01.S01.A06 — الفرق بين العلاج المشروع والشعوذة (Legitimate Care vs. Superstition) [HIGH SENSITIVITY]
 *     - M06.B01.C01.S01.A07 — أخلاقيات المعالج (Therapist & Counselor Ethics) [ELEVATED]
 *   Chapter 2 (M06.B01.C02.S01 — التمييز الرباعي بين الدوائر العلاجية وحقوق المريض — 2 reference entries):
 *     - M06.B01.C02.S01.A01 — المصفوفة العملية للفصل بين التزكية والإرشاد والعلاج والطب (Four Care Domains Matrix) [ELEVATED, OVL-05]
 *     - M06.B01.C02.S01.A02 — حقوق المريض النفسي في الكرامة والسرية والموافقة المستنيرة (Patient Rights: Dignity, Confidentiality & Informed Consent) [HIGH SENSITIVITY]
 *
 * Editorial, epistemic & safety invariants:
 *   - Uses approved bulletsAr / bulletsEn field names only.
 *   - Pure Arabic prose (Arabic-Indic numerals, zero Latin letters/acronyms, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Strict citationIds ⊆ refIds ⊆ REFERENCES_DB; zero REF-T-006; zero uncited extra refs.
 *   - Zero fabricated pages, edition years, URLs, studies, dosages, or clinical cure promises.
 *   - Standalone collections not yet in REFERENCES_DB (Sunan Abi Dawud 3855, Jami' al-Tirmidhi 2038 & 2517)
 *     are cited transparently by collection and number in prose and flagged in openVerificationItems.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M06_B01: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M06.B01.C01.S01.A01 — مفهوم المرض والابتلاء
  // ---------------------------------------------------------------------------
  'M06.B01.C01.S01.A01': {
    articleId: 'M06.B01.C01.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-003', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (مدخل تأسيسي): ينطلق من أصل معنى الابتلاء دون تكرار تفصيل المجلد الأول، ويركّز على فهم المرض الجسدي والنفسي كسنّة كونية وابتلاء إنساني يرفع عن المريض وصمة العقاب الحتمي ويمهّد للتداوي المشروع.',
    editorialNoteEn:
      'Phase 26 authoring (foundational entry): builds on Volume I’s general framing of trial without duplicating it, focusing on physical and psychological illness as a universal human test rather than proof of divine punishment or weak faith, preparing the ground for lawful treatment.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والحديثية والطبية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, Hadith, medical, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وحديثية بشرية مستقلة لتدقيق سياق آيات الابتلاء ومطابقة لفظ حديث «ما يصيب المسلم» في الصحيحين',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (صحيح البخاري، صحيح مسلم، فتح الباري، مصالح الأبدان والأنفس)',
    ],
    openVerificationItemsEn: [
      'Independent human Sharia and Hadith review verifying Quranic contexts and Sahihayn wording for the narration on affliction',
      'Manual print-edition and page checks for partially verified references (Sahih al-Bukhari, Sahih Muslim, Fath al-Bari, al-Balkhi)',
    ],
    sections: [
      {
        key: 'quranic_frame_of_illness_trial',
        headingAr: 'المرض في ميزان الابتلاء القرآني: سنّة كونية لا إدانة حتمية',
        headingEn: 'Illness in the Quranic Frame of Trial: A Universal Test, Not a Verdict',
        epistemicTag: 'Q',
        bodyAr:
          'يتناول القرآن الكريم البلاء والشدّة بوصفهما جزءًا أصيلًا من نظام الحياة الدنيا الذي يجري على الصالحين وغيرهم، لا بوصفهما شهادة إدانة أخلاقية على المتألّم. ففي سورة البقرة (الآية ١٥٥) يبيّن النص القرآني أن اختبار البشر يشمل الخوف والجوع ونقص الأموال والأنفس والثمرات، ويؤكد في سورة الأنبياء (الآية ٣٥) أن الابتلاء يقع بالشر والخير معًا، ويقرّر في سورة الملك (الآية ٢) أن الحياة ذاتها مجال لاختبار إحسان العمل.\n\nولا يكرّر هذا المدخل التأصيل الكلي لمعنى الابتلاء المدروس في المجلد الأول، بل يحصر نظره في دلالته العملية على عالم المرض: إن إصابة الإنسان بمرض جسدي أو اضطراب نفسي لا تخوّل أحدًا الجزم بأنها عقاب خاص على ذنب بعينه، ولا تحرمه من احترام المجتمع أو من حقه الكامل في الفحص والرعاية.',
        bodyEn:
          'The Quran frames hardship and adversity as an enduring feature of mortal life affecting the righteous and others alike, never as an automatic moral indictment of the sufferer. In Surah al-Baqarah (2:155), testing encompasses fear, hunger, and loss of wealth, lives, or livelihood; Surah al-Anbiya (21:35) affirms that trial comes through both hardship and ease; and Surah al-Mulk (67:2) presents life itself as a field for excellence in conduct.\n\nRather than repeating Volume I’s broader theology of trial, this entry applies that frame directly to healthcare: neither bodily disease nor psychological disorder grants anyone license to pronounce it a targeted punishment for a specific sin, nor does it diminish a person’s dignity or right to clinical assessment and care.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'prophetic_mercy_in_affliction',
        headingAr: 'شمول الأذى الجسدي والنفسي في الهدي النبوي',
        headingEn: 'Prophetic Recognition of Both Physical and Emotional Suffering',
        epistemicTag: 'S',
        bodyAr:
          'يرسم الهدي النبوي صورة رحيمة متوازنة لا تفصل بين تعب الجسد وثقل الوجدان؛ ففي صحيح البخاري (الرقمان ٥٦٤١ و٥٦٤٢) وصحيح مسلم (الرقم ٢٥٧٣) يرد الحديث الجامع الذي يذكر النصب والوصب والهم والحزن والأذى والغم، ويؤكد أن ما يصيب المؤمن من ذلك حتى الشوكة يشاكها يكون سببًا في تكفير خطاياه ورفع قدره.\n\nويشير شراح الحديث، وفي مقدمتهم ابن حجر العسقلاني في فتح الباري، إلى أن ذكر «الهم والحزن والغم» إلى جانب التعب والمرض الجسدي يقرّ صراحةً بواقعية الألم النفسي بوصفه بلاءً معتبرًا يستحق التعاطف والرفق، لا ضعفًا يُستهزأ به أو كسلًا يُقرَّع عليه صاحبه.',
        bodyEn:
          'Canonical Prophetic narrations unite bodily strain and emotional weight under one compassionate lens. In Sahih al-Bukhari (5641, 5642) and Sahih Muslim (2573), the comprehensive report names exhaustion, lingering illness, anxious preoccupation, grief, harm, and distress—even the prick of a thorn—as trials through which believers’ burdens are expiated.\n\nClassical commentators led by Ibn Hajar al-Asqalani in Fath al-Bari highlight that placing worry, sadness, and distress beside physical malady directly validates emotional pain as real affliction worthy of gentleness rather than ridicule or scolding.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'classical_distinction_body_and_soul',
        headingAr: 'التمييز التراثي بين أعراض البدن وأعراض النفس ورفض اللوم',
        headingEn: 'Classical Heritage on Body and Soul and Rejecting Patient Blame',
        epistemicTag: 'T',
        bodyAr:
          'أدرك أطباء الحضارة الإسلامية وعلماؤها أن الإنسان كيان تتفاعل فيه الطبائع البدنية مع العوارض النفسية والظروف البيئية. ففي كتاب مصالح الأبدان والأنفس خصّ أبو زيد البلخي قسمًا مستقلًا للعوارض النفسية كالحزن والفزع والغضب والوسواس، ووضّح أن تجاهل هذه الأعراض أو اختزالها في الوعظ وحده يضرّ بصحة الإنسان، تمامًا كما يضرّه إهمال التوازن البدني والغذائي والراحة.\n\nولا يعني هذا الاعتراف التراثي إسقاط المصطلحات التشخيصية الحديثة حرفيًا على النصوص القديمة، بل يكشف استمرارية وعي رحيم يرى المرض حالة طبيعية قابلة للفهم والتعامل والعلاج المتخصص.',
        bodyEn:
          'Early Muslim physicians and thinkers understood the human person as an integrated whole where bodily constitution, emotional states, and environment interact. In Masalih al-Abdan wa al-Anfus, Abu Zayd al-Balkhi dedicated a distinct section to distress such as sadness, panic, anger, and intrusive thoughts, arguing that ignoring emotional symptoms or relying exclusively on exhortation harms well-being just as neglecting physical rest and balance does.\n\nRecognizing that classical insight does not mean forcing modern diagnostic labels verbatim onto older texts; rather, it demonstrates a longstanding, humane recognition of illness as an understandable condition open to structured care.',
        citationIds: ['REF-T-002'],
      },
      {
        key: 'ethical_framing_dignity_and_care',
        headingAr: 'قواعد فهم المرض في الرعاية المعاصرة والأركان الأخلاقية',
        headingEn: 'Balanced Care Framing and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'في ضوء هذا التأصيل المتكامل، يضع فقه التداوي ثلاث قواعد عملية تحمي المريض وأسرته من الأوهام المدمّرة:',
        bodyEn:
          'Grounded in this layered foundation, the jurisprudence of healing establishes three practical safeguards protecting patients and families from harmful assumptions:',
        bulletsAr: [
          'فصل المرض عن الإدانة الدينية: الاعتراف بأن الصبر على الابتلاء لا يمنع التعبير الصادق عن الألم، ولا ينفي الحاجة إلى الدواء أو العلاج النفسي المرخّص.',
          'حماية الكرامة والموضوعية: استثمار الزهد في التحرر من وهم الكمال الجسدي أو النفسي المطلق ومن لوم الذات غير العادل على ما ليس بيد الإنسان.',
          'الجمع بين الفروسية والرحمة: شجاعة الاعتراف بالحاجة إلى المساعدة الطبية أو النفسية دون مكابرة، واللطف بالمريض ومشاركته أعباء الطريق بدل إغراقه بالنصائح الجافة أو الوصم.',
        ],
        bulletsEn: [
          'Separating illness from moral condemnation: patience in hardship permits honest grief and never cancels the legitimacy of licensed medical or psychological care.',
          'Protecting dignity and perspective: practicing zuhd to let go of myths of flawless bodily or emotional perfection and unfair self-blame over factors outside one’s control.',
          'Pairing chivalry with mercy: having the courage to admit when care is needed instead of hiding behind stoic pride, and offering gentle companionship rather than blunt platitudes or stigma.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«كل مرض نفسي أو جسدي دليل على غضب إلهي أو ضعف إيمان»: تصور غير صحيح يناقض أن الأنبياء والصالحين ابتُلوا بالمرض والحزن، ويغرس ذنبًا إضافيًا يعوّق التعافي.',
      '«الشكوى للطبيب أو وصف الألم ينافي الصبر والرضا»: خطأ فقهي؛ إذ يُفرَّق بوضوح بين الجزع والسخط على القدر وبين الإخبار الصادق بالأعراض طلبًا للعلاج والتخفيف.',
    ],
    misconceptionsEn: [
      '"Every physical or mental illness proves divine wrath or weak faith": unfounded claim contradicting the trials of prophets and the righteous, adding corrosive guilt that impedes recovery.',
      '"Describing pain to a clinician violates patience and contentment": a jurisprudential error confusing angry rebellion against decree with honest symptom reporting aimed at healing.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد التوجه إلى الطبيب عند الابتلاء بالمرض انتقاصًا من أجر الصبر؟',
        a: 'لا؛ فالأجر المرتبط بالبلاء لا يُلغى بالأخذ بالأسباب المشروعة لتخفيف الألم وطلب الشفاء، بل يجتمع للمؤمن صدق الصبر مع أمانة حفظ النفس والعقل.',
      },
      {
        q: 'هل يتعارض الاعتراف بالألم النفسي مع الرضا بقضاء الله؟',
        a: 'إطلاقًا؛ فالرضا القلبي يتعلق بتسليم الأمر لله وترك الاعتراض الساخط، بينما يبقى الحزن الإنساني والخوف والوجع مشاعر طبيعية أقرّها الهدي النبوي ولم يعِب أصحابها.',
      },
    ],
    faqsEn: [
      {
        q: 'Does visiting a physician reduce the spiritual reward of enduring illness?',
        a: 'No. Taking lawful means to ease pain and restore health never erases the reward of patience; steadfast trust and responsible stewardship of body and mind work together.',
      },
      {
        q: 'Does acknowledging emotional pain conflict with accepting divine decree?',
        a: 'Not at all. Spiritual contentment concerns rejecting bitter resentment toward God, whereas natural sorrow, fear, and ache are ordinary human experiences acknowledged without blame in Prophetic guidance.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-002', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M06.B01.C01.S01.A02 — التوكل والأخذ بالأسباب
  // ---------------------------------------------------------------------------
  'M06.B01.C01.S01.A02': {
    articleId: 'M06.B01.C01.S01.A02',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-003', 'WRK-016'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (مدخل تأسيسي): يوضح التكامل بين اعتماد القلب على الله وبين اتخاذ الأسباب الوقائية والعلاجية، ويفصل بين التوكل الصحيح والتواكل الضار، ويشير بأمانة إلى حديث «اعقلها وتوكل» (جامع الترمذي: ٢٥١٧) دون إقحامه ضمن الصحيحين.',
    editorialNoteEn:
      'Phase 26 authoring (foundational entry): defines balanced trust in God integrated with preventive and clinical means, rejects passive fatalism and idolizing causes, and cites the narration "tie it and trust" transparently via Jami al-Tirmidhi (2517) without misattributing it to Sahihayn.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والحديثية والأصولية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, Hadith, legal-theory, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'إضافة سجل مرجعي مستقل لجامع الترمذي لتوثيق حديث «اعقلها وتوكل» (الرقم ٢٥١٧) خارج الصحيحين',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (صحيح البخاري، صحيح مسلم، فتح الباري، الموافقات)',
    ],
    openVerificationItemsEn: [
      'Create a standalone Jami al-Tirmidhi record for the narration "tie it and trust" (no. 2517) separate from Sahihayn entries',
      'Manual print-edition and page checks for partially verified references (Sahih al-Bukhari, Sahih Muslim, Fath al-Bari, al-Muwafaqat)',
    ],
    sections: [
      {
        key: 'quranic_tawakkul_with_action',
        headingAr: 'حقيقة التوكل القرآني: عمل القلب مقرونًا بسعي الجوارح',
        headingEn: 'Quranic Trust in God: Heart Reliance Paired with Purposeful Action',
        epistemicTag: 'Q',
        bodyAr:
          'لا يصوّر القرآن الكريم التوكل استقالةً من العمل أو استسلامًا للجهل بالأسباب، بل يقرنه دومًا بالبصيرة والمشورة والمبادرة المسؤولة. ففي سورة آل عمران (الآية ١٥٩) يأتي الأمر بالمشاورة والعزم قبل الأمر بالتوكل مباشرةً، وفي سورة الطلاق (الآية ٣) يرتبط التوكل بالكفاية الإلهية التي لا تُعطّل سنن الكون التي وضعها الله نفسه.\n\nوبهذا المعنى ينحلّ التقابل الزائف بين «الإيمان» و«الخطة العلاجية»؛ فالتفويض الصادق لله يحفظ القلب من القلق المدمّر ويمنحه الطمأنينة أثناء السعي، ولا يبرّر أبدًا ترك الفحص أو إهمال الوقاية.',
        bodyEn:
          'The Quran never depicts trust in God as abandoning effort or ignoring worldly causes; it consistently binds reliance to deliberation, counsel, and decisive action. Surah Ali Imran (3:159) commands consultation and firm resolve immediately before placing trust in God, while Surah al-Talaq (65:3) links reliance to divine sufficiency without canceling the causal laws God established in creation.\n\nSeen accurately, the false rivalry between faith and a treatment plan dissolves: inner surrender steadies the heart amid uncertainty and relieves crushing panic, yet never excuses skipping diagnosis or neglecting prevention.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'prophetic_balance_prevention_and_means',
        headingAr: 'التوجيه النبوي في الجمع بين الوقاية والعقل والتوكل',
        headingEn: 'Prophetic Guidance Uniting Precaution, Reason, and Reliance',
        epistemicTag: 'S',
        bodyAr:
          'يظهر التوازن النبوي جليًا في الجمع بين الإيمان بالقدر وبين الأخذ بالحذر الصحي الواقعي؛ ففي صحيح البخاري (الرقم ٥٧٠٧) وصحيح مسلم (الرقم ٢٢٢٠) ورد نفي التشاؤم الخرافي وبيان ألا عدوى تستقل بذاتها عن مشيئة الله، ومع ذلك أرشد النبي إلى الفرار من المجذوم والأخذ بوسائل الحماية الصحية، وهو ما تناول شراح الحديث — ومنهم ابن حجر العسقلاني — بوضوح عند التوفيق بين النفي العقدي لاستقلال السبب وبين الإثبات العملي للوقاية.\n\nكما يُتداول في المعنى نفسه حديث «اعقلها وتوكّل» المروي في جامع الترمذي (الرقم ٢٥١٧)؛ غير أن هذا المدخل يُنبّه القارئ بأمانة توثيقية إلى أنه وارد في غير الصحيحين، وما يزال يحتاج إلى سجل حديثي مستقل ضمن قاعدة مراجع الموسوعة عند المراجعة البشرية القادمة.',
        bodyEn:
          'Prophetic guidance clearly integrates belief in divine decree with practical health precautions. In Sahih al-Bukhari (5707) and Sahih Muslim (2220), superstitious omens are rejected and contagion is affirmed not to act independently of God’s will, yet practical caution against infectious harm is simultaneously commanded—a harmony carefully explained by Ibn Hajar al-Asqalani when distinguishing theological independence of causes from lawful protective action.\n\nA widely cited narration expressing the same principle—"tie it and trust"—appears in Jami al-Tirmidhi (2517). For strict bibliographic transparency, this entry notes that it sits outside the two Sahih collections and awaits a dedicated standalone record during future human Hadith verification.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'usul_causality_two_extremes',
        headingAr: 'ضابط الشاطبي في فهم الأسباب وتجنّب طرفي الإفراط والتفريط',
        headingEn: 'Al-Shatibi’s Legal Theory on Causes and Avoiding Both Extremes',
        epistemicTag: 'T',
        bodyAr:
          'يبيّن الإمام الشاطبي في الموافقات أن مراعاة الأسباب الكونية والشرعية مقتضى حكمة الخلق ومقاصد الشريعة، وأن إهمال الأسباب بدعوى التوكل يُخالف نظام السنن الإلهية نفسها، كما أن الركون الكلي إلى السبب ونسيان المسبّب يخلّ بسلامة التوحيد والتوازن القلبي.\n\nوعند تطبيق هذا الضابط في الصحة النفسية والبدنية، يبرز انحرافان متقابلان ينبغي تجنّبهما:',
        bodyEn:
          'In al-Muwafaqat, al-Shatibi clarifies that respecting ordinary natural and legal causes reflects divine wisdom and the aims of Sharia: discarding causes under the banner of piety contradicts God’s ordered cosmos, whereas worshipping causes and forgetting the ultimate Healer corrodes inner balance.\n\nApplied to health and recovery, two symmetrical distortions must be avoided:',
        bulletsAr: [
          'انحراف التواكل وإهمال الرعاية: رفض الدواء أو الجلسات العلاجية أو الفحوصات الطبية بدعوى «انتظار الشفاء المباشر» مما قد يضاعف الضرر ويطيل المعاناة.',
          'انحراف تأليه الأسباب والذعر الطبي: الاعتقاد بأن الدواء أو الطبيب يملكان النتيجة قطعًا بذاتهما، مما يولّد قلقًا قهريًا أو انهيارًا نفسيًا عند تعثر خطة أولية قبل تعديلها.',
          'الوسط الراشد: استشارة المختص، والالتزام بالخطة المتابعة، وتحديثها عند اللزوم، مع قلب مطمئن يسأل الله البركة والتوفيق والشفاء.',
        ],
        bulletsEn: [
          'Passive fatalism: refusing medicine, psychotherapy, or screening while claiming to "wait solely for direct healing," risking preventable worsening and prolonged suffering.',
          'Idolizing causes and medical panic: treating a clinician or drug as an infallible standalone guarantor, triggering despair or compulsive panic if an initial plan needs adjustment.',
          'Balanced stewardship: consulting qualified specialists, following evidence-informed care consistently, adjusting calmly when needed, and asking God for benefit and healing.',
        ],
        citationIds: ['REF-T-009'],
      },
      {
        key: 'practical_application_three_pillars',
        headingAr: 'التوكل العملي في رحلة التعافي وفق الأركان الثلاثة',
        headingEn: 'Practical Trust in Recovery Under the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'حين يواجه الإنسان مرضًا مزمنًا أو اضطرابًا نفسيًا يطول علاجه، يصبح التوكل مهارة قلبية وعملية متجدّدة يوميًا. فالزهد يخلّص القلب من استبداد التعلق بنتيجة فورية أو استعراض كاذب للاستغناء عن الناس؛ والفروسية تقتضي انضباطًا ومسؤوليةً في حضور المواعيد وطرح الأسئلة الصادقة على الطبيب وتقبّل الحدود البشرية؛ والرحمة تجعل الإنسان رفيقًا بنفسه وبمريضه حين يتباطأ التحسّن أو تحدث انتكاسة مؤقتة، فلا يعامل التعثر كفشل في الإيمان بل كمرحلة تستدعي تعديل المسار بهدوء.',
        bodyEn:
          'When facing chronic illness or slow psychological recovery, trust in God becomes a daily discipline uniting heart and habit. Zuhd frees the mind from demanding instant guarantees or pretending to need no help; chivalry brings steady responsibility—attending appointments, asking candid questions, and honoring human limits; and mercy keeps patients and caregivers gentle during setbacks, viewing a slow week not as failed faith but as a signal to revisit the care plan calmly.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الذهاب للطبيب النفسي ينقص درجة التوكل»: خلط عقدي يربط التوكل بترك السبب، ولو صحّ ذلك لزم ترك الطعام عند الجوع وترك الدواء عند الكسر أو العدوى.',
      '«إذا استعنت بالدواء فلا داعي للدعاء»: فصل خاطئ؛ إذ يجتمع الدعاء بقلب خاضع مع الأخذ بأجود الأسباب العلمية المتاحة في آنٍ واحد.',
    ],
    misconceptionsEn: [
      '"Seeing a psychiatrist weakens trust in God": a theological confusion that equates reliance with neglecting means; applied consistently, it would forbid eating when hungry or setting a broken bone.',
      '"Taking medication makes prayer unnecessary": a false split; humble supplication and sound medical care reinforce rather than replace each other.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد القلق من نتائج الفحص الطبي ضعفًا في التوكل؟',
        a: 'القلق الفطري العابر أمام المجهول شعور إنساني لا ينافي التوكل ما دام الإنسان يقاوم الاسترسال في التهويل ويمضي في الفحص المتزن مع الاستعانة بالله.',
      },
      {
        q: 'كيف يتوازن التوكل عند عدم الاستجابة السريعة لأول خطة علاجية؟',
        a: 'يتجلى التوكل الصادق حين يصبر الإنسان ويسأل طبيبه عن البدائل المتاحة أو يطلب استشارة ثانية مهنية دون يأس ولا انقطاع عن الأمل أو الدعاء.',
      },
    ],
    faqsEn: [
      {
        q: 'Does feeling nervous before medical test results negate trust in God?',
        a: 'Brief natural apprehension before uncertainty is deeply human and remains consistent with trust as long as one resists catastrophic spirals and proceeds calmly with prayer and follow-up.',
      },
      {
        q: 'How is balanced trust practiced when a first treatment plan responds slowly?',
        a: 'True reliance pairs patience with practical inquiry: discussing adjustments with the treating clinician or seeking a qualified second opinion without despair or abandoning hope.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-009', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 3. M06.B01.C01.S01.A03 — مشروعية التداوي
  // ---------------------------------------------------------------------------
  'M06.B01.C01.S01.A03': {
    articleId: 'M06.B01.C01.S01.A03',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-003', 'WRK-007', 'WRK-016', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (مدخل تأسيسي): يؤصل مشروعية التداوي الجسدي والنفسي من الصحيحين ومقاصد الشريعة والتراث الطبي الإسلامي دون إصدار فتوى عامة ملزمة في الفروع الخلافية الدقيقة أو توصيات دوائية فردية.',
    editorialNoteEn:
      'Phase 26 authoring (foundational entry): grounds the legitimacy of physical and mental healthcare in Sahihayn, legal aims of Sharia, and classical Islamic medicine—without issuing blanket rulings on contested juristic sub-cases or individual prescriptions.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الفقهية والحديثية والطبية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human fiqh, Hadith, medical, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'إضافة سجلين مرجعيين مستقلين لسنن أبي داود (الرقم ٣٨٥٥) وجامع الترمذي (الرقم ٢٠٣٨) لحديث «تداووا عباد الله»',
      'مراجعة فقهية بشرية مستقلة لعرض الخلاف الفقهي المعتبر حول حكم التداوي (بين الاستحباب والوجوب في حالات الضرر المحقّق)',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (البخاري، مسلم، فتح الباري، البلخي، الموافقات)',
    ],
    openVerificationItemsEn: [
      'Add standalone bibliographic records for Sunan Abi Dawud (3855) and Jami al-Tirmidhi (2038) for the command to seek medical treatment',
      'Independent human fiqh review covering classical scholarly nuance between recommendation and obligation when serious harm is preventable',
      'Manual print-edition and page checks for partially verified references (Bukhari, Muslim, Fath al-Bari, al-Balkhi, al-Muwafaqat)',
    ],
    sections: [
      {
        key: 'prophetic_basis_for_medicine',
        headingAr: 'الأصل النبوي في وجود الدواء ومشروعية طلبه',
        headingEn: 'Prophetic Grounding for Remedy and Seeking Care',
        epistemicTag: 'S',
        bodyAr:
          'يؤسس الهدي النبوي الثابت لثقة عميقة في قابلية المرض للفهم والبحث والعلاج؛ ففي صحيح البخاري (الرقم ٥٦٧٨) جاء قوله: «ما أنزل الله داءً إلا أنزل له شفاء»، وفي صحيح مسلم (الرقم ٢٢٠٤) جاء قوله: «لكل داء دواء، فإذا أُصيب دواء الداء برأ بإذن الله». ويمثّل هذا الأصل دافعًا معرفيًا وحضاريًا نحو البحث الطبي والعلمي لا نحو الاستسلام للألم.\n\nكما ورد الأمر الصريح بالتداوي في سنن أبي داود (الرقم ٣٨٥٥) وجامع الترمذي (الرقم ٢٠٣٨) بلفظ «تداووا عباد الله» مع التحذير من التداوي بالمحرّم؛ ويُنبَّه توثيقيًا إلى أن هذين الديوانين ما يزالان بحاجة إلى سجلين مستقلين داخل قاعدة مراجع الموسوعة عند المراجعة الحديثية البشرية. وقد أبان ابن حجر العسقلاني في فتح الباري أن المقصود بتأصيل الدواء فتح باب الطلب والتعلّم والانتفاع بالخبرة الطبية المتخصصة مع إبقاء الشفاء الفعلي بيد الله.',
        bodyEn:
          'Canonical Prophetic teaching establishes clear confidence in discovering remedies and pursuing care. Sahih al-Bukhari (5678) records that God has sent down no disease without also sending down a cure, and Sahih Muslim (2204) states that every disease has a remedy, and when the right remedy meets the illness it heals by God’s permission. This principle fuels disciplined medical inquiry rather than passive resignation to pain.\n\nThe explicit exhortation to seek treatment ("seek medical care, servants of God") appears in Sunan Abi Dawud (3855) and Jami al-Tirmidhi (2038), paired with a caution against unlawful remedies; transparently, standalone records for those two collections remain pending in the project’s reference registry. Ibn Hajar al-Asqalani emphasizes in Fath al-Bari that affirming the existence of remedies invites expert study while keeping ultimate healing attributed to God.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'maqasid_and_heritage_medicine',
        headingAr: 'التداوي ضمن مقاصد الشريعة وإرث الطب النفسي والبدني',
        headingEn: 'Medical Care Under Sharia Aims and Classical Healing Heritage',
        epistemicTag: 'T',
        bodyAr:
          'تضع مقاصد الشريعة الإسلامية — كما قرّرها الشاطبي في الموافقات — حفظ النفس وحفظ العقل ضمن الضرورات الكلية التي جاءت الأحكام لصيانتها وتقويتها. ومن هذا الباب ذهب جمهور الفقهاء إلى مشروعية التداوي واستحبابه، ورأى جمع من أهل العلم وجوبه عند غلبة الظن بتحقق الشفاء أو خشية الهلاك أو إلحاق ضرر جسيم بالنفس أو بالغير، مع بقاء التفصيلات الفردية (كالخلاف حول بعض العلاجات المحتملة أو الخطيرة) رهن الفتوى الفقهية المعتبرة والتقييم الطبي الفردي.\n\nويشهد التاريخ العلمي الإسلامي على تجسيد هذا المبدأ عبر البيمارستانات والمصنفات الطبية؛ ومن أبرزها كتاب مصالح الأبدان والأنفس لأبي زيد البلخي الذي دعا صراحةً إلى العناية بالاضطرابات الانفعالية والفكرية إلى جانب الأمراض البدنية كجزء متكامل من حفظ الصحة العامة.',
        bodyEn:
          'Within the overarching aims of Islamic law—systematized by al-Shatibi in al-Muwafaqat—preserving human life and safeguarding the mind stand among the five foundational necessities. On that basis, the majority of jurists affirm seeking medical treatment as lawful and recommended, and many consider it obligatory when effective care is strongly expected to prevent death, severe disability, or serious harm to self or others—while nuanced edge cases remain subject to qualified individual fatwa and clinical judgment.\n\nIslamic scientific history embodied this commitment through dedicated hospitals and treatises, prominently Abu Zayd al-Balkhi’s Masalih al-Abdan wa al-Anfus, which urged caring for emotional and cognitive distress alongside physical disease as essential public health stewardship.',
        citationIds: ['REF-T-009', 'REF-T-002'],
      },
      {
        key: 'modern_mental_health_inclusion',
        headingAr: 'شمول المشروعية للرعاية النفسية والدوائية المرخّصة',
        headingEn: 'Extending Legitimacy to Licensed Psychological and Psychiatric Care',
        epistemicTag: 'P',
        bodyAr:
          'تشمل مشروعية التداوي اليوم جميع الفروع الطبية والنفسية القائمة على الدليل العلمي المعتبر والترخيص المهني، سواء في الأمراض العضوية أو في الاضطرابات النفسية والعقلية الموصوفة في التصنيفات الطبية العالمية الحديثة. ويشمل ذلك التقييم السريري، والعلاج النفسي بالكلام المنظّم، والتأهيل الوظيفي والاجتماعي، والعلاج الدوائي حين يقرره الطبيب المختص بعد موازنة المنافع والمخاطر مع المريض.\n\nولا تتبنّى هذه الموسوعة وصف أي دواء بعينه أو تحديد جرعة أو الدعوة إلى بدء علاج أو إيقافه ذاتيًا؛ إذ يبقى القرار العلاجي اختصاصًا حصريًا للطبيب المعالج المرخّص بمشاركة المريض.',
        bodyEn:
          'Today, the legitimacy of seeking care encompasses all licensed, evidence-informed medical and psychological disciplines—physical medicine and psychiatric conditions classified in contemporary diagnostic frameworks alike. That includes structured clinical assessment, psychotherapy, psychosocial rehabilitation, and prescribed medications whenever a qualified physician determines benefits outweigh risks in dialogue with the patient.\n\nThis encyclopedia names zero drug dosages, issues zero treatment prescriptions, and cautions strongly against starting, altering, or discontinuing prescribed medication without direct medical supervision.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'safeguards_and_ethics_of_treatment',
        headingAr: 'ضوابط التداوي المشروع وأركانه الأخلاقية',
        headingEn: 'Guardrails for Lawful Care and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'حتى يظل التداوي منضبطًا بالعدل والأمانة، تتكامل فيه المعايير التالية:',
        bodyEn:
          'To remain grounded in justice and trust, lawful medical and psychological care rests on three practical guardrails:',
        bulletsAr: [
          'أهلية المعالج والترخيص: التوجه إلى متخصصين مؤهلين لا يدّعون علم الغيب ولا يضمنون الشفاء المطلق خارج إرادة الله.',
          'مشروعية الوسيلة وعدم الضرر: اجتناب المواد أو الممارسات المحرّمة أو الضارة إلا في حدود الضرورة القصوى التي يحرّرها أهل الفقه والطب معًا، والتحقق من توازن المنفعة والمخاطر.',
          'التوازن الأخلاقي: زهدٌ يقي المريض من الاستسلام لتسويق الوهم والخلطات المجهولة، وفروسيةٌ تحترم العلم والشفافية، ورحمةٌ تجعل تيسير العلاج للفقير والمضطر مسؤولية مجتمعية كبرى.',
        ],
        bulletsEn: [
          'Competence and licensing: consulting qualified professionals who neither claim unseen knowledge nor promise guaranteed cures.',
          'Lawfulness and non-harm: avoiding prohibited or unsafe interventions (save strictly bounded cases of necessity evaluated jointly by jurists and physicians) and weighing expected benefit against risk.',
          'Ethical alignment: zuhd guarding patients from predatory miracle-cure marketing, chivalry upholding transparency and evidence, and mercy treating accessible care for vulnerable people as a collective duty.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«التداوي جائز للأمراض الجسدية فقط أما النفسية فعلاجها الوعظ وحده»: تفرقة باطلة علميًا وشرعيًا؛ فالدماغ والانفعال والسلوك جزء أصيل من كيان الإنسان وحفظ العقل مقصد ضروري.',
      '«تناول الدواء النفسي الموصوف يفسد الإيمان أو يصنع اعتمادًا مشينًا»: وصمة مضرة قد تعرّض حياة المرضى للخطر؛ فالأدوية النفسية وسائل طبية تخضع لتقدير الطبيب المختص كأدوية الضغط والسكري.',
    ],
    misconceptionsEn: [
      '"Medical care is lawful for physical illness only, while mental illness requires exhortation alone": a false divide contradicted by both science and Sharia’s duty to protect the mind.',
      '"Taking prescribed psychiatric medication undermines faith or signals disgrace": a dangerous stigma; psychiatric medicines are clinical tools managed by licensed physicians just like heart or endocrine medications.',
    ],
    faqsAr: [
      {
        q: 'هل يجب التداوي شرعًا في كل مرض مهما كان خفيفًا؟',
        a: 'ينقل أهل العلم في ذلك تفصيلًا معتبرًا بين الاستحباب في الأمراض اليسيرة وبين الوجوب حين يُخشى الهلاك أو تفاقم الضرر أو الأذى على النفس والآخرين؛ ويُراجع أهل الفقه في الحالات الخاصة.',
      },
      {
        q: 'هل يجوز التوقف عن الدواء النفسي عند تحسّن المزاج فورًا؟',
        a: 'لا؛ فقد يؤدي التوقف المفاجئ إلى انتكاسة أو أعراض انسحابية خطرة. يُتخذ أي قرار بالتعديل أو الإيقاف التدريجي مع الطبيب المعالج فقط.',
      },
    ],
    faqsEn: [
      {
        q: 'Is seeking medical treatment strictly obligatory for every minor ailment?',
        a: 'Classical jurists distinguish between recommended care for mild, self-limiting issues and stronger obligations when serious harm, death, or danger to oneself or others is foreseeable; individual questions belong with qualified scholars.',
      },
      {
        q: 'Is it safe to stop psychiatric medication as soon as one feels better?',
        a: 'No. Abruptly halting prescribed medication can provoke relapse or serious withdrawal effects. Any tapering or change must be supervised by the prescribing physician.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-002', 'REF-T-009', 'REF-P-001', 'REF-P-002', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M06.B01.C01.S01.A04 — حدود الرقية [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B01.C01.S01.A04': {
    articleId: 'M06.B01.C01.S01.A04',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-003', 'WRK-014', 'WRK-016', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (موضوع عالي الحساسية): يرسم الحدود الشرعية والطبية الفاصلة للرقية، ويمنع استخدامها بديلًا عن الفحص الطبي أو النفسي أو سببًا لوصم المرضى أو تخويفهم أو إيقاف علاجاتهم الموصوفة.',
    editorialNoteEn:
      'Phase 26 authoring (high-sensitivity entry): establishes firm Sharia and medical boundaries for ruqyah, explicitly forbidding its use as a substitute for clinical diagnosis, a justification to halt prescribed care, or a tool to frighten or stigmatize patients.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والحديثية والطبية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, Hadith, medical, psychiatric, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وحديثية وطبية نفسية بشرية إلزامية لضوابط الجمع بين الرقية المشروعة والرعاية السريرية',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (البخاري، مسلم، فتح الباري، إغاثة اللهفان، الموافقات)',
    ],
    openVerificationItemsEn: [
      'Mandatory independent human Sharia, Hadith, medical, and psychiatric review on integrating authentic ruqyah safely alongside clinical care',
      'Manual print-edition and page checks for partially verified references (Bukhari, Muslim, Fath al-Bari, Ighathat al-Lahfan, al-Muwafaqat)',
    ],
    sections: [
      {
        key: 'sharia_scope_of_ruqyah',
        headingAr: 'نطاق الرقية الشرعية وحدود دلالتها في السنة',
        headingEn: 'The Canonical Scope and Limits of Ruqyah',
        epistemicTag: 'S',
        bodyAr:
          'شرع الإسلام الرقية ضمن إطار عقدي واضح يمنع الانزلاق إلى الشرك أو الوهم؛ ففي صحيح مسلم (الرقم ٢٢٠٠) أقرّ النبي الرقى بقوله: «لا بأس بالرقى ما لم تكن شركًا»، كما ورد في صحيح البخاري (الرقم ٥٧٠٥) قوله: «لا رقية إلا من عين أو حُمَة»، وهو ما أوضح ابن حجر العسقلاني في فتح الباري أنه يدل على أولوية الرقية وتأثيرها الأظهر في تلك الأبواب لا على حظر الدعاء والاستشفاء المشروع بضوابطه.\n\nغير أن الإقرار بجواز الرقية لا يعني أبدًا تحويلها إلى بديل شامل عن الطب أو التشخيص، ولا يبيح لأحد التسرع في إرجاع كل ألم جسدي أو اضطراب نفسي إلى سبب غيبي دون فحص علمي مسؤول.',
        bodyEn:
          'Islam permits ruqyah strictly inside a monotheistic boundary guarding against idolatry and delusion. Sahih Muslim (2200) affirms that incantations are unobjectionable provided they contain no polytheism, while Sahih al-Bukhari (5705) notes ruqyah’s primary prominence regarding the evil eye and venomous stings—explained by Ibn Hajar al-Asqalani in Fath al-Bari as highlighting particular efficacy rather than outlawing lawful supplication for other ailments.\n\nCrucially, permissibility never turns ruqyah into a universal substitute for medicine or diagnostic evaluation, nor does it authorize attributing every physical pain or psychological disorder to unseen causes without responsible clinical investigation.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'preventing_misattribution_and_harm',
        headingAr: 'خطر إهمال التشخيص الطبي وتفسير الأعراض غيبيًا بالتعميم',
        headingEn: 'Risks of Bypassing Diagnosis Through Blanket Metaphysical Claims',
        epistemicTag: 'P',
        bodyAr:
          'تحذّر الأدلة الطبية والتصنيفات التشخيصية الحديثة من أن كثيرًا من الأعراض التي قد يظنّها غير المختص «أعراضًا روحية بحتة» لها أسباب عصبية أو عضوية أو نفسية قابلة للعلاج الدقيق. وتشمل هذه الأعراض التشنجات الصرعية، والهلوسات الذهانية، وتقلبات المزاج الحادة، ونوبات الهلع، والوسواس القهري، واضطرابات الغدة الدرقية، والنزيف أو الالتهاب الدماغي.\n\nويمثّل منع المريض من زيارة الطبيب أو إقناعه بإيقاف دوائه الموصوف للاكتفاء بالرقية خطأً فادحًا قد يؤدي إلى إعاقة دائمة أو خطر على الحياة، كما يمثّل إرهاق مريض الوسواس القهري بجلسات رقية متكررة وطمأنة قسرية حلقةً قد تزيد خوفه واشتباك أعراضه.',
        bodyEn:
          'Contemporary medical references caution that many symptoms misread by laypeople as purely spiritual have identifiable neurological, medical, or psychiatric origins requiring targeted treatment—including epileptic seizures, psychotic hallucinations, severe mood shifts, panic attacks, obsessive-compulsive disorder, thyroid disease, and acute brain inflammation or injury.\n\nDiscouraging a patient from seeing a doctor or persuading them to stop prescribed medication in favor of ruqyah alone is gravely dangerous and can result in irreversible harm or loss of life. Similarly, pulling someone with obsessive-compulsive disorder into repeated reassurance-seeking ruqyah sessions often amplifies fear and compulsions.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'classical_warnings_against_exploitation',
        headingAr: 'تحذيرات التراث ومقاصد الشريعة من التعدّي والادعاء',
        headingEn: 'Classical Warnings Against Overreach and Exploitation',
        epistemicTag: 'T',
        bodyAr:
          'نبّه ابن قيم الجوزية في إغاثة اللهفان إلى خطورة استغلال أوهام الناس وضعف نفوسهم في التسلط عليهم، وإلى أن التوحيد الصحيح يقطع الطريق أمام الخوف المبالغ فيه من القوى الغيبية وأمام تسلّط المدّعين. وفي إطار مقاصد الشريعة التي أصّلها الشاطبي في الموافقات، يُعدّ «سد الذرائع» ومنع الضرر أصلًا حاسمًا يمنع أي شخص غير مؤهل من ممارسة «تشخيص غيبي» أو إعطاء ضمانات شفائية أو فرض عزلة اجتماعية أو تعنيف بدني باسم الرقية.\n\nفالقاعدة الشرعية والعملية الواضحة تقتضي فصل الحدود بين الرقية كدعاء وتزكية وبين الفحص الطبي والنفسي كاختصاص مستقل:',
        bodyEn:
          'Ibn al-Qayyim warned in Ighathat al-Lahfan against preying upon human vulnerability and exaggerated fears, emphasizing that sound monotheism dismantles both crippling dread of unseen forces and the power of self-appointed intermediaries. Under the aims of Sharia set out by al-Shatibi in al-Muwafaqat, blocking foreseeable harm strictly prohibits unqualified individuals from issuing metaphysical diagnoses, promising cures, enforcing isolation, or applying physical force under the label of ruqyah.\n\nClear operational boundaries are therefore indispensable:',
        bulletsAr: [
          'ممنوعات قاطعة باسم الرقية: الضرب أو الخنق أو التجويع أو الصعق أو الحبس أو طلب إيقاف الدواء الطبي أو منع زيارة الطبيب أو اتهام الأهل والأصدقاء بالسحر دون بينة.',
          'ممنوعات التواصل المدمّر: الجزم القاطع بوجود مس أو سحر استنادًا إلى أحلام أو صداع أو نوبة قلق، أو استدرار الأموال الطائلة مقابل برامج أو مياه مبالغ فيها.',
          'الاستشارة المتوازنة: اجتماع الرقية المشروعة الهادئة مع التقييم الطبي أو النفسي لا يتعارض أبدًا، ويمنح المريض أمانًا مزدوجًا وكرامة محفوظة.',
        ],
        bulletsEn: [
          'Absolute prohibitions under the name of ruqyah: beating, choking, starving, shocking, confinement, stopping prescribed medication, obstructing medical visits, or accusing relatives of sorcery.',
          'Harmful communication bans: declaring definitive possession or sorcery based on dreams, headaches, or panic attacks, or charging steep fees for packaged sessions and products.',
          'Safe integration: combining calm, authentic ruqyah with licensed medical or psychological assessment creates no contradiction and safeguards both dignity and health.',
        ],
        citationIds: ['REF-T-007', 'REF-T-009'],
      },
      {
        key: 'urgent_flags_and_pillars',
        headingAr: 'مؤشرات التحويل الطبي العاجل وضوابط الأركان الثلاثة',
        headingEn: 'Red Flags for Urgent Medical Care and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'يجب التوجه فورًا إلى الطوارئ الطبية المحلية أو الطبيب المختص — دون انتظار أو اكتفاء بالرقية — عند ظهور فقدان وعي مفاجئ، أو تشنجات، أو تغيّر حاد في الكلام أو الحركة، أو حمى شديدة مع تشوّش ذهني، أو هلوسات وأفكار إيذاء النفس أو الغير.\n\nوترتكز هذه الحدود على الأركان الأخلاقية الثلاثة: فالزهد يحرّر الممارس من استثمار خوف المرضى للربح أو الشهرة؛ والفروسية تلزمه بالتواضع المهني والقول الصريح «هذا ليس من اختصاصي، راجع طبيبًا»؛ والرحمة تجعل سلامة المريض وكرامته فوق كل ادعاء أو جدل.',
        bodyEn:
          'Immediate referral to local emergency services or a physician—never waiting for ruqyah alone—is essential whenever sudden loss of consciousness, seizures, abrupt speech or motor changes, high fever with confusion, hallucinations, or risk of self-harm or harm to others appears.\n\nThese boundaries reflect the three ethical pillars: zuhd detaches practice from profiting off patient fear; chivalry demands honest humility ("this falls outside my competence—see a physician"); and mercy places patient safety and dignity above pride or debate.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«إذا استجاب المريض قليلًا للرقية فهذا يثبت أنه لا يحتاج إلى طبيب»: خطأ سريري خطير؛ إذ قد تمنح التلاوة والدعاء تهدئة مؤقتة لألم نفسي أو جسدي بينما يبقى المرض العضوي أو الاضطراب النفسي قائمًا ويحتاج علاجًا متخصصًا.',
      '«الراقي يحلّ محل الطبيب النفسي»: خلط خطر بين الدوائر العلاجية؛ فالراقي ليس طبيبًا مرخصًا لتشخيص الاضطرابات ولا لتقدير الأدوية أو إدارة مخاطر السلامة.',
    ],
    misconceptionsEn: [
      '"If someone feels calmer during ruqyah, they need no doctor": a dangerous misread; calm recitation can offer real temporary soothing even while an underlying medical or psychiatric condition still requires targeted care.',
      '"A raqi replaces a psychiatrist or therapist": a hazardous blurring of domains; reading scripture grants no license to diagnose disorders, manage medications, or handle clinical emergencies.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز الجمع بين الرقية الشرعية والأدوية النفسية أو الجلسات العلاجية؟',
        a: 'نعم؛ الجمع بينهما متاح ومشروع وآمن تمامًا طالما كانت الرقية هادئة غير ضارة، ويبقى تعديل الدواء أو إيقافه بيد الطبيب المعالج وحده.',
      },
      {
        q: 'ماذا أفعل إذا نصحني أحدهم بترك الدواء والاكتفاء بالرقية؟',
        a: 'اطلب المشورة فورًا من طبيبك المعالج ولا توقف أي دواء موصوف استجابةً لنصيحة غير طبية؛ فحفظ نفسك وعقلك أمانة شرعية لا تُضاع بالتسرّع.',
      },
    ],
    faqsEn: [
      {
        q: 'Can authentic ruqyah be practiced safely alongside psychiatric medication or therapy?',
        a: 'Yes. Calm, non-harmful ruqyah and licensed medical or psychological care complement each other cleanly, with any medication decisions kept strictly under physician supervision.',
      },
      {
        q: 'What should I do if someone urges me to stop medication and rely solely on ruqyah?',
        a: 'Consult your treating physician immediately and never abandon prescribed treatment on non-medical advice; safeguarding life and mind is a core ethical trust.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-007', 'REF-T-009', 'REF-P-001', 'REF-P-002', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M06.B01.C01.S01.A05 — الرقية الشرعية [ELEVATED]
  // ---------------------------------------------------------------------------
  'M06.B01.C01.S01.A05': {
    articleId: 'M06.B01.C01.S01.A05',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-003', 'WRK-014'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (موضوع مرتفع الحساسية): يعرض شروط الرقية الشرعية المأثورة وأصولها الصحيحة بهدوء ووضوح، ويشجع على رقية الإنسان لنفسه وأهله بعيدًا عن الاستعراض والترهيب والمتاجرة.',
    editorialNoteEn:
      'Phase 26 authoring (elevated sensitivity): outlines authentic ruqyah’s canonical conditions and serene practice, encouraging personal and family supplication free from spectacle, fear-mongering, or commercialization.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والحديثية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, Hadith, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وحديثية بشرية مستقلة لتدقيق شروط الرقية وتخريج ألفاظ الأدعية المأثورة',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (البخاري، مسلم، فتح الباري، إغاثة اللهفان)',
    ],
    openVerificationItemsEn: [
      'Independent human Sharia and Hadith review verifying ruqyah conditions and wording of canonical supplications',
      'Manual print-edition and page checks for partially verified references (Bukhari, Muslim, Fath al-Bari, Ighathat al-Lahfan)',
    ],
    sections: [
      {
        key: 'quranic_healing_and_mercy',
        headingAr: 'معنى كون القرآن شفاءً ورحمةً',
        headingEn: 'The Quran as Healing and Mercy',
        epistemicTag: 'Q',
        bodyAr:
          'يصف القرآن الكريم نفسه بالشفاء والرحمة والهدى في مواضع صريحة؛ كسورة الإسراء (الآية ٨٢) وسورة فصلت (الآية ٤٤). ويوضح العلماء أن هذا الشفاء يبدأ بإصلاح القلب وإزالة أمراضه من الشرك واليأس والاضطراب والقلق الوجودي، ويمتد بركةً وسكينةً وتوكلًا حين يتلوه المؤمن بتدبر وحضور قلب، دون أن يلغي ذلك سنّة التداوي المادي أو الحاجة إلى الرعاية الطبية.',
        bodyEn:
          'The Quran explicitly describes itself as healing, mercy, and guidance in verses such as Surah al-Isra (17:82) and Surah Fussilat (41:44). Scholars explain that this healing operates foremost by mending the heart from despair, spiritual corruption, and existential distress, extending into comfort and steadfastness when recited thoughtfully—without ever negating ordinary medicine or clinical care.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'canonical_examples_and_conditions',
        headingAr: 'النماذج النبوية الصحيحة وشروط الرقية المعتبرة',
        headingEn: 'Canonical Examples and Three Classical Conditions',
        epistemicTag: 'S',
        bodyAr:
          'ثبتت مشروعية الرقية بسورة الفاتحة في الصحيحين؛ إذ أقرّ النبي الصحابي الذي رقى اللديغ بها وقال: «وما أدراك أنها رقية؟» (صحيح البخاري: الرقم ٢٢٧٦ والرقم ٥٧٣٦). كما قرّر القاعدة الجامعة في صحيح مسلم (الرقم ٢٢٠٠): «لا بأس بالرقى ما لم تكن شركًا».\n\nوقد لخّص ابن حجر العسقلاني وغيره من أهل العلم شروط الرقية المقبولة في ثلاثة ضوابط محكمة، يحفظ التزامها سلامة العقيدة والعقل معًا:',
        bodyEn:
          'The permissibility of ruqyah using Surah al-Fatihah is firmly attested in Sahih al-Bukhari (2276, 5736), where the Prophet endorsed it, asking with approval, "How did you know it is a ruqyah?" Sahih Muslim (2200) supplies the overarching rule: "There is no harm in incantations so long as they contain no polytheism."\n\nDrawing on Ibn Hajar al-Asqalani and classical consensus, accepted ruqyah satisfies three transparent conditions protecting faith and reason alike:',
        bulletsAr: [
          'أن تكون بكلام الله تعالى أو بأسمائه وصفاته أو بالأدعية النبوية المأثورة الصحيحة.',
          'أن تكون باللسان العربي المفهوم أو بما يُفهم معناه بوضوح تام، خاليةً من الطلاسم أو الألفاظ المجهولة أو الأسماء الغامضة.',
          'أن يُعتقد جازمًا أن الرقية سبب شرعي لا يؤثر بذاته، وأن النفع والشفاء بيد الله وحده لا بيد القارئ ولا بحنجرته ولا بطقوس خارجية.',
        ],
        bulletsEn: [
          'Grounded solely in the Quran, God’s names and attributes, or authentic, verified Prophetic supplications.',
          'Expressed in clear Arabic or intelligible speech whose meaning is wholly transparent—never obscure chants, gibberish, or mysterious names.',
          'Paired with firm conviction that ruqyah is a devotional means rather than an independent force; benefit and healing rest exclusively with God, never in a reciter’s persona or ritual.',
        ],
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'self_ruqyah_and_serene_practice',
        headingAr: 'أولوية رقية الإنسان لنفسه وأهله ورفض الاستعراض',
        headingEn: 'Prioritizing Personal Practice Over Spectacle',
        epistemicTag: 'T',
        bodyAr:
          'يؤكّد ابن قيم الجوزية في إغاثة اللهفان أن قوّة الرقية مرتبطة بصدق التوجه القلبي والتضرّع لله واليقين برحمته، وليست حكرًا على فئة أو أشخاص بعينهم. ولذلك يحثّ الهدي الموروث على أن يرقي الإنسان نفسه وأطفاله وأهل بيته بسكينة وهدوء بأذكار الصباح والمساء والفاتحة والمعوّذات، دون حاجة إلى وسطاء مأجورين أو جلسات صاخبة تُثير الذعر.\n\nولا يمنع ذلك أن يستعين المسلم بقارئ صادق أمين على سبيل البر والمؤاساة عند الحاجة، شريطة الالتزام التام بالأدب الشرعي وصون الخصوصية ورفض أي مظهر من مظاهر الاستعراض أو التسويق التجاري.',
        bodyEn:
          'In Ighathat al-Lahfan, Ibn al-Qayyim highlights that ruqyah’s spiritual sincerity rests in a believer’s direct turning toward God and trust in His mercy—not in a monopoly held by special personalities. Accordingly, classical tradition encourages reciting Surah al-Fatihah, the protective chapters, and daily remembrances quietly for oneself and one’s family rather than relying on paid intermediaries or theatrical sessions that stir panic.\n\nRequesting a trustworthy person to recite briefly out of kindness and support remains permissible when kept dignified, private, modest, and wholly detached from commercial marketing.',
        citationIds: ['REF-T-007'],
      },
      {
        key: 'ethics_and_dignity_in_ruqyah',
        headingAr: 'ضوابط السكينة والكرامة عند ممارسة الرقية',
        headingEn: 'Dignity and Serenity Guidelines in Practice',
        epistemicTag: 'I',
        bodyAr:
          'تنضبط الرقية الشرعية الصحيحة بالهدوء وعدم الإيذاء: فلا صراخ يهزّ الأعصاب، ولا تصوير أو بثّ مرئي لحالات ضعف الناس، ولا خلوة غير مشروعة، ولا فرض مبالغ مالية باهظة أو وعود بشفاء مضمون. فالزهد يحفظ هذا العمل من التحول إلى تجارة خوف؛ والفروسية توجب احترام خصوصية المريض وحدود العلم؛ والرحمة تجعل القراءة جبرًا للخاطر وطمأنينةً لا اختبار رعب أو اتهامًا.',
        bodyEn:
          'Authentic ruqyah is marked by gentleness and restraint: no nerve-shattering shouting, no filming or livestreaming vulnerable moments, no improper seclusion, no steep fees, and no guaranteed cure promises. Zuhd protects devotion from turning into fear-based commerce; chivalry guards patient privacy and honest limits; and mercy ensures recitation comforts the heart rather than frightening or accusing it.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«لا تنفع الرقية إلا على يد راقٍ مشهور أو مسافر بعيد»: اعتقاد غير صحيح؛ فالقرآن والدعاء واحدٌ في كل بيت، ورقية الإنسان لنفسه وأهله أقرب إلى الإخلاص والسكينة وأبعد عن الاستغلال.',
      '«شدة الصراخ أو التأثر العنيف علامة على نجاح الرقية»: تصور مضر؛ فالصوت الهادئ والتلاوة الخاشعة هما الأصل، بينما قد يثير الصراخ نوبات هلع أو تشنّج نفسي لا علاقة لها بالعافية.',
    ],
    misconceptionsEn: [
      '"Ruqyah only works through a famous reciter or expensive center": false; the Quran and Prophetic prayers belong to every household, and quiet self-recitation fosters sincerity while avoiding exploitation.',
      '"Shouting or dramatic reactions prove ruqyah is succeeding": a harmful myth; calm, reflective recitation is the norm, whereas yelling can trigger panic attacks or acute distress mistaken for spiritual battle.',
    ],
    faqsAr: [
      {
        q: 'هل يجب البحث عن علامات جسدية غريبة أثناء قراءة الرقية؟',
        a: 'لا؛ فالبحث القلق عن كل تنميل أو دمع أو تثاؤب يفتح باب الوهم والوسواس. المقصد الشرعي هو السكينة والذكر والدعاء، لا تتبّع الإشارات.',
      },
      {
        q: 'هل يجوز استخدام الرقية بدلًا من زيارة الطبيب النفسي؟',
        a: 'لا؛ فلكلٍّ ميدانه ودوره المتكامل. يُراجع الطبيب والمختص النفسي لتشخيص الأعراض وعلاجها علميًا، مع بقاء الرقية والدعاء رافدًا إيمانيًا آمنًا ومكمّلًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Should someone scan their body for strange physical signs during ruqyah?',
        a: 'No. Anxiously hunting for every shiver, yawn, or tear breeds illusion and scrupulosity. The aim is calm remembrance and prayer, not symptom-chasing.',
      },
      {
        q: 'Should ruqyah replace seeing a psychiatrist or therapist?',
        a: 'No. Each occupies its rightful complementary sphere: licensed clinicians assess and treat symptoms scientifically while ruqyah and prayer serve as a gentle spiritual support.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-007', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 6. M06.B01.C01.S01.A06 — الفرق بين العلاج المشروع والشعوذة [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B01.C01.S01.A06': {
    articleId: 'M06.B01.C01.S01.A06',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-003', 'WRK-014', 'WRK-016', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (موضوع عالي الحساسية): يقدم معايير شرعية وعلمية واضحة لكشف الدجل والشعوذة والكهانة والعلاجات التجارية الزائفة، ويحمي المرضى وأسرهم من الاستغلال المالي والنفسي والجسدي دون التشهير بأشخاص بأعيانهم.',
    editorialNoteEn:
      'Phase 26 authoring (high-sensitivity entry): provides clear Sharia and scientific criteria distinguishing lawful care from sorcery, fortune-telling, superstition, and commercial pseudotherapy—protecting patients from financial, emotional, and physical exploitation without targeting named individuals.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والحديثية والطبية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, Hadith, medical, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وحديثية وطبية وقانونية بشرية مستقلة لتدقيق معايير التفريق بين العلاج المشروع والدجل',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (البخاري، مسلم، فتح الباري، إغاثة اللهفان، الموافقات)',
    ],
    openVerificationItemsEn: [
      'Independent human Sharia, Hadith, medical, and legal review validating criteria differentiating legitimate care from fraud and superstition',
      'Manual print-edition and page checks for partially verified references (Bukhari, Muslim, Fath al-Bari, Ighathat al-Lahfan, al-Muwafaqat)',
    ],
    sections: [
      {
        key: 'quran_sunnah_rejection_of_sorcery',
        headingAr: 'الموقف القطعي للنص الشرعي من السحر والكهانة',
        headingEn: 'Clear Scriptural Rejection of Sorcery and Divination',
        epistemicTag: 'Q',
        bodyAr:
          'يتّخذ القرآن الكريم موقفًا حاسمًا لا لبس فيه تجاه السحر وإفساده؛ إذ يقرّر في سورة البقرة (الآية ١٠٢) أن ما يتعلمه الناس من السحر يضرّهم ولا ينفعهم، ويبيّن في سورة يونس (الآية ٨١) أن عمل المفسدين باطل لا يقوم له أثر ثابت أمام الحق. وقد شدّد الهدي النبوي في صحيح مسلم (الرقم ٢٢٣٠) على حرمة التوجه إلى العرافين والكهنة الذين يدّعون معرفة الغيب بقوله: «من أتى عرّافًا فسأله عن شيء لم تُقبل له صلاة أربعين ليلة»، مع تأصيل صحيح البخاري ومسلم للوسائل الواضحة التي لا تخفى ولا تدّعي الغيب.\n\nويوضّح ابن حجر العسقلاني وابن قيم الجوزية أن منشأ هذا التشديد حماية التوحيد وحفظ عقول الناس وأموالهم وأسرهم من الخوف والتفرقة.',
        bodyEn:
          'The Quran takes an unmistakable stance against sorcery and its harm: Surah al-Baqarah (2:102) affirms that sorcerous practices harm rather than benefit people, and Surah Yunus (10:81) declares the work of deceivers void. Prophetic guidance in Sahih Muslim (2230) sharply warns against consulting fortune-tellers who claim unseen knowledge, stating that the prayers of one who approaches a diviner and asks him something are not accepted for forty nights—while Bukhari and Muslim uphold transparent, lawful care free of occult claims.\n\nBoth Ibn Hajar al-Asqalani and Ibn al-Qayyim emphasize that this strictness protects monotheism while shielding minds, families, and wealth from manufactured terror and division.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-007'],
      },
      {
        key: 'scientific_standards_against_pseudotherapy',
        headingAr: 'المعايير العلمية والمنهجية لكشف العلاجات الزائفة',
        headingEn: 'Scientific Standards Exposing Pseudotherapy',
        epistemicTag: 'P',
        bodyAr:
          'تتقاطع قواعد المنهج العلمي في دراسة السلوك والصحة — كما يوضّح غرافيتر وفورزانو في مناهج البحث — مع مقاصد الشريعة في حفظ العقل والنفس والمال. فالعلاج الحقيقي يقبل الفحص المستقل، ويستند إلى فرضيات قابلة للاختبار والمراجعة، ويعترف بحدوده ونسب نجاحه ومخاطره بصدق. أما الممارسات الخرافية والتجارية الزائفة فتلتفّ حول الشك بالشهادات الفردية والغموض وإثارة الذعر وتغيير التفسير كلما فشلت النتيجة.\n\nوبهذه الصورة لا ينحصر التحذير في «الساحر التقليدي»، بل يشمل أيضًا أي ادعاء حديث يخلط لغة «الطاقة الكونية» أو «مسح الصدمات الغيبي» أو «العلاج الجسدي السريع» دون دليل علمي ولا ترخيص مهني.',
        bodyEn:
          'Foundational research standards in behavioral science—as detailed by Gravetter and Forzano—converge squarely with Sharia’s protection of mind, life, and wealth. Genuine treatment invites independent scrutiny, rests on testable and revisable evidence, and states limits, success ranges, and side effects candidly. Superstition and commercial pseudotherapy evade scrutiny behind testimonials, opaque jargon, fear tactics, and shifting excuses whenever results fail.\n\nConsequently, caution extends beyond traditional folk sorcerers to modern wellness claims selling "energy clearing," mystical trauma erasure, or instant miracle fixes devoid of evidence or licensing.',
        citationIds: ['REF-P-006'],
      },
      {
        key: 'practical_checklist_red_flags',
        headingAr: 'علامات التمييز العملية بين العلاج المشروع والشعوذة',
        headingEn: 'Practical Checklist: Legitimate Care vs. Superstition',
        epistemicTag: 'T',
        bodyAr:
          'استنادًا إلى مقاصد الشاطبي في منع الضرر وسد الذرائع وإلى تحذيرات ابن القيم من حيل الدجّالين، تساعد العلامات التالية القارئ وأسرته على كشف الممارسات المشبوهة مبكرًا:',
        bodyEn:
          'Drawing on al-Shatibi’s principle of preventing foreseeable harm and Ibn al-Qayyim’s warnings against manipulation, the following warning signs help patients and families identify dubious practices early:',
        bulletsAr: [
          'طلب اسم الأم أو آثار شخصية كشعر أو ملابس، أو كتابة طلاسم ومربعات ورموز غير مفهومة.',
          'ادّعاء معرفة الغيب أو أسرار الماضي أو المستقبل، أو تحديد «شخص معين» من الأسرة بأنه سبب المرض أو السحر لبثّ الفتنة.',
          'إلزام المريض بطقوس سرية أو ذبائح لغير الله أو خلوة مريبة أو عزلة تامة عن الأهل أو منع الاتصال بالطبيب.',
          'المبالغ المالية الباهظة، والوعود المضمونة بالشفاء السريع، والتخويف من كارثة وشيكة إن لم تُستكمل الجلسات.',
          'المقابل المشروع: وضوح الهوية والترخيص، وشفافية المنهج والدليل، والقدرة على قول «لا أعلم» أو التحويل إلى تخصص آخر، واحترام كرامة المريض وحقه في الرفض.',
        ],
        bulletsEn: [
          'Demanding a mother’s name, hair, clothing scraps, or issuing cryptic talismans, grids, and illegible symbols.',
          'Claiming knowledge of hidden secrets or the future, or naming a specific relative as the culprit behind sorcery—sowing family rupture.',
          'Requiring secret rituals, animal sacrifices outside devotional rules, suspicious seclusion, isolation from family, or halting medical care.',
          'Charging exorbitant fees, guaranteeing rapid cures, or threatening imminent doom if paid sessions stop.',
          'Hallmarks of lawful care: clear credentials and licensing, transparent evidence-based methods, willingness to say "I do not know" and refer outward, and respect for dignity and refusal rights.',
        ],
        citationIds: ['REF-T-007', 'REF-T-009'],
      },
      {
        key: 'protecting_vulnerable_families',
        headingAr: 'حماية الأسر المنهكة ومسؤولية التوعية وفق الأركان الثلاثة',
        headingEn: 'Protecting Exhausted Families Under the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'لا ينساق معظم ضحايا الدجل إلى المشعوذين عن سذاجة، بل عن ألم طويل أو خوف على طفل أو عجز عن الوصول إلى رعاية نفسية كريمة وميسورة. ولذلك تقتضي الرحمة أن نواجه الظاهرة بالتوعية الصبورة لا بالسخرية من الضحايا، وتقتضي الفروسية حماية المستضعفين والإبلاغ عن الممارسات المجرّمة قانونيًا عبر القنوات الرسمية المختصة، ويذكّر الزهد المجتمع بأن صحة الإنسان أمانة لا سلعةً تُستغلّ في سوق الخوف.',
        bodyEn:
          'Most families drawn to charlatans act not out of foolishness, but out of prolonged exhaustion, fear for a loved one, or barriers to affordable licensed care. Mercy therefore demands patient education rather than mocking victims; chivalry calls for protecting vulnerable people and reporting unlawful harm through proper legal channels; and zuhd reminds society that human health is a sacred trust, never merchandise for fear markets.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الدجال هو فقط من يستخدم البخور والطلاسم القديمة»: قصر ساذج؛ فقد يرتدي الاستغلال معطفًا عصريًا وشعارات علمية زائفة ومصطلحات طاقة غير موثقة.',
      '«المرأة أو الرجل الذي أصابه خوف من التهديد الغيبي شريك في الذنب»: تعميم ظالم؛ فكثير من الضحايا يتعرّضون للابتزاز النفسي عند لحظة ضعف شديدة ويستحقون المساندة والوعي لا التشهير.',
    ],
    misconceptionsEn: [
      '"Charlatanry only looks like old incense and talismans": an outdated blind spot; modern exploitation often wears crisp lab coats, slick branding, and pseudoscientific jargon.',
      '"Anyone misled by spiritual threats deserves ridicule": an unfair judgment; desperate, frightened patients targeted during crisis deserve compassionate support and reliable information.',
    ],
    faqsAr: [
      {
        q: 'هل يُشترط لإبطال الشعوذة البحث عن «ساحر أقوى»؟',
        a: 'أبدًا؛ هذا من أخطر أبواب الوقوع في الحرام والاستغلال. يُواجه الخوف والمرض بالتحصين المشروع والتوكل على الله والفحص الطبي أو النفسي الموثوق، لا بالرد بسحر مماثل.',
      },
      {
        q: 'كيف أميّز بين معالج نفسي حقيقي ومدّعٍ يبيع جلسات عبر الشبكات؟',
        a: 'تحقق من الترخيص المهني الرسمي في بلدك، والشفافية في التكلفة والمنهج والحدود، وغياب الوعود القاطعة بالشفاء، واحترام خصوصيتك وحقك في الاستشارة الثانية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does countering suspected sorcery ever justify visiting a "stronger sorcerer"?',
        a: 'Never. Fighting fear with prohibited magic deepens harm and exploitation. Respond with lawful prayer, trust in God, and reliable medical or psychological evaluation.',
      },
      {
        q: 'How can I distinguish a genuine therapist from an unlicensed online influencer?',
        a: 'Verify official professional licensure in your jurisdiction, transparent fees and scope, absence of guaranteed cure claims, strict confidentiality, and full respect for your right to a second opinion.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-007', 'REF-T-009', 'REF-P-006', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M06.B01.C01.S01.A07 — أخلاقيات المعالج [ELEVATED]
  // ---------------------------------------------------------------------------
  'M06.B01.C01.S01.A07': {
    articleId: 'M06.B01.C01.S01.A07',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-016', 'WRK-028', 'WRK-033', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (موضوع مرتفع الحساسية): يؤسس الأصول الشرعية والمهنية التي تحكم المعالج والمستشار النفسي (الكفاءة، الصدق، الحدود المهنية، منع الاستغلال، الحساسية الثقافية والدينية) دون فرض أطر فلسفية فردانية مطلقة.',
    editorialNoteEn:
      'Phase 26 authoring (elevated sensitivity): establishes Islamic and professional ethics governing therapists and counselors—competence, honesty, clear boundaries, non-exploitation, and cultural-religious humility—while engaging Carl Rogers critically without adopting unchecked individualism.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية والأخلاقية المهنية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, clinical-ethics, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة أخلاقيات مهنة علم النفس والطب النفسي والشرعية البشرية المستقلة لتدقيق الحدود المهنية والعلاقات المزدوجة',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (صحيح البخاري، الموافقات، كارل روجرز)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical-ethics, psychology, and Sharia review of professional boundaries and dual-relationship safeguards',
      'Manual print-edition and page checks for partially verified references (Sahih al-Bukhari, al-Muwafaqat, Carl Rogers)',
    ],
    sections: [
      {
        key: 'trust_and_amanah_foundation',
        headingAr: 'المهنة العلاجية أمانة وتكريم لإنسانية المريض',
        headingEn: 'Healing Practice as a Sacred Trust and Honor of Human Dignity',
        epistemicTag: 'Q',
        bodyAr:
          'يتعامل المعالج والمستشار النفسي مع الإنسان في لحظات هشاشته القصوى؛ ولذلك يرتفع واجب الأمانة والرحمة إلى منزلة عالية تستند إلى تكريم بني آدم في سورة الإسراء (الآية ٧٠)، وإلى أصل صيانة الأسرار والستر في صحيح البخاري (الرقم ٢٤٤٢). وفي إطار مقاصد الشريعة عند الشاطبي، تمثّل هذه الأخلاقيات ضمانةً عمليةً تمنع تحوّل علاقة المساعدة إلى علاقة تبعية أو أذى.\n\nفالمريض لا يضع نفسه في يد المعالج ليستبدّل وصايته العقلية أو الأخلاقية، بل ليجد بيئةً آمنةً تساعده على الفهم والتعافي واستعادة قدرته على القرار المسؤول.',
        bodyEn:
          'Therapists and counselors encounter people at moments of acute vulnerability, elevating honesty and care into a profound trust grounded in the dignity of humankind affirmed in Surah al-Isra (17:70) and the ethic of protecting privacy in Sahih al-Bukhari (2442). Viewed through al-Shatibi’s aims of Sharia, professional ethics serve as concrete safeguards keeping helping relationships from sliding into control or harm.\n\nA patient does not enter care to surrender moral agency, but to find a safe, structured space that restores clarity, recovery, and responsible self-direction.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'core_professional_competencies',
        headingAr: 'قواعد الكفاءة والحدود المهنية وعدم الاستغلال',
        headingEn: 'Competence, Boundaries, and Protection Against Exploitation',
        epistemicTag: 'P',
        bodyAr:
          'تجتمع مدونات أخلاقيات المهن النفسية والبحثية — ومن أصولها المنهجية ما يُعرض في مناهج البحث لغرافيتر وفورزانو — على واجبات صارمة لا يتساهل فيها المعالج الأمين:',
        bodyEn:
          'International codes of psychological and research ethics—reflected methodologically in Gravetter and Forzano—converge on non-negotiable obligations for every trustworthy practitioner:',
        bulletsAr: [
          'حدود الكفاءة والتدريب: العمل حصريًا ضمن نطاق المؤهل العلمي والترخيص الرسمي والإشراف المهني المستمر، والإحالة الصريحة عند تجاوز الحالة ذلك النطاق.',
          'حماية الحدود المهنية ومنع العلاقات المزدوجة: حظر أي استغلال عاطفي أو مالي أو أسري أو شخصي للمريض، وتجنب الخلط بين علاقة العلاج وبين التجارة أو الصداقة المصاحبة للمصلحة.',
          'الصدق في التقييم والمآلات: الامتناع عن تضخيم الوعود أو إطالة الجلسات بلا حاجة أو فرض تبعية دائمة، وتمكين المريض من التقدم نحو الاستقلال الصحي.',
          'التعلم المستمر والمحاسبة: توثيق العمل مهنيًا ضمن السرية، ومراجعة الذات والتعرض للإشراف المهني عند التباس الحالات أو ظهور تعارض قيم أو تحيّزات شخصية.',
        ],
        bulletsEn: [
          'Scope of competence: practicing strictly within verified training, licensure, and supervision—and referring promptly whenever a case exceeds those bounds.',
          'Clear boundaries and zero dual-role harm: strictly prohibiting emotional, financial, or personal exploitation and avoiding blurred business or personal entanglements.',
          'Honesty about expectations and duration: avoiding inflated promises, unnecessary extension of sessions, or fostering dependence instead of healthy autonomy.',
          'Ongoing accountability: keeping secure professional notes, participating in peer supervision, and examining personal biases or value conflicts transparently.',
        ],
        citationIds: ['REF-P-006'],
      },
      {
        key: 'empathy_and_islamic_integration_limits',
        headingAr: 'الإصغاء التعاطفي ومراعاة القيم الدينية دون وصاية',
        headingEn: 'Empathetic Listening and Value Sensitivity Without Imposition',
        epistemicTag: 'P',
        bodyAr:
          'أبرز كارل روجرز في كتابه عن صيرورة الإنسان قيمة الإصغاء المتعاطف والقبول المحترم والصدق الداخلي في بناء العلاقة العلاجية. غير أن المقاربة المتزنة تستفيد من مهارة الإصغاء هذه دون تبنّي الفردانية الفلسفية المطلقة التي تعزل الإنسان عن مسؤولياته الأخلاقية والأسرية.\n\nوفي الأدبيات الأكاديمية المعاصرة — كما في الإطار التكاملي الإسلامي التقليدي الذي حرّره كيشافارزي وزملاؤه بوصفه اجتهادًا بحثيًا معاصرًا لا نصًا شرعيًا ملزمًا — يتأكد واجب احترام المعتقد والقيم الروحية للمريض، دون أن يفرض المعالج تديّنه الشخصي أو يختزل أخطاء العلاج في وعظ، ودون أن يستخفّ بمعنى الدين في حياة من يستمد منه الصبر والأمل.',
        bodyEn:
          'Carl Rogers’ On Becoming a Person underscored the healing value of attentive empathy, respectful acceptance, and practitioner genuineness. A balanced reading adopts those interpersonal strengths without embracing absolute individualism detached from moral and family obligations.\n\nContemporary academic scholarship—such as the Traditional Islamically Integrated Psychotherapy framework edited by Keshavarzi and colleagues, understood strictly as scholarly inquiry rather than binding scripture—similarly urges respecting a client’s faith and values, neither imposing personal preaching in place of clinical method nor dismissing religion as meaningless when it anchors a patient’s resilience.',
        citationIds: ['REF-P-016', 'REF-P-008'],
      },
      {
        key: 'therapist_inner_ethics',
        headingAr: 'تزكية المعالج نفسه عبر الأركان الأخلاقية الثلاثة',
        headingEn: 'The Practitioner’s Inner Compass Under the Three Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تتضاعف فاعلية الضوابط القانونية حين يسندها وازع داخلي صادق. فالزهد يحمي المعالج من استغلال آلام الناس لتحقيق مكاسب غير مستحقة أو تضخيم صورته كمنقذ فريد؛ والفروسية تمنحه شجاعة الاعتراف بالخطأ، وتحديث معرفته، والإحالة إلى زميل أكفأ دون حسد؛ والرحمة تجعله حاضرًا بلطف رصين يحفظ كرامة المراجع ويقاوم الاحتراق المهني بالعدل مع نفسه وأسرته.',
        bodyEn:
          'Legal rules grow far stronger when backed by inner character. Zuhd guards clinicians against feeding ego or bank balances off prolonged suffering; chivalry brings the courage to admit mistakes, keep learning, and refer to a better-matched colleague without envy; and mercy cultivates steady, respectful warmth while reminding practitioners to protect their own well-being against burnout.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«المعالج الجيد يعلم كل شيء ولا يحتاج إلى إحالة المريض»: وهم خطر؛ فالإحالة المهنية المبكرة من أوضح علامات الأمانة والنضج لا العجز.',
      '«التعاطف مع المريض يعني مشاركته كل تفاصيل حياتي الشخصية أو كسر الحدود»: خلط يضعف الأمان المهني ويخلط الأدوار؛ فالتعاطف الصحيح دافئ ومنضبط معًا.',
    ],
    misconceptionsEn: [
      '"A good therapist handles every issue alone without referring out": a dangerous myth; timely referral is one of the clearest proofs of integrity and clinical maturity.',
      '"True empathy means dropping boundaries or oversharing personal life": a confusion that erodes safety; healthy warmth remains structured and purposeful.',
    ],
    faqsAr: [
      {
        q: 'هل يحق للمراجع سؤال المعالج عن مؤهلاته وترخيصه ومنهج عمله؟',
        a: 'نعم بالتأكيد؛ بل هو حق أصيل يمهّد لموافقة مستنيرة وعلاقة علاجية شفافة وآمنة منذ الجلسة الأولى.',
      },
      {
        q: 'هل يتعين على المعالج أن يوافق المريض في كل قرار أخلاقي ليكون متعاطفًا؟',
        a: 'لا؛ فالتعاطف احترام إنساني وفهم عميق دون إذلال، ولا يقتضي تأييد الإيذاء أو التنازل عن واجب السلامة والصدق المهني.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it appropriate to ask a therapist about credentials, licensure, and approach?',
        a: 'Yes, completely; asking upfront is a foundational patient right that builds transparency and safe informed consent from the first session.',
      },
      {
        q: 'Must a therapist endorse every harmful choice in order to show empathy?',
        a: 'No. Genuine empathy respects the person without humiliation, while still upholding safety, honesty, and non-harm.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-P-006', 'REF-P-008', 'REF-P-016', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 8. M06.B01.C02.S01.A01 — المصفوفة العملية للفصل بين التزكية والإرشاد والعلاج والطب [ELEVATED, OVL-05]
  // ---------------------------------------------------------------------------
  'M06.B01.C02.S01.A01': {
    articleId: 'M06.B01.C02.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-016', 'WRK-033', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (مدخل مرجعي، مرتفع الحساسية): يرسّخ المصفوفة العملية للتمييز والتكامل الآمن بين الدوائر الأربع (التزكية، الإرشاد، العلاج النفسي، الطب النفسي)، بالتناغم مع المداخل المقابلة في المجلد الثاني دون تكرارها.',
    editorialNoteEn:
      'Phase 26 authoring (reference entry, elevated sensitivity): anchors the practical four-domain matrix distinguishing spiritual refinement, counseling, psychotherapy, and psychiatric medicine—harmonized reciprocally with Volume II without duplicating its definitions.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والطبية والنفسية والأصولية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, psychiatric, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية متعددة التخصصات (شرعي، طبيب نفسي، معالج نفسي، مستشار أسري) لتدقيق حدود التداخل والإحالة في المصفوفة الرباعية',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (مصالح الأبدان والأنفس، الموافقات)',
    ],
    openVerificationItemsEn: [
      'Multidisciplinary human review (Sharia scholar, psychiatrist, psychotherapist, counselor) verifying scope and referral boundaries across all four domains',
      'Manual print-edition and page checks for partially verified references (al-Balkhi, al-Muwafaqat)',
    ],
    sections: [
      {
        key: 'why_domain_separation_matters',
        headingAr: 'لماذا يُعدّ الفصل بين الدوائر الأربع شرطًا للسلامة؟',
        headingEn: 'Why Separating the Four Domains Protects Safety',
        epistemicTag: 'T',
        bodyAr:
          'يتقاطع الاهتمام بالإنسان وسكينته عبر أربعة مسارات كبرى تتشابه أحيانًا في اللغة العامة لكنها تختلف جذريًا في الغرض والتأهيل والأدوات والمسؤولية القانونية. وقد لفت أبو زيد البلخي منذ قرون في مصالح الأبدان والأنفس إلى ضرورة تمييز المسار الطبي النفسي عن المواعظ العامة، كما تؤكّد مقاصد الشاطبي في الموافقات أن حفظ العقل والنفس يتطلب إسناد كل مهمة إلى أهل الاختصاص القادرين على أدائها بلا تعدٍّ ولا ضرر.\n\nفحين يمارس الواعظ دور الطبيب النفسي يقع ضرر جسيم بتأخير التشخيص أو إيقاف العلاج، وحين ينكر المتخصص البُعد القيمي والإيماني في حياة المريض يضيع مورد معنى وسكينة ثمين.',
        bodyEn:
          'Care for human well-being spans four broad domains that occasionally share everyday vocabulary yet differ sharply in purpose, training, tools, and legal accountability. Centuries ago, Abu Zayd al-Balkhi distinguished structured health care from general exhortation in Masalih al-Abdan wa al-Anfus, and al-Shatibi’s aims of Sharia stress entrusting vital tasks to competent specialists to prevent harm.\n\nWhen a preacher acts as a psychiatrist, severe harm ensues from delayed diagnosis or halted medication; when a clinician dismisses a patient’s moral and spiritual worldview, a vital source of resilience and meaning can be lost.',
        citationIds: ['REF-T-002', 'REF-T-009'],
      },
      {
        key: 'the_four_care_domains_matrix',
        headingAr: 'مصفوفة الفروق العملية بين الدوائر الأربع',
        headingEn: 'The Practical Four-Domain Matrix',
        epistemicTag: 'P',
        bodyAr:
          'توضح المصفوفة التالية نطاق كل دائرة وحدودها التي لا يجوز تجاوزها دون تأهيل مستقل وترخيص:',
        bodyEn:
          'The matrix below defines each domain’s core aim, methods, qualified role, and strict boundary:',
        bulletsAr: [
          'الدائرة الأولى — التزكية والإرشاد الإيماني: غايتها تقوية الصلة بالله وتهذيب الأخلاق والمعنى والصبر والذكر والرقية المشروعة؛ يقدّمها أهل العلم والتربية المؤهلون؛ وحدّها القاطع عدم تشخيص الاضطرابات السريرية أو وصف الأدوية أو إيقافها.',
          'الدائرة الثانية — الإرشاد الحياتي والأسري والتربوي والمهني: غايته دعم المهارات اليومية والتواصل وحل المشكلات الظرفية والتكيف مع التغيرات؛ يقدّمه مستشار مؤهل؛ وحدّه الإحالة عند ظهور أعراض اضطراب مزمن أو صدمة عميقة أو خطر إيذاء.',
          'الدائرة الثالثة — العلاج النفسي المنظّم: غايته معالجة الأنماط النفسية والانفعالية والمعرفية والسلوكية والاضطرابات المصنّفة عبر جلسات وبروتوكولات مبنية على الدليل؛ يقدّمه اختصاصي نفسي سريري أو معالج نفسي مرخّص؛ وحدّه عدم صرف الأدوية إلا إن كان طبيبًا مرخّصًا لذلك.',
          'الدائرة الرابعة — الطب النفسي والرعاية الطبية العضوية: غايته التشخيص التفريقي الطبي واستبعاد الأسباب العضوية وإدارة العلاج الدوائي والحالات الحادة والطوارئ؛ يقدّمه طبيب مرخّص؛ ويعمل كثيرًا بالتكامل مع المعالج النفسي لا بدلًا عنه.',
        ],
        bulletsEn: [
          'Domain 1 — Spiritual refinement and faith guidance: strengthens relationship with God, moral virtue, patience, meaning, and authentic ruqyah; offered by qualified scholars and mentors; strict limit—never diagnoses clinical disorders or alters medication.',
          'Domain 2 — Life, family, educational, and career counseling: builds communication, problem-solving, and adjustment skills for situational stressors; offered by trained counselors; strict limit—must refer onward when persistent disorder, severe trauma, or safety risk emerges.',
          'Domain 3 — Structured psychotherapy: treats classified psychological, emotional, cognitive, and trauma patterns using evidence-informed protocols; delivered by licensed psychologists or psychotherapists; strict limit—does not prescribe medication unless separately licensed as a physician.',
          'Domain 4 — Psychiatry and medical care: conducts differential diagnosis, rules out physical causes, manages prescribed medication, and directs acute emergency care; delivered by licensed physicians, often collaborating alongside psychotherapists.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'safe_overlap_and_collaboration',
        headingAr: 'كيف تتكامل الدوائر الأربع دون تداخل مخلّ؟',
        headingEn: 'How the Four Domains Cooperate Safely',
        epistemicTag: 'P',
        bodyAr:
          'الفصل المهني لا يعني بناء جدران عازلة بين الإيمان والعلم، بل يعني وضع لافتات واضحة تضمن التعاون المنضبط لصالح المريض. وتطرح أدبيات التكامل الأكاديمي المعاصر — مثل النموذج التكاملي الإسلامي الذي حرّره كيشافارزي وزملاؤه بوصفه اجتهادًا بحثيًا — أن المريض قد يستفيد في الوقت نفسه من خطة الطبيب الدوائية، وجلسات المعالج النفسي الأسبوعية، وإرشاد أسري عملي، وتوجيه إيماني هادئ يعيد إليه الطمأنينة والمعنى.\n\nولا يتحقق هذا التعاون بأمان إلا بشرطين: وضوح دور كل طرف أمام المريض، وعدم إصدار أي طرف توجيهًا يناقض اختصاص طرف آخر دون تنسيق وموافقة صريحة من المريض نفسه.',
        bodyEn:
          'Professional separation never erects hostile walls between faith and science; it sets clear signposts enabling disciplined collaboration. Contemporary academic work—such as the Traditional Islamically Integrated Psychotherapy volume edited by Keshavarzi and colleagues—shows how a patient may benefit concurrently from a physician’s medication plan, weekly psychotherapy, practical family counseling, and serene spiritual grounding.\n\nSafe collaboration hinges on two rules: every helper states their role clearly, and no one contradicts another specialist’s domain without transparent coordination and the patient’s explicit consent.',
        citationIds: ['REF-P-008'],
      },
      {
        key: 'quick_triage_and_pillars',
        headingAr: 'قاعدة الفرز الأولية والأركان الأخلاقية الثلاثة',
        headingEn: 'A Quick Routing Rule Under the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'كلما تعطلت الوظائف اليومية (النوم، العمل، الدراسة، الأمان، العلاقات) أسابيع متواصلة، أو ظهرت هلوسة أو ذهان أو أفكار إيذاء للنفس أو الغير، تصبح الأولوية للدائرة الرابعة أو الثالثة أولًا، ثم تساندها الدائرتان الأولى والثانية كرافد آمن. ويعبّر هذا الترتيب عن الفروسية في معرفة الحد، والزهد في التخلي عن حب الوصاية والادعاء، والرحمة في تقديم المريض وحياته على أي حساسيات مهنية أو ثقافية.',
        bodyEn:
          'Whenever core daily functioning (sleep, work, study, safety, or relationships) breaks down across weeks—or hallucinations, acute agitation, or self-harm risk appear—Domains 4 and 3 take immediate priority, while Domains 1 and 2 serve afterward as safe supporting pillars. This ordering reflects chivalry in honoring limits, zuhd in letting go of ego and turf wars, and mercy in putting patient survival and dignity first.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«إن كان الشخص متدينًا وله شيخ يتابعه فلا يحتاج إلى مستشار أو معالج»: خلط بين دائرة التزكية ودائرة العلاج، يشبه الاكتفاء بالنصيحة العامة عند كسر العظم.',
      '«التكامل يعني أن يقرأ الطبيب الرقية ويشخّص الداعية الاضطراب ثنائي القطب»: تفسير مقلوب؛ التكامل الحقيقي يقوم على التخصص والاحترام المتبادل لا تبادل الأدوار بلا تأهيل.',
    ],
    misconceptionsEn: [
      '"If someone is devout and has a mentor, they need no counselor or clinician": a domain confusion akin to seeking moral advice instead of setting a fractured bone.',
      '"Integration means doctors perform ruqyah while preachers diagnose bipolar disorder": the exact opposite; genuine integration rests on distinct training and mutual referral, not role-swapping.',
    ],
    faqsAr: [
      {
        q: 'كيف أعرف من أين أبدأ حين أشعر بضيق شديد متواصل؟',
        a: 'إن كان الضيق يؤثر بوضوح في نومك أو عملك أو سلامتك أو يستمر أسابيع طويلة، فابدأ بتقييم طبي أو نفسي مرخّص؛ وتستطيع دائمًا إبقاء الذكر والدعاء والدعم الأسري حاضرًا إلى جانبه.',
      },
      {
        q: 'هل يُشترط أن تكون هناك موافقة من المريض ليتواصل الطبيب مع المرشد أو المعالج؟',
        a: 'نعم؛ احترام السرية يوجب الحصول على موافقة مستنيرة صريحة من المريض قبل تبادل أي معلومات بين المختصين، إلا في حالات الطوارئ والخطر الداهم وفق القانون.',
      },
    ],
    faqsEn: [
      {
        q: 'Where should I start when feeling heavy, persistent distress?',
        a: 'If distress lasts for weeks or impairs sleep, work, or safety, begin with a licensed medical or psychological evaluation while keeping prayer, remembrance, and family support alongside it.',
      },
      {
        q: 'Is patient permission required before a doctor speaks with a therapist or mentor?',
        a: 'Yes. Confidentiality requires explicit informed consent before sharing details across providers, except in legally defined imminent-danger emergencies.',
      },
    ],
    refIds: ['REF-T-002', 'REF-T-009', 'REF-P-001', 'REF-P-002', 'REF-P-008', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 9. M06.B01.C02.S01.A02 — حقوق المريض النفسي في الكرامة والسرية والموافقة المستنيرة [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B01.C02.S01.A02': {
    articleId: 'M06.B01.C02.S01.A02',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-016', 'WRK-033', 'WRK-036', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والعشرين (مدخل مرجعي، عالي الحساسية): يؤصل حقوق المريض النفسي في الكرامة الإنسانية والسرية والخصوصية والموافقة المستنيرة ورفض الممارسات المؤذية والاستشارة الثانية، مع التنويه الصريح إلى تفاوت الأطر القانونية التفصيلية حسب كل بلد.',
    editorialNoteEn:
      'Phase 26 authoring (reference entry, high sensitivity): outlines core psychiatric patient rights—dignity, confidentiality, privacy, informed consent, protection from abusive practices, and second opinions—noting transparently that specific legal procedures vary by jurisdiction.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والقانونية والطبية النفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, legal, psychiatric, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة قانونية وحقوقية وشرعية وطبية نفسية بشرية مستقلة لتدقيق استثناءات السرية وضوابط الموافقة المستنيرة لمن لا يملك الأهلية المؤقتة',
      'مطابقة طبعات وصفحات المراجع المصنَّفة قيد التحقق الجزئي (صحيح البخاري، الموافقات)',
    ],
    openVerificationItemsEn: [
      'Independent human legal, human-rights, Sharia, and psychiatric review covering confidentiality exceptions and supported decision-making for temporary incapacity',
      'Manual print-edition and page checks for partially verified references (Sahih al-Bukhari, al-Muwafaqat)',
    ],
    sections: [
      {
        key: 'dignity_and_privacy_in_scripture',
        headingAr: 'أصل الكرامة وصيانة الخصوصية والستر في المرجعية الإسلامية',
        headingEn: 'Dignity and Confidentiality in Islamic Sources',
        epistemicTag: 'Q',
        bodyAr:
          'لا تسقط كرامة الإنسان بسبب مرض نفسي أو ضعف عصبي أو أزمة وجدانية؛ فقوله تعالى في سورة الإسراء (الآية ٧٠) يقرّر التكريم الأصيل لكل إنسان، ونهيه في سورة الحجرات (الآية ١٢) عن التجسس والغيبة يضع أساسًا متينًا لحماية الأسرار الخاصة. ويعزّز ذلك الهدي النبوي في صحيح البخاري (الرقم ٢٤٤٢) بشأن الستر ومنع التشهير وأمانة حفظ ما يؤتمن عليه الإنسان.\n\nويمثّل حفظ ملف المريض وأعراضه وقصصه الخاصة، كما يقرّر فقه المقاصد عند الشاطبي، جزءًا لا يتجزأ من حفظ العرض والنفس والعقل والمصلحة العامة؛ لأن فقدان الثقة في السرية يدفع المرضى إلى الكتمان والتأخر عن العلاج.',
        bodyEn:
          'Human dignity never diminishes during mental illness, neurological decline, or emotional crisis. Surah al-Isra (17:70) establishes inherent dignity for every human being, and Surah al-Hujurat (49:12) forbids spying and backbiting—grounding rigorous privacy protection. Prophetic guidance in Sahih al-Bukhari (2442) reinforces shielding others’ faults and honoring trusts.\n\nThrough al-Shatibi’s framework of Sharia aims, safeguarding clinical records, symptoms, and personal disclosures protects honor, life, and public trust: once confidentiality collapses, people hide their suffering and delay essential care.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'core_rights_informed_consent_and_confidentiality',
        headingAr: 'الحقوق الأساسية: السرية، الموافقة المستنيرة، الاستشارة الثانية',
        headingEn: 'Core Rights: Confidentiality, Informed Consent, and Second Opinions',
        epistemicTag: 'P',
        bodyAr:
          'تشير المبادئ الأخلاقية الحديثة للبحث والرعاية السريرية — كما يبيّن غرافيتر وفورزانو وأدبيات الطب النفسي المعاصر — إلى حزمة حقوق أساسية لكل مراجع، مع مراعاة اختلاف التفاصيل الإجرائية في قوانين كل دولة:',
        bodyEn:
          'Modern clinical and research ethics—outlined methodologically by Gravetter and Forzano and embedded in psychiatric care standards—uphold a core charter of patient rights, noting that statutory procedures vary by country:',
        bulletsAr: [
          'الحق في المعاملة بكرامة وعدم الإهانة: رفض أي سخرية أو تشخيص جارح أو إكراه بدني أو استغلال مالي أو عاطفي أو استخدام التشخيص سلاحًا في خصومة أسرية أو قانونية.',
          'الحق في السرية والخصوصية الرقمية والورقية: عدم مشاركة معلومات الجلسة أو الملف مع الأسرة أو جهة العمل أو وسائل التواصل دون موافقة المريض الصريحة، مع اقتصار الاستثناءات القانونية الصارمة على حالات الخطر الحاد الداهم على الحياة أو واجبات حماية الطفل وفق قانون كل بلد.',
          'الحق في الموافقة المستنيرة الحقيقية: أن يفهم المريض بلغة بسيطة تشخيصه المحتمل، وخيارات العلاج المتاحة بما فيها البدائل غير الدوائية، والمنافع المتوقعة، والمخاطر والآثار المحتملة، والتكلفة والمدة التقريبية قبل القبول أو الرفض.',
          'الحق في الاستشارة الثانية ورفض الممارسات الضارة: حرية طرح الأسئلة وطلب رأي طبي أو نفسي مستقل آخر دون لوم أو انتقام، وتغيير المعالج أو الإبلاغ عن التجاوزات لدى الجهات الرقابية المختصة.',
        ],
        bulletsEn: [
          'Right to dignified, non-humiliating care: freedom from mockery, weaponized labels, physical coercion, or emotional and financial exploitation inside clinic or family disputes.',
          'Right to confidentiality and record privacy: no disclosure of session details or medical files to relatives, employers, or social media without explicit consent—except narrowly defined legal duties involving imminent danger to life or child-protection mandates.',
          'Right to genuine informed consent: plain-language explanation of the working assessment, available treatment options (including non-drug alternatives), expected benefits, possible risks, costs, and rough timeline before agreeing or declining.',
          'Right to a second opinion and refusal of harmful practices: full freedom to ask questions, seek an independent clinical review without retaliation, switch providers, or lodge formal complaints with licensing boards.',
        ],
        citationIds: ['REF-P-006', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'capacity_and_cultural_respect',
        headingAr: 'احترام معتقدات المريض وحقوقه عند ضعف الأهلية المؤقت',
        headingEn: 'Respecting Beliefs and Safeguarding Temporary Incapacity',
        epistemicTag: 'P',
        bodyAr:
          'في المقاربات الأكاديمية المراعية للثقافة والدين — مثل الإطار التكاملي الإسلامي الذي حرّره كيشافارزي وزملاؤه — يُعدّ احترام القيم الروحية والثقافية للمريض جزءًا من كرامته وحقه في رعاية عادلة لا تُجبره على التخلي عن هويته.\n\nأما في الحالات النادرة التي يفقد فيها المريض مؤقتًا القدرة على اتخاذ قرار آمن بسبب هذيان حاد أو ذهان شديد أو خطر داهم، فتظل الكرامة هي الأصل: يُتخذ أقل تدخل مقيّد لازم لحماية الحياة وفق الإجراءات الطبية والقانونية المعتمدة في البلد، وتُحفظ مشاركة المريض وأسرته المسؤولة وتُراجع الأهلية فور تحسّن الحالة.',
        bodyEn:
          'Culturally responsive scholarship—including the Traditional Islamically Integrated Psychotherapy volume edited by Keshavarzi and colleagues—treats respect for a patient’s faith and cultural identity as integral to dignified care, never pressuring clients to strip away core values.\n\nIn rare episodes where acute delirium, severe psychosis, or imminent danger temporarily impairs decision-making capacity, dignity remains supreme: only the least restrictive lawful safeguard needed to protect life is used under medical and statutory oversight, with patient and family involvement restored promptly as stability returns.',
        citationIds: ['REF-P-008'],
      },
      {
        key: 'stewardship_of_records_and_pillars',
        headingAr: 'مسؤولية المجتمع والمنصات الرقمية والأركان الثلاثة',
        headingEn: 'Community & Digital Responsibility Under the Three Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تمتد مسؤولية حفظ السرية إلى خارج جدران العيادة لتشمل الأسرة والأصدقاء والمنصات الرقمية؛ فلا يجوز نشر تفاصيل مرض إنسان أو صوره أو رسائله الخاصة «طلبًا للدعاء» أو «للتحذير» دون إذنه الواعي. ويعبّر ذلك عن الفروسية في صون الغائب والضعيف، والزهد في الإمساك عن استعراض قصص المعاناة لكسب التعاطف أو التفاعل، والرحمة في جعل بيئة العلاج ملجأً آمنًا يطمئن إليه الخائف.',
        bodyEn:
          'Confidentiality extends beyond clinic walls into families, friendships, and social media: publishing a person’s diagnosis, photos, or private messages—even "to ask for prayers"—without clear permission violates trust. Upholding privacy embodies chivalry toward the vulnerable, zuhd in refusing to turn human suffering into engagement bait, and mercy in keeping care spaces genuinely safe.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«للأسرة الحق المطلق في قراءة كل ما يقوله المريض البالغ داخل جلسة العلاج»: تصور غير صحيح؛ فللراشد حق السرية الكاملة إلا عند وجود موافقة صريحة أو خطر قانوني داهم محدد.',
      '«التشخيص النفسي يُسقط الأهلية القانونية فورًا»: خطأ جسيم يكرّس الوصم؛ فغالبية المرضى النفسيين يحتفظون بكامل أهليتهم في القرارات الحياتية والمهنية والمالية.',
    ],
    misconceptionsEn: [
      '"Family members automatically own access to everything an adult says in therapy": incorrect; competent adults hold full confidentiality barring explicit consent or narrow legal danger exceptions.',
      '"A psychiatric diagnosis instantly strips legal capacity": a harmful stereotype; the vast majority of people living with mental health conditions retain full agency across daily, work, and financial decisions.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز للمريض النفسي طلب ملفه أو تغيير طبيبه دون إخلال بالذوق؟',
        a: 'نعم؛ طلب نسخة من الملخص الطبي وفق النظام المحلي أو الانتقال إلى مختص آخر حق مشروع ومعتاد ولا يستدعي حرجًا أو لومًا.',
      },
      {
        q: 'ما الحدود المقبولة لاستثناء السرية عند خطر إيذاء النفس أو الغير؟',
        a: 'عند وجود خطر جاد ووشيك على حياة المريض أو شخص آخر، يجوز ويُطلب قانونيًا إبلاغ الجهات المختصة أو من يلزم لحماية الحياة بالقدر الأدنى الضروري فقط.',
      },
    ],
    faqsEn: [
      {
        q: 'Can a patient request their medical summary or switch doctors without causing offense?',
        a: 'Yes. Requesting official records under local rules or transferring care to another specialist is a standard, protected right requiring no apology.',
      },
      {
        q: 'When may confidentiality ethically be broken for imminent harm?',
        a: 'Only when a serious, immediate threat exists to the life or safety of the patient or someone else, sharing strictly the minimum details needed with appropriate protective services.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-008', 'REF-I-001'],
  },
};
