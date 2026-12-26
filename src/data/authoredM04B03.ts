import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 15 — Volume IV, Book 3 (M04.B03): المراهقة والشباب
 * (Adolescence & Youth)
 *
 * All 10 immutable topics inside M04.B03.C01.S01 (A01–A10).
 * Focused extension of M04.B01 (Lifespan) and M04.B02 (Child Psychology) without duplication.
 *
 * Strict standards:
 *   - Pure Arabic prose (RTL, Arabic-Indic numerals, zero Latin tokens, zero raw IDs/tags).
 *   - Independent idiomatic English prose (LTR, zero Arabic leaks).
 *   - Dignified, non-accusing portrayal of adolescents and youth.
 *   - Zero fabricated verses, hadith numbers, studies, or print pages.
 *   - Internal editorial publication only; human specialist review remains NOT STARTED.
 */
export const AUTHORED_M04_B03: Record<string, FullArticleContent> = {
  'M04.B03.C01.S01.A01': {
    articleId: 'M04.B03.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-035', 'WRK-028', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (دراسة تحليلية): يركّز على التغيّرات النفسية المعيشة في المراهقة (المزاج، صورة الجسد، الحساسية للنقد، النوم) مع الفصل عن مدخل النمو الدماغي العام في الكتاب الأول.',
    editorialNoteEn:
      'Phase 15 authoring (analytical study): focuses on lived psychological transitions in adolescence—mood swings, body image, social sensitivity, and sleep—without repeating Book 1’s lifespan brain overview.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وسريرية وتربوية بشرية مستقلة حول الفارق بين تقلبات المزاج النمائية واضطرابات المزاج في المراهقة',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, clinical, and educational reviews distinguishing normal adolescent mood shifts from mood disorders',
    ],
    sections: [
      {
        key: 'weather_inside',
        headingAr: 'تقلّب المزاج بين الغضب السريع والهدوء العميق',
        headingEn: 'Mood Shifts Between Sudden Intensity and Quiet Reflection',
        epistemicTag: 'P',
        bodyAr:
          'يتفاجأ الشاب أحيانًا من نفسه قبل أن يتفاجأ به أهله: يستيقظ مملوءًا بالحماس، ثم ينطفئ مزاجه فجأة بسبب تعليق عابر، أو يشعر برغبة غامضة في العزلة رغم محبته لأسرته. ولا يعني هذا التذبذب أن المراهق «متناقض» أو «مريض نفسيًا»؛ بل يعكس تفاعلًا حيًا بين التحوّلات الهرمونية والبدنية، وتبدّل إيقاع النوم البيولوجي (إذ يميل كثير من المراهقين طبيعيًا إلى السهر وصعوبة الاستيقاظ الباكر)، وبين زيادة الحساسية العاطفية للقبول والرفض في أعين الآخرين.\n\nكما أن الحرمان المزمن من النوم تحت ضغط الدراسة أو السهر أمام الشاشات يضاعف سرعة الاستثارة والحساسية، فيُفسَّر التعب الجسدي خطأً على أنه سوء خلق أو تمرّد.',
        bodyEn:
          'Teenagers sometimes surprise themselves even before puzzling their parents: waking up energized, then suddenly deflating after a passing remark, or craving quiet solitude despite genuinely loving home. Those swings rarely signal flaw or illness; they emerge where hormonal and physical shifts meet changing biological sleep rhythms—many adolescents naturally drift toward later nights—and heightened sensitivity to social acceptance and embarrassment.\n\nChronic sleep debt from heavy homework or late-night screens further magnifies irritability, turning plain physical exhaustion into what adults hastily misread as attitude or defiance.',
        citationIds: ['REF-P-005', 'REF-P-016'],
      },
      {
        key: 'body_and_critique',
        headingAr: 'الحساسية تجاه صورة الجسد والنقد أمام الناس',
        headingEn: 'Heightened Sensitivity to Body Image and Public Critique',
        epistemicTag: 'P',
        bodyAr:
          'في هذه السن يراقب كثير من الشباب ملامحهم وأصواتهم وطولهم وأزياءهم كما لو كانوا يقفون على مسرح يحدّق فيه الجميع، وتؤكد أبحاث علم النفس النمائي أن ملاحظة ساخرة عابرة عن الشكل أو الوزن أو البشرة قد تترك أثرًا أطول بكثير مما يتخيله قائلها. ويزداد هذا الشعور وطأةً حين تضيف المنصات الرقمية صورًا معدّلة توهم الناشئ بأن هناك «شكلًا قياسيًا» واحدًا للقبول.\n\nلذلك فإن حفظ كرامة المراهق بتجنّب التعليق الساخر على هيئته ومقارنته بإخوته، وتذكيره بهدوء بأن الجسد يمرّ بمرحلة تشكّل طبيعية غير نهائية، يخفّف قدرًا هائلًا من القلق الصامت.',
        bodyEn:
          'Many youths feel as though every flaw in voice, height, skin, or style sits under a bright spotlight. A casual joke about appearance can echo far longer than the speaker intended—and edited online imagery intensifies that unease by selling a narrow counterfeit standard of acceptability.\n\nProtecting dignity through zero mockery of a teenager’s changing body, avoiding sibling comparisons, and reminding them gently that growth unfolds unevenly relieves tremendous quiet distress.',
        citationIds: ['REF-P-005', 'REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'normal_vs_clinical',
        headingAr: 'الحد الفاصل بين التقلّب العابر والمعاناة التي تستحق علاجًا',
        headingEn: 'Separating Passing Turbulence From Suffering That Needs Care',
        epistemicTag: 'E',
        bodyAr:
          'من الخطأ تخويف الأسر من كل يوم حزين أو صمت مؤقت، لكن الأخطر منه إغفال الألم الممتد بحجة «سن المراهقة هكذا». وعليه تفرق الأدلة السريرية المعتمدة بين التقلّب الطبيعي (الذي يتبدّل مع الحدث ويسمح باستمرار الدراسة والضحك والعلاقات) وبين المعاناة المستمرة أسابيعَ دون انفراج، كالانطفاء التام، والأرق المنهك، وفقدان الاهتمام بكل ما كان يبعث الفرح، أو نوبات الهلع، أو أي حديث عن إيذاء النفس أو انعدام الجدوى. في هذه الحالات لا يُعد طلب طبيب أو معالج نفسي مرخّص ضعفًا في الإيمان ولا وصمة، بل رعايةً شجاعة لحياة شاب.',
        bodyEn:
          'Families should neither panic over one quiet afternoon nor shrug off enduring pain as "just teen drama." Clinical standards distinguish passing mood shifts—which ease with context while school, laughter, and friendships continue—from persistent weeks of heaviness, exhaustion, lost joy, panic, sharp decline, or any hint of self-harm or hopelessness. Reaching out to a licensed clinician is never spiritual weakness; it is courageous protection of a young life.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-002'],
      },
    ],
    misconceptionsAr: [
      'وصف تقلّب المزاج الطبيعي لدى الشاب بأنه «نفاق» أو «عدم استقرار مريب».',
      'التعامل مع تعليقات الشكل والوزن على أنها «مزاح عائلي غير مؤذٍ».',
      'الانتظار الطويل أمام علامات الاكتئاب والانسحاب الحاد أملاً في أن تزول وحدها مع الجامعة.',
    ],
    misconceptionsEn: [
      'Judging natural mood variability as dishonesty or bad character.',
      'Treating jokes about weight, height, or skin as harmless family teasing.',
      'Waiting indefinitely for severe withdrawal or depression to vanish on its own at graduation.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد السهر الطويل للمراهقين تمردًا متعمدًا دائمًا؟',
        a: 'لا؛ يتأخر إفراز هرمون النوم طبيعيًا في هذه المرحلة، فتساعد الحدود الهادئة حول الشاشات وإضاءة الغرفة وتنظيم الصباح أكثر من الصراع اليومي الغاضب.',
      },
    ],
    faqsEn: [
      {
        q: 'Is every teenager who struggles to wake up early simply being lazy?',
        a: 'Often not. Biological sleep timing shifts later during adolescence; calm evening screen limits and predictable wind-down routines outperform morning shouting.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-016', 'REF-E-002', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A02': {
    articleId: 'M04.B03.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-029', 'WRK-031', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (بحث موسوعي): يعالج تشكّل الهوية والاستقلال المتدرّج في المراهقة والشباب، مع الفصل عن المعالجة العامة للهوية في المجلد الثالث.',
    editorialNoteEn:
      'Phase 15 authoring (encyclopedic research): unpacks adolescent identity exploration and graduated autonomy without repeating the general adult identity entry in Volume 3.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية واجتماعية وتربوية وشرعية بشرية مستقلة حول نماذج الاستقلال والتوازن بين الفردية والانتماء الأسري',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, sociological, educational, and Sharia reviews on balancing youth autonomy with family belonging',
    ],
    sections: [
      {
        key: 'two_false_poles',
        headingAr: 'الطاعة التي تلغي الشخصية مقابل التمرّد الذي يقطع الجذور',
        headingEn: 'Obedience That Erases Voice Versus Rebellion That Cuts Roots',
        epistemicTag: 'I',
        bodyAr:
          'يتردّد خطاب كثير من الأسر والمجتمعات بين خطأَين متقابلَين: أسرةٌ ترى أن «الشاب الصالح» نسخةٌ مطابقة لاختيارات والديه في التخصص واللباس والرأي والهواية، فإذا خالفهم في تفصيلة صغيرة اتُّهم بالعقوق. وفي المقابل تيارٌ حديث يصوّر النضج بأنه التمرّد الكامل على كل ماضي الأسرة والدين والتقاليد كي يجد الإنسان «نفسه الحقيقية».\n\nوالحقيقة أعمق وأهدأ من القطبين: فالاستقلال السويّ لا يعني القطيعة مع الجذور، بل يعني انتقال الشاب من «التقليد المفروض» إلى «الانتماء الواعي المختار». ومثلما يتدرّب الطائر على الطيران بتوسيع مساحة السماء مع بقاء العش دافئًا، ينضج الشاب حين يختبر آراءه واهتماماته في مساحة آمنة محترمة.',
        bodyEn:
          'Debates over youth often swing between two flawed extremes. One home defines a "good young person" as a silent copy of their parents’ tastes, career, and opinions—branding any difference as disrespect. An opposing modern script insists finding your "real self" demands tearing down family, faith, and heritage altogether.\n\nMature autonomy rejects both caricatures. Healthy growth shifts from imposed imitation toward conscious, chosen belonging. Like learning to ride a bicycle with steady space rather than locked brakes or a cliff edge, youths discover who they are inside respectful room to think and test ideas.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'healthy_exploration',
        headingAr: 'استكشاف الهوية: لماذا يغيّر الشاب اهتماماته وأسلوبه؟',
        headingEn: 'Exploring Identity: Why Interests and Perspectives Shift',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس الإنساني والاجتماعي عند كارل روجرز وأبراهام ماسلو وألبرت باندورا أن الشاب يبني إحساسه المتماسك بذاته عبر التجربة لا عبر المحاضرات وحدها: يجرب ناديًا رياضيًا ثم عملًا تطوعيًا، يناقش فكرة دينية أو فلسفية بهدوء، يغيّر طريقه في القراءة والتعبير. وهذه المساحة الاستكشافية ليست ضياعًا ما دامت محفوظةً من الإيذاء ومن الخطر الحقيقي؛ بل هي مختبرٌ يحوّل القيم من كلمات موروثة على الورق إلى قناعات حية يصونها الشاب حين يصير وحده.',
        bodyEn:
          'Drawing on Carl Rogers, Abraham Maslow, and Albert Bandura, youth identity consolidates through lived trial rather than lectures alone: joining a team, volunteering, reading new fields, and asking sincere questions about belief, purpose, and work. Safe exploration is not drift—it is the quiet workshop where inherited slogans ripen into convictions a young person owns even when unobserved.',
        citationIds: ['REF-P-015', 'REF-P-016', 'REF-P-017'],
      },
      {
        key: 'graduated_autonomy',
        headingAr: 'خريطة الاستقلال المتدرّج: كيف تُوسَّع المساحة بسلام؟',
        headingEn: 'Graduated Autonomy: Expanding Space Step by Step',
        epistemicTag: 'T',
        bodyAr:
          'يتجلّى حسن التوجيه في فتح أبواب الاختيار تدريجيًا مع وضوح القيم الكلية، وهو ما ينسجم مع واقعية ابن خلدون في ذمّ الوصاية القهرية التي تقتل النبوغ وتورث التردّد:',
        bodyEn: 'Sound guidance widens freedom gradually alongside clear core boundaries—echoing Ibn Khaldun’s critique of suffocating control:',
        bulletsAr: [
          'تمييز «الثوابت الأخلاقية والسلامة» (لا تُتجاوز كالأمانة وعدم الأذى) عن «التفضيلات الشخصية» (اللباس المحتشم المقبول، الهواية، ترتيب الغرفة).',
          'إتاحة حق الخطأ الصغير القابل للتصحيح (كاختيار نشاط أو إدارة مصروف أسبوعي) بدل التدخل المسبق لإنقاذ الشاب من كل ارتباك.',
          'حماية خصوصية الشاب المعقولة (كدفتره الخاص ومحادثاته دون تجسّس ما لم توجد إشارة خطر حقيقية).',
          'الاحتفاظ بدور المستشار الهادئ حين يطلب الشاب الرأي، فلا يتحول كل اختلاف فكري إلى محاكمة.',
        ],
        bulletsEn: [
          'Separating non-negotiables (safety, honesty, non-harm) from personal preferences (hobbies, reasonable style, study setup).',
          'Allowing small recoverable missteps—like budgeting weekly spending or testing a club—instead of rushing in to preempt every stumble.',
          'Respecting reasonable privacy (journals, ordinary chats) unless genuine safety concerns demand protective action.',
          'Acting as a calm sounding board when asked rather than turning every disagreement into a courtroom trial.',
        ],
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'مساواة استقلال الشاب برفض والديه أو الاستخفاف بقيمه الدينية.',
      'فرض الرقابة الشاملة والتجسّس اليومي على هاتف الشاب ومحيطه بدعوى «الحفاظ عليه» مما يولّد السرية والكذب.',
      'الظن بأن الخلاف الفكري أو طرح الشاب أسئلة جريئة عن الحياة والدين دليلُ ضعف أخلاق أو انحراف.',
    ],
    misconceptionsEn: [
      'Equating growing autonomy with rejecting family or abandoning faith.',
      'Relying on total surveillance of ordinary private spaces, which usually breeds secrecy rather than wisdom.',
      'Treating bold questions about faith, justice, or purpose as signs of moral corruption.',
    ],
    faqsAr: [
      {
        q: 'كيف يتصرف الأهل إذا طرح الشاب تساؤلات عميقة أو غير مألوفة عن الدين؟',
        a: 'بالهدوء والاحترام والصدق العلمي: فالسؤال الصادق بابُ فهمٍ وتثبيت لا تهمة، ويُستحسن الإنصات والاعتراف بما لا يُعرف والرجوع معًا إلى مصادر ومختصين موثوقين دون تخويف أو إقصاء.',
      },
    ],
    faqsEn: [
      {
        q: 'How should families respond when a teenager asks tough questions about faith or meaning?',
        a: 'With calm respect and intellectual honesty. Sincere questions deepen conviction when welcomed; listen fully, admit what needs checking, and explore trustworthy scholarship together rather than shutting the door.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-015', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A03': {
    articleId: 'M04.B03.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-001', 'WRK-032', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (دراسة تحليلية): يدرس التحوّل الصحي في العلاقة بين الوالدين والمراهق من الأوامر المباشرة إلى الحوار والشراكة مع صون البرّ والحدود وحماية الكرامة.',
    editorialNoteEn:
      'Phase 15 authoring (analytical study): examines how parent-youth relationships evolve from directive commands to respectful dialogue while preserving honor, healthy boundaries, and safety.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية ونفسية وأسرية بشرية مستقلة حول حدود الطاعة والبرّ والتعامل مع الخلافات بين الأجيال',
    ],
    openVerificationItemsEn: [
      'Independent human Sharia, psychological, and family reviews on honoring parents alongside healthy generational boundaries',
    ],
    sections: [
      {
        key: 'shift_in_language',
        headingAr: 'حين لم تعد لغة الطفولة تكفي لإقناع قلبٍ يكبر',
        headingEn: 'When Childhood Commands Stop Reaching a Growing Mind',
        epistemicTag: 'I',
        bodyAr:
          'يتألم كثير من الآباء لأن الطفل المطيع قبل ثلاث سنوات صار يطرح أسئلة «لماذا؟» أو يعترض على قرار أو يغلق باب غرفته بصمت. وليس ذلك دائمًا فشلًا في التربية؛ بل هو انتقال طبيعي يحتاج معه أسلوب القيادة داخل البيت إلى تحديث: فالعلاقة التي كانت تقوم على الأمر الفوري والحماية الكاملة، تحتاج في المراهقة والشباب إلى التحول نحو الحوار وتوضيح الأسباب والمشاركة في وضع الاتفاقات.\n\nإن الأب الذي يكتشف أن ولده كبر فيُبدّل نبرته من الآمر المقتضب إلى المرافق المحترم، يكسب قلب ابنه لسنواتٍ طويلة تبقى فيها المودة أقوى من أي سلطة.',
        bodyEn:
          'Many devoted parents feel stung when a child who used to comply effortlessly begins debating rules or retreating quietly to their room. Often nothing is "broken"—the household simply needs to update its operating language. A bond built on direct commands and full protection during early childhood now needs reasoned dialogue, transparency, and shared agreements.\n\nParents who adjust their tone from abrupt command to respectful partnership win a lasting trust that outlives every external rule.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'birr_and_boundaries',
        headingAr: 'معنى البرّ والاحترام دون تبرير الإيذاء أو إلغاء الذات',
        headingEn: 'Honoring Parents Without Excusing Harm or Erasing Personhood',
        epistemicTag: 'Q',
        bodyAr:
          'يُرسّخ القرآن الكريم في سورة الإسراء (الآيتين ٢٣–٢٤) وسورة لقمان (الآية ١٥) أدبًا راقيًا لا ينفصل فيه البرّ عن الصدق والكرامة: حتى عند الاختلاف الجذري في الرأي أو المعتقد، يبقى الحوار مصاحبًا بالمعروف ولين القول وحفظ الاحترام. ومن جهة مقابلة، يوجب هذا المعيار نفسه على الوالدين ألّا يحوّلا البرّ إلى أداة ابتزاز عاطفي أو إذلال أو ضرب، ولا يجوز لخطاب أسري أو ديني أن يجبر شابًا على الصمت تجاه عنفٍ أو إيذاء خطير يهدد سلامته.',
        bodyEn:
          'Quranic ethics in Surah al-Isra (17:23–24) and Surah Luqman (31:15) keep honor and moral clarity inseparable: even across sharp differences in opinion or belief, speech stays dignified and kind. That same standard binds parents never to weaponize filial duty as emotional blackmail, humiliation, or cruelty—and no youth should ever be silenced when facing ongoing violence or serious abuse.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-E-002'],
      },
      {
        key: 'navigating_gaps',
        headingAr: 'التعامل مع فجوة الأجيال والصلح بعد الشجار',
        headingEn: 'Bridging Generational Gaps and Repairing After Conflict',
        epistemicTag: 'P',
        bodyAr:
          'ينشأ الوالدان في عالمٍ مختلف السرعة والتحديات عن العالم الذي يكبر فيه أبناؤهما. لذلك يخفّف الاعتراف المتبادل بالفرق كثيرًا من الصدام: يفهم الوالد أن مخاوفه على ابنه طبيعية لكن التعبير عنها بالسخرية أو السيطرة يُبعده، ويدرك الشاب أن والديه غالبًا يحملان حرصًا صادقًا بلغةٍ قد لا تتوافق تمامًا مع جيله. وحين يتفق الطرفان على قاعدة بسيطة — «نؤجّل النقاش عند ارتفاع الصوت ونعود إليه هادئَين» — يظل جسر العلاقة سليمًا حتى وسط الخلافات الحادة.',
        bodyEn:
          'Parents and youths come of age in starkly different social and digital climates. Mutual perspective lowers the heat: adults notice when genuine worry comes out as harsh control, and youths recognize that imperfect phrasing often hides real care. One simple household agreement—"pause when voices rise and return once calm"—keeps the bridge intact through tough debates.',
        citationIds: ['REF-P-016', 'REF-T-014'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد الوالدين بأن الاعتراف بأن ابنهما على صواب في خلاف يسقط مكانتهما.',
      'ظن الشاب بأن الاستقلال يقتضي التحدّث بحدّة أو تجاهل مشاعر والديه تمامًا.',
      'إدارة جميع خلافات المراهق أمام الضيوف أو عبر الصراخ وإغلاق الأبواب.',
    ],
    misconceptionsEn: [
      'Fearing that admitting a teenager was right in a debate undermines parental respect.',
      'Assuming independence requires sharp tones or brushing off parents’ feelings entirely.',
      'Handling heated disagreements in front of guests or through slamming doors.',
    ],
    faqsAr: [
      {
        q: 'كيف يتصرف شابٌ يجد صعوبة بالغة في الحوار مع والدٍ حادّ الطباع؟',
        a: 'بالهدوء واختيار وقت مناسب بعيدًا عن الضغط، وبالتعبير عن المشاعر دون اتهام («أشعر بالضيق حين...»)، وطلب وساطة قريب حكيم أو مختص أسري عند تعثّر التفاهم، ومع إعطاء السلامة الأولوية القصوى إذا وجد تهديد أو عنف.',
      },
    ],
    faqsEn: [
      {
        q: 'How can a youth communicate with a hot-tempered parent?',
        a: 'Choose calm moments away from pressure, name feelings without sweeping blame ("I feel shut down when..."), invite a wise trusted relative or family counselor if needed, and prioritize safety whenever threats or violence occur.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-014', 'REF-P-016', 'REF-E-002', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A04': {
    articleId: 'M04.B03.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-008', 'WRK-031', 'WRK-028'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (دراسة تحليلية): يعالج الصداقة في المراهقة والشباب كحاجة نمائية عميقة ويجمع تحليل ابن حزم والأبحاث الاجتماعية الحديثة دون وعظ سطحي.',
    editorialNoteEn:
      'Phase 15 authoring (analytical study): examines youth friendships as a deep developmental need, weaving Ibn Hazm’s relational realism with social psychology.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية واجتماعية وتراثية بشرية مستقلة حول أثر الرفاق ومعايير الصداقة الصحية في سن الشباب',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, social, and heritage reviews on peer influence and healthy friendship boundaries in youth',
    ],
    sections: [
      {
        key: 'why_peers_matter',
        headingAr: 'لماذا تغدو الصحبة في الشباب أشبه بمرآةٍ وهواء؟',
        headingEn: 'Why Friends Feel Like Both Mirror and Oxygen in Youth',
        epistemicTag: 'P',
        bodyAr:
          'يتعجّب بعض الآباء من شدّة تأثر الشاب بكلام صديقه أكثر من كلام أسرته أحيانًا. وتُفسّر الدراسات الاجتماعية والتعلّم الاجتماعي عند ألبرت باندورا هذا التحوّل ببساطة: فمع اتساع دائرة الحياة خارج البيت يبحث الشاب عمّن يشاركه أسئلته المعاصرة ويشعره بالانتماء والمساواة، لا فقط بمن يوجّهه من موقع السلطة. لذلك تكون الصداقة الحقيقية مدرسةً يومية يتعلّم فيها الإنسان الوفاء وحفظ السرّ والإنصات والاعتذار وحدود المزاح.',
        bodyEn:
          'Adults sometimes wonder why a peer’s remark hits a teenager harder than an hour of parental advice. Social psychology and Albert Bandura’s modeling framework explain why: as life widens beyond home, youths crave peers who share the same cultural weather and offer belonging as equals rather than authority figures. Genuine friendship serves as an everyday workshop for loyalty, discretion, listening, apology, and fair humor.',
        citationIds: ['REF-P-017', 'REF-P-016'],
      },
      {
        key: 'ibn_hazm_and_criteria',
        headingAr: 'ميزان الصحبة: بين من يعينك على رشدك ومن يستنزف كرامتك',
        headingEn: 'Discernment in Friendship: Growth Versus Quiet Drain',
        epistemicTag: 'T',
        bodyAr:
          'أبدع ابن حزم الأندلسي في «الأخلاق والسير» في تشخيص الصداقة الواقعية؛ فالصديق الحقّ ليس من يوافقك على كل خطأ ولا من يتفاخر بعيوبك أمام غيرك، بل من يصدقك النصيحة على انفراد، ويكتم سرك، ويستحي من استغلالك، ويُشجعك على التقدّم دون حسد. وعلى النقيض، قد تتخفّى صداقاتٌ مؤذية خلف كثرة الضحك والرسائل: صديق يسخر منك دائمًا أمام المجموعة، أو يضغط عليك لإيذاء نفسك أو غيرك، أو يشعرك بالذنب كلما وضعتَ حدًا معقولًا أو نجحتَ في أمرٍ ما.',
        bodyEn:
          'In al-Akhlaq wa al-Siyar, Ibn Hazm offered strikingly candid notes on friendship. A true companion is neither a flatterer cheering every mistake nor a rival exposing flaws for laughs—they offer honest counsel privately, guard confidence, refuse to exploit you, and genuinely welcome your progress. Conversely, draining ties often disguise themselves behind loud jokes: chronic teasing in front of groups, pushing risky dares, or sulking whenever you set a sensible limit or earn success.',
        citationIds: ['REF-T-003', 'REF-T-004', 'REF-S-001'],
      },
      {
        key: 'boundaries_and_loss',
        headingAr: 'إدارة الخلافات وألم فقدان الصديق',
        headingEn: 'Navigating Rifts and the Real Ache of Outgrowing a Friend',
        epistemicTag: 'I',
        bodyAr:
          'يُعد تغيّر دوائر الصداقة واختلاف الاهتمامات مع النضج أمرًا طبيعيًا قد يحمل حزنًا حقيقيًا لا يليق بالاستخفاف به. وتقتضي الفروسية الاجتماعية ألّا تُختَتم الصداقات المنتهية بالتشهير أو نشر الأسرار القديمة، وأن يترك الشاب مساحةً للسلام والستر عند الانفصال الهادئ — متذكرًا أن جودة صديقين أمينَين تغني عن حشدٍ من العلاقات الهشة أو الرقمية العابرة.',
        bodyEn:
          'Outgrowing once-close friends as interests and values mature brings real grief that deserves kindness rather than dismissal. Social nobility calls for ending fading friendships quietly—no gossip, no leaked screenshots, no spiteful smears—while remembering that two trustworthy friends outweigh a crowd of fragile or purely online followers.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'قياس النجاح الاجتماعي بعدد الأصدقاء أو المتابعين لا بعمق الأمانة والدعم الحقيقي.',
      'تقبّل الإهانة المتكررة والسخرية بدعوى «هذا مزاح شباب عادي».',
      'الحكم على شابٍّ بأنه «فاشل اجتماعيًا» لمجرّد أنه يفضّل دائرة صغيرة هادئة من الرفاق.',
    ],
    misconceptionsEn: [
      'Measuring social health by follower counts rather than trustworthiness and mutual care.',
      'Accepting repeated humiliation or mocking nicknames as "just normal banter."',
      'Labeling a youth socially deficient simply because they prefer a small, steady circle.',
    ],
    faqsAr: [
      {
        q: 'كيف يتصرف الأهل إذا أقلقتهم صداقة معينة دون دفع ابنهم للعناد؟',
        a: 'تجنّب الشتم والتشهير بالصديق أمام الابن؛ واسأل أسئلة هادئة تفتح عينه على الأثر الفعلي («كيف تشعر بعد لقائه؟ هل يحترم وقتك وكرامتك؟»)، واحرص في المقابل على تهيئة بيئات بديلة صحية كالنوادي والعمل التطوعي.',
      },
    ],
    faqsEn: [
      {
        q: 'How can parents voice concern about a troubling friend without pushing their teen closer?',
        a: 'Avoid insulting the friend outright; instead ask reflective questions ("How do you feel after hanging out? Does he respect your time and boundaries?") while nurturing healthier arenas like sports, crafts, or volunteering.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-003', 'REF-T-004', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A05': {
    articleId: 'M04.B03.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-028', 'WRK-032', 'WRK-035'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (بحث موسوعي): يعالج الحب والمشاعر العاطفية الناشئة في الشباب بأدبٍ رفيع يفصل الفطرة الطبيعية عن الاندفاع والاستغلال والسخرية.',
    editorialNoteEn:
      'Phase 15 authoring (encyclopedic research): addresses emerging romantic affection and heartbreak in youth with dignity—separating natural feeling from reckless impulse, exploitation, or mockery.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية ونفسية وتربوية بشرية مستقلة حول التوجيه العاطفي للشباب والتفريق بين الميل الفطري والعلاقات المؤذية',
    ],
    openVerificationItemsEn: [
      'Independent human Sharia, psychological, and educational reviews on youth emotional guidance and protecting dignity in affection',
    ],
    sections: [
      {
        key: 'natural_longing',
        headingAr: 'الميل العاطفي ليس قذارةً ولا فضيحة، بل طاقةٌ تحتاج إلى وعيٍ ووقار',
        headingEn: 'Affection Is Neither Shameful Filth Nor a Blank Check',
        epistemicTag: 'I',
        bodyAr:
          'يتعرّض كثير من المراهقين والشباب لخطابَين متطرفَين حين تتحرك في قلوبهم مشاعر الإعجاب أو الحنين أو الحب: خطابٌ يقابل كل ميلٍ عاطفي بالصراخ والاتهام والاشمئزاز حتى يظن الشاب أن قلبه فاسد، وخطابٌ استهلاكي يدفع الناشئ إلى علاقات عابرة مبكرة وصور مثالية زائفة تهدم ثقته وتكسر قلبه قبل أن يتهيأ لتحمل مسؤولية عاطفية حقيقية.\n\nأما الرؤية المتزنة فتعترف بأمانة أن الميل إلى الأنس والمودة جزءٌ فطري كريم من تكوين الإنسان؛ غير أن كرامة هذا الميل تُصان بالضبط والصدق والتدرّج واحترام النفس والآخر، لا بالسخرية من صاحبه ولا بإطلاقه بلا حدود.',
        bodyEn:
          'Young people confronting their first crushes or longing for closeness often run into two skewed scripts. One meets every emerging feeling with shock and disgust, leaving youths convinced their hearts are broken or dirty. The other pushes premature, performative romance fed by shallow media fantasies that often leave real hearts bruised long before emotional readiness catches up.\n\nA dignified view stays honest: longing to love and be cherished is a natural, honorable part of human makeup—and its beauty stays protected through restraint, truthfulness, patience, and respect for both oneself and others.',
        citationIds: ['REF-Q-001', 'REF-T-004', 'REF-I-001'],
      },
      {
        key: 'infatuation_vs_love',
        headingAr: 'الفارق بين الانجذاب السريع، والحب الناضج، والاستغلال المقنَّع',
        headingEn: 'Distinguishing Infatuation, Ready Commitment, and Disguised Control',
        epistemicTag: 'P',
        bodyAr:
          'تضيء أبحاث التعلق والعاطفة عند جون بولبي وكارل روجرز سبب قوّة الإعجاب الأول: فقد يبحث الشاب أحيانًا داخل شخص آخر عن أمانٍ افتقده، أو عن اعترافٍ بقيمته لم يجده في محيطه، فيتصوّر الشخص الآخر كاملًا بلا عيب. ولذلك يساعده التمييز الصريح بين ثلاثة أمور: الانجذاب العابر الذي يتغاضى عن الواقع، والحب الناضج الذي يُختَبر مع الزمن والمسؤولية والاحترام المتبادل والقدرة على الاختيار الراشد، والعلاقة غير الآمنة التي يُستخدم فيها اسم «الحب» لتبرير الغيرة المرضية أو الابتزاز أو التهديد أو إكراه الطرف الآخر على الصمت.',
        bodyEn:
          'Insights from John Bowlby and Carl Rogers help explain why early crushes feel overwhelming: sometimes a youth quietly seeks missing belonging or reassurance inside someone else, idealizing them effortlessly. Plain discernment separates three realities: fleeting infatuation built on fantasy, mature love proven over time through reliability and mutual respect, and unsafe control where the word "love" gets used to excuse jealousy, threats, pressure, or forced secrecy.',
        citationIds: ['REF-E-001', 'REF-P-016', 'REF-T-004'],
      },
      {
        key: 'heartbreak_and_guidance',
        headingAr: 'احتواء الخيبة وحماية الكرامة من الانجراف',
        headingEn: 'Holding Heartbreak With Mercy and Safeguarding Dignity',
        epistemicTag: 'I',
        bodyAr:
          'حين يمرّ الشاب بخيبة عاطفية أو مشاعر غير متبادلة، لا يشفيه التهكّم («عندك مستقبل، انْسَ فورًا»)، بل الإصغاء الكريم الذي يعترف بالألم ويعينه على استرداد توازنه في دراسته وعلاقاته وصحته. ومن تمام الفروسية والرحمة ألّا يُشهَّر بمشاعر شخصٍ آخر ولا تُنشر رسائله الخاصة، وأن يُلجَأ فورًا إلى راشد أمين أو مختص نفسي أو جهة حماية متى شاب العلاقة تهديدٌ أو استغلال رقمي أو ضغط لإيذاء النفس.',
        bodyEn:
          'When affection goes unreturned or ends painfully, sarcastic dismissal ("you’ll get over it, focus on exams") only deepens isolation. Quiet, respectful presence that validates real sadness while steadying routines, study, and friendships heals far faster. Equally vital: never exposing private messages or feelings for revenge—and seeking trusted adult, clinical, or protective support immediately whenever coercion, digital blackmail, or self-harm risk enters the picture.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاستهزاء بمشاعر الشباب العاطفية بدعوى أنها «أوهام طفولية تافهة».',
      'تصديق أن العلاقة التي تحمل غيرة خانقة أو تهديدًا أو عزلًا عن الأهل دليلٌ على «قوة الحب».',
      'إخفاء التعرض للابتزاز العاطفي أو الرقمي خوفًا من عقاب الأسرة، مما يمنح المؤذي سلطة إضافية.',
    ],
    misconceptionsEn: [
      'Mocking young people’s feelings as silly fantasies unworthy of calm listening.',
      'Romanticizing controlling jealousy, threats, or cutting off loved ones as "deep love."',
      'Hiding emotional coercion or online blackmail out of fear of family anger, which only shields the abuser.',
    ],
    faqsAr: [
      {
        q: 'كيف يتعامل الشاب مع إعجاب قوي في وقتٍ لا يكون فيه مستعدًا لالتزام جاد؟',
        a: 'بالصدق مع نفسه دون جلد ذات: أن يعترف بالشعور بهدوء، ويحفظ حدوده وكرامة الطرف الآخر، ويُشغل يومه بما ينمّي شخصيته ومستقبله حتى يهدأ الاندفاع وتنضج قدرته على الاختيار المتزن.',
      },
    ],
    faqsEn: [
      {
        q: 'How can a youth navigate strong feelings before being ready for serious commitment?',
        a: 'With calm honesty rather than self-loathing: acknowledge the feeling, guard dignity and clear boundaries for both people, and invest energy in study, friendships, and steady routines until perspective matures.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-004', 'REF-P-016', 'REF-E-001', 'REF-E-002', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A06': {
    articleId: 'M04.B03.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-035', 'WRK-010', 'WRK-008'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (دراسة تحليلية): يدرس ضغط الأقران الصريح والخفي ويقدّم مهارات حزم عملية ومخارج آمنة للمراهقين والشباب.',
    editorialNoteEn:
      'Phase 15 authoring (analytical study): examines overt and subtle peer pressure alongside practical assertiveness skills and face-saving exit strategies.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية واجتماعية وتربوية بشرية مستقلة حول برامج تدريب الحزم ومقاومة الضغوط الضارة بين الأقران',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, social, and educational reviews on youth assertiveness and peer-risk prevention',
    ],
    sections: [
      {
        key: 'subtle_pressure',
        headingAr: 'ليس دائمًا إجبارًا صريحًا: كيف يعمل الضغط الصامت؟',
        headingEn: 'Rarely Just Direct Dares: How Subtle Pressure Works',
        epistemicTag: 'P',
        bodyAr:
          'يتخيل كثير من الكبار ضغط الأقران كمشهدٍ فجّ يقف فيه شابٌ ليقول لزميله «جرّب هذا أو لن تصاحبنا». والواقع اليوم أدقّ وأخفى: فهو كثيرًا ما يظهر في نبرة السخرية ممّن يلتزم بقيمه، أو الخوف من البقاء وحيدًا في الاستراحة، أو مشاركة تحديات خطرة على الشاشات للظهور بمظهر «الجريء»، أو الإنفاق فوق طاقة الأسرة لمجاراة ملابس المجموعة.\n\nوتشير علوم الأعصاب المعرفية إلى أن دوائر الانتماء الاجتماعي تنشط بقوة خاصة في المراهقة والشباب، مما يجعل خطر «الإقصاء» أحيانًا أشد إيلامًا على نفس الشاب من المخاطرة الجسدية ذاتها.',
        bodyEn:
          'Adults often picture peer pressure as a crude ultimatum: "Do this or you’re out." In reality it tends to run much quieter—half-joking sarcasm toward someone who keeps standards, dread of sitting alone at lunch, chasing risky online challenges for applause, or spending past family means just to match the group’s shoes.\n\nCognitive neuroscience notes that social-belonging circuits fire especially intensely during youth, so the sting of exclusion can briefly feel heavier than real-world risk.',
        citationIds: ['REF-P-005', 'REF-P-017'],
      },
      {
        key: 'courage_and_assertiveness',
        headingAr: 'الحزم والفروسية: كيف تقول «لا» دون أن تهين غيرك؟',
        headingEn: 'Assertiveness and Moral Courage: Saying No Without Contempt',
        epistemicTag: 'I',
        bodyAr:
          'ليس الرفض الفعّال خطابًا وعظيًا طويلًا يستفز المجموعة؛ بل موقفٌ هادئ قصير واضح. وتُعزّز أبحاث ألبرت باندورا عن الكفاءة الذاتية فكرة التدريب المسبق على مخارج جاهزة تحفظ الكرامة: قول «لا تناسبني هذه التجربة» بلهجة متزنة، أو تغيير الموضوع والانضمام لنشاط آخر، أو استخدام مخرج أسري متفق عليه مسبقًا («والدي ينتظرني الآن»). ولا تستقيم مقاومة الضغط إلا مع إدراك أن الفروسية الحقيقية هي أن تصون مبدأك من غير تعالٍ أو استحقار للآخرين.',
        bodyEn:
          'Refusing wisely rarely succeeds through stiff lectures that spark group mockery. Drawing on Albert Bandura’s work on self-efficacy, rehearsed, calm exits protect both safety and poise: a plain "Not for me," switching topics, leaving with one steady ally, or using a pre-agreed family exit plan. True moral courage holds one’s own standard firmly without looking down on peers.',
        citationIds: ['REF-P-017', 'REF-T-003', 'REF-I-001'],
      },
      {
        key: 'positive_peers',
        headingAr: 'الوجه المضيء للأقران: الضغط الإيجابي وصناعة البيئة',
        headingEn: 'The Bright Side: Positive Peer Momentum',
        epistemicTag: 'I',
        bodyAr:
          'ليست كل تأثيرات الأقران سلبية؛ فالرفقة ذات الهمّة العالية تصنع قفزةً لا يصنعها الفرد وحده: مجموعة دراسة تتنافس بلطف، أو فريق تطوع ورياضة، أو أصدقاء يتشاركون القراءة وإتقان المهارات. لذلك لا يكفي تحذير الشباب ممّن ينبغي تجنّبه؛ بل الأجدى مساعدتهم على بناء بيئة صحية تملأ حاجتهم الطبيعية للانتماء بالخير.',
        bodyEn:
          'Peer influence cuts both ways. Good circles pull people upward faster than solitary willpower: focused study mates, sports teams, volunteering crews, or friends excited by craft and reading. Warning youths away from harmful crowds works best alongside opening real doors to welcoming, positive belonging.',
        citationIds: ['REF-T-004', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن من ينساق خلف ضغط الأقران دائمًا شابٌّ سيئ أو فاقد للتربية.',
      'توقّع أن يكفي التحذير اللفظي دون تدريب عملي على عبارات الرفض والمواقف المحرجة.',
      'الظن بأن الخوف من الاختلاف يعني ضعفًا دائمًا لا مهارةً يمكن بناؤها بالتدريج.',
    ],
    misconceptionsEn: [
      'Assuming any youth who caves to group pressure is bad-hearted or poorly raised.',
      'Expecting blunt warnings to work without practicing simple, face-saving refusal lines.',
      'Treating hesitation to stand out as a fixed flaw rather than a trainable skill.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الانسحاب الهادئ من جلسة تشتدّ فيها الضغوط هزيمةً؟',
        a: 'على العكس؛ الانسحاب الواعي لحفظ السلامة أو المبدأ علامةُ ذكاءٍ وشجاعةٍ أخلاقية، لأن القيمة ليست في كسب جدالٍ في لحظة ضغط.',
      },
    ],
    faqsEn: [
      {
        q: 'Is stepping quietly out of a high-pressure hangout a sign of weakness?',
        a: 'Never. Leaving calmly to protect safety or principles shows sharp judgment and quiet strength—you owe nobody your dignity just to win a tense moment.',
      },
    ],
    refIds: ['REF-T-003', 'REF-T-004', 'REF-P-005', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A07': {
    articleId: 'M04.B03.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-008', 'WRK-031', 'WRK-029'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (دراسة تحليلية): يربط الحرية المتزايدة بتحمل العواقب في سياق المراهقة والشباب، ويميّز بين التأهيل التدريجي وبين تحميل المراهق أعباء الكبار فوق طاقته.',
    editorialNoteEn:
      'Phase 15 authoring (analytical study): links growing youth freedom directly with proportionate accountability while guarding against crushing parentification.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وشرعية بشرية مستقلة حول التدرج في المسؤوليات الأسرية والمالية دون إرهاق القاصرين',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and Sharia reviews on graduated family and financial duties without overburdening minors',
    ],
    sections: [
      {
        key: 'freedom_and_accountability',
        headingAr: 'الحرية والمسؤولية: جناحان لا يطير أحدهما دون الآخر',
        headingEn: 'Freedom and Accountability: Paired Wings of Growing Up',
        epistemicTag: 'I',
        bodyAr:
          'يتذمّر بعض الشباب من الحدود ويطالبون بحرية كاملة قبل الاستعداد لعواقبها، كما يعاني آخرون من أسرٍ تطلب منهم النضج والمسؤولية بينما تسحب منهم كل حقٍّ في الاختيار! والقاعدة التربوية الأعدل هي أن يتلازم الاثنين بتدرّج صادق: كل مساحة حرية تُفتح للشاب تقابلها مسؤولية واضحة عن نتائجها — حرية استخدام الوقت يقابلها الالتزام بموعد النوم والدراسة، وحرية المصروف يقابلها حسن التخطيط وعدم الإسراف، وحرية الخروج يقابلها الصدق في الموعد والمكان.',
        bodyEn:
          'Frustration often grows from two mismatched habits: youths claiming total freedom before accepting real consequences, or families demanding adult maturity while withholding every real choice. Fairness pairs the two wings steadily: wider discretion over time meets keeping commitments; managing pocket money meets living within a budget; later curfews meet truthfulness and punctuality.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-I-001'],
      },
      {
        key: 'avoiding_rescue_and_parentification',
        headingAr: 'لا الإنقاذ الدائم ولا تحميل المراهق دور الأب والأم',
        headingEn: 'Neither Constant Rescue Nor Crushing Adult Burdens',
        epistemicTag: 'P',
        bodyAr:
          'يُفسد «الإنقاذ المفرط» حسّ المسؤولية: حين تتدخل الأسرة لتبرير غياب الشاب، أو سداد ديونه الطائشة بلا خطة إصلاح، أو كتابة واجبه عنه، تبعث إليه برسالة خفية أنه لا يُحاسَب على أفعاله. وفي الطرف المقابل يقع ظلمٌ صامت يُسمّى «تأبّين الطفل» أو تحميله فوق وسعه: كإلزام مراهقٍ برعاية شؤون الأسرة المالية أو حمل نزاعات الوالدين أو دور الوالد الكامل لإخوته الصغار على حساب نومه ودراسته. وتبقى قاعدة الوسع التي بسطها الشاطبي في «الموافقات» ميزانًا حكيمًا يمنع الإفراط والتفريط.',
        bodyEn:
          'Constant rescue weakens agency: excusing skipped classes, patching reckless debts with zero plan, or writing homework removes the chance to feel natural feedback. Yet the opposite harm hurts just as deeply—parentification, where youths are forced to carry adult finances, mediate parental fights, or raise younger siblings at the expense of sleep and schooling. Al-Shatibi’s principle of capacity keeps expectations proportionate and humane.',
        citationIds: ['REF-T-009', 'REF-P-015', 'REF-P-017'],
      },
      {
        key: 'repair_culture',
        headingAr: 'تحمل المسؤولية عن الخطأ دون جلدٍ للذات',
        headingEn: 'Owning Mistakes Honestly Without Self-Hatred',
        epistemicTag: 'I',
        bodyAr:
          'لا تُقاس المسؤولية بأن يكون الشاب معصومًا لا يخطئ، بل بقدرته على أن يقف عند الخطأ قائلًا بصدق: «أخطأتُ هنا، وسأصلح ما ترتب على خطئي». وحين يعتاد الشاب ممارسة هذا السلوك في البيت وفي العمل الجزئي أو المشروع الدراسي، ينتقل إلى مرحلة الرشد بروحٍ مسؤولة مطمئنة لا تتهرب ولا تتهم الظروف دائمًا.',
        bodyEn:
          'Accountability never demands flawlessness; it shows when a young person says squarely, "I dropped the ball here, and here is how I will fix it." Practicing honest repair across home, part-time work, and team projects launches young adults with grounded self-respect rather than chronic blame-shifting.',
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار تحمّل العاقبة المنطقية قسوةً؛ بل هو التدريب الحقيقي على احترام الوقت والعهود.',
      'تأجيل تدريب الأبناء على المهام المالية والمنزلية حتى سن التخرّج والزواج.',
      'تجاهل الفارق بين مساهمة الشاب المعقولة في أسرته وبين تحميله مسؤوليات الراشدين الكاملة.',
    ],
    misconceptionsEn: [
      'Viewing logical consequences as harshness rather than honest preparation for adult life.',
      'Delaying all household or budgeting experience until graduation or marriage.',
      'Confusing healthy family contribution with loading a minor with full adult burdens.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط مدخل عملي لتعزيز المسؤولية لدى شاب اعتاد التواكل؟',
        a: 'البدء بمسؤولية واحدة أو اثنتين واضحتين ومتفق عليهما، مع تركه يتحمّل نتيجتهما الطبيعية بهدوء دون تعيير أو تدخل إنقاذي متكرر.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the simplest starting point for a youth used to having everything handled?',
        a: 'Start with one or two clear agreed duties—like laundry or managing a weekly allowance—and calmly let real results teach without nagging or rushing to rescue.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-003', 'REF-T-009', 'REF-P-015', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A08': {
    articleId: 'M04.B03.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-034', 'WRK-035', 'WRK-010', 'WRK-008'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (دراسة تحليلية): يعالج مهارات اتخاذ القرار الخاصة بمفترقات الشباب (التخصص، الصحبة، المال، المخاطرة) دون تكرار مبحث التحيزات المعرفية في المجلد الثالث.',
    editorialNoteEn:
      'Phase 15 authoring (analytical study): focuses on youth-specific crossroads—study tracks, money, friendships, and risk—distinct from Volume 3’s general cognitive-bias chapter.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة معرفية وتربوية ونفسية بشرية مستقلة حول نماذج اتخاذ القرار وتقدير المخاطر لدى المراهقين والشباب',
    ],
    openVerificationItemsEn: [
      'Independent human cognitive, educational, and psychological reviews on adolescent and youth risk evaluation and decision coaching',
    ],
    sections: [
      {
        key: 'hot_vs_cool',
        headingAr: 'القرار «الساخن» وسط الحماس مقابل القرار «الهادئ» عند التأني',
        headingEn: 'Hot Decisions in the Moment Versus Cool Decisions With Space',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر أبحاث علم النفس المعرفي والأعصاب أن كثيرًا من الشباب يجيدون التخطيط المنطقي وهم جالسون بهدوء، لكن جودة قراراتهم تتراجع حين يغمرهم الحماس أو الغضب أو نظرات الأقران أو ضيق الوقت. لهذا السبب تكتسب قاعدة «تأجيل القرار الساخن» أهميةً استثنائية: ما لم تكن المسألة إنقاذًا طارئًا، خذ مهلةً قبل الردّ على رسالة غاضبة، أو التوقيع على التزام مالي، أو المشاركة في مخاطرة جسدية أو رقمية.',
        bodyEn:
          'Cognitive and neuroscience findings highlight an intriguing gap: plenty of youths reason sharply in calm settings, yet decision quality dips under peer eyes, anger, excitement, or rushing. That makes one simple discipline priceless: pause "hot" choices. Unless an emergency demands immediate safety action, sleep on an angry message, a sudden purchase, or a reckless dare.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'reversible_and_counsel',
        headingAr: 'التفريق بين القرار القابل للتعديل والمصيري، وأدب المشورة',
        headingEn: 'Reversible Versus High-Stakes Choices and Honest Counsel',
        epistemicTag: 'T',
        bodyAr:
          'يشلّ الخوف من الخطأ كثيرًا من الشباب عند مفترقات الدراسة أو العمل، وكأن كل اختيار قرارٌ أبدي لا رجعة فيه. والمراجعة الواقعية تميّز بين قرارات قابلة للتعديل والتجربة (تجربة دورة تدريبية، اختيار نادٍ، البدء بمشروع صغير) وبين قرارات ذات تبعات طويلة (السلامة الجسدية، السمعة الرقمية، الديون الثقيلة، الزواج).\n\nوفي كل قرار كبير تبرز قيمة «الشورى» التي أمر بها القرآن الكريم وأوصى بها أهل الحكمة كابن حزم: ليست المشورة أن تسأل من يوافقك على هواك فقط، بل أن تجمع آراء اثنين أو ثلاثة ممن يملكون الخبرة والصدق والهدوء ثم تستخير الله وتتحمل قرارك بشجاعة.',
        bodyEn:
          'Fear of picking wrong paralyzes many young adults at study or career crossroads as though every door locks permanently behind them. Realistic judgment divides easily reversible tests—trying a course, club, or small side project—from high-stakes commitments carrying lasting consequences like physical safety, heavy debt, digital reputation, or marriage.\n\nFor weighty crossroads, Quranic counsel (shura) and Ibn Hazm’s wisdom remind us not to poll only cheerleaders: consult two or three calm, knowledgeable, honest people, weigh the trade-offs, and step forward with courage.',
        citationIds: ['REF-Q-001', 'REF-T-004', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن القرار السريع دائمًا دليل على الثقة، أو أن التريث دليل ضعف وتردّد.',
      'طلب النصيحة من دائرة من الأقران قليلي الخبرة فقط وإقصاء أهل التجربة تمامًا.',
      'اعتبار تغيير التخصص أو المسار المهني بعد تجربة صادقة فشلًا مطلقًا لا تعلّمًا ناضجًا.',
    ],
    misconceptionsEn: [
      'Mistaking impulsive speed for confidence and calm reflection for hesitation.',
      'Seeking high-stakes life advice solely from equally inexperienced peers.',
      'Judging a thoughtful change of study or career track as total failure instead of wiser direction.',
    ],
    faqsAr: [
      {
        q: 'ما ثلاثة أسئلة سريعة تساعد الشاب قبل قرار مهم؟',
        a: 'كيف يبدو أثر هذا القرار بعد سنة لا بعد ساعة؟ ما أسوأ احتمال واقعي وهل أحتمل إصلاحه؟ ومَن أكثر شخص أمين وخَبِير يمكنني أن أستمع لرأيه قبل أن أحسم؟',
      },
    ],
    faqsEn: [
      {
        q: 'What three quick questions steady a youth before a major choice?',
        a: 'How will this look in a year rather than tonight? What is a realistic downside, and could I recover from it? Which calm, experienced, honest person should I hear out before deciding?',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-004', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A09': {
    articleId: 'M04.B03.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-034', 'WRK-035', 'WRK-036', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (بحث موسوعي): يعالج الحياة الرقمية للشباب ووعي الخوارزميات والتركيز والخصوصية والتوازن دون تهويلٍ غير مسند أو شيطنة التقنية.',
    editorialNoteEn:
      'Phase 15 authoring (encyclopedic research): unpacks youth digital life, attention-capture mechanics, privacy, and focus without sensationalist moral panic.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وتقنية وبحثية بشرية مستقلة حول علاقة أنماط الاستخدام الرقمي بالتركيز والنوم والصحة النفسية للشباب',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, digital-wellbeing, and research reviews on youth screen habits, sleep, and attention',
    ],
    sections: [
      {
        key: 'design_not_willpower',
        headingAr: 'المواجهة ليست مع جهازٍ محايد، بل مع تصميمٍ ينافس الانتباه',
        headingEn: 'Not a Neutral Screen, but an Economy Built to Hold Attention',
        epistemicTag: 'P',
        bodyAr:
          'يتهم بعض الشباب أنفسهم بضعف الإرادة كلما وجدوا ساعةً قد ضاعت في التمرير الآلي دون شعور. والنظرة المعرفية العادلة تذكّر بأن كثيرًا من التطبيقات تُصمَّم عمدًا عبر التمرير اللانهائي والمكافآت المتقطّعة والإشعارات الملوّنة كي تحبس الانتباه لأطول مدة ممكنة.\n\nوفي المقابل، تقتضي أمانة البحث العلمي تجنّب التهويل المطلق: فالدراسات الحالية غالبًا ترصد فروقًا ارتباطية تعتمد بقوة على «نوعية الاستخدام» لا على مجرّد عدد الدقائق. فاستعمال الشاشة للتعلّم، وتصميم مشروع، أو التواصل مع صديق أمين يختلف تمامًا عن التمرير السلبي الليلي أو مقارنة الحياة بلقطات معدّلة أو الدخول في جدالات غاضبة.',
        bodyEn:
          'Youths frequently blame pure willpower whenever an hour vanishes into endless scrolling. Cognitive fairness notes that many platforms are deliberately engineered with infinite feeds, variable rewards, and bright alerts designed to keep eyes locked.\n\nAt the same time, research integrity resists sweeping panic: findings depend heavily on how screens are used rather than minutes alone. Learning a skill, building a project, or chatting warmly with a real friend differs sharply from late-night passive scrolling, comparison traps, or hostile comment threads.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-006'],
      },
      {
        key: 'privacy_and_risks',
        headingAr: 'الخصوصية والبصمة الرقمية والتنمّر والاستغلال',
        headingEn: 'Privacy, Digital Footprints, Cyberbullying, and Online Harm',
        epistemicTag: 'E',
        bodyAr:
          'لا تنتهي الكلمة أو الصورة المنشورة في الإنترنت عند حدود الغرفة؛ فهي قد تبقى محفوظةً ومتداولة سنوات طويلة، وقد تُقتطَع من سياقها. لذلك يحتاج الشاب إلى وعي عملي بأربع قواعد حماية: عدم مشاركة بيانات الموقع أو الوثائق أو الصور الخاصة مع غرباء، وحفظ كلمات المرور وعدم استخدامها كدليل ثقة في أي علاقة، والامتناع عن التنمّر الإلكتروني أو تداول فضائح الآخرين، وطلب الدعم فورًا من الأسرة أو الجهات المختصة عند أي ابتزاز أو تهديد رقمي أو محتوى يثير إيذاء النفس.',
        bodyEn:
          'What goes online rarely stays inside a bedroom; screenshots and archives can linger for years out of context. Four practical habits guard dignity and safety: keeping location, documents, and private photos off strangers’ feeds; never treating shared passwords as proof of loyalty; refusing to join cyberbullying or shaming threads; and reaching out immediately to trusted adults or authorities against blackmail, threats, or self-harm content.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
      {
        key: 'zuhd_in_attention',
        headingAr: 'الزهد الرقمي: أن تملك الأداة لا أن تملكك',
        headingEn: 'Digital Sovereignty: Owning the Tool Instead of Being Owned',
        epistemicTag: 'I',
        bodyAr:
          'يتجلّى الزهد التحرري في هذا العصر على أبهى صوره حين يستعيد الشاب سيادته على وقته وانتباهه مع بقائه منفتحًا على العلم والتقنية والعمل:',
        bodyEn: 'Practical restraint shines when youths keep mastery over attention while enjoying real technology benefits:',
        bulletsAr: [
          'إيقاف الإشعارات غير الضرورية وإخراج الهاتف من محيط السرير قبل النوم بنصف ساعة إلى ساعة.',
          'تخصيص أوقات خالية من الشاشات للحركة البدنية والهوايات اليدوية واللقاءات البشرية الحية.',
          'استعمال قواعد «الاستهلاك الواعي»: الدخول إلى المنصة لهدفٍ محدد والخروج بعده بدل التصفّح بلا بوصلة.',
          'التفريق بين الهرب المؤقت للترفيه الهادئ وبين الإدمان السلوكي الذي يعطّل الدراسة والعلاقات والنوم ويستلزم مساندة مختصة.',
        ],
        bulletsEn: [
          'Silencing non-essential alerts and parking phones outside the sleeping area before bedtime.',
          'Protecting screen-free blocks for exercise, hands-on crafts, and real face-to-face connection.',
          'Opening apps with a clear purpose and closing them afterward instead of drifting aimlessly.',
          'Distinguishing healthy unwinding from compulsive habits impairing sleep, school, or ties—which merit professional help.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'شيطنة التقنية كلها والدعوة إلى قطع الشباب عنها كليًا بدل تعليمهم قيادتها بوعي.',
      'تعميم أن كل استخدام طويل للهاتف يسبّب تلقائيًا اضطرابًا نفسيًا بغض النظر عن السياق والهدف.',
      'مشاركة الصور والتفاصيل الخاصة داخل المجموعات المغلقة على افتراض أنها آمنة تمامًا للأبد.',
    ],
    misconceptionsEn: [
      'Demonizing all technology instead of coaching youths to steer tools wisely.',
      'Assuming every hour on a screen harms mental health identically regardless of purpose.',
      'Treating "private" group chats as permanently sealed against screenshots or leaks.',
    ],
    faqsAr: [
      {
        q: 'ما أنجع طريقة لتنظيم الشاشات في البيت مع المراهقين؟',
        a: 'الاتفاق الهادئ والمشاركة في وضع القاعدة، والأهم قدوة الكبار أنفسهم؛ فالمطالبة بترك الهاتف أثناء العشاء تفشل حين يظل الأب أو الأم منشغلَين به.',
      },
    ],
    faqsEn: [
      {
        q: 'What actually works best for household screen boundaries with teenagers?',
        a: 'Co-created agreements backed by adult modeling—phone-free dinners fall flat if parents keep checking alerts throughout the meal.',
      },
    ],
    refIds: ['REF-P-004', 'REF-P-005', 'REF-P-006', 'REF-E-002', 'REF-I-001'],
  },

  'M04.B03.C01.S01.A10': {
    articleId: 'M04.B03.C01.S01.A10',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-001', 'WRK-017', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة عشرة (بحث موسوعي): يختتم كتاب المراهقة والشباب بمهنة الإنصات قبل النصيحة وصيانة جسر الثقة بين الأجيال وحدود التوجيه مقابل الوصاية.',
    editorialNoteEn:
      'Phase 15 authoring (encyclopedic research): concludes Book 3 with the craft of listening before advising, preserving intergenerational trust, and clarifying safety intervention.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية وإرشادية ونفسية بشرية مستقلة حول مهارات الحوار والإرشاد الفردي للشباب وحدود السرية عند الخطر',
    ],
    openVerificationItemsEn: [
      'Independent human educational, counseling, and psychological reviews on youth mentorship and safety exceptions to confidentiality',
    ],
    sections: [
      {
        key: 'listen_first',
        headingAr: 'لماذا يتوقّف الشباب عن الحديث مع من يبادر فورًا بالنصيحة؟',
        headingEn: 'Why Youths Stop Opening Up to Adults Who Jump Straight to Fixes',
        epistemicTag: 'P',
        bodyAr:
          'يتعجّب الأب أو المعلم حين يحاول نصح شابٍّ مخلصًا فيزداد صمتًا وانغلاقًا. وتكشف خبرة الإرشاد الإنساني عند كارل روجرز سببًا شديد البساطة: فالمقاطعة السريعة لتقديم الحلّ أو تصحيح الخطأ قبل أن يُسمع الشعور كاملةً، تبعث برسالة غير مقصودة مفادها «حديثك ثانوي، المهم رأيي». أما حين ينصت الراشد بتركيز وصبر، ويُعيد صياغة ما سمعه بصدق («أفهم أنك شعرت بالإحراج وسط زملائك اليوم»)، تنخفض دفاعات الشاب ويزداد استعداده للاستماع حين تأتي النصيحة لاحقًا.',
        bodyEn:
          'Dedicated parents and teachers are often baffled when sincere advice makes a teenager clam up further. Carl Rogers’s counseling insight explains why effortlessly: cutting in with instant solutions before a feeling is fully heard quietly says, "Your side is secondary; my lecture matters more." When an adult listens unhurriedly and mirrors back what they heard ("Sounds like that felt humiliating in front of your friends"), walls come down—and advice later finds open ears.',
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
      {
        key: 'mentorship_craft',
        headingAr: 'الموجّه الأمين: بين السلطة القاسية والصديق بلا حدود',
        headingEn: 'Trustworthy Mentorship: Neither Harsh Control Nor Boundless Buddy',
        epistemicTag: 'T',
        bodyAr:
          'يحتاج الشاب إلى راشدٍ ناضج يجمع ثلاث صفات نادرة: الثبات الأخلاقي الذي يجعله قدوةً لا متملّقًا يتظاهر بالمراهقة، والتواضع الصادق الذي يعترف بأخطائه وتجاربه دون تجميل، وحفظ السرّية والستر حتى يأمن الشاب أن ما يبوح به لن يتحوّل إلى حديث مجالس أو سلاح يُستخدم ضده عند أول غضب.\n\nوتبرز هنا روح ابن خلدون والهدي النبوي في احتضان الشباب ومحاورتهم بوقار ومنحهم ثقةً حقيقية في مهام نافعة تكتشف فيها قدراتهم وطاقاتهم.',
        bodyEn:
          'Youths flourish around steady mentors who balance three qualities rarely paired together: moral steadiness (guiding as a grounded adult rather than flattering as a fake peer), candid humility (sharing real lessons and slips honestly), and strict discretion so a private confession never turns into gossip or ammunition during the next argument.\n\nThat poise unites Ibn Khaldun’s respect for emerging dignity with Prophetic mentorship that entrusted real responsibility to young people with warmth and trust.',
        citationIds: ['REF-S-001', 'REF-T-014', 'REF-I-001'],
      },
      {
        key: 'open_questions_and_safety',
        headingAr: 'أسئلة تفتح القلوب، وحدود السرّية عند الخطر الحقيقي',
        headingEn: 'Questions That Open Doors—and When Safety Overrides Secrecy',
        epistemicTag: 'E',
        bodyAr:
          'تغلق الأسئلة الجافة المحاصِرة («هل درست؟ لماذا تأخرت؟») أبواب الحوار سريعًا، بينما تفتحها أسئلة صادقة هادئة: «ما أكثر موقف ضايقك أو أسعدك هذا الأسبوع؟»، «هل تريد الآن أن أستمع فقط أم أشاركك رأيًا؟». غير أن حفظ السرّية التربوية يحمل استثناءً أخلاقيًا حاسمًا يجب أن يُقال للشاب بصدق وشفافية: إذا تعلّق الحديث بخطرٍ يهدد الحياة أو بإيذاء النفس أو بالتعرض للعنف أو الاستغلال، فلا يجوز الكتمان، بل يُتحرّك فورًا لحماية الشاب وإشراك الأسرة الآمنة أو المختصين والجهات المعنية مع حفظ كرامته قدر الإمكان.',
        bodyEn:
          'Interrogation-style prompts ("Did you study? Why are you late?") slam conversations shut, while calm open questions invite real honesty: "What weighed on you—or lifted you—most this week?" and "Do you want me just to listen right now, or share thoughts too?" Still, mentorship holds one firm ethical boundary stated plainly upfront: confidentiality never hides danger to life, self-harm, violence, or abuse. Protecting a young person’s safety always comes first, handled with utmost dignity and qualified professional help.',
        citationIds: ['REF-E-002', 'REF-P-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن جودة التوجيه تُقاس بطول الخطبة أو عدد المواعظ في الجلسة الواحدة.',
      'استخدام ما باح به الشاب في لحظة ضعف ضدّه أثناء نقاش لاحق، وهو ما يهدم الثقة فورًا.',
      'إبقاء سرّ خطير يتعلّق بإيذاء النفس أو العنف بدعوى «حفظ ثقة الشاب».',
    ],
    misconceptionsEn: [
      'Measuring good mentorship by how long or stern the lecture runs.',
      'Weaponizing something a youth shared in trust during a later argument—the fastest way to shut the door.',
      'Keeping secrets involving self-harm or ongoing abuse in the name of "protecting trust."',
    ],
    faqsAr: [
      {
        q: 'ما خطوتنا الأولى إذا كان الجسر بيننا وبين ابننا الشاب شبه مقطوع؟',
        a: 'البدء بخطوات صغيرة بلا عتاب: جلسة قهوة أو مشي قصير، استماع دون مقاطعة، اعتذار صادق عن مواقف قديمة قاسية إن وجدت، وتثبيت أن الباب مفتوح للحب والاحترام متى أراد الحديث.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the first honest step when trust with a teenager already feels badly strained?',
        a: 'Start tiny and free of lectures: a short walk or shared drink, quiet listening, an honest apology for past harshness where owed, and steady proof that the door stays open whenever they are ready.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-014', 'REF-P-016', 'REF-E-002', 'REF-I-001'],
  },
};
