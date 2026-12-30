import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Batch 2B Re-authoring: M02 remaining (4) + Draft Resolution M08.B02.C01.S01.A01 (الصدق)
 * Flexible encyclopedic quality standard: sized by epistemic role and depth.
 * Includes full 16-step internal authoring completion for M08.B02.C01.S01.A01 with DOI-verified REF-P-080.
 */

const PHASE39_DATE = '2026-12-28';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ب من المرحلة التاسعة والثلاثين وفق معيار الجودة الموسوعي المرن (بنية مكيّفة مع طبيعة الموضوع، وربط مباشر للمراجع داخل المتن، دون حشو أو تكرار).';
const NOTE_EN =
  'Re-authored in Phase 39 Batch 2B (v39.0.0) under the flexible encyclopedic quality standard (topic-adapted structure, direct in-text citation binding, zero filler).';
const REV_AR =
  'اجتاز الفحص الآلي لمعيار الجودة المرن؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated v39.0.0 flexible quality checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V39_M02_AND_DRAFT: Record<string, FullArticleContent> = {
  'M02.B02.C01.S01.A01': {
    articleId: 'M02.B02.C01.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يفتتح كتاب الحاجات والدوافع في المجلد الثاني ويمهد لتحليل الانتماء والأمان والمعنى في السلوك اليومي.',
      importanceEn: 'Opens the Volume II book on needs and motives, framing belonging, security, and meaning in daily behavior.',
      scopeAr: 'تصنيف الحاجات الحيوية والنفسية والاجتماعية والروحية، علامات الإهمال المزمن، والتوازن بين الاكتفاء والاعتماد الصحي.',
      scopeEn: 'Mapping bodily, psychological, relational, and spiritual needs; chronic neglect indicators; balancing contentment and healthy interdependence.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي فاتح للكتاب ويحتاج عرض الأبعاد المتعددة للحاجات دون تكرار ما سبق في المجلد الأول.',
      sizeRationaleEn: 'Major book-opening entry detailing multidimensional needs and motives without duplicating Volume I.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الحاجة كمحرّك صامت للسلوك اليومي',
        headingEn: 'Needs as Quiet Drivers of Everyday Conduct',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل الحاجات الإنسانية بوصفها قوى دافعة حيّة تقف خلف كثير من اختياراتنا ومخاوفنا وعلاقاتنا؛ إذ يسهل الحكم على ظاهر تصرف شخص بالغضب أو الانسحاب أو التشبث بالثناء دون رؤية الحاجة التي لم تجد طريقًا آمنًا للإشباع. ويكمّل هذا الطرح ما تأسس في المجلد الأول حول طبيعة الإنسان بالانتقال من الإطار العام إلى التشخيص الدافعي التفصيلي للحاجات المتنوعة: حاجات البقاء الجسدي، وحاجات الأمان والاستقرار، وحاجات الانتماء والتقدير، وحاجات الكفاءة والعمل ذي المعنى، والحاجة الوجودية العليا إلى الصلة بالله والسكينة. ومن شأن هذا الفهم العملي أن يقلل سوء الظن في الأسرة والعمل ويعين الفرد على إدارة طاقته بصدق وتوازن.',
        bodyEn:
          'This entry approaches human needs as quiet motivational forces shaping everyday choices, fears, and relationships. People readily judge surface reactions—anger, withdrawal, or clinging to praise—without noticing the underlying unmet need seeking a safe channel. Building upon Volume I’s overview of human nature, this chapter shifts toward motivational mapping across interlocking domains: bodily survival, safety and predictability, belonging and dignity, competence and purposeful work, and the deeper existential need for spiritual grounding. Clear recognition of these motives curbs harsh judgment inside families and workplaces while supporting honest, balanced stewardship.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'تدرج الحاجات في المقاصد الشرعية والتراث',
        headingEn: 'Layered Needs in Islamic Jurisprudence and Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يجمع القرآن الكريم بين رعاية القوت والأمن والسكينة القلبية والأسرة، ويثبت أن الإنسان لا يعيش بالخبز وحده ولا يتجرد عن حاجته إليه. وقد صاغ الإمام الشاطبي في «الموافقات» بنية عملية ناضجة لفهم هذه الدرجات حين فرّق بين «الضروريات» التي يختل النظام الإنساني بغيابها، و«الحاجيات» التي تزيل الحرج والمشقة، و«التحسينيات» التي تجمل الحياة وترتقي بالذوق والخلق. وعلى الصعيد النفسي والتاريخي، أشار ابن خلدون في «المقدمة» إلى تحول الحاجات الاجتماعية من الضرورة إلى الترف حين تطغى العادة، ونبّه الغزالي إلى ضرورة تمييز الحاجة المشروعة التي تعين على الطاعة والعافية من شهوة الاستكثار التي تستهلك العمر وتفسد القلب. وهذه التفرقة تمنح القارئ ميزانًا رحيمًا لا يقسو على المحتاج ولا يستسلم لغرور الترف.',
        bodyEn:
          'Quranic guidance honors food, safety, family affection, and tranquility of heart together—neither reducing humanity to bread nor pretending bodily needs vanish. Classical jurist al-Shatibi framed these layers systematically in al-Muwafaqat by distinguishing indispensable necessities, hardship-relieving needs, and dignified refinements. Historically, Ibn Khaldun observed how social expectations turn luxuries into perceived necessities over time, while al-Ghazali urged separating legitimate needs that sustain health and service from restless greed that drains peace. Together these heritage distinctions offer a merciful yardstick respecting genuine need while resisting excess.',
        citationIds: ['REF-Q-001', 'REF-T-005', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'التفاعل بين حاجات الانتماء والكفاءة والرضا النفسي',
        headingEn: 'Interaction Among Belonging, Competence, and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد الأدبيات التجريبية المحكّمة أن إهمال أي محور دافعي أساسي يظهر أثره في الأعراض النفسية والجسدية ولو توافرت الماديات بسخاء. ففي تحليل تجميعي واسع لهولت-لونستاد وزملائها، ارتبطت العزلة الاجتماعية والشعور المزمن بالوحدة بارتفاع ملحوظ في مخاطر التدهور الصحي والوفاة، بما يبرز خطورة إهمال حاجة الانتماء. وتبيّن نظرية تقرير المصير لرايان وديسي أن التطور الذهني والصحي يزدهر حين تتضافر الكفاءة والاستقلال والترابط، لا حين يُستبدل بها التنافس المحموم أو الرقابة القهرية. ومن جهة أخرى، أظهرت أبحاث ديتماير وزملائها أن المبالغة في القيم المادية للتعويض عن فراغ عاطفي أو ضعف انتماء تؤدي غالبًا إلى نتيجة عكسية تزيد القلق والإنهاك. وفي ميدان النوم والبدن، يؤكد بويس أن انتظام صحة النوم يمثل حاجة بيولوجية متكاملة تنعكس مباشرة على الاتزان المزاجي والقدرة على التفكير الواضح.',
        bodyEn:
          'Empirical research consistently demonstrates that neglecting core motivational domains damages health and well-being even amid material abundance. Holt-Lunstad and colleagues’ meta-analysis linked chronic social isolation and subjective loneliness to substantial increases in mortality risk, underscoring belonging as a biological as well as emotional imperative. Self-determination theory by Ryan and Deci shows motivation flourishes when competence, autonomy, and relatedness reinforce one another rather than getting displaced by coercive control or fierce rivalry. Dittmar and colleagues documented how chasing materialism to compensate for relational emptiness paradoxically increases anxiety and lowers life satisfaction, while Buysse’s SATED sleep-health model highlights restorative timing, duration, and quality as foundational bodily needs shaping mood and executive clarity.',
        citationIds: ['REF-P-054', 'REF-P-056', 'REF-P-088', 'REF-P-089'],
      },
      {
        key: 'practice',
        headingAr: 'قراءة الخريطة الدافعية عند التوتر والنزاع',
        headingEn: 'Reading Unmet Needs During Stress and Conflict',
        epistemicTag: 'I',
        bodyAr:
          'في الحياة العملية، يمكن تحويل مفهوم الحاجات إلى أداة إصغاء فعالة في المنزل والعمل: عند نشوب خلاف متكرر، يُسأل كل طرف عن الحاجة الكامنة خلف اعتراضه مثل الحاجة إلى الطمأنينة أو التقدير أو وضوح الأدوار أو الراحة من الإرهاق. وعند الشعور بفراغ روحي رغم النجاح المهني، يفيد فحص التوازن بين البعد المادي والصلات الإنسانية الصادقة والعمل النافع والعبادة الخاشعة. كما ينبغي التمييز بين مساعدة المحتاج في سد حاجته الحقيقية بكرامة، وبين إشباع كل طلب طارئ للطفل أو الشريك على نحو يعيق نضج صبره ومسؤوليته. فالحكمة في رعاية الحاجات تقوم على الكفاية والعدل والرحمة لا على الإفراط ولا على التقتير.',
        bodyEn:
          'In everyday life, mapping needs transforms listening during conflict: asking which underlying need—reassurance, appreciation, clear expectations, or simple rest—drives recurring tension turns defensive arguments into practical dialogue. When emptiness lingers despite professional success, checking balance across physical health, honest relationships, meaningful service, and quiet devotion reveals where repair is due. Caring wisely also distinguishes meeting real needs with dignity from granting every passing impulse in ways that erode patience and responsibility. Balanced stewardship rests on sufficiency, fairness, and mercy.',
        citationIds: ['REF-I-001', 'REF-P-088'],
      },
    ],
    misconceptionsAr: [
      'الافتراض بأن الوفرة المالية تكفي وحدها لإشباع حاجات الأمان والمعنى والانتماء.',
      'تجاهل حاجة النوم والراحة البدنية عند تفسير العصبية المزمنة وتشتت التركيز.',
    ],
    misconceptionsEn: [
      'Assuming financial abundance alone satisfies needs for safety, belonging, and purpose.',
      'Ignoring sleep and bodily rest when interpreting chronic irritability and mental fog.',
    ],
    faqsAr: [
      {
        q: 'هل تختلف أولويات الحاجات الإنسانية من مرحلة عمرية لأخرى؟',
        a: 'نعم؛ تتقدم حاجات الأمان والتعلق والرعاية الجسدية في الطفولة، وتبرز الهوية والكفاءة والاستقلال في الشباب، وتزداد أهمية المعنى والسكينة والروابط الداعمة في الكبر.',
      },
    ],
    faqsEn: [
      {
        q: 'Do human need priorities shift across the lifespan?',
        a: 'Yes. Safety, attachment, and physical care anchor early childhood; identity, autonomy, and competence rise in youth; while meaning, companionship, and calm stability carry heightened weight in later life.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-054', 'REF-P-056', 'REF-P-088', 'REF-P-089', 'REF-Q-001', 'REF-T-005', 'REF-T-009', 'REF-T-014'],
  },

  'M02.B03.C01.S01.A01': {
    articleId: 'M02.B03.C01.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'أول أمراض القلوب وأكثرها خفاءً وتأثيرًا في رد الحق واحتقار الناس وتدمير العلاقات.',
      importanceEn: 'Primary heart ailment driving rejection of truth, contempt for others, and relational corrosion.',
      scopeAr: 'تعريف الكبر النبوي (بطر الحق وغمط الناس)، صوره الخفية بالعلم والمال والتدين، جذوره الدفاعية، وعلاجه بالتواضع.',
      scopeEn: 'Prophetic definition of kibr, subtle intellectual/wealth/religious forms, defensive roots, and practical humility.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع رئيسي في تزكية النفس وأمراضها يحتاج تحليلًا شرعيًا ونفسيًا مفصلًا لتمييزه عن تقدير الذات الصحي.',
      sizeRationaleEn: 'Major topic in spiritual psychology requiring careful separation of arrogance from healthy self-respect.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الكبر: خطيئة خفية قد تتقنّع بالمظهر والتدين',
        headingEn: 'Arrogance: A Subtle Hazard That Masks Behind Status or Piety',
        epistemicTag: 'I',
        bodyAr:
          'لا يظهر الكِبر دائمًا في صورة صراخ متعالٍ أو تفاخر فجّ بالمقتنيات؛ فقد يختبئ في هدوء مصطنع يرفض سماع النصيحة، أو في نظرة استصغار للفقير والمخالف، أو في اعتزاز خفي بالعلم والشهادة والمظهر الديني يمنع صاحبه من الاعتراف بخطئه. ولذلك يمثل الكبر أخطر آفات النفس على المستوى المعرفي والأخلاقي معًا؛ لأنه يغلق باب التعلم والرحمة ويحيل الخلافات البسيطة إلى معارك كرامة عبثية. ويهدف هذا المدخل إلى تحديد حقيقة الكبر بدقة، وفصله تمامًا عن الثقة الهادئة بالنفس وحفظ الكرامة الإنسانية المشروعة.',
        bodyEn:
          'Arrogance (kibr) rarely wears only loud boasting or flashy display. It often hides inside composed refusal to accept correction, quiet disdain toward poorer or dissenting people, or subtle pride in credentials, lineage, or religiosity that blocks owning mistakes. Cognitively and morally, kibr corrodes both learning and mercy—turning ordinary disagreements into sterile ego wars. This entry defines kibr precisely, distinguishing it sharply from healthy self-respect, dignity, and quiet confidence in one’s competence.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'بطر الحق وغمط الناس في البيان الشرعي والتراثي',
        headingEn: 'Rejecting Truth and Scorning People in Scripture and Heritage',
        epistemicTag: 'S',
        bodyAr:
          'يقدم الحديث النبوي الصحيح في صحيح مسلم أدق تعريف نفسي وسلوكي للكِبر: «الكبر بطر الحق وغمط الناس». فبطر الحق هو رده ودفعه عند ظهوره حين يخالف الهوى أو المصلحة أو الصورة الذاتية، وغمط الناس هو احتقارهم والنظر إليهم بعين الازدراء، مع توضيح النبي صلى الله عليه وسلم أن جمال الثوب والنعل لا يدخل في الكبر بل هو من الجمال المشروع. وفي القرآن الكريم تتكرر التحذيرات من الفخر والاستكبار بوصفهما حاجزًا أمام الهداية ومسببًا للظلم والفساد في الأرض. وقد حلّل الغزالي في الإحياء وابن حزم في الأخلاق والسير صور العُجب والكِبر، منبهَين إلى أن كِبر العالِم أو العابد أشد تعقيدًا وأخفى علاجًا لأنه يرتدي ثوب الفضيلة ويشعر صاحبه بالاستحقاق التلقائي لتقدير الناس.',
        bodyEn:
          'Authentic Hadith in Sahih Muslim supplies a remarkably crisp behavioral definition of kibr: "rejecting truth and looking down on people." Rejecting truth occurs when evidence challenges preference, interest, or self-image; scorning people means diminishing their worth and dignity. Notably, the Prophet clarified that clean, handsome dress is not arrogance—preventing false guilt over dignified presentation. The Quran repeatedly warns against boastfulness and haughtiness as barriers to guidance and justice. Classical scholars such as al-Ghazali and Ibn Hazm dissected subtle intellectual and pious conceit, observing that pride disguised as learning or devotion is hardest to notice because it feels morally justified from within.',
        citationIds: ['REF-Q-001', 'REF-S-002', 'REF-T-004', 'REF-T-005'],
      },
      {
        key: 'psychology',
        headingAr: 'الجذور الدفاعية للاستعلاء وأبحاث التواضع والمقارنة',
        headingEn: 'Defensive Roots of Superiority and Humility Research',
        epistemicTag: 'P',
        bodyAr:
          'تلقي الأبحاث النفسية المحكّمة ضوءًا مهمًا على المفارقة الكامنة خلف كثير من مظاهر الاستعلاء: فالتفاخر المستمر والحساسية المفرطة للنقد قد يخفيان تقدير ذات هشًّا ومضطربًا يخشى الرفض أو الانكشاف. وتشير نظرية المقارنة الاجتماعية لفستنجر إلى أن الإنسان يميل لتقييم نفسه عبر مقارنة وضعه بالآخرين حين يغيب المقياس الداخلي الثابت، مما يغذي التنافس على التفوق والازدراء. وفي المقابل، توثق مراجعة ديفيس وزملائه حول التواضع بوصفه سمة شخصية متزنة أن التواضع الصادق لا يعني تحقير الذات أو الخنوع، بل يتضمن رؤية دقيقة لنقاط القوة والضعف مع انفتاح صادق على التعلم ومراعاة مصالح الآخرين، وهو ما يرتبط بجودة العلاقات والقدرة على حل النزاعات بمرونة. كما تؤكد أدبيات الفروق الفردية أن التقييم السريري لاضطرابات الشخصية النرجسية يختص به الأطباء والمعالجون وفق معايير تشخيصية دقيقة ولا يجوز إسقاطه شعبيًا على كل تصرف متعالٍ أو لحظة غرور عابرة.',
        bodyEn:
          'Peer-reviewed psychology exposes a frequent paradox beneath superiority: relentless boasting and fierce sensitivity to feedback often guard fragile, unstable self-esteem terrified of exposure or rejection. Festinger’s social comparison theory explains how lacking a steady inner standard pushes people toward relentless ranking and downward contempt. Conversely, research reviewing humility—including measurement syntheses by Davis and colleagues—shows genuine humility never means self-loathing or passivity; it pairs accurate appraisal of strengths and limits with teachability and care for others, supporting warmer relationships and fairer conflict repair. Clinical literature equally cautions that diagnosing narcissistic personality disorder requires licensed assessment against strict criteria and must never be tossed loosely at ordinary moments of vanity.',
        citationIds: ['REF-P-001', 'REF-P-063', 'REF-P-068'],
      },
      {
        key: 'practice',
        headingAr: 'تدريبات عملية لاكتشاف الكبر وتنمية التواضع الكريم',
        headingEn: 'Practical Steps to Detect Pride and Cultivate Dignified Humility',
        epistemicTag: 'I',
        bodyAr:
          'يتعافى القلب من الكبر بالصدق والمواقف الصغيرة المتكررة لا بالشعارات: اختبار النفس عند الاعتراض بسؤال صريح «هل أرد الفكرة لضعف دليلها أم لأنني أخشى التراجع أمام الناس؟»، ومبادرة البدء بالسلام والاستماع الكامل لمن هو أصغر سنًا أو أقل منصبًا دون مقاطعة، والاعتذار الواضح عند الخطأ باسم التصحيح لا باسم الإهانة، وتذكّر الأصل البشري الواحد وما لا يُعد من نعم الله التي لم نصنعها بأنفسنا. وفي التربية، يُحذر من مدح الطفل بمقارنته باستصغار إخوته أو زملائه، بل يُثنى على الجهد والإنصاف والخلق الكريم.',
        bodyEn:
          'Recovery from arrogance runs through candid micro-habits rather than slogans: pausing during pushback to ask "Am I rejecting this evidence because it is weak, or because stepping back bruises my pride?", greeting and listening fully to younger or lower-status colleagues without interrupting, apologizing plainly after errors as an act of strength, and remembering our shared human origin and unearned blessings. In parenting, avoid praising children by belittling siblings or peers; reward effort, fairness, and respect instead.',
        citationIds: ['REF-I-001', 'REF-P-063'],
      },
    ],
    misconceptionsAr: [
      'اعتبار التواضع مرادفًا للذل أو لإنكار الكفاءات والنعم التي أنعم الله بها.',
      'الظن بأن الكبر يقتصر على الأغنياء ولا يصيب أهل العلم أو العبادة.',
      'وصف كل من أظهر غرورًا عابرًا بأنه مصاب باضطراب شخصية نرجسية سريري.',
    ],
    misconceptionsEn: [
      'Treating humility as self-abasement or denying real competence and blessings.',
      'Assuming arrogance affects only the wealthy while sparing scholars or the devout.',
      'Labeling every moment of vanity as clinical narcissistic personality disorder.',
    ],
    faqsAr: [
      {
        q: 'هل يعارض التواضع أن أظهر بمظهر لائق أو أن أعتز بعملي المتقن؟',
        a: 'لا؛ الجمال المشروع وشكر النعمة وإتقان العمل أمور محمودة، وإنما يُذم رد الحق واحتقار الناس ونسبة الفضل للذات وحدها.',
      },
    ],
    faqsEn: [
      {
        q: 'Does humility conflict with dressing well or taking satisfaction in careful work?',
        a: 'No. Dignified appearance, gratitude for blessings, and excellence are commendable; what is condemned is rejecting truth and looking down upon people.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-063', 'REF-P-068', 'REF-Q-001', 'REF-S-002', 'REF-T-004', 'REF-T-005'],
  },

  'M02.B04.C01.S01.A01': {
    articleId: 'M02.B04.C01.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يعرض التوبة بوصفها أعمق آليات التجديد النفسي والأخلاقي وقطع اليأس بعد الخطأ.',
      importanceEn: 'Presents repentance (tawbah) as a profound pathway of moral renewal and hope after error.',
      scopeAr: 'حقيقة التوبة وأركانها العملية، جبر حقوق العباد، التمييز عن جلد الذات، والعلاقة مع الندم البنّاء وتغيير السلوك.',
      scopeEn: 'Core elements of sincere repentance, repairing human rights, contrast with chronic shame, and durable behavioral change.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي للتزكية والتجديد يربط بين شروط التوبة الشرعية وبين أبحاث الندم والرحمة بالذات والعادات.',
      sizeRationaleEn: 'Major renewal topic bridging ethical repair, regret research, self-compassion, and habit restructuring.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'التوبة: باب الأمل المفتوح وإعادة البناء لا سجن الذنب',
        headingEn: 'Repentance: An Open Door of Renewal Rather Than Permanent Guilt',
        epistemicTag: 'I',
        bodyAr:
          'يتعامل كثيرون مع الخطأ الأخلاقي بطريقة مدمرة تفرض عليهم أحد خيارين خاسرين: إما الإنكار التام والتبرير المتواصل الذي يقسّي القلب ويكرر الظلم، وإما الانغماس في يأس دائم يشعر الإنسان بأنه «فاسد لا أمل فيه» فيترك المحاولة ويعود إلى الذنب نفسه. وتقدم التوبة في التصور الإسلامي مسارًا ثالثًا رحيمًا وحازمًا معًا: اعتراف شجاع بالواقع، وشعور حيّ بالندم، وإقلاع فعلي، وعزم صادق، وجبر لحقوق المتضررين، ثم بداية نظيفة تستعيد بها النفس كرامتها وأملها في الخير.',
        bodyEn:
          'When facing moral failure, people often trap themselves between two harmful reactions: stubborn denial that hardens the heart and repeats injustice, or crushing despair convincing them they are irredeemable—which ironically fuels relapse. Repentance (tawbah) offers a third path pairing honesty with mercy: candid acknowledgment, sincere remorse, concrete cessation, steady resolve, repairing harm done to others, and a clean return to dignity and hope.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'سعة الرحمة وشروط التوبة الصادقة في القرآن والسنة',
        headingEn: 'Mercy and Practical Conditions of Sincere Repentance',
        epistemicTag: 'Q',
        bodyAr:
          'تعلن الآيات القرآنية في سورة الزمر وسورة الفرقان وسورة التحريم فتح باب التوبة والرحمة بلا قنوط، مع الدعوة إلى توبة نصوح صادقة لا إلى قول لساني عابر. كما تثبت السنة النبوية الصحيحة أن الندم الصادق مفتاح التوبة، وأن التائب من الذنب يُعامل برفق ورحمة في ميزان الهداية. وقد بيّن الإمام الغزالي وابن القيم في مؤلفاتهما التزكوية الترابط الوثيق بين العلم بالضرر وحال الندم وعمل الإقلاع والعزم وإعادة الحقوق إلى أهلها؛ فلا تصح التوبة من ظلم إنسان أو سرقة حقه أو تشويه سمعته بمجرد الاستغفار الفردي دون جبر الضرر أو الاستحلال العادل ما أمكن.',
        bodyEn:
          'Quranic passages in Surahs al-Zumar, al-Furqan, and al-Tahrim proclaim open doors of mercy forbidding despair while urging sincere, transformative repentance rather than lip service. Authentic Hadith affirms sincere remorse as the heart of repentance and preserves hopeful dignity for those who turn back. Classical scholars including al-Ghazali and Ibn al-Qayyim integrated three dimensions—clear awareness of harm, honest remorse, and active cessation paired with restitution—stressing that wrongs against other people require returning rights and repairing damage whenever feasible, not private words alone.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'علم نفس الندم والرحمة بالذات ومنع الانتكاس',
        headingEn: 'Psychology of Regret, Self-Compassion, and Repair',
        epistemicTag: 'P',
        bodyAr:
          'تكشف الدراسات النفسية المحكّمة بوضوح لماذا ينجح الإصلاح القائم على المسؤولية والرحمة بينما يفشل العقاب الذاتي القاسي. فمراجعة زيلنبرغ وزملائه حول سيكولوجية الندم توضح أن الندم المرتبط بالفعل والاختيار الشخصي يدفع الإنسان إلى تعديل قراراته المقبلة وتعويض الخسارة متى توفرت فرصة حقيقية للتصحيح. وتتفق مراجعة تانغني وزملائها على تفوق الذنب البنّاء على الخجل المدمّر في تحفيز الاعتذار والتعاطف، كما تبيّن أبحاث كريستين نيف في الرحمة بالذات أن قبول الإنسان لوقوعه في الخطأ مع التزامه بالتغيير يخفض احتمالات الانتكاس والانكفاء الدفاعي. وعلى المستوى السلوكي، يذكّر نموذج منع الانتكاس لمارلات ودونوفان وكذلك أبحاث العادات لوود ونيل بأن الزلّة العارضة لا تعني انهيار المسار كله؛ بل هي إشارة لإعادة فحص المثيرات والظروف والبيئة وتحديث خطة الوقاية.',
        bodyEn:
          'Empirical psychology clarifies why repair grounded in accountability and mercy succeeds where harsh self-condemnation fails. Zeelenberg and colleagues’ work on regret shows that agency-linked remorse motivates corrective action when real avenues for change exist. Tangney and colleagues confirm that action-focused guilt outperforms identity-shattering shame in driving apology and empathy, while Kristin Neff’s self-compassion research demonstrates that recognizing common human fallibility alongside commitment to change lowers defensiveness and relapse. Behaviorally, Marlatt and Donovan’s relapse-prevention principles and Wood and Neal’s habit research highlight how a single lapse need not trigger total collapse—it signals a cue to inspect triggers, modify surroundings, and strengthen the prevention plan.',
        citationIds: ['REF-P-025', 'REF-P-069', 'REF-P-070', 'REF-P-079', 'REF-P-085'],
      },
      {
        key: 'practice',
        headingAr: 'خارطة عملية لتوبة متزنة ومستمرة',
        headingEn: 'A Practical Roadmap for Steady Renewal',
        epistemicTag: 'I',
        bodyAr:
          'يمكن تحويل التوبة إلى خطوات يومية صريحة: تسمية الخطأ بدقة دون تهويل أو تبرير، واستبدال المثير البيئي والرفقة أو العادة الرقمية التي قادت إليه بخطوة وقائية واضحة، وجبر الضرر الواقع على الغير بالاعتذار والرد العادل، ومتابعة خطة يومية صغيرة تقوي الثقة والسكينة. وعند تكرار الزلة أو عند وجود سلوك إدماني قهري خارج السيطرة الفردية، لا يعني التكرار يأسًا من رحمة الله بل يعني الحاجة إلى دعم تخصصي وعلاجي وخطة متابعة أمتن تعين الإرادة على النهوض من جديد.',
        bodyEn:
          'Practical renewal translates into clear actions: naming the specific harm honestly without minimization or despair, altering environmental triggers, routines, or online spaces linked to the slip, making fair apology and restitution where others were harmed, and anchoring small steady habits that restore self-trust. When slips repeat around compulsive or addictive patterns, returning again signals neither spiritual rejection nor wasted effort—it invites stronger accountability paired with qualified clinical and community support.',
        citationIds: ['REF-I-001', 'REF-P-025'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تكرار السقوط في الخطأ يغلق باب التوبة والرحمة نهائيًا.',
      'الاكتفاء بالندم القلبي عن حقوق الناس دون اعتذار أو رد للمظالم المستطاعة.',
      'استغلال التوبة كذريعة مستمرة لتبرير عدم تغيير البيئة والعادات.',
    ],
    misconceptionsEn: [
      'Believing repeated setbacks close the door of repentance and mercy permanently.',
      'Assuming private remorse erases obligations to apologize or return rights harmed.',
      'Treating repentance casually as an excuse to avoid changing triggers and habits.',
    ],
    faqsAr: [
      {
        q: 'هل يكفي الاستغفار لإسقاط حق شخص أسأتُ إليه؟',
        a: 'لا؛ ما يتعلق بحقوق العباد يحتاج إلى رد المظلمة أو طلب المسامحة بالعدل والأسلوب الحكيم الذي لا يضاعف الضرر ولا يكشف سرًّا لا مصلحة في كشفه.',
      },
    ],
    faqsEn: [
      {
        q: 'Does private repentance alone settle wrongs committed against another person?',
        a: 'No. Interpersonal harm requires fair restitution or sincere apology handled with wisdom so it repairs rather than compounds hurt.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-025', 'REF-P-069', 'REF-P-070', 'REF-P-079', 'REF-P-085', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-008'],
  },

  'M02.B04.C02.S01.A01': {
    articleId: 'M02.B04.C02.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يمنع الخلط المفاهيمي الدقيق بين المحاسبة والرضا التزكويين وبين القبول العلاجي وجلد الذات أو الاستسلام.',
      importanceEn: 'Prevents subtle conceptual confusion between spiritual accountability/contentment and modern clinical constructs.',
      scopeAr: 'مقارنة المحاسبة بمراقبة الذات والاجترار، ومقارنة الرضا بالقبول النفسي والتواكل، وضوابط الجمع المنهجي الأمين.',
      scopeEn: 'Contrasting muhasabah with self-monitoring and rumination, and rida with psychological acceptance or passivity.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تمييزي محدد الهدف يعرض الفروق الدقيقة دون إسقاط مصطلح حديث على لفظ تراثي.',
      sizeRationaleEn: 'Precise boundary-clarifying subtopic contrasting classical spiritual terms with contemporary clinical constructs.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'أهمية الدقة المصطلحية عند مقارنة التزكية بعلم النفس',
        headingEn: 'Why Terminological Precision Matters Across Traditions',
        epistemicTag: 'I',
        bodyAr:
          'يتسرع كثير من المتحدثين في مساواة المصطلحات التزكوية الإسلامية بمصطلحات العلاج النفسي الحديثة فيقولون إن «المحاسبة هي الرصد الذاتي السلوكي» وإن «الرضا هو القبول النفسي». ورغم وجود نقاط تلاقٍ عملية ملموسة بين هذه الأدوات، فإن المساواة المطلقة تطمس اختلاف الغايات والسياقات وتوقع القارئ في التباس خطير؛ إذ قد يتحول مفهوم المحاسبة عند مريض الوسواس أو الاكتئاب إلى اجترار قهري مدمّر، كما قد يُساء فهم الرضا فيُختزل في استسلام سلبي للظلم أو ترك للعلاج. لذا ترسم هذه المقالة الحدود الفاصلة بدقة وأمانة.',
        bodyEn:
          'Casual commentary frequently equates Islamic spiritual terms directly with modern therapeutic jargon—claiming muhasabah is simply behavioral self-monitoring or rida is simply clinical acceptance. Despite meaningful functional overlap, collapsing those terms erases differences in aim, horizon, and clinical risk: muhasabah can warp into destructive rumination for someone experiencing depression or scrupulosity, while rida can be misread as passive resignation to injustice or avoiding treatment. This entry clarifies the precise boundaries.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'heritage',
        headingAr: 'المحاسبة والرضا كما حرّرهما علماء التراث',
        headingEn: 'Self-Accountability and Contentment in Classical Writings',
        epistemicTag: 'T',
        bodyAr:
          'في «الرعاية لحقوق الله» أسّس الحارث المحاسبي مفهوم المحاسبة باعتبارها فحصًا واعيًا للنية والدافع قبل العمل وبعده، غايته الإخلاص وحفظ الحقوق والإصلاح لا إيلام الذات. وأوضح ابن القيم في «مدارج السالكين» أن الرضا موقف قلبي متزن من أقدار الله يتكامل مع العمل الجاد ورفع المظالم والسعي في الأسباب، لا الرضا بالمعصية ولا بالظلم ولا بالتكاسل. وتفريق التراث بين «المحاسبة النافعة» و«الوسوسة العقيمة» وبين «الرضا المتوكل» و«العجز المستسلم» يبرهن على وعي عميق بطبيعة الانحرافات النفسية المحتملة إذا غابت الحكمة والاعتدال.',
        bodyEn:
          'In al-Riaya, al-Harith al-Muhasibi defined muhasabah as reflective review of intention and motive before and after action, aimed at sincerity, fairness, and practical correction rather than self-torment. Ibn al-Qayyim explained in Madarij al-Salikin that rida represents tranquil trust amid God’s decree while actively pursuing effort, justice, and remedy—never endorsing wrongdoing, oppression, or passivity. Classical thinkers explicitly guarded against healthy accountability sliding into obsessive scrupulosity or wise contentment collapsing into resignation.',
        citationIds: ['REF-T-002', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التمييز عن الرصد الذاتي والقبول العلاجي واليقظة',
        headingEn: 'Distinctions From Self-Monitoring, Acceptance, and Mindfulness',
        epistemicTag: 'P',
        bodyAr:
          'في الأدبيات المعاصرة المحكّمة، مثل عرض هايز وزملائه للعلاج بالقبول والالتزام ومراجعة براون ورايان لليقظة الذهنية، يُعرَّف «القبول النفسي» بأنه كفاح أقل مع الخبرات الداخلية المؤلمة كالقلق أو الحزن مع الاستمرار في الأفعال المتوافقة مع القيم، وهو يختلف عن الرضا العقدي الذي يتعلق بالصلة بالله وتفسير القدر. وبالمثل، يختلف «الرصد الذاتي» بوصفه تسجيلًا موضوعيًا لوتيرة عادة أو فكرة تلقائية عن «المحاسبة» التي تشمل بعد النية والمسؤولية الأخلاقية. كما توضح أبحاث تانغني وزملائه واليقظة المحكّمة الفارق الحاسم بين التأمل الهادف إلى الفهم والحل وبين الاجترار القهري الذي يكرر الفكرة السلبية بلا خطوة عملية، ويزيد خطر القلق والاكتئاب.',
        bodyEn:
          'In peer-reviewed contemporary literature—such as Hayes and colleagues’ exposition of Acceptance and Commitment Therapy and Brown and Ryan’s review of mindfulness—psychological acceptance means reducing futile struggle against painful internal feelings while committing to valued action, distinct from theological rida centered on trust in divine wisdom. Likewise, clinical self-monitoring records objective patterns of habit or thought, whereas muhasabah adds moral intent and spiritual accountability. Moral emotion and cognitive studies equally underscore the sharp divide between solution-oriented reflection and sterile rumination that worsens anxiety and depression.',
        citationIds: ['REF-P-018', 'REF-P-060', 'REF-P-070'],
      },
      {
        key: 'practice',
        headingAr: 'معيار عملي لحفظ السلامة التربوية والنفسية',
        headingEn: 'Practical Guardrails for Healthy Practice',
        epistemicTag: 'I',
        bodyAr:
          'يمكن تمييز الممارسة السليمة باختبار عملي قصير: إذا انتهت المحاسبة بوضوح وخطوة إصلاح محددة وسكينة نسبيّة فهي نافعة، أما إذا دارت في تكرار اللوم واستحضار الزلات القديمة وتعميق اليأس فهي انحرفت إلى اجترار ضار يحتاج تدخلًا معرفيًا أو استشارة مختصة. وكذلك الرضا: إذا دفعك إلى هدوء القلب مع مواصلة السعي والعلاج ورفض الظلم فهو ناضج، أما إذا خدرك عن حقك أو عطّل سعيك المشروع فهو تواكل مغلف بلغة دينية.',
        bodyEn:
          'A simple practical check protects balance: accountability is healthy when it concludes with clarity, a concrete corrective step, and relative peace; when it loops endlessly through old regrets and deepening despair, it has drifted into harmful rumination calling for cognitive support. Contentment is mature when it brings steadiness alongside purposeful effort, medical care, and refusal of injustice; when it numbs rightful action or excuses neglect, it has slipped into disguised passivity.',
        citationIds: ['REF-I-001', 'REF-P-018'],
      },
    ],
    misconceptionsAr: [
      'القول إن القبول العلاجي مطابق تمامًا لمفهوم الرضا الشرعي بكل أبعاده الإيمانية.',
      'تشجيع المصاب بالوسواس أو الاكتئاب الشديد على إكثار المحاسبة الذاتية دون ضابط أو مختص.',
    ],
    misconceptionsEn: [
      'Equating clinical psychological acceptance completely with theological contentment (rida).',
      'Urging individuals with scrupulosity or severe depression toward endless unguided self-scrutiny.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد اليقظة الذهنية بديلًا عن المحاسبة والخشوع؟',
        a: 'لا؛ اليقظة الذهنية أداة تدريب انتباهية وتنظيمية محايدة نسبيًا، أما المحاسبة والخشوع فمرتبطان بمقاصد إيمانية وأخلاقية أوسع.',
      },
    ],
    faqsEn: [
      {
        q: 'Does mindfulness replace spiritual reflection or accountability?',
        a: 'No. Mindfulness is a relatively neutral attentional and self-regulatory practice, whereas accountability and reverence carry broader ethical and spiritual aims.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-018', 'REF-P-060', 'REF-P-070', 'REF-T-002', 'REF-T-008'],
  },

  // DRAFT RESOLUTION: M08.B02.C01.S01.A01 — الصدق (Truthfulness)
  // Full 16-step internal authoring completion with DOI-verified REF-P-080 (Levine 2014).
  'M08.B02.C01.S01.A01': {
    articleId: 'M08.B02.C01.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    publicationStatus: 'published',
    editorialNoteAr:
      'تم حسم المسودة السابقة في المرحلة التاسعة والثلاثين (v39.0.0) واستكمال دورة التأليف الداخلية ذات الـ 16 خطوة: استيفاء معيار الجودة الموسوعي المرن للنوع المحوري، وإضافة مرجع علمي محكّم موثق بـ DOI (ليفـاين 2014)، والحفاظ الكامل على سياق أخلاق الفارس الثمانية عشر، مع استمرار الملاحظة الصريحة بأن مطابقة صفحات الطبعات الورقية للتراث والمراجعة البشرية المتخصصة لا تزال قيد الانتظار (مثل سائر المقالات المنشورة داخليًا). لم يُبدأ أي مقال آخر من M08.B02.',
    editorialNoteEn:
      'Resolved prior draft in Phase 39 (v39.0.0) completing the 16-step internal authoring cycle: upgraded to foundational encyclopedic depth under the flexible v39 standard, added DOI-verified peer-reviewed reference REF-P-080 (Levine, 2014), and preserved the 18 knightly ethics overview intact. Print pagination collation for classical editions and independent human specialist reviews remain transparently pending, matching all other internally published entries. No other M08.B02 planned entries were started.',
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'foundational',
      importanceAr: 'أول مدخل وأصل محوري في كتاب أخلاق الفارس (M08.B02)، وعليه ترتكز الموثوقية والأمانة والوفاء والعدل.',
      importanceEn: 'Opening foundational anchor of Book M08.B02 (Knightly Ethics), supporting trustworthiness, covenant-keeping, and justice.',
      scopeAr: 'حقيقة الصدق في القول والعمل والقصد، التأصيل القرآني والنبوي الصحيح، الأثر التراثي والأخلاق الثمانية عشر، والتحليل النفسي الاجتماعي للثقة والخداع.',
      scopeEn: 'Truthfulness in speech, deed, and intent; Quran and agreed Hadith grounding; classical ethics & preserved 18-virtue overview; truth-default psychology.',
      targetMinWords: 900,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل تأسيسي فاتح لكتاب الأخلاق الفارسية وقد حُسم من حالة مسودة إلى منشور تحريري داخلي مستوفٍ للمعيار المرن.',
      sizeRationaleEn: 'Foundational book-opening entry resolved from draft to internal_editorial_published under flexible v39 criteria.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'intro',
        headingAr: 'مفهوم الصدق وحدوده وموقعه في أخلاق الفارس',
        headingEn: 'Definition, Boundaries & Place of Truthfulness in Knightly Ethics',
        epistemicTag: 'I',
        bodyAr:
          'الصدق هو مطابقة الخبر للواقع ومطابقة الظاهر للباطن ومطابقة الوعد للعمل مع تحرّي الحق والإنصاف في القول والنية والسلوك. ولا يقتصر الصدق في التصور الأخلاقي للزاهد على اجتناب الكذب اللفظي الصريح، بل يمتد إلى أمانة النقل والتثبت قبل التداول، والصدق مع النفس عند الاعتراف بالخطأ، والوفاء بالعهد عند الضيق، وتجنب التلبيس والإيحاء الكاذب الذي يخدع الناس دون تصريح. وفي المقابل يرسم المدخل حدود الصدق بدقة كي لا يتحول إلى فظاظة مؤذية؛ فالصدق لا يوجب كشف أسرار الآخرين بلا مسوغ معتبر، ولا يبرر جرح المشاعر بالتهكم تحت شعار «الصراحة»، ولا يسمح بإفشاء معلومات تعرّض حياة مظلوم للخطر. وبذلك يقف الصدق ركيزة أولى تُبنى عليها منظومة أخلاق الفارس التي تجمع بين الشجاعة والرحمة والعدل والمروءة.',
        bodyEn:
          'Truthfulness (sidq) aligns report with reality, outward conduct with inward intent, and promise with deed—seeking fairness across speech, conscience, and action. Within Zahed’s ethical vision, truthfulness reaches well beyond avoiding explicit verbal lies to encompass careful verification before sharing reports, honest self-accountability when admitting errors, keeping covenants under pressure, and refraining from deceptive framing that misleads without outright falsehood. Clear boundaries equally prevent truthfulness from mutating into cruelty: it does not require disclosing private secrets without legitimate cause, excusing harsh sarcasm as "brutal honesty," or exposing innocent people to danger. Truthfulness therefore stands as the anchor upon which chivalry, courage, justice, and mercy rest.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'prophetic',
        headingAr: 'التأصيل الشرعي: القرآن والسنة الصحيحة',
        headingEn: 'Scriptural Foundation: Quran & Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يجعل القرآن الكريم الصدق صفة لازمة للإيمان والاستقامة والمجتمع الصالح؛ فيأمر المؤمنين في سورة التوبة بالتقوى والكون مع الصادقين، ويقرن القول السديد بصلاح الأعمال ومغفرة الذنوب في سورة الأحزاب، ويدعو في سورة الحجرات إلى التثبت من الأخبار قبل إصدار الأحكام أو إيذاء الأبرياء. وفي السنة النبوية الصحيحة يرد الحديث المتفق عليه عن عبد الله بن مسعود رضي الله عنه: «عليكم بالصدق فإن الصدق يهدي إلى البر وإن البر يهدي إلى الجنة... وإياكم والكذب فإن الكذب يهدي إلى الفجور وإن الفجور يهدي إلى النار» (صحيح البخاري 6094، صحيح مسلم 2607)، مبينًا أن الصدق ممارسة متراكمة تصبح ملكة راسخة في النفس بالتحري والمواظبة، كما أن الكذب طريق متدرج يسلب الطمأنينة والثقة. ويحافظ هذا المدخل على الأمانة التوثيقية التي تصحح ما وقع في المسودة المبكرة، إذ يوضح أن حديث «إنما بعثت لأتمم صالح الأخلاق» مروي في مسند أحمد والأدب المفرد للبخاري وليس في الجامع الصحيح.',
        bodyEn:
          'The Quran elevates truthfulness as a hallmark of faith, integrity, and healthy community: Surah al-Tawbah calls believers to remain with the truthful, Surah al-Ahzab links straightforward speech directly to righteous deeds and repair, and Surah al-Hujurat commands verification before acting on reports or harming innocent people. Authentic agreed Hadith narrated by Abdullah ibn Masud declares: "Adhere to truthfulness, for truthfulness leads to righteousness and righteousness leads to Paradise... and beware of lying, for lying leads to corruption and corruption leads to the Fire" (Sahih al-Bukhari 6094; Sahih Muslim 2607). The narration frames honesty as a cumulative habit strengthened by steady pursuit, just as deception gradually erodes conscience and trust. Preserving the Phase 25 documentation correction, this entry distinguishes that agreed narration clearly from "I was only sent to perfect noble character," which is recorded in Musnad Ahmad and al-Adab al-Mufrad rather than Sahih al-Bukhari.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_psychology',
        headingAr: 'المنظور التراثي والتحليل النفسي الاجتماعي للثقة والخداع',
        headingEn: 'Classical Ethical Insight & Social Psychology of Trust and Deception',
        epistemicTag: 'P',
        bodyAr:
          'في التراث الأخلاقي الإسلامي، ربط ابن مسكويه في «تهذيب الأخلاق» الصدق بالشجاعة وضبط النفس وتماسك المجتمع، وحذّر ابن حزم في «الأخلاق والسير» من خطورة الكذب على سلامة الضمير واستقامة المروءة ووقوع الكاذب في اضطراب دائم بين أقواله ومخافة انكشافه، مع استمرار التنبيه الأمين إلى أن مطابقة أرقام صفحات الطبعات الورقية المحددة للاثنين ما زالت بندًا توثيقيًا مفتوحًا. ومن زاوية علم النفس الاجتماعي والتواصل المعاصر، توضح نظرية «الافتراض المبدئي للصدق» التي قدّمها تيموثي ليفاين في مجلة محكّمة أن الأصل المعرفي في التواصل البشري هو افتراض صدق المخاطَب لأن الثقة شرط لازم لفاعلية الحياة والتعاون اليومي، غير أن البشر مع ذلك ضعيفون نسبيًا في كشف الكذب بالحدس الفردي وحده دون أدلة موضوعية. وتُكمل نماذج الثقة التنظيمية لماير وزملائه هذه الصورة ببيان أن المصداقية المستدامة تقوم على ثلاثة أبعاد مترابطة: الكفاءة، والخير، والنزاهة التي يشكل الصدق نواتها. وهكذا يتضح أن الكذب لا يؤذي المخدوع وحده بل يهدم رأس المال الأخلاقي للمجتمع، مع تأكيد أن هذه الأبحاث النفسية تصف آليات التواصل والثقة ولا تُنشئ حكمًا شرعيًا ولا تسوغ تخوين الناس بالحدس.',
        bodyEn:
          'In classical Islamic ethics, Ibn Miskawayh linked truthfulness in Tahdhib al-Akhlaq to disciplined courage, self-mastery, and civic trust, while Ibn Hazm warned in al-Akhlaq wa al-Siyar that chronic deception erodes peace of mind and integrity through constant fear of exposure—with exact print-edition pagination checks for both works transparently retained as open items. From contemporary communication psychology, Timothy Levine’s Truth-Default Theory demonstrates that human communication operates on a baseline presumption of honesty because trust is essential for everyday cooperation; simultaneously, people perform modestly when attempting to detect deception purely through intuition without corroborating evidence. Mayer and colleagues’ integrative model of organizational trust reinforces that durable credibility rests on three intertwined pillars: ability, benevolence, and integrity—with truthfulness anchoring integrity. Deception therefore damages not merely the deceived party but collective social trust, while empirical models describe communication dynamics without issuing religious rulings or justifying suspicion through guesswork.',
        citationIds: ['REF-T-003', 'REF-T-004', 'REF-P-080', 'REF-P-047'],
      },
      {
        key: 'knight_context',
        headingAr: 'موقع الصدق ضمن منظومة أخلاق الفارس الثمانية عشر (سياق محفوظ)',
        headingEn: 'Truthfulness Within the Eighteen Knightly Ethics (Preserved Overview)',
        epistemicTag: 'I',
        bodyAr:
          'حفظًا لكل عنصر ورد في المسودة المبكرة دون حذف أي محتوى معرفي، تنتظم الصفات الثماني عشرة لأخلاق الفارس — المقرر بسط دراستها التساعية التفصيلية لاحقًا عند استكمال المجلد الثامن — في أربع دوائر سلوكية عملية يشكّل الصدق محورها الأول ورابطها الداخلي؛ إذ بغير الصدق تنقلب الشجاعة إلى تهور أو استعراض، والعدل إلى محاباة، والرحمة إلى مجاملة مائعة، وضبط النفس إلى تكلّف صوري لا يدوم عند أول اختبار.',
        bodyEn:
          'Preserving every element of the earlier overview draft without content loss, the eighteen knightly ethics—scheduled for dedicated expansion later inside Volume VIII—organize into four practical domains anchored by truthfulness. Without truthfulness, courage degrades into theatrics, justice into favoritism, mercy into hollow flattery, and self-control into fragile performance collapsing under real pressure.',
        bulletsAr: [
          'دائرة الصدق والموثوقية: الصدق، الأمانة، الوفاء بالعهد، مطابقة القول للفعل.',
          'دائرة القوة المنضبطة والعدل: الشجاعة المنضبطة، العدل والإنصاف، نصرة المظلوم، الوفاء بالحقوق.',
          'دائرة الرحمة والكرامة: الرحمة، التواضع، حفظ الكرامة الإنسانية، الإحسان حتى مع المخالف.',
          'دائرة ضبط النفس وصون الآخرين: ضبط النفس، حفظ اللسان، احترام الخصوصية، عدم الغدر والخيانة، عدم الاعتداء، الاعتراف بالخطأ والاعتذار.',
        ],
        bulletsEn: [
          'Trustworthiness: truthfulness, integrity, keeping covenants, aligning word with deed.',
          'Disciplined Justice: measured courage, fairness, defending the wronged, fulfilling rights.',
          'Mercy & Dignity: compassion, humility, protecting human dignity, kindness to those who differ.',
          'Restraint & Safety: self-control, guarding speech, respecting privacy, non-treachery, non-aggression, owning mistakes.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي ومؤشرات التنمية المتدرجة',
        headingEn: 'Daily Practice & Gradual Cultivation Steps',
        epistemicTag: 'I',
        bodyAr:
          'يُترجم الصدق من فضيلة نظرية إلى سلوك يومي قابل للملاحظة حين يُمارَس في التفاصيل الصغيرة قبل المواقف الكبرى. وفي بيئة العمل والأسرة والبحث العلمي، تتجلى متانة الصدق في إبلاغ الطرف الآخر مبكرًا عند تعذّر الالتزام بدل اختلاق الأعذار في اللحظة الأخيرة، وفي تصحيح الخبر غير المؤكد علنًا إذا تبيّن خطؤه، وفي تربية الأطفال على الأمان في قول الحقيقة دون ترهيب مفرط يدفعهم إلى الكذب دفاعًا عن أنفسهم. كما يُعد الاستمرار على التوفيق بين الحق واللطف — أي قول الحقيقة بوقار يحمي الكرامة ولا يفضح ما لا مسوغ لكشفه — علامة نضج الفارس الحقيقي.',
        bodyEn:
          'Truthfulness moves from abstract ideal to observable character when practiced in small daily moments before dramatic tests arrive. Inside workplaces, families, and scholarship, durable honesty appears in disclosing constraints early rather than inventing last-minute excuses, correcting unverified claims openly once discovered wrong, and raising children inside enough emotional safety that admitting mistakes never triggers terror-driven lying. Balancing truth with dignity—speaking plainly without humiliating or exposing what requires no exposure—marks mature chivalry.',
        bulletsAr: [
          'الصدق في الوعد والعمل: الالتزام بالموعد والمواصفات، وإبلاغ الطرف الآخر مبكرًا عند تعذّر التنفيذ.',
          'الصدق عند الخطأ: الاعتراف الصريح بالخطأ والاعتذار وجبر الضرر بدلًا من إلقاء اللوم أو التبرير.',
          'التحقق قبل النقل: الامتناع عن تداول الأخبار أو الاتهامات غير المؤكدة، وتصحيح الخطأ علنًا إذا وقع.',
          'التوازن مع الرحمة والخصوصية: قول الحق بأسلوب يحفظ الكرامة ولا يفشي سرًّا لا مصلحة مشروعة في إفشائه.',
        ],
        bulletsEn: [
          'Honesty in work and promises: honoring deadlines and scope, and disclosing constraints early rather than concealing setbacks.',
          'Accountability in error: admitting mistakes, apologizing plainly, and repairing harm instead of blame-shifting.',
          'Verification before sharing: refraining from circulating unconfirmed claims and issuing clear corrections when wrong.',
          'Truth paired with mercy and privacy: speaking honestly without cruelty or gratuitous disclosure of private matters.',
        ],
        citationIds: ['REF-I-001', 'REF-P-047'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الصدق وبين الفظاظة أو إيذاء مشاعر الناس وكشف أسرارهم بحجة الصراحة.',
      'ربط الشجاعة بالقسوة أو التسلط بدلًا من الصدق مع النفس وضبط الغضب والاعتراف بالخطأ.',
      'قصر الصدق والأمانة والإنصاف على الدائرة القريبة وحرمان المخالف منها.',
    ],
    misconceptionsEn: [
      'Confusing truthfulness with harshness or needless exposure of private faults under blunt honesty.',
      'Mistaking dominance for courage instead of honest self-accountability and owning mistakes.',
      'Restricting honesty and fairness solely to one’s inner circle.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الاعتذار والاعتراف بالخطأ ضعفًا في الشخصية؟',
        a: 'على العكس تمامًا؛ الاعتراف الصادق بالخطأ وجبر الضرر من أوضح علامات القوة النفسية والنزاهة الأخلاقية.',
      },
      {
        q: 'هل يعني الصدق قول كل ما يخطر بالبال أو إفشاء الأسرار؟',
        a: 'لا؛ الصدق تحرّي الحق وعدم الكذب، لكنه لا يوجب التحدث فيما لا يعني أو كشف أسرار الناس بلا مسوّغ شرعي أو أخلاقي معتبر.',
      },
    ],
    faqsEn: [
      {
        q: 'Does apologizing and owning a mistake signal weakness?',
        a: 'The opposite: honest acknowledgment and repairing harm reflect psychological maturity and moral courage.',
      },
      {
        q: 'Does truthfulness require voicing every passing thought or exposing private secrets?',
        a: 'No. Truthfulness forbids deception, yet it remains governed by wisdom, discretion, and respect for confidentiality.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-004', 'REF-P-047', 'REF-P-080', 'REF-I-001'],
  },
};
