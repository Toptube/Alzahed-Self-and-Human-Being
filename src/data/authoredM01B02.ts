import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 7 Authorship — Book M01.B02 (حقيقة الإنسان في الإسلام)
 * Completes ALL remaining 8 immutable planned IDs + 3 non-destructive Phase 7 expansion entries:
 * (A02 الفطرة الإنسانية already authored & internally published in Phase 6).
 *
 * Total authored in this file: 11 entries -> M01.B02 becomes 12/12 complete & internally published!
 * Strict honesty: human specialist reviews remain strictly NOT STARTED.
 */

export const AUTHORED_M01_B02: Record<string, FullArticleContent> = {
  'M01.B02.C01.S01.A01': {
    articleId: 'M01.B02.C01.S01.A01',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-011', 'WRK-012', 'WRK-022'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة السابعة لاستكمال كتاب المجلد الأول الثاني؛ المراجعة البشرية لم تبدأ بعد.',
    editorialNoteEn: 'Phase 7 authorship completing Book M01.B02; human specialist review not started yet.',
    reviewNoteAr: 'نشر تحريري داخلي بعد فحص الآيات والمصادر؛ المراجعة الشرعية والنفسية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human Sharia and psychology specialist reviews.',
    openVerificationItemsAr: ['مطابقة صفحات تفسير ابن كثير والمفردات ورقيًا', 'مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Print pagination check for Tafsir Ibn Kathir & al-Mufradat', 'Human Sharia review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: موقع السؤال عن أصل الإنسان وكرامته',
        headingEn: 'Introduction: Why Origins Define Human Worth',
        epistemicTag: 'I',
        bodyAr:
          'يتحدد تعامل الإنسان مع نفسه ومع غيره بقدر تصوّره لأصل وجوده وقيمته: هل هو مجرد مادة عابرة تُقاس قيمتها بالإنتاج والمكانة، أم كائن مكرّم ذو غاية ومسؤولية؟ يفتح هذا المدخل التصوّر الإسلامي الذي يجمع بين تكريم الخلق وبين تواضع المخلوق، فيحفظ النفس من الاستصغار والذل من جهة، ومن الكبر والتأله من جهة أخرى.',
        bodyEn:
          'How we treat ourselves and others mirrors what we believe about human origin: mere accidental matter valued by output, or an honored moral being endowed with purpose. Islamic anthropology pairs dignity with humility—guarding equally against self-contempt and arrogance.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'التأصيل القرآني (Q) للتكريم وأحسن تقويم',
        headingEn: 'Quranic Foundation (Q): Inherent Honor & Finest Form',
        epistemicTag: 'Q',
        bodyAr:
          'يُقرّر القرآن الكريم أصلين متكاملين: الأول إتقان الخلق البشري في قوله تعالى: ﴿لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ﴾ (سورة التين: 4)، والثاني التكريم العام الشامل لجميع بني آدم في قوله تعالى: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ وَرَزَقْنَاهُمْ مِنَ الطَّيِّبَاتِ وَفَضَّلْنَاهُمْ عَلَىٰ كَثِيرٍ مِمَّنْ خَلَقْنَا تَفْضِيلًا﴾ (سورة الإسراء: 70)، مقترنًا بغاية الاستخلاف في الأرض: ﴿إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً﴾ (سورة البقرة: 30).',
        bodyEn:
          'The Quran affirms humanity is formed in the finest stature (Surah al-Tin, 95:4) and honored universally across all children of Adam (Surah al-Isra, 17:70), entrusted with earthly stewardship (Surah al-Baqarah, 2:30).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'الفهم التفسيري والمعجمي للتكريم (T)',
        headingEn: 'Classical Exegetical & Lexical Reading (T)',
        epistemicTag: 'T',
        bodyAr:
          'يشير ابن كثير (REF-Q-002 — تصنيف فعلي T) عند تفسير آية الإسراء إلى أن التكريم يشمل تهيئة البنية الجسدية المتزنة، ومنح العقل المميّز، وتسخير الطيبات، وتيسير سُبل العيش والتعلّم. كما يبيّن الراغب الأصفهاني في «المفردات» أن الكرم والفضل يتضمنان الشرف المصحوب بالمسؤولية؛ فالتكريم الإلهي لا يُمنح للتفاخر العرقي أو الطبقي، بل ليكون أساسًا لحفظ الحقوق ومقابلة النعمة بالشكر والعدل.',
        bodyEn:
          'Ibn Kathir (REF-Q-002, effectively heritage T) explains that divine honoring encompasses balanced anatomy, discerning intellect, and stewardship. Al-Raghib al-Asfahani emphasizes that honor entails responsibility rather than racial or social superiority.',
        citationIds: ['REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'editorial',
        headingAr: 'أثر الكرامة في الزهد والفروسية والرحمة (I)',
        headingEn: 'Dignity Through Zuhd, Chivalry & Mercy (I)',
        epistemicTag: 'I',
        bodyAr:
          'في البوصلة التحريرية للزاهد، يولّد الإيمان بالكرامة الأصيلة ثلاث ثمرات نفسية: «الزهد» بمعنى تحرير القلب من ربط القيمة الذاتية بمدح الناس أو تكديس المال، و«الفروسية» بمعنى حفظ كرامة الضعيف والمخالف ورفض الإهانة والغدر، و«الرحمة» التي تحرّم إذلال الإنسان في التربية أو العمل أو الإعلام أو العيادة النفسية.',
        bodyEn:
          'Recognizing intrinsic dignity yields three ethical fruits: zuhd frees self-worth from wealth or applause; chivalry shields the vulnerable and refuses humiliation; and mercy governs pedagogy, work, media, and clinical care.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل الكرامة الإنسانية في الإسلام خاصة بالمسلم فقط؟', a: 'التكريم الأساسي في آية الإسراء (17:70) عام لبني آدم جميعًا، ويصون حياتهم وأعراضهم وكرامتهم الإنسانية؛ أما التفاضل بالتقوى والعمل فهو ميزان الآخرة.' },
    ],
    faqsEn: [
      { q: 'Is basic human dignity restricted solely to believers?', a: 'No. Surah al-Isra 17:70 affirms universal honor for all children of Adam; spiritual rank by piety belongs to divine judgment.' },
    ],
    misconceptionsAr: [
      'قصر قيمة الإنسان على دخله المادي أو إنجازاته الظاهرة أو جماله الجسدي.',
      'استعمال خطاب «تواضع النفس» لتحقير الإنسان وإشعاره بالعدمية والهوان.',
    ],
    misconceptionsEn: [
      'Equating human worth solely with wealth, status, or physical appearance.',
      'Misusing humility rhetoric to degrade people or induce chronic worthlessness.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A03': {
    articleId: 'M01.B02.C01.S01.A03',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-029', 'WRK-032'],
    editorialNoteAr: 'تأليف ضمن المرحلة السابعة مع حوار نقدي متزن مع نموذج ماسلو ونظرية التعلق.',
    editorialNoteEn: 'Phase 7 authorship engaging Maslow and attachment theory critically.',
    reviewNoteAr: 'نشر داخلي بعد الفحص؛ المراجعة البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية بشرية لترتيب الحاجات'],
    openVerificationItemsEn: ['Human psychology and Sharia review of need hierarchy'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: الإنسان كائن ذو حاجات متداخلة لا متناحرة',
        headingEn: 'Introduction: Interwoven Human Needs',
        epistemicTag: 'I',
        bodyAr:
          'لا يعيش الإنسان بالخبز وحده ولا بالمعنى المجرد وحده. تجاهل الحاجات الجسدية والعاطفية يولّد قسوة وانفصالًا عن الواقع، وحصر الحياة في الاستهلاك يولّد فراغًا روحيًا مهما اتسعت الموارد.',
        bodyEn:
          'Humans live by neither bread alone nor abstract meaning alone. Ignoring bodily or emotional needs breeds harshness, while reducing life to consumption leaves spiritual emptiness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran_sunnah',
        headingAr: 'التوازن النبوي والقرآني في رعاية الحقوق والحاجات (Q/S)',
        headingEn: 'Balanced Stewardship of Needs in Quran & Sunnah (Q/S)',
        epistemicTag: 'S',
        bodyAr:
          'يجمع القرآن بين الدنيا والآخرة في قوله تعالى: ﴿وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا﴾ (سورة القصص: 77)، وأرسى النبي صلى الله عليه وسلم قاعدة التوازن الحيوي في إقرار قول سلمان لأبي الدرداء: «إِنَّ لِرَبِّكَ عَلَيْكَ حَقًّا، وَلِنَفْسِكَ عَلَيْكَ حَقًّا، وَلِأَهْلِكَ عَلَيْكَ حَقًّا، فَأَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ» فأقره بقوله: «صَدَقَ سَلْمَانُ» (صحيح البخاري، كتاب الصوم، رقم 1968).',
        bodyEn:
          'The Quran balances worldly and ultimate aims (28:77), and the Prophet endorsed Salman’s balanced formula granting due rights to God, one’s own body/soul, and family (Sahih al-Bukhari, #1968).',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'modern',
        headingAr: 'حوار نقدي مع هرم ماسلو ونظرية الأمان (P/E)',
        headingEn: 'Critical Dialogue with Maslow & Attachment Research (P/E)',
        epistemicTag: 'P',
        bodyAr:
          'أبرز أبو زيد البلخي (REF-T-002) حاجة البدن للغذاء والنوم وتوازن المزاج مع حاجة النفس للأمن والهدوء، وقدّم أبراهام ماسلو (REF-P-015) إطارًا وصفيًا لتدرج الحاجات الفسيولوجية والأمان والانتماء والتقدير وتحقيق الذات، كما أوضح جون بولبي (REF-E-001) محورية الأمان العاطفي المبكر. غير أن موسوعة الزاهد تنبّه إلى أن ترتيب الحاجات ليس جدارًا صلبًا جامدًا؛ فقد يثبت إنسان في أشد ظروف الحاجة المادية بسبب وضوح المعنى والغاية الأخلاقية والصلة الإيمانية.',
        bodyEn:
          'Al-Balkhi paired bodily hygiene with emotional calm, Maslow (1954) mapped physiological, safety, belonging, esteem, and self-actualization needs, and Bowlby illuminated early emotional security. Zahed notes that meaning and moral purpose often sustain people even when material tiers are constrained.',
        citationIds: ['REF-T-002', 'REF-P-015', 'REF-E-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل تُعد الحاجة للراحة والانتماء والتقدير ضعفًا دينيًا؟', a: 'لا؛ هي حاجات فطرية مشروعة إذا أُديرت باعتدال دون أن تستعبد القلب أو تطغى على الحق والعدل.' },
    ],
    faqsEn: [
      { q: 'Are needs for rest, belonging, and esteem spiritual weakness?', a: 'No. They are healthy innate needs when balanced without controlling the heart or overriding justice.' },
    ],
    misconceptionsAr: [
      'معاملة الزهد كحرمان قسري من الحاجات الجسدية والعاطفية المشروعة.',
      'تطبيق هرم ماسلو كقانون قطعي يفصل القيمة الروحية عن سائر الحياة.',
    ],
    misconceptionsEn: [
      'Equating zuhd with severe deprivation of legitimate bodily or emotional needs.',
      'Treating Maslow’s hierarchy as an inflexible law separating spirituality from daily life.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-P-015', 'REF-E-001', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A04': {
    articleId: 'M01.B02.C01.S01.A04',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-016', 'WRK-031'],
    editorialNoteAr: 'تأليف ضمن المرحلة السابعة يوازن بين المسؤولية الفردية وبين العوامل النفسية والبيئية.',
    editorialNoteEn: 'Phase 7 authorship balancing moral agency with biological and environmental factors.',
    reviewNoteAr: 'نشر داخلي بعد الفحص؛ المراجعة البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة عقدية وأصولية بشرية لمباحث الإرادة والكسب'],
    openVerificationItemsEn: ['Human theological and Usul review of moral agency'],
    sections: [
      {
        key: 'quran',
        headingAr: 'قابلية الاختيار والتغيير في القرآن الكريم (Q)',
        headingEn: 'Choice & Accountability in the Quran (Q)',
        epistemicTag: 'Q',
        bodyAr:
          'يثبت القرآن للإنسان قدرةً حقيقية على التمييز والاختيار ضمن حدود طاقته: ﴿وَهَدَيْنَاهُ النَّجْدَيْنِ﴾ (سورة البلد: 10)، و﴿فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ﴾ (سورة الكهف: 29)، ويربط التحول الاجتماعي بتغير ما في الأنفس: ﴿إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ﴾ (سورة الرعد: 11). كما يُعفي المكرَه والمضطر وفاقد الأهلية، ويجعل التكليف على قدر الوسع: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ (سورة البقرة: 286).',
        bodyEn:
          'The Quran affirms real moral choice—guiding humanity to the two paths (90:10), affirming voluntary belief (18:29), tying change to inner transformation (13:11), and bounding obligation strictly by capacity (2:286).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'sunnah',
        headingAr: 'النية بوصفها معيار القصد والمسؤولية (S)',
        headingEn: 'Intention as the Axis of Agency (S)',
        epistemicTag: 'S',
        bodyAr:
          'يُعدّ حديث عمر بن الخطاب رضي الله عنه: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ» (صحيح البخاري، رقم 1؛ صحيح مسلم، رقم 1907) أصلًا في ربط الفعل بالإرادة الواعية، مع مراعاة قواعد الشريعة في العفو عن الخطأ والنسيان وما لا يقع تحت سيطرة العقل الحاضر.',
        bodyEn:
          'The Hadith "Actions are judged by intentions" (Bukhari #1; Muslim #1907) anchors responsibility in conscious intent, harmonizing with legal exemptions for coercion, error, and incapacity.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'modern',
        headingAr: 'الكفاءة الذاتية والحدود الواقعية للاختيار (P/I)',
        headingEn: 'Self-Efficacy & Real-World Limits (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي فكرة المسؤولية المتزنة مع أبحاث ألبرت باندورا (REF-P-017) حول الكفاءة الذاتية (self-efficacy)، أي إدراك الإنسان قدرته الفعلية على إحداث أثر ضمن بيئته. وفي الوقت نفسه ترفض موسوعة الزاهد طرفي النقيض: «الجبرية القاتلة» التي تُلغي السعي بحجة الظروف أو الوراثة، و«اللوم القاسي» الذي يحمّل المريض النفسي أو ضحية الأذى ما لا يطيقه من طاقة.',
        bodyEn:
          'Balanced accountability resonates with Bandura’s self-efficacy research while rejecting both fatalism (denying agency altogether) and cruel blame (holding trauma survivors or severely ill persons liable beyond their capacity).',
        citationIds: ['REF-P-017', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل وجود عوامل وراثية أو طفولة قاسية يلغي المسؤولية بالكامل؟', a: 'يُخفّف فهمُ الظروف من القسوة في الحكم، لكنه لا يلغي إمكانية السعي التدريجي للتحسن وطلب المساعدة المتخصصة.' },
    ],
    faqsEn: [
      { q: 'Do genetics or harsh childhoods eliminate all responsibility?', a: 'Context tempers judgment with mercy without erasing the gradual possibility of growth and seeking help.' },
    ],
    misconceptionsAr: [
      'إسقاط كامل المسؤولية عن السلوك الأخلاقي بدعوى الظروف النفسية أو الاجتماعية وحدها.',
      'محاسبة المصاب بمرض نفسي حاد كما يُحاسب المتعافي كامل القدرة.',
    ],
    misconceptionsEn: [
      'Absolving all ethical harm solely because of background or stress.',
      'Holding someone in acute clinical crisis to the exact standards of unimpaired agency.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-017', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A05': {
    articleId: 'M01.B02.C01.S01.A05',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-028'],
    editorialNoteAr: 'تأليف ضمن المرحلة السابعة حول العلاقة بين التكليف الشرعي والحرية الأخلاقية.',
    editorialNoteEn: 'Phase 7 authorship on moral responsibility (taklif) and structured freedom.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الأصولية والشرعية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human Sharia/Usul review.',
    openVerificationItemsAr: ['مطابقة صفحات الموافقات للشاطبي (REF-T-009)'],
    openVerificationItemsEn: ['Verify print pagination in al-Shatibi’s al-Muwafaqat'],
    sections: [
      {
        key: 'intro',
        headingAr: 'الحرية المسؤولة مقابل الفوضى والاستعباد',
        headingEn: 'Responsible Freedom vs. Chaos or Servitude',
        epistemicTag: 'I',
        bodyAr:
          'لا يتناقض التكليف في التصوّر الإسلامي مع الحرية الحقيقية، بل يُؤسسها؛ لأن أعظم ما يقيّد حرية الإنسان هو استعباده للهوى العاجل أو لرغبات الناس أو للقلق المزمن من فوات الدنيا.',
        bodyEn:
          'Moral accountability does not negate genuine freedom; it safeguards freedom by liberating the person from enslavement to impulse, crowd approval, or anxious attachment to wealth.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'usul',
        headingAr: 'مقاصد التكليف وسماحة الوسع (Q/T)',
        headingEn: 'Maqasid of Taklif & Capacity Limits (Q/T)',
        epistemicTag: 'T',
        bodyAr:
          'يؤصل القرآن قاعدة اليسر ورفع الحرج في قوله تعالى: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ (سورة البقرة: 286)، وقوله: ﴿يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ﴾ (سورة النساء: 28). ويبيّن أبو إسحاق الشاطبي في «الموافقات» (REF-T-009) أن الشريعة جاءت لحفظ مصالح العباد (الدين، النفس، العقل، النسل، المال) وإخراج المكلف عن داعية هواه ليكون عبدًا لله اختيارًا.',
        bodyEn:
          'Quranic ease (2:286; 4:28) underpins al-Shatibi’s thesis in al-Muwafaqat: legal obligations preserve five core human goods—faith, life, intellect, lineage, and property—freeing people from destructive whim.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'compare',
        headingAr: 'حوار مع علم النفس الإنساني (P)',
        headingEn: 'Dialogue with Humanistic Autonomy (P)',
        epistemicTag: 'P',
        bodyAr:
          'يلتقي النموذج الإنساني لدى كارل روجرز (REF-P-016) مع التكريم الإسلامي في رفض الإكراه والقهر التربوي واحترام صدق التجربة الذاتية، غير أن الفلسفة الأخلاقية الإسلامية تضيف بُعدًا مهمًا: وهو أن حرية الفرد تتكامل مع حقوق الآخرين وحدود العدل والرحمة ولا تنفصل عنها.',
        bodyEn:
          'Carl Rogers’s respect for personal authenticity resonates against coercive control; Islamic ethics enriches autonomy by anchoring it within mutual rights, justice, and compassion.',
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل التكليف يعني إلغاء التفكير الشخصي والاختلاف؟', a: 'لا؛ التكليف يفترض وجود عقل مميز وقلب واعٍ، ولذلك سقط التكليف عن الصغير غير المميز والمجنون وفاقد الإدراك.' },
    ],
    faqsEn: [
      { q: 'Does taklif eliminate personal thought?', a: 'No. Moral accountability presupposes discernment and free will; it is lifted whenever reason or capacity is absent.' },
    ],
    misconceptionsAr: [
      'تعريف الحرية بأنها غياب كل قيد أخلاقي أو مسؤولية تجاه الآخرين.',
      'توظيف التكليف الشرعي كأداة قمع تُسقط الرخص والوسع البشري.',
    ],
    misconceptionsEn: [
      'Defining freedom strictly as the absence of all ethical accountability.',
      'Using moral duty as coercion while ignoring legal mercy and capacity limits.',
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-016', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A06': {
    articleId: 'M01.B02.C01.S01.A06',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-002', 'WRK-014', 'WRK-019'],
    editorialNoteAr: 'تأليف ضمن المرحلة السابعة حول واقعية الضعف والقوة في النفس الإنسانية.',
    editorialNoteEn: 'Phase 7 authorship on realistic human vulnerability and resilience.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Human Sharia and psychology review'],
    sections: [
      {
        key: 'quran',
        headingAr: 'اعتراف القرآن بالضعف البشري وتوقعه (Q)',
        headingEn: 'Quranic Realism Regarding Human Vulnerability (Q)',
        epistemicTag: 'Q',
        bodyAr:
          'يتعامل القرآن مع الإنسان بواقعية رحيمة بلا مثالية خيالية، فيقرر: ﴿وَخُلِقَ الْإِنسَانُ ضَعِيفًا﴾ (سورة النساء: 28)، ومع ذلك يمنحه طاقة الصبر والتقويم والمجاهدة حين يستعين بربه ويأخذ بالأسباب.',
        bodyEn:
          'Rather than demanding robotic perfection, the Quran names human fragility explicitly—"and humankind was created weak" (4:28)—while opening pathways of growth, patience, and renewal.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'الفروسية الحقيقية: قوة متواضعة لا قسوة متغطرسة (T/I)',
        headingEn: 'Chivalry: Humble Strength Without Cruelty (T/I)',
        epistemicTag: 'I',
        bodyAr:
          'في قراءة ابن الجوزي في «صيد الخاطر» (REF-T-016) وابن القيم في «إغاثة اللهفان» (REF-T-007)، لا تكمن القوة في إنكار التعب أو الخوف أو الحاجة، بل في إدارتها بالاستعانة والصدق والتدرج. وهنا تظهر «الفروسية» في موسوعة الزاهد: أن يعترف القوي بحدوده ويعتذر عند الخطأ ويطلب العون عند المرض دون أن يشعر بنقص في رجولته أو كرامته.',
        bodyEn:
          'Ibn al-Jawzi and Ibn al-Qayyim emphasize realistic moderation over rigid perfectionism. In Zahed’s chivalry lens, true strength means owning limitations, apologizing when wrong, and seeking medical or social support without shame.',
        citationIds: ['REF-T-007', 'REF-T-016', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل طلب المساعدة النفسية أو الطبية علامة ضعف؟', a: 'بل هو علامة وعي وحكمة ومبادرة إيجابية لحفظ النفس التي اؤتمن الإنسان عليها.' },
    ],
    faqsEn: [
      { q: 'Does seeking psychological or medical help show weakness?', a: 'No. It demonstrates wisdom, honesty, and active stewardship over one’s well-being.' },
    ],
    misconceptionsAr: [
      'اعتقاد أن المؤمن القوي لا يمر بفترات حزن أو خوف أو إرهاق.',
      'تفسير القوة النفسية بالقسوة والكتمان ورفض الاعتذار.',
    ],
    misconceptionsEn: [
      'Believing devout believers never experience sadness, fear, or exhaustion.',
      'Confusing emotional strength with harshness, suppression, or refusing to apologize.',
    ],
    refIds: ['REF-Q-001', 'REF-T-007', 'REF-T-016', 'REF-I-001'],
  },

  'M01.B02.C01.S01.A07': {
    articleId: 'M01.B02.C01.S01.A07',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-015'],
    editorialNoteAr: 'تأليف ضمن المرحلة السابعة حول معنى الابتلاء بالخير والشر والفرق بينه وبين العقاب الحتمي.',
    editorialNoteEn: 'Phase 7 authorship exploring trials (ibtila) in both prosperity and hardship.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية لتجنب الخلط بين الابتلاء ولوم المتألم'],
    openVerificationItemsEn: ['Human Sharia review safeguarding against victim-blaming'],
    sections: [
      {
        key: 'quran',
        headingAr: 'الابتلاء سنة الحياة في النعماء والضراء (Q)',
        headingEn: 'Trial in Both Ease and Hardship (Q)',
        epistemicTag: 'Q',
        bodyAr:
          'يُصحّح القرآن الفهم الضيق للابتلاء؛ فهو ليس حصرًا في المصائب، بل يشمل النعمة والشدة معًا لاختبار جودة العمل: ﴿الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا﴾ (سورة الملك: 2)، و﴿وَنَبْلُوكُم بِالشَّرِّ وَالْخَيْرِ فِتْنَةً﴾ (سورة الأنبياء: 35)، و﴿وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ﴾ (سورة البقرة: 155).',
        bodyEn:
          'The Quran frames trial across both adversity and prosperity (67:2; 21:35) and comforts those facing loss of security, provision, or loved ones with patience and hope (2:155).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'editorial',
        headingAr: 'خطورة تحويل «الابتلاء» إلى لوم للضحية (T/I)',
        headingEn: 'Safeguarding Against Harsh Victim-Blaming (T/I)',
        epistemicTag: 'I',
        bodyAr:
          'تنبه موسوعة الزاهد بشدة إلى خطأ خطير يشيع عند الأزمات: وهو الجزم بأن كل مرض نفسي أو خسارة إنما هي «عقاب إلهي» أو دليل ضعف إيمان، فهذا يتناقض مع سُنّة ابتلاء الأنبياء والصالحين ويضاعف ألم المصاب بدل مواساته. كما يتجلى الزهد العملي عند الابتلاء بالثراء والقوة بالإنصاف والتواضع، وعند الابتلاء بالفقد بالصبر واللجوء إلى الله وإلى أسباب العلاج والدعم البشري.',
        bodyEn:
          'Declaring someone’s illness or grief a divine punishment contradicts prophetic history and inflicts cruel shame. True mercy comforts the hurting while combining prayer, patience, and practical care; true zuhd governs wealth with justice and humility.',
        citationIds: ['REF-Q-002', 'REF-T-008', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل السعي لإزالة الضرر والمرض يتنافى مع الرضا بالابتلاء؟', a: 'لا؛ الأخذ بالأسباب المشروعة والتداوي ودفع الظلم من تمام الصبر والعمل المأمور به، وليس نقضًا للرضا.' },
    ],
    faqsEn: [
      { q: 'Does seeking relief or treatment conflict with accepting trials?', a: 'Never. Seeking lawful remedy, safety, and justice fulfills stewardship and complements patience.' },
    ],
    misconceptionsAr: [
      'قصر مفهوم الابتلاء على المرض والفقر والغفلة عن ابتلاء المال والسلطة.',
      'وصم المتألم أو المريض النفسي بأنه «مقصر دينيًا» أو «معاقب».',
    ],
    misconceptionsEn: [
      'Limiting trial strictly to hardship while ignoring tests of wealth and power.',
      'Shaming distressed or ill individuals as lacking faith.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-008', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A01': {
    articleId: 'M01.B02.C02.S01.A01',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-009', 'WRK-035'],
    editorialNoteAr: 'تأليف ضمن المرحلة السابعة حول تكامل الجسد والنفس والعقل وحدود الاختزال المادي.',
    editorialNoteEn: 'Phase 7 authorship on mind-body integration without reductive materialism.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الطبية والنفسية والشرعية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة طبية/أعصاب بشرية للعلاقة بين الجسد والمزاج'],
    openVerificationItemsEn: ['Human medical/neuroscience review of mind-body interplay'],
    sections: [
      {
        key: 'heritage',
        headingAr: 'تكامل البدن والنفس عند البلخي وابن سينا (T)',
        headingEn: 'Mind-Body Integration in al-Balkhi & Ibn Sina (T)',
        epistemicTag: 'T',
        bodyAr:
          'لم تنفصل رعاية البدن عن رعاية النفس في التراث الطبي الإسلامي؛ فقد بنى أبو زيد البلخي كتابه «مصالح الأبدان والأنفس» (REF-T-002) على أن اضطراب الجسد (كالسهر والجوع والحمى) يؤثر في المزاج والانفعال، كما أن استمرار الهم والغضب يرهق البدن. وقد بحث ابن سينا في «كتاب النفس» (REF-T-013) العلاقة بين القوى الحيوانية والبدن والإدراك ضمن سياق عصره الفلسفي والطبي.',
        bodyEn:
          'Classical Islamic physicians saw mind and body as reciprocal partners. Al-Balkhi built Masalih al-Abdan wa al-Anfus on how sleep, nutrition, and somatic illness affect mood—and how chronic distress burdens the body. Ibn Sina likewise analyzed embodied perception within medieval medicine.',
        citationIds: ['REF-T-002', 'REF-T-013'],
      },
      {
        key: 'modern',
        headingAr: 'المنظور العصبي الحيوي الحديث وحدوده (P/I)',
        headingEn: 'Neurobiological Evidence & Its Limits (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد علوم الأعصاب المعرفية (REF-P-005) والطب الحديث أثر النوم والهرمونات والالتهاب والدواء والنشاط البدني على الانتباه والمزاج والتنظيم الانفعالي. وتفصل موسوعة الزاهد هنا بدقة: احترام الجسد ورعايته وعلاجه دوائيًا عند الحاجة أمانة شرعية وأخلاقية؛ وفي المقابل لا يعني ارتباط المشاعر بكيمياء الدماغ أن معنى الحياة والقيم والمسؤولية الأخلاقية مجرد تفاعلات كيميائية بلا غاية.',
        bodyEn:
          'Cognitive neuroscience (Gazzaniga et al., 2019) verifies how sleep, endocrine state, exercise, and medication affect attention and emotion. Caring for the body is a moral trust—yet neural correlation does not reduce human dignity, meaning, or conscience to bare chemistry.',
        citationIds: ['REF-P-005', 'REF-S-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل استخدام الدواء النفسي لتعديل خلل جسدي أو عصبي يناقض الإيمان؟', a: 'قطعًا لا؛ الدواء من جملة التداوي المشروع الذي أرشد إليه النبي صلى الله عليه وسلم.' },
    ],
    faqsEn: [
      { q: 'Does psychiatric medication contradict faith?', a: 'No. Medication belongs to lawful medical care encouraged in Prophetic guidance.' },
    ],
    misconceptionsAr: [
      'اعتبار كل ضيق نفسي قضية روحية بحتة وإهمال فحوص النوم والغدة الدرقية والفيتامينات والعلاج الطبي.',
      'اختزال الإنسان بأكمله في دماغه وإلغاء المعنى والأخلاق.',
    ],
    misconceptionsEn: [
      'Treating every mood disturbance as purely spiritual while skipping medical checks.',
      'Reducing the entire human person to neural tissue without moral meaning.',
    ],
    refIds: ['REF-S-001', 'REF-T-002', 'REF-T-013', 'REF-P-005', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A02': {
    articleId: 'M01.B02.C02.S01.A02',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-040', 'WRK-041'],
    editorialNoteAr: 'تأليف ضمن المرحلة السابعة يربط الكرامة الأصيلة بحفظ الحقوق الأساسية والسرية وعدم الإيذاء.',
    editorialNoteEn: 'Phase 7 authorship connecting intrinsic dignity to core rights, privacy, and non-harm.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والقانونية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية وحقوقية بشرية'],
    openVerificationItemsEn: ['Human Sharia and human-rights review'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'المقاصد الكلية وحرمة الدم والعرض والمال والعقل (Q/T)',
        headingEn: 'Universal Objectives Protecting Life, Mind & Honor (Q/T)',
        epistemicTag: 'T',
        bodyAr:
          'يتلاقى نص التكريم العام في سورة الإسراء (17:70) مع نظام المقاصد الخمس التي وثقها الشاطبي في «الموافقات» (REF-T-009): حفظ الدين والنفس والعقل والنسل والمال. وتتحول هذه المقاصد نفسيًا واجتماعيًا إلى حقوق ملموسة: الأمان من الاعتداء، وحفظ الخصوصية والأسرار، ومنع الوصم والتشهير، وكفالة العلاج والتعليم والرعاية للضعفاء.',
        bodyEn:
          'Universal dignity (17:70) grounds the five core objectives analyzed by al-Shatibi: protecting faith, life, intellect, family/lineage, and property. In daily life this means physical safety, privacy, freedom from shaming, and access to care and education.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'mercy',
        headingAr: 'الكرامة في سياق الصحة النفسية وأخلاقيات الرعاية (P/E/I)',
        headingEn: 'Dignity in Mental Health & Safe Care Ethics (P/E/I)',
        epistemicTag: 'I',
        bodyAr:
          'تؤكد موسوعة الزاهد — متوافقةً في ذلك مع معايير الأخلاقيات الطبية المعاصرة وإرشادات السلامة العالمية (REF-P-002، REF-E-002) — أن المريض النفسي والطفل والمرأة والمسنّ وذوي الإعاقة لا يفقدون شيئًا من كرامتهم بسبب ضعفهم؛ فلا يجوز التشهير بحالاتهم أو تصوير معاناتهم أو تحويل تشخيصهم إلى تهمة أخلاقية.',
        bodyEn:
          'Aligned with global care ethics and WHO safe-messaging principles, people experiencing illness, vulnerability, age, or disability never lose an ounce of dignity. Exploiting suffering, breaching confidentiality, or turning diagnoses into moral verdicts violates mercy and justice.',
        citationIds: ['REF-P-002', 'REF-E-002', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل تشمل الكرامة حماية خصوصية الإنسان في العالم الرقمي؟', a: 'نعم؛ حرمة التستر وعدم تتبع العورات والتشهير تنطبق بقوة مضاعفة على المنصات الرقمية ومواقع التواصل.' },
    ],
    faqsEn: [
      { q: 'Does dignity protect digital privacy?', a: 'Yes. Prohibitions against exposing secrets and public shaming apply doubly across online platforms.' },
    ],
    misconceptionsAr: [
      'إفشاء أسرار المتألمين أو نشر قصصهم الحساسة بدعوى «العبرة والموعظة».',
      'ربط حقوق الإنسان الأساسية بدرجة تقواه أو موافقته على رأي الأغلبية.',
    ],
    misconceptionsEn: [
      'Exposing private suffering online under the pretext of teaching lessons.',
      'Making basic human rights contingent on social conformity or status.',
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-002', 'REF-E-002', 'REF-I-001'],
  },

  // --- Phase 7 Non-Destructive New Expansion Topics in M01.B02 ---
  'M01.B02.C02.S01.A03': {
    articleId: 'M01.B02.C02.S01.A03',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-004', 'WRK-011'],
    editorialNoteAr: 'مدخل جديد أُضيف في المرحلة السابعة لسد محور مفقود فعليًا في M01.B02 دون حذف أي معرّف قديم.',
    editorialNoteEn: 'New non-destructive Phase 7 entry filling a genuinely missing M01.B02 axis.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة شرعية وبيئية بشرية'],
    openVerificationItemsEn: ['Human Sharia and environmental ethics review'],
    sections: [
      {
        key: 'quran',
        headingAr: 'الاستخلاف أمانة بناء لا تفويض سيطرة واستغلال (Q/T)',
        headingEn: 'Stewardship as Building Trust, Not Domination (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'يتجلّى معنى الاستخلاف في الجمع بين قوله تعالى: ﴿إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً﴾ (سورة البقرة: 30) وبين النهي الصريح عن الإفساد: ﴿وَلَا تَبْغِ الْفَسَادَ فِي الْأَرْضِ ۖ إِنَّ اللَّهَ لَا يُحِبُّ الْمُفْسِدِينَ﴾ (سورة القصص: 77). ويوضح التفسير واللغة (REF-Q-002، REF-T-010) أن عمارة الأرض تشمل إصلاح الإنسان لنفسه وأسرته ومجتمعه وموارده دون طغيان أو إهدار.',
        bodyEn:
          'Stewardship (2:30) is paired inseparably with prohibiting corruption on earth (28:77). Classical exegesis and lexicography emphasize cultivating life, institutions, and resources responsibly rather than exploiting them.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'mercy_zuhd',
        headingAr: 'الزهد والرحمة بوصفهما ضابطًا للإعمار (S/I)',
        headingEn: 'Zuhd & Mercy Governing Earthly Construction (S/I)',
        epistemicTag: 'I',
        bodyAr:
          'يحمي «الزهد» عمارة الأرض من التحول إلى جشع واستهلاك مدمر للمناخ والموارد؛ لأنه يدرّب الإنسان على الكفاية والشكر وإتقان العمل دون عبودية التكاثر. وتمتد «الرحمة» لتشمل الإنسان والحيوان والبيئة، مما يمنح العمل اليومي والمهني معنى عباديًا وأخلاقيًا يشفي الإنسان من الاغتراب والفراغ.',
        bodyEn:
          'Zuhd protects construction from reckless greed by balancing excellence with restraint, while mercy extends ethical care to humans, animals, and ecosystems—turning daily vocation into purposeful contribution rather than alienation.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل ينسجم الإتقان في العمل الدنيوي وبناء المؤسسات مع الزهد؟', a: 'نعم تمامًا؛ الزهد في القلب لا في ترك الإتقان أو التخلي عن عمارة الأرض وإفادة الناس.' },
    ],
    faqsEn: [
      { q: 'Is professional excellence compatible with zuhd?', a: 'Yes. Zuhd governs attachment inside the heart, never discouraging mastery or serving society.' },
    ],
    misconceptionsAr: [
      'اعتقاد أن الاستخلاف يبرّر الاستهلاك المفرط وتخريب البيئة باسم «تسخير الطبيعة».',
      'ربط التقوى بالانسحاب السلبي من الإنتاج والعمل العام.',
    ],
    misconceptionsEn: [
      'Claiming stewardship justifies environmental destruction.',
      'Equating piety with passive withdrawal from productive work.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-Q-002', 'REF-T-010', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A04': {
    articleId: 'M01.B02.C02.S01.A04',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-029'],
    editorialNoteAr: 'مدخل جديد أُضيف في المرحلة السابعة حول معنى الفلاح والسعادة بين الزهد والعمل.',
    editorialNoteEn: 'New Phase 7 entry examining falah and well-being between zuhd and purposeful work.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human specialist review.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Human Sharia and psychology review'],
    sections: [
      {
        key: 'quran',
        headingAr: 'دلالة «الفلاح» في القرآن الكريم (Q/T)',
        headingEn: 'Quranic Meaning of Falah (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'لا يقيس القرآن النجاح بحجم الثروة أو الشهرة العابرة، بل يربط الفلاح بالتزكية والصدق والعمل الصالح: ﴿قَدْ أَفْلَحَ مَن تَزَكَّىٰ﴾ (سورة الأعلى: 14)، و﴿قَدْ أَفْلَحَ مَن زَكَّاهَا﴾ (سورة الشمس: 9). ويوضح الراغب الأصفهاني في «المفردات» (REF-T-010) أن أصل الفلاح هو الشق والظفر بالخير الدائم الذي ينبت أثرًا باقيًا.',
        bodyEn:
          'The Quran anchors falah in inner purification and integrity (87:14; 91:9). Al-Raghib notes its lexical root evokes cultivating lasting fruit rather than chasing fleeting appearances.',
        citationIds: ['REF-Q-001', 'REF-T-010'],
      },
      {
        key: 'balance',
        headingAr: 'السعادة الهادئة مقابل متعة المقارنات الاستهلاكية (P/I)',
        headingEn: 'Calm Well-Being vs. Exhausting Status Competition (P/I)',
        epistemicTag: 'I',
        bodyAr:
          'عند المقارنة مع أدبيات تحقيق الذات والدافعية (REF-P-015) ومنازل الرضا والسكينة عند ابن القيم (REF-T-008)، يظهر أن السعادة القابلة للدوام أقرب إلى «السكينة والطمأنينة والمعنى والعلاقات الصادقة» منها إلى الإثارة المستمرة أو التفوق الاستعراضي. وهنا يجمع الزهد في موسوعة الزاهد بين جودة الحياة والإتقان المهني وبين خفة القلب وعدم الارتهان للكمال المادي.',
        bodyEn:
          'Comparing classical serenity (Madarij al-Salikin) with contemporary motivation research highlights that enduring well-being grows from meaning, contentment, and honest relationships rather than endless status comparison. Zuhd unites excellence with inner lightness.',
        citationIds: ['REF-T-008', 'REF-P-015', 'REF-S-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يعني الزهد كراهية الغنى أو رفض النجاح المهني؟', a: 'لا؛ الغنى الحلال مع الإتقان والإنفاق والعدل والتواضع نعمة عظيمة متى بقي المال في اليد لا في القلب.' },
    ],
    faqsEn: [
      { q: 'Does zuhd reject wealth or career success?', a: 'No. Lawful wealth paired with mastery, generosity, and humility is a blessing so long as it serves the heart rather than ruling it.' },
    ],
    misconceptionsAr: [
      'الخلط بين السعادة العميقة وبين النشوة اللحظية أو الإعجاب الرقمي.',
      'تصوير الكسل أو إهمال الكسب الحلال على أنه زهد وورع.',
    ],
    misconceptionsEn: [
      'Confusing lasting serenity with fleeting excitement or online applause.',
      'Disguising laziness or neglect of lawful work as zuhd.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-T-010', 'REF-P-015', 'REF-I-001'],
  },

  'M01.B02.C02.S01.A05': {
    articleId: 'M01.B02.C02.S01.A05',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-017', 'WRK-026', 'WRK-027', 'WRK-031', 'WRK-032'],
    editorialNoteAr: 'مدخل جديد أُضيف في المرحلة السابعة حول تفاعل الفطرة مع البيئة والتربية والخبرة.',
    editorialNoteEn: 'New Phase 7 entry on fitrah interacting with environment, upbringing, and experience.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة التربوية والنفسية والشرعية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة تربوية ونفسية بشرية'],
    openVerificationItemsEn: ['Human educational and psychological review'],
    sections: [
      {
        key: 'heritage',
        headingAr: 'تأصيل أثر البيئة والتربية في التراث الإسلامي (S/T)',
        headingEn: 'Environment & Pedagogy in Sunnah & Heritage (S/T)',
        epistemicTag: 'T',
        bodyAr:
          'يُبرز حديث الفطرة (صحيح البخاري، رقم 1358) التفاعل الدقيق بين الاستعداد الفطري وبين تأثير الأسرة والبيئة المبكرة. وشدّد ابن مسكويه في «تهذيب الأخلاق» (REF-T-003) على أثر العادة والقدوة والرفقة، كما رصد ابن خلدون في «المقدمة» (REF-T-014) الأثر النفسي المدمر للقسوة التربوية؛ إذ تولّد الخوف والتصنع والكذب وتُضعف المروءة والشجاعة الأخلاقية.',
        bodyEn:
          'The fitrah narration highlights how early family life shapes innate readiness. Ibn Miskawayh underscored habit and companionship, while Ibn Khaldun observed how harsh discipline damages honesty, curiosity, and moral courage.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-014'],
      },
      {
        key: 'modern',
        headingAr: 'التكامل مع علم نفس النمو والتعلم الاجتماعي (P/E)',
        headingEn: 'Dialogue with Developmental & Social Learning Science (P/E)',
        epistemicTag: 'P',
        bodyAr:
          'أضافت أبحاث جان بياجيه (REF-P-013) وليف فيغوتسكي (REF-P-014) وألبرت باندورا (REF-P-017) وجون بولبي (REF-E-001) أدوات قيّمة لفهم تدرج التفكير، وأهمية السياق الثقافي واللغة، والتعلم بالقدوة والملاحظة، وأثر الأمان العاطفي المبكر. وتحفظ موسوعة الزاهد هنا قاعدة الإنصاف العلمي: البيئة والتربية عامل حاسم، لكنها ليست سجنًا أبديًا يمنع الإنسان من المراجعة والشفاء والنمو متى توافر الوعي والدعم.',
        bodyEn:
          'Piaget, Vygotsky, Bandura, and Bowlby illuminate cognitive stages, cultural scaffolding, observational learning, and secure attachment. Zahed balances this firmly: environment profoundly shapes us, yet never seals off later healing, agency, and growth.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-017', 'REF-E-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يعني أثر البيئة أن الإنسان ضحية مطلقة لتربيته؟', a: 'لا؛ تفيد المعرفة البيئية في الرحمة وفهم الجذور، وتبقى فرص الإصلاح وإعادة بناء العادات مفتوحة عبر مراحل العمر.' },
    ],
    faqsEn: [
      { q: 'Does environmental influence make people helpless victims?', a: 'No. Understanding roots fosters mercy while leaving room for intentional growth and repair across adulthood.' },
    ],
    misconceptionsAr: [
      'الاعتماد الحصري على الوراثة أو الحظ وتجاهل مسؤولية الأسرة والمدرسة والإعلام.',
      'الجزم بأن كل من مر بطفولة صعبة لن يستطيع بناء حياة نفسية صحية.',
    ],
    misconceptionsEn: [
      'Blaming genetics alone while ignoring family, school, and media environments.',
      'Assuming a painful childhood permanently blocks psychological resilience.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-P-013', 'REF-P-014', 'REF-P-017', 'REF-E-001', 'REF-I-001'],
  },
};
