import { BookChapterNode } from '../types/encyclopedia';

/**
 * In-depth multi-chapter study & thematic summary expansions for
 * Classical Islamic Scholar Works WRK-001 through WRK-010.
 *
 * Strict epistemic & copyright honesty:
 * - Zero fabricated verbatim quotes, zero invented print page numbers,
 *   and zero unverified hadith numbers.
 * - Authentic natural Arabic and parallel English prose free of raw codes or tags.
 */

interface PageSeed {
  headingAr: string;
  headingEn: string;
  contentType: 'bibliographic_note' | 'editorial_study' | 'conceptual_analysis' | 'public_domain_excerpt';
  bodyAr: string;
  bodyEn: string;
  relatedArticleIds?: string[];
  citationRefIds?: string[];
}

interface ChapterSeed {
  partLabelAr: string;
  partLabelEn: string;
  chapterNum: number;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  pages: PageSeed[];
}

export function buildChapters(workId: string, chapters: ChapterSeed[]): BookChapterNode[] {
  const prefix = workId.toLowerCase();
  let loc = 0;
  return chapters.map((ch) => ({
    id: `${prefix}-ch${ch.chapterNum}`,
    partLabelAr: ch.partLabelAr,
    partLabelEn: ch.partLabelEn,
    chapterNum: ch.chapterNum,
    titleAr: ch.titleAr,
    titleEn: ch.titleEn,
    summaryAr: ch.summaryAr,
    summaryEn: ch.summaryEn,
    pages: ch.pages.map((p) => {
      loc += 1;
      return {
        id: `${prefix}-p${loc}`,
        digitalLocation: loc,
        headingAr: p.headingAr,
        headingEn: p.headingEn,
        contentType: p.contentType,
        textLang: 'ar' as const,
        bodyAr: p.bodyAr,
        bodyEn: p.bodyEn,
        relatedArticleIds: p.relatedArticleIds,
        citationRefIds: p.citationRefIds,
      };
    }),
  }));
}

export const CLASSICAL_STUDIES_A: Record<string, BookChapterNode[]> = {
  'WRK-001': buildChapters('WRK-001', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'التعريف بصحيح البخاري ومنهجه في استنباط الفقه النفسي',
      titleEn: 'Introduction & Method of Sahih al-Bukhari',
      summaryAr: 'كيف جمع الإمام البخاري أصح دواوين السنة، وكيف تكشف تراجم أبوابه عن بصيرة دقيقة بطبيعة الإنسان وانفعالاته.',
      summaryEn: 'How Imam al-Bukhari compiled the most authentic hadith collection and structured its chapters around lived human psychology.',
      pages: [
        {
          headingAr: 'مكانة الكتاب ومنهج التثبت في الرواية',
          headingEn: 'Standing of the Work & Verification Rigor',
          contentType: 'bibliographic_note',
          bodyAr:
            'يمثل الجامع المسند الصحيح المختصر للإمام محمد بن إسماعيل البخاري، المتوفى سنة مئتين وست وخمسين هجرية، أوثق مصنف في السنة النبوية عند جمهور أهل العلم. ولم يكن تميّزه مجرد جمع للأحاديث، بل في شدة التحري في اتصال الأسانيد وعدالة الرواة وضبطهم، وفي ترتيبه الفقهي البديع عبر الكتب والأبواب. ومن هنا تأتي أهميته التأسيسية في موسوعة النفس والإنسان: فهو يضع بين يدي الباحث نصوصًا نبوية صحيحة مضبوطة في الحديث عن النية، والفطرة، والغضب، والحزن، والرحمة، والتداوي، وآداب العلاقة مع النفس والناس.',
          bodyEn:
            'Compiled by Imam Muhammad ibn Ismail al-Bukhari (d. 256 AH), Sahih al-Bukhari stands as the foremost verified compilation of Prophetic traditions. Beyond strict chains of transmission, its topical chapters supply reliable primary material on intention, innate disposition, anger, grief, mercy, healing, and interpersonal ethics.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B02.C01.S01.A04'],
          citationRefIds: ['REF-S-001'],
        },
        {
          headingAr: 'فقه التراجم ودلالته على الحياة النفسية اليومية',
          headingEn: 'Chapter Headings & Lived Human Behavior',
          contentType: 'editorial_study',
          bodyAr:
            'تُعد عناوين الأبواب عند البخاري، المعروفة بالتراجم، علمًا قائمًا بذاته يكشف عن فهم دقيق لمرونة النفس البشرية وتقلباتها. إذ تجد في كتاب الإيمان، وكتاب الصوم، وكتاب الأدب، وكتاب الطب، وكتاب المرضى، وكتاب الرقاق، لوحات واقعية متكاملة: فالصائم يُعلَّم ضبط الغضب عند الاستفزاز، والمريض يُواسى وتُرفع عنه الحرجيات، والمفجوع لا يُمنع من البكاء الطبيعي ما لم يتضمن سخطًا، والمسؤول يُذكَّر بأن يرفق بالضعفاء. هذه الواقعية النبوية تحرر القارئ من المثالية الخيالية التي تنكر المشاعر الإنسانية.',
          bodyEn:
            'Al-Bukhari’s chapter headings across the books of Faith, Fasting, Manners, Medicine, the Sick, and Heart-Softening Reports sketch a remarkably realistic portrait of human emotion. Anger is guided rather than denied, grief finds lawful tears without blame, and illness is met with relief and dignity.',
          relatedArticleIds: ['M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-S-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'أهم المحاور النفسية والتربوية داخل أبواب الصحيح',
      titleEn: 'Core Psychological & Pedagogical Themes in the Sahih',
      summaryAr: 'قراءة وافية لثلاثة أبواب محورية: النية والإرادة، وتوازن الحقوق والحاجات، والغضب والطب والتداوي.',
      summaryEn: 'A close thematic study of intention, balanced rights and needs, anger regulation, and medical care.',
      pages: [
        {
          headingAr: 'النية والفطرة بوصفهما أصلي السلوك البشري',
          headingEn: 'Intention & Fitrah as Twin Foundations of Conduct',
          contentType: 'editorial_study',
          bodyAr:
            'يفتتح البخاري جامعه بحديث الأعمال بالنيات، ليؤسس أن قيمة الفعل البشري مرتبطة بقصده الواعي لا بمظهره الخارجي فحسب؛ وهو أصل يضع الإنسان أمام مسؤولية صادقة بعيدًا عن المراءاة والازدواجية. ثم يعالج في كتاب الجنائز حديث الفطرة الذي يبيّن أن المولود يبدأ حياته باستعداد أصلي سليم، لكن تنشئة الأبوين والبيئة الثقافية والاجتماعية تؤثر بعمق في تشكيل توجهاته. واجتماع الأصلين يعطينا قاعدة متزنة: استعدادٌ مكرَّم، وبيئة مؤثرة، وإرادة واعية تتحمل نصيبها من المسير.',
          bodyEn:
            'Opening the Sahih with the tradition on intentions anchors human action in conscious purpose rather than mere performance. Later, the fitrah report pairs innate moral readiness with the deep influence of family and environment—yielding a balanced triad of noble nature, shaping context, and accountable choice.',
          relatedArticleIds: ['M01.B02.C01.S01.A02', 'M01.B02.C01.S01.A04'],
          citationRefIds: ['REF-S-001'],
        },
        {
          headingAr: 'الاعتدال، وضبط الغضب، ومشروعية التداوي',
          headingEn: 'Moderation, Anger Regulation & Medical Healing',
          contentType: 'editorial_study',
          bodyAr:
            'تتكرر في الصحيح مشاهد تصحيح الغلو في العبادة والعمل، كما في قصة سلمان مع أبي الدرداء، حيث أُقرّ مبدأ إعطاء الرب حقّه، والنفس حقّها في الراحة والطعام، والأهل حقّهم في الرعاية والأنس. وفي كتاب الأدب يرتبط كمال القوة بملك النفس عند الغضب لا بالبطش والانتصار الجسدي، مع إرشاد لطيف إلى الرفق في المعاملة وإدخال السرور. وفي كتاب الطب يؤسّس الصحيح لمبدأ مشروعية التداوي والبحث عن الدواء باعتبار أن الله لم ينزل داء إلا أنزل له شفاء، مما يُغلق الباب تمامًا أمام خطابات إهمال العلاج الطبي أو النفسي باسم التوكل.',
          bodyEn:
            'Repeated accounts correct harsh ascetic excess—most famously affirming due rights to God, one’s own body and mind, and one’s family. In the Book of Manners, strength is defined through self-restraint in anger rather than dominance; in the Book of Medicine, lawful pursuit of treatment is affirmed, closing the door to neglecting medical or psychological care under the guise of piety.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-S-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط الاستدلال بالحديث في القضايا النفسية المعاصرة',
      titleEn: 'Safeguards for Applying Hadith in Modern Psychology',
      summaryAr: 'كيف نستفيد من الصحيح علميًا وأخلاقيًا دون ليّ النصوص أو إسقاط تشخيصات العيادة الحديثة على ألفاظ الوحي.',
      summaryEn: 'Honoring scriptural context without forcing clinical diagnoses onto Prophetic narrations.',
      pages: [
        {
          headingAr: 'الفصل بين النص الشرعي والتفسير البشري والطبي',
          headingEn: 'Separating Primary Text from Human Interpretation',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تضع موسوعة الزاهد قاعدة صارمة عند الاستدلال بأحاديث الصحيح في موضوعات النفس والصحة: أن يُنقل النص الصحيح بأمانة وسياقه، وألا يُجزَم بأن وصفًا وجدانيًا في حديث معيّن مطابق تمامًا لاضطراب نفسي سريري حديث مثل الاكتئاب الجسيم أو اضطراب ثنائي القطب. فالوحي يقدّم هديًا كليًا في الرحمة والحكمة والمعنى والأخلاق ومشروعية الأخذ بالأسباب، بينما تتكفل العلوم الطبية والنفسية بتحديد آليات الفحص والعلاج التفصيلية القابلة للتحديث والتطوير.',
          bodyEn:
            'Zahed guards against forcing modern diagnostic labels directly onto classical reports. Scripture delivers enduring ethical and spiritual orientation—mercy, wisdom, meaning, and stewardship of health—while clinical sciences investigate specific mechanisms and treatments open to empirical refinement.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-S-001'],
        },
        {
          headingAr: 'أثر الصحيح في أخلاق الرعاية ومواساة المتألم',
          headingEn: 'Prophetic Mercy in Caregiving & Companionship',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يبرز في صحيح البخاري نموذج إنساني رفيع للتعامل مع المرضى والمهمومين: الزيارة اللطيفة، والكلمة المطمئنة، والتيسير في العبادات عند التعب، والنهي عن السخرية والتنابز والغضب المدمّر. وتحويل هذه المعاني إلى ثقافة أسرية ومجتمعية يخفّف الوصم النفسي ويحمي المتألمين من العزلة والخذلان.',
          bodyEn:
            'Across visits to the sick and gentle counsel to the weary, Sahih al-Bukhari models practical mercy: comforting speech, eased burdens, and refusal of mockery. Turning those habits into family and community norms sharply reduces stigma and isolation.',
          relatedArticleIds: ['M01.B02.C01.S01.A02', 'M01.B02.C01.S01.A04'],
          citationRefIds: ['REF-S-001'],
        },
      ],
    },
  ]),

  'WRK-002': buildChapters('WRK-002', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'منهج الإمام مسلم وبناء المسند الصحيح',
      titleEn: 'Imam Muslim’s Methodology & Structure',
      summaryAr: 'سمات الترتيب الفني في صحيح مسلم وقيمة جمع طرق الحديث في موضع واحد لفهم الدلالات النفسية الدقيقة.',
      summaryEn: 'How Muslim’s editorial craft gathers parallel narrations together for precise contextual reading.',
      pages: [
        {
          headingAr: 'المقدمة المنهجية وحسن الترتيب',
          headingEn: 'Methodological Preface & Thematic Gathering',
          contentType: 'bibliographic_note',
          bodyAr:
            'أنجز الإمام مسلم بن الحجاج النيسابوري، المتوفى سنة مئتين وإحدى وستين هجرية، مصنفه الصحيح بمنهج تحريري فريد يقوم على جمع طرق الحديث الواحد وألفاظه المتقاربة في مكان واحد بدل تفريقها في أبواب متعددة. وتمنح هذه الميزة الباحث في علوم النفس والإنسان قدرة أوضح على مقارنة الألفاظ، واستيعاب سياق الموقف النبوي، وتجنّب الاستشهاد بجملة مبتورة قد توحي بشدة أو تعميم غير مقصود في أصل القصة.',
          bodyEn:
            'Imam Muslim ibn al-Hajjaj (d. 261 AH) distinguished his Sahih by keeping parallel chains and wording variants side by side under unified themes. For psychological inquiry, that editorial discipline prevents pulling sharp phrases out of their full human context.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-S-002'],
        },
        {
          headingAr: 'الأخلاق والبر والصلة والرحمة في صميم الجامع',
          headingEn: 'Compassion, Kinship & Inner Integrity',
          contentType: 'editorial_study',
          bodyAr:
            'يضم صحيح مسلم كتبًا بالغة الثراء في فهم النفس والعلاقات، أبرزها كتاب الإيمان، وكتاب القدر، وكتاب الذكر والدعاء والتوبة، وكتاب البر والصلة والآداب، وكتاب الزهد والرقائق، وكتاب السلام والطب. وتشترك هذه الأبواب في نظرة رحيمة توازن بين مسؤولية القلب أمام الله وبين لِين الجانب وكفّ الأذى وحسن الجوار ورعاية الضعفاء واليتامى والحيوان.',
          bodyEn:
            'Books on Faith, Destiny, Remembrance and Repentance, Righteousness and Kinship, Zuhd, and Healing converge on a warm ethics uniting inner sincerity with gentle conduct toward family, neighbors, the vulnerable, and creation alike.',
          relatedArticleIds: ['M01.B02.C01.S01.A02', 'M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-S-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'دراسة موضوعية لأبرز معاني النفس والقلب في صحيح مسلم',
      titleEn: 'Core Studies of Heart, Will & Serenity in Sahih Muslim',
      summaryAr: 'نظرة معمّقة في معاني البر والإثم، ورحمة الخلق، والسكينة، وتقلّب القلوب، وموازنة الأمل والعمل.',
      summaryEn: 'Exploring conscience, mercy, peace of heart, emotional steadiness, and hopeful action.',
      pages: [
        {
          headingAr: 'معيار الضمير السليم والبر والإثم',
          headingEn: 'Conscience, Goodness & Inner Unease',
          contentType: 'editorial_study',
          bodyAr:
            'يرد في صحيح مسلم معيار تربوي عميق في التمييز بين البر والإثم عند صفاء النفس: فالبر حسن الخلق، والإثم ما حاك في الصدر وكره صاحبه أن يطّلع عليه الناس. ولا يُقصد بذلك جعل المزاج الشخصي بديلًا عن الشرع، بل الإشارة إلى دور البصيرة الأخلاقية والفطرة السوية في استشعار الأذى والزيف حين يكون القلب حاضرًا غير مستهلك بالكبر والعناد.',
          bodyEn:
            'Sahih Muslim highlights the subtle role of a healthy conscience: goodness aligns with noble character, while wrongdoing tends to disturb an honest chest and shrink from light. Far from replacing moral law with subjective mood, this affirms how sound fitrah resonates with fairness and honesty.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-S-002'],
        },
        {
          headingAr: 'التراحم وتقليب القلوب والجمع بين السبب والتوكل',
          headingEn: 'Mutual Mercy, Heart Steadiness & Active Hope',
          contentType: 'editorial_study',
          bodyAr:
            'تُبرز أحاديث التوبة والاستغفار وتراحم المؤمنين ورفع الأذى أن النفس البشرية تتعثر وتنهض باستمرار، وأن باب العودة إلى الله مفتوح ما دام القلب يقبل الإصلاح. وفي جانب الإرادة والعمل، يقرن الصحيح بين الحرص على ما ينفع والاستعانة بالله وترك التحسّر المشلّ على الماضي. هذه المعادلة تؤسس لمناعة نفسية هادئة ترفض العجز والجلد المزمن، كما ترفض الغرور والاكتفاء الذاتي الموهوم.',
          bodyEn:
            'Narrations on repentance, compassion, and relieving distress accept human stumbling as normal while keeping renewal open. On agency, the Sahih joins striving for what truly benefits with seeking God’s help and letting go of paralyzing regret—forging quiet psychological resilience.',
          relatedArticleIds: ['M01.B02.C01.S01.A02', 'M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-S-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'منهج التمييز بين حديث القلب السوي والقلق المفرط',
      titleEn: 'Discerning Healthy Conscience from Excessive Anxiety',
      summaryAr: 'كيف تُقرأ نصوص الخوف والورع والمحاسبة داخل إطار الرحمة والاعتدال النبوي.',
      summaryEn: 'Balancing vigilance and accountability with Prophetic warmth and calm.',
      pages: [
        {
          headingAr: 'أحاديث التيسير والرجاء في مقابل القسوة والترهيب',
          headingEn: 'Ease & Hope Against Harshness',
          contentType: 'conceptual_analysis',
          bodyAr:
            'إن جمع روايات مسلم في كتاب التوبة والذكر والبر يوضح بوضوح أن خطاب النبوة يوازن دائمًا بين الجدية والرحمة، وبين التنبيه والرجاء. ولذلك تُحذّر الموسوعة من انتقاء نصوص الوعيد وحدها لترويع الناس أو تربية الأطفال، لأن ذلك يشوّه صورة الإيمان ويولّد قلقًا مزمنًا ونفورًا وجدانيًا بدل المحبة والطمأنينة.',
          bodyEn:
            'Reading Muslim’s chapters on repentance and kindness together shows constant balance between seriousness and mercy. Isolating stern warnings to frighten children or struggling adults distorts religious guidance and breeds chronic anxiety instead of calm trust.',
          relatedArticleIds: ['M01.B03.C01.S01.A03'],
          citationRefIds: ['REF-S-002'],
        },
        {
          headingAr: 'التكامل مع العلوم الإنسانية والسريرية',
          headingEn: 'Integrating Prophetic Ethics with Modern Care',
          contentType: 'conceptual_analysis',
          bodyAr:
            'لا يلغي الاستمداد من صحيح مسلم الحاجة إلى الفهم العلمي للاضطرابات النفسية والجسدية، بل يمنح الممارسة التربوية والصحية بُعدًا إنسانيًا عميقًا: حفظ الكرامة، والرفق بالضعيف، والستر، ومواصلة الأمل في الشفاء والتجدّد.',
          bodyEn:
            'Drawing from Sahih Muslim never replaces clinical knowledge; it anchors helping professions in dignity, gentleness, confidentiality, and enduring hope for recovery.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-S-002'],
        },
      ],
    },
  ]),

  'WRK-003': buildChapters('WRK-003', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'فتح الباري بوصفه موسوعة تحليلية لفهم النصوص النبوية',
      titleEn: 'Fath al-Bari as an Analytical Commentary',
      summaryAr: 'قيمة شرح ابن حجر العسقلاني في تفكيك دلالات الألفاظ والجمع بين الفقه واللغة والسياق النفسي والاجتماعي.',
      summaryEn: 'Ibn Hajar’s synthesis of jurisprudence, lexicography, and subtle human context.',
      pages: [
        {
          headingAr: 'منهج ابن حجر العسقلاني في الشرح والمقارنة',
          headingEn: 'Ibn Hajar’s Comparative Exegetical Method',
          contentType: 'bibliographic_note',
          bodyAr:
            'يُعد كتاب فتح الباري بشرح صحيح البخاري للحافظ أحمد بن علي بن حجر العسقلاني، المتوفى سنة ثمانمئة واثنتين وخمسين هجرية، أجمع وأدق شروح الصحيح وأوسعها أثرًا في الثقافة الإسلامية. ولا يكتفي ابن حجر بالمعنى الإجمالي للحديث، بل يستعرض أقوال الشراح السابقين، ويُحقّق الألفاظ اللغوية، ويزيل التعارض الظاهري بين الروايات، ويستخلص الفوائد السلوكية والتربوية بدقة متزنة ونظرة منصفة للخلاف.',
          bodyEn:
            'Ibn Hajar al-Asqalani (d. 852 AH) made Fath al-Bari the definitive encyclopedic commentary on Sahih al-Bukhari—weighing prior interpretations, clarifying Arabic semantics, reconciling apparent tensions, and extracting nuanced ethical insights without dogmatism.',
          relatedArticleIds: ['M01.B01.C01.S01.A03'],
          citationRefIds: ['REF-S-003'],
        },
        {
          headingAr: 'لماذا لا يستغني الباحث النفسي عن الشرح المنهجي؟',
          headingEn: 'Why Careful Commentary Protects Psychological Reading',
          contentType: 'editorial_study',
          bodyAr:
            'كثير من الأخطاء الشائعة في استدلال بعض الكتّاب بأحاديث النفس والقلب والمرض ينشأ من الاكتفاء بظاهر ترجمة مختصرة أو فهم عامي لكلمة قديمة تغيّر معناها بمرور الزمن. يقدّم فتح الباري سياجًا معرفيًا يحمي القارئ من هذا التسرع، ويكشف كيف فهم العلماء الأقدمون ألفاظًا مثل الفطرة، والوسوسة، والغم، والغضب، والحسد، والاعتدال، والتداوي.',
          bodyEn:
            'Many misreadings of classical narrations stem from flattening archaic words into modern slang. Fath al-Bari shields readers against that error by documenting how generations of scholars understood terms like fitrah, intrusive thought, grief, anger, envy, and healing.',
          relatedArticleIds: ['M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-S-003'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'دراسة تطبيقية لملفات الفطرة والغضب والتداوي في الشرح',
      titleEn: 'Case Studies: Fitrah, Anger & Medicine in Fath al-Bari',
      summaryAr: 'عرض موثّق لتعدد أقوال العلماء التي جمعها ابن حجر في فهم الفطرة والمرض النفسي والانفعال.',
      summaryEn: 'Reviewing the balanced scholarly range preserved by Ibn Hajar on human nature and emotional care.',
      pages: [
        {
          headingAr: 'تعدّد وجوه تفسير الفطرة دون اختزال',
          headingEn: 'Nuanced Readings of Fitrah',
          contentType: 'editorial_study',
          bodyAr:
            'عند شرح حديث الفطرة في كتاب الجنائز، ينقل ابن حجر آراء العلماء المتعددة في المراد بها: فمنهم من فسّرها بسلامة الاستعداد الفطري وقابلية الإيمان والخير، ومنهم من ربطها بدين الإسلام وأصل التوحيد الذي يطمئن إليه القلب إذا سلمت البيئة من التشويه. وتُبرز هذه القراءة المقارنة كيف يتفاعل الاستعداد الخَلْقي مع الأسرة والتربية، مما يمنع استخدام المصطلح لتبرير عادات ثقافية عارضة أو إنكار أثر التنشئة.',
          bodyEn:
            'Commenting on the fitrah narration, Ibn Hajar documents classical perspectives ranging from innate receptivity to truth and goodness to natural alignment with monotheism—showing nature and caregiving operating together rather than cancelling each other out.',
          relatedArticleIds: ['M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-S-003'],
        },
        {
          headingAr: 'الرحمة في الطب وتفصيل أحوال الانفعال',
          headingEn: 'Compassionate Healing & Emotional Literacy',
          contentType: 'editorial_study',
          bodyAr:
            'يتوقف ابن حجر في شروح كتاب الطب والمرضى والأدب مطولًا عند تنوع طبائع الناس وأحوالهم: فالمريض يُعذر ويُرافق بالبشارة والكلمة الطيبة، والمؤمن قد يبكي لفقد ولده أو صديقه دون تعارض مع الرضا، والغضب له مداخل وأسباب ووسائل تهدئة عملية كالسكوت وتغيير الوضع والوضوء والاستعاذة. وهكذا يتحول الشرح إلى مخزون رصين للذكاء العاطفي والتواضع المعرفي.',
          bodyEn:
            'Across commentary on medicine, illness, and manners, Ibn Hajar honors individual temperament: the sick deserve gentleness, natural grief does not cancel patience, and anger is met with calm, embodied cooling steps like silence and shifting posture.',
          relatedArticleIds: ['M01.B01.C01.S01.A03'],
          citationRefIds: ['REF-S-003'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'الانصاف العلمي بين التراث والعلوم الحديثة',
      titleEn: 'Fairness Between Classical Heritage & Modern Science',
      summaryAr: 'استلهام أمانة ابن حجر في عرض الخلاف وتصحيح الرأي في بناء منهج موسوعي نزيه.',
      summaryEn: 'Applying Ibn Hajar’s intellectual fairness to modern interdisciplinary dialogue.',
      pages: [
        {
          headingAr: 'مراعاة السياق الطبي التاريخي للشروح القديمة',
          headingEn: 'Recognizing the Historical Medical Context',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تنبه موسوعة الزاهد إلى أن ما يذكره ابن حجر من شروح طبية مأخوذة عن أطباء عصره يعكس معرفة القرن التاسع الهجري، ويُقرأ باعتباره تراثًا علميًا محترمًا لا توصية علاجية تغني عن الطب الحديث. هذا التمييز يحفظ قدر الحافظ ابن حجر العلمي، ويحمي المرضى في الوقت ذاته من الوصفات التاريخية غير المختبرة سريريًا.',
          bodyEn:
            'Medical notes borrowed by Ibn Hajar from fifteenth-century physicians reflect the science of his era—valuable historical heritage, yet never substitutes for evidence-based modern care.',
          relatedArticleIds: ['M01.B01.C01.S01.A03'],
          citationRefIds: ['REF-S-003'],
        },
        {
          headingAr: 'روح الإنصاف والموضوعية في التحرير الموسوعي',
          headingEn: 'Intellectual Humility as Editorial Standard',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يقدّم فتح الباري درسًا دائمًا لكل باحث: احترام الأقوال المختلفة، وتمييز الراجح بالدليل، والاعتراف بالمسائل التي تتوقف عند حدود المعرفة البشرية دون جزم متكلف. وهذه الروح العلمية هي ذاتها التي تحكم منهج التحرير في موسوعة النفس والإنسان.',
          bodyEn:
            'Perhaps Fath al-Bari’s greatest gift to contemporary editors is its calm restraint: citing differing views fairly, weighing evidence honestly, and acknowledging uncertainty where human knowledge stops.',
          relatedArticleIds: ['M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-S-003'],
        },
      ],
    },
  ]),

  'WRK-004': buildChapters('WRK-004', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'منهج تفسير ابن كثير في فهم الآيات الكونية والنفسية',
      titleEn: 'Ibn Kathir’s Method in Quranic Exegesis',
      summaryAr: 'اعتماد التفسير بالمأثور وربط الآية بالآية والسنة النبوية لفهم تصوّر القرآن للإنسان والقلب والنفس.',
      summaryEn: 'Intra-Quranic and Prophetic exegesis illuminating the Quran’s vision of the human soul.',
      pages: [
        {
          headingAr: 'التعريف بالمصنف وموقعه بين التفاسير',
          headingEn: 'Profile & Standing Among Classical Tafsirs',
          contentType: 'bibliographic_note',
          bodyAr:
            'كتب الحافظ إسماعيل بن عمر بن كثير الدمشقي، المتوفى سنة أربع وسبعين وسبعمئة هجرية، تفسير القرآن العظيم بمنهج مأثوري رصين: يفسر القرآن بالقرآن أولًا، ثم بالسنة النبوية الصحيحة، ثم بأقوال الصحابة والتابعين، مع تحفظه الواضح على الروايات الإسرائيلية غير الموثقة. وبفضل وضوح عبارته واعتدال مسلكه، صار المرجع الأكثر انتشارًا وتيسيرًا للباحث العام والمتخصص عند مراجعة آيات الخلق والتكريم والابتلاء وتزكية النفس.',
          bodyEn:
            'Ibn Kathir (d. 774 AH) structured Tafsir al-Quran al-Azim around interpreting the Quran through the Quran itself, authentic Sunnah, and early scholars—cautioning against unverified legends. Its clarity makes it a cornerstone reference on human creation, dignity, trial, and purification.',
          relatedArticleIds: ['M01.B02.C01.S01.A01', 'M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-Q-002'],
        },
        {
          headingAr: 'لماذا يندرج التفسير ضمن التراث التفسيري لا النص القرآني ذاته؟',
          headingEn: 'Distinguishing Revelation from Exegesis',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تفصل موسوعة الزاهد بأمانة منهجية بين القرآن الكريم بوصفه الوحي المحفوظ القطعي، وبين التفسير بوصفه اجتهادًا بشريًا وتراثًا علميًا جليلًا لفهم الوحي. فعند نقل فهم ابن كثير لآية التكريم أو مراتب النفس، نعرضه في طبقته التفسيرية الصحيحة، مما يمنح القارئ وضوحًا وحماية من الخلط بين النص الإلهي وفهم البشر له.',
          bodyEn:
            'Zahed carefully separates revelation itself from human commentary upon it. Honoring Ibn Kathir within the exegetical heritage layer preserves theological precision and intellectual honesty.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-Q-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'قراءة ابن كثير لمفاهيم الكرامة ومراتب النفس والسكينة',
      titleEn: 'Ibn Kathir on Dignity, Soul States & Inner Peace',
      summaryAr: 'ملخص تحليلي وافٍ لتفسيرات آيات الإسراء ويوسف والفجر والقيامة والشمس في بناء الإنسان.',
      summaryEn: 'Synthesizing key exegetical readings on Surah al-Isra, Yusuf, al-Fajr, al-Qiyamah, and al-Shams.',
      pages: [
        {
          headingAr: 'معنى التكريم الإنساني وأحسن تقويم والاستخلاف',
          headingEn: 'Honor, Finest Form & Stewardship',
          contentType: 'editorial_study',
          bodyAr:
            'عند تفسير آية تكريم بني آدم في سورة الإسراء، يشرح ابن كثير أن الله شرّف الإنسان بتسوية خَلْقه، ومنحه العقل المميّز عن سائر المخلوقات، ورزقه الطيبات ووسائل العيش والتنقل والتعلّم. وعند آية أحسن تقويم في سورة التين، يربط جمال الخلق بضرورة استقامة العمل والإيمان لئلا ينحدر الإنسان بسلوكه عن منزلته. أما في سورة البقرة، فيتجلّى الاستخلاف بوصفه مسؤولية عمارة وإصلاح متوارثة عبر الأجيال.',
          bodyEn:
            'Reading Surah al-Isra, al-Tin, and al-Baqarah, Ibn Kathir highlights humanity’s balanced anatomy, discerning mind, lawful provision, and moral stewardship—noting that noble design calls for upright action rather than complacent pride.',
          relatedArticleIds: ['M01.B02.C01.S01.A01'],
          citationRefIds: ['REF-Q-002'],
        },
        {
          headingAr: 'مراتب النفس: الأمارة واللوامة والمطمئنة',
          headingEn: 'Three Quranic States of the Nafs',
          contentType: 'editorial_study',
          bodyAr:
            'تتوزع معالجة ابن كثير لحالات النفس الثلاث على مواضع متكاملة: فالأمارة بالسوء في سورة يوسف تشير إلى ميل النفس إلى الهوى والشهوة إذا تُركت بلا تهذيب؛ واللوامة في سورة القيامة تمثل يقظة الضمير الذي يلوم صاحبه عند التقصير والزلل؛ والمطمئنة في سورة الفجر هي النفس الساكنة إلى الحق والرضا. ومن الفوائد التربوية المهمة هنا أن هذه الأوصاف أحوال متقلّبة قد يمرّ بها الإنسان الواحد عبر مراحل حياته، وليست أقفاصًا أبدية تحكم على شخص بالهلاك أو العصمة.',
          bodyEn:
            'Across Surah Yusuf, al-Qiyamah, and al-Fajr, Ibn Kathir illuminates the commanding, self-reproaching, and tranquil states of the soul—read dynamically as evolving conditions a single person may traverse over time, rather than fixed personality boxes.',
          relatedArticleIds: ['M02.B01.C01.S01.A04'],
          citationRefIds: ['REF-Q-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'الابتلاء والصبر والرحمة في ضوء التفسير',
      titleEn: 'Trials, Patience & Mercy in Exegetical Perspective',
      summaryAr: 'تطبيق منهج التفسير في فهم الابتلاء دون لوم المتألم، وفي ربط التزكية بالعمل الاجتماعي.',
      summaryEn: 'Grounding patience and purification in mercy rather than harsh self-blame.',
      pages: [
        {
          headingAr: 'تحرير معنى الابتلاء من اللوم الجائر',
          headingEn: 'Freeing Trials from Harsh Blame',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يوضح تفسير آيات الابتلاء في البقرة والأنبياء والملك أن الشدائد والنعم كليهما ميدان لاختبار جودة العمل والصبر والشكر، لا وسيلة للشماتة بالمرضى أو المحزونين. وفي مواقف الأنبياء كما تُروى في التفسير يظهر الحزن البشري الصادق مقرونًا بحسن الظن بالله والصبر الجميل، مما يحمي القارئ من القسوة على نفسه أو على من يبكون أحبابهم.',
          bodyEn:
            'Commentary on tests in al-Baqarah, al-Anbiya, and al-Mulk frames both hardship and ease as arenas of moral response—never justification for shaming those who grieve or fall ill.',
          relatedArticleIds: ['M01.B02.C01.S01.A01', 'M02.B01.C01.S01.A04'],
          citationRefIds: ['REF-Q-002'],
        },
        {
          headingAr: 'تزكية النفس أصل الفلاح الاجتماعي',
          headingEn: 'Inner Purification as Social Renewal',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يكشف تفسير سورة الشمس وسورة الأعلى أن صلاح الإنسان يبدأ بوعي نفسه ومجاهدتها برفق واستقامة، لكنه لا ينغلق في عزلة فردية؛ بل ينعكس مباشرة عدلًا وإنصافًا ورحمةً وإحسانًا في الأسرة والمجتمع.',
          bodyEn:
            'Exegesis of Surah al-Shams and al-A’la reveals that purification begins quietly within, yet inevitably blossoms outward as fairness, compassion, and care for others.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-Q-002'],
        },
      ],
    },
  ]),

  'WRK-005': buildChapters('WRK-005', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'الكتاب وموقعه في تاريخ دراسة النفس عند المسلمين',
      titleEn: 'The Book in Islamic Psychological History',
      summaryAr: 'موقع «الرعاية لحقوق الله» بوصفه من أوائل الأعمال المنظمة في مراقبة الدوافع الخفية وحيل النفس.',
      summaryEn: 'Situating al-Riaya as an early systematic manual of hidden-motive introspection.',
      pages: [
        {
          headingAr: 'البيئة العلمية ومنهج الحارث المحاسبي',
          headingEn: 'Al-Muhasibi’s Context & Method',
          contentType: 'bibliographic_note',
          bodyAr:
            'ألّف أبو عبد الله الحارث بن أسد المحاسبي، المتوفى سنة مئتين وثلاث وأربعين هجرية، كتاب الرعاية لحقوق الله في بيئة البصرة وبغداد في القرن الثالث الهجري، فكان من أوائل المصنفات التي حوّلت فكرة محاسبة النفس من وعظ عابر إلى تحليل دقيق ومنظم للدوافع الخفية. لم يكتف المحاسبي بالسؤال: ماذا فعل الإنسان؟ بل تقدّم خطوة أعمق ليسأل: ما الذي دفع القلب إلى هذا الفعل حقًا، وكيف تختبئ الرغبة في المدح والمكانة تحت شعار الفضيلة؟',
          bodyEn:
            'Composed in third-century AH Iraq by al-Harith al-Muhasibi (d. 243 AH), al-Riaya li-Huquq Allah transformed self-examination from casual sermonizing into structured introspection—asking not merely what a person did, but what subtle desire moved the heart beneath the act.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-001'],
        },
        {
          headingAr: 'بنية الكتاب وأسلوب الحوار مع النفس',
          headingEn: 'Dialogical Structure & Psychological Depth',
          contentType: 'editorial_study',
          bodyAr:
            'يستخدم المحاسبي أسلوبًا حواريًا هادئًا يعرض السؤال والإشكال ثم يمضي في تفكيكه بهدوء وصرامة عقلية معًا. ويتدرج من معنى التقوى والاستماع والإنصات إلى النصيحة، ثم يغوص في تفاصيل الرياء وأبوابه، وحيل النفس في تبرير الخطأ، والكبر والعجب والغرور، والحسد والمنافسة المدمّرة، ليصل بالقارئ في الختام إلى تربية القلب على الصدق والإنصاف.',
          bodyEn:
            'Written in calm, probing dialogue, al-Riaya progresses from mindful listening and conscience into detailed studies of ostentation, rationalization, pride, conceit, and destructive envy—always steering toward inner sincerity and fairness.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'تشريح الرياء والعجب وحيل تبرير الذات',
      titleEn: 'Dissecting Ostentation, Conceit & Rationalization',
      summaryAr: 'أعمق المباحث التي سبق بها المحاسبي أدبيات خداع الذات والمراقبة الداخلية.',
      summaryEn: 'Al-Muhasibi’s remarkable analyses of self-deception and approval-seeking.',
      pages: [
        {
          headingAr: 'ملاحظة رغبة المدح والانزلاق إلى الرياء الخفي',
          headingEn: 'Subtle Approval-Seeking & Hidden Ostentation',
          contentType: 'editorial_study',
          bodyAr:
            'من أدق ملاحظات المحاسبي أنه يفرّق بين الرياء الفجّ وبين صور خفية جدًا يتسلّل بها انتظار ثناء الناس إلى قلب إنسان صادق النية في بدايته. فقد يبدأ المرء عملًا خالصًا، ثم يفرح بحديث الناس عنه فيزداد تكلفًا، أو يحزن إذا لم يُقدَّر جهده فيفتر عن الإحسان. ولم يُورد المحاسبي هذه الدقائق لليأس أو الشك المرضي، بل ليدرّب الإنسان على وعي مشاعره دون أن يقودَه حب الظهور.',
          bodyEn:
            'Al-Muhasibi distinguishes blatant showmanship from subtle approval-seeking that quietly slips into sincere work—when praise fuels exaggeration or lack of applause causes withdrawal. He maps these shifts to cultivate calm awareness, never paranoid despair.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-001'],
        },
        {
          headingAr: 'الكبر والعجب والحسد كأمراض للمقارنة الاجتماعية',
          headingEn: 'Pride, Conceit & Envy as Social-Comparison Traps',
          contentType: 'editorial_study',
          bodyAr:
            'يرى المحاسبي أن العجب ينبت حين ينسى الإنسان مصدر النعمة ويظن الفضل خالصًا من ذاته، ثم يتحول العجب إلى كبر يرفض النقد ويحتقر المخالف. أما الحسد فيولد من مقارنة مؤلمة ترى نجاح غيرك خسارةً لك. وفي قراءة اليوم تلتقي هذه التحليلات بقوة مع ما يدرسه علم النفس الاجتماعي عن هشاشة التقدير الذاتي القائم على المقارنة الدائمة والغيرة.',
          bodyEn:
            'Conceit blossoms when someone forgets grace and attributes every gift solely to self, hardening into arrogance resistant to feedback; envy grows when another’s success feels like personal loss. Modern social psychology recognizes the exact same vulnerability in status-driven comparison.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-001'],
        },
        {
          headingAr: 'آليات خداع النفس قبل الفعل وأثناءه وبعده',
          headingEn: 'Rationalization Before, During & After Action',
          contentType: 'editorial_study',
          bodyAr:
            'يتابع الكتاب طريقة النفس في اختراع أعذار مريحة لتجنب الحق: فهي تؤجّل المراجعة، أو تقلّل من شأن الأذى الذي لحق بالآخرين، أو تتذرّع بقصد حسن لتسويغ أسلوب جارح. وتعليم النفس ملاحظة هذه الأعذار بلطف وصدق قبل أن تتراكم يحرّر القلب من الازدواجية ويجعل الاعتذار والإصلاح أخف على النفس.',
          bodyEn:
            'Al-Riaya tracks how minds construct comforting excuses—delaying accountability, minimizing harm, or hiding harsh conduct behind noble slogans. Catching those defenses gently restores honesty and makes repair far lighter.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'الاستفادة الآمنة دون الانزلاق إلى جلد الذات أو الوسواس',
      titleEn: 'Reading Introspection Safely Without Self-Punishment',
      summaryAr: 'ضوابط حاسمة لقراءة نصوص المحاسبة اليوم لمن يميلون إلى القلق المفرط أو الوسواس القهري الديني.',
      summaryEn: 'Protecting vulnerable readers from scrupulosity while honoring constructive accountability.',
      pages: [
        {
          headingAr: 'الفرق الجوهري بين المحاسبة الهادئة والوسواس القهري',
          headingEn: 'Healthy Accountability vs. Clinical Scrupulosity',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تؤكد موسوعة الزاهد ضرورة التمييز الدقيق عند قراءة تراث المحاسبي اليوم: فالمحاسبة الصحية تُجرى بإيجاز وإنصاف وتدفع صاحبها إلى عمل صالح أو اعتذار واضح ثم يمضي يومه مطمئنًا. أما الوسواس القهري الديني فهو دوران مرهق لا ينتهي في تفتيش النوايا، ويؤذي صاحبه ويشلّ عبادته وحياته. وفي هذه الحالة تكون الرحمة الشرعية والتقييم السريري المتخصص أولى من التوسع في المراقبة الذاتية.',
          bodyEn:
            'Healthy accountability is brief, fair, and action-oriented—correcting a step and moving on in peace. Clinical scrupulosity traps the mind in endless doubt about motives, where compassion and specialized therapy take clear priority over deeper self-scrutiny.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-001'],
        },
        {
          headingAr: 'الموازنة بين الصدق الداخلي والزهد والفروسية',
          headingEn: 'Sincerity Paired with Restraint & Chivalry',
          contentType: 'conceptual_analysis',
          bodyAr:
            'الغاية من قراءة المحاسبي ليست انشغال الإنسان بنفسه طوال الوقت، بل تفريغ القلب من قيود التصنع والغيرة والمنافسة العقيمة ليصبح أكثر رحمةً بالناس ونفعًا لهم وأخفّ حملًا في الدنيا.',
          bodyEn:
            'Ultimately, al-Muhasibi’s discipline is not meant to make a person self-obsessed; it lightens the heart of envy and performance so it may serve others with honesty and warmth.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-001'],
        },
      ],
    },
  ]),

  'WRK-006': buildChapters('WRK-006', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'أبو بكر الرازي ورسالة الطب الروحاني',
      titleEn: 'Al-Razi & His Treatise on Spiritual Medicine',
      summaryAr: 'التعريف بسياق الكتاب الطبي والفلسفي في القرن الرابع الهجري وتمييزه عن المرجع الشرعي.',
      summaryEn: 'Contextualizing al-Razi’s philosophical-medical manual of emotional balance.',
      pages: [
        {
          headingAr: 'طبيب يبحث في انفعالات النفس وعاداتها',
          headingEn: 'A Physician Examining Emotional Habits',
          contentType: 'bibliographic_note',
          bodyAr:
            'ألّف الطبيب والفيلسوف أبو بكر محمد بن زكريا الرازي، المتوفى نحو سنة ثلاثمئة وثلاث عشرة هجرية، رسالته المعروفة بالطب الروحاني بوصفها نظيرًا مكملًا لكتابه في الطب البدني. وانطلق من رؤية عقلانية ترى أن اضطراب الأهواء والغضب والحزن والغرور يفسد جودة الحياة تمامًا كما تفسدها الأمراض الجسدية، مما يجعل تهذيب الانفعال نوعًا من الوقاية والعلاج العقلي والأخلاقي.',
          bodyEn:
            'Physician-philosopher Abu Bakr al-Razi (d. ~313 AH) framed al-Tibb al-Ruhani as the companion to bodily medicine—arguing that unchecked passion, fury, grief, and vanity disrupt well-being just as physical ailments do.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-012'],
        },
        {
          headingAr: 'المرجعية العقلية وحدود الكتاب الفلسفية',
          headingEn: 'Philosophical Framing & Critical Boundaries',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يعتمد الرازي في رسالته على الاستدلال العقلي والموروث الفلسفي اليوناني-الإسلامي أكثر من اعتماده على النصوص الشرعية؛ ولهذا تحتفي موسوعة الزاهد بذكائه التربوي والطبي في رصد الانفعالات وتدريب النفس، مع إبقاء آرائه الفلسفية والعقدية في موضعها النقدي الصحيح بعيدًا عن خلطها بالوحي أو الفقه.',
          bodyEn:
            'Relying chiefly on philosophical reasoning rather than scriptural exegesis, al-Razi earns appreciation for keen behavioral observations while his metaphysical assumptions remain open to calm scholarly critique.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-012'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'قمع الهوى ومعالجة الغضب والغم والحسد والعجب',
      titleEn: 'Regulating Desire, Anger, Grief & Envy',
      summaryAr: 'عرض لأهم الفصول العملية التي ناقش فيها الرازي إدارة العواطف وإعادة النظر في العادات.',
      summaryEn: 'Al-Razi’s practical reflections on tempering impulses, sorrow, and self-deception.',
      pages: [
        {
          headingAr: 'الانقياد للهوى بوصفه خسارة للحرية العقلية',
          headingEn: 'Impulse as Loss of Inner Freedom',
          contentType: 'editorial_study',
          bodyAr:
            'يرى الرازي أن العقل هو الميزان الذي يحفظ للإنسان اتزانه بين اللذة العاجلة والضرر الآجل. فإذا استجاب المرء لكل شهوة أو اندفاع، اعتاد ذلك حتى يصعب عليه الرجوع، وتتحول المتعة الصغيرة إلى قيد ثقيل. ومن نصائحه الهادئة أن ينظر الإنسان إلى نفسه عبر عيون صديق منصف ناصح يبصّره بعيوبه دون مجاملة ولا عداء، وهي فكرة قريبة من قيمة المراجعة الصادقة والاستشارة الموضوعية.',
          bodyEn:
            'Al-Razi treats reason as the guardian between fleeting pleasure and lasting harm. Unchecked impulses harden into rigid habits; one remedy he commends is inviting an honest, fair-minded friend to reflect blind spots without flattery or hostility.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-012'],
        },
        {
          headingAr: 'التعامل مع الغضب المدمّر والغمّ الممتد والخوف من الموت',
          headingEn: 'Anger, Prolonged Grief & Fear of Mortality',
          contentType: 'editorial_study',
          bodyAr:
            'يعالج الكتاب الغضب بوصفه حالة تفقد الإنسان بصيرته وتُلحق الضرر بصاحبها قبل خصمه، داعيًا إلى استحضار عواقب التهور قبل الرد. كما يخصّ الغمّ والحزن بملاحظة واقعية: إن الفرح والأسى أمران طبيعيان، لكن الاستغراق الطويل في اجترار ما فات واستنفاد الحاضر يزيد الألم دون أن يعيد المفقود. ويخفف من شدة التعلق بالدنيا والوجاهة المبالغة، مما يقرّب رسالته في هذا الجانب من معنى القناعة المتزنة.',
          bodyEn:
            'Anger is described as a passing blindness that injures the angry person first; prolonged rumination over irretrievable loss doubles pain without restoring the past. Tempering excessive attachment brings calm realism close to balanced contentment.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-012'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'مراجعة نقدية لثنائية العقل والعاطفة عند الرازي',
      titleEn: 'Critiquing Strict Reason-Versus-Emotion Dualism',
      summaryAr: 'كيف نستفيد من بصائر الرازي مع تجنب الإفراط العقلاني الذي يُهمّش المعنى العاطفي والروحي.',
      summaryEn: 'Balancing rational self-regulation with warmth, grief, and spiritual meaning.',
      pages: [
        {
          headingAr: 'حدود المنهج العقلاني الجاف تجاه العاطفة',
          headingEn: 'Limits of Cold Rationalism',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يميل الرازي أحيانًا إلى تصور حاد يفترض أن إخضاع العاطفة الكامل للمنطق وحده يمحو كل حزن أو قلق. غير أن الفهم الإسلامي والنفسي الحديث يوضح أن المشاعر ليست أعداء يجب سحقها، بل إشارات مهمة تحتاج إلى فهم ورعاية وتوجيه عادل؛ فالحزن الصادق على الفقد رحمة، والخوف المتزن يحمي الحياة.',
          bodyEn:
            'At times al-Razi overstates pure logic as though feeling were an error to suppress. Both Islamic wisdom and modern psychology recognize emotions as meaningful signals needing gentle regulation rather than erasure.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-012'],
        },
        {
          headingAr: 'خلاصة الإفادة العلمية في تاريخ المعرفة النفسية',
          headingEn: 'Enduring Contribution to Psychological History',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يبقى للرازي فضل مبكر في التأكيد على أن العناية بالعادات الانفعالية وإدارة الغضب وتقبّل النقد البناء جزء لا يتجزأ من صحة الإنسان، تمامًا مثل الغذاء والدواء البدني.',
          bodyEn:
            'Al-Razi earns lasting credit for insisting early on that emotional hygiene, anger restraint, and openness to honest feedback belong squarely within holistic health.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-012'],
        },
      ],
    },
  ]),

  'WRK-007': buildChapters('WRK-007', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'البلخي ومصالح الأبدان والأنفس: سبقٌ منهجي لافت',
      titleEn: 'Al-Balkhi’s Masalih al-Abdan wa al-Anfus',
      summaryAr: 'موقع كتاب القرن الرابع الهجري في الجمع بين الطب البدني والوقاية النفسية.',
      summaryEn: 'A fourth-century AH pioneer uniting bodily medicine and preventive psychological care.',
      pages: [
        {
          headingAr: 'مؤلف الكتاب ومنهجه الواقعي المتوازن',
          headingEn: 'Author Profile & Holistic Structure',
          contentType: 'bibliographic_note',
          bodyAr:
            'وضع أبو زيد أحمد بن سهل البلخي، المتوفى سنة ثلاثمئة واثنتين وعشرين هجرية، كتاب مصالح الأبدان والأنفس في قسمين متكاملين: الأول لحفظ صحة الجسد، والثاني لحفظ صحة النفس ومعالجة أعراضها. وقد تعجّب البلخي في مقدمته من انشغال الأطباء بأمراض البدن وحدها وإهمالهم لأمراض النفس، مع أنها أشد أثرًا في سعادة الإنسان وجودة حياته، داعيًا إلى أن يكون للنفوس طبها الوقائي والعلاجي المنظم.',
          bodyEn:
            'Abu Zayd al-Balkhi (d. 322 AH) divided Masalih al-Abdan wa al-Anfus into two linked halves—preserving bodily health and preserving psychological health—marveling that physicians studied fever and digestion while neglecting emotional distress.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-002'],
        },
        {
          headingAr: 'التكامل الوثيق بين البدن والنفس',
          headingEn: 'Reciprocal Body-Mind Interplay',
          contentType: 'editorial_study',
          bodyAr:
            'بيّن البلخي بوضوح علمي مبكر أن الإنسان مركّب من بدن ونفس يتأثر كل منهما بصاحبه: فالجوع والأرق والحمى والإرهاق تكدر المزاج وتُضعف الصبر، واستمرار الغم والفزع والغضب يرهق الجسد ويُفقد الإنسان نومه وشهيته. ولذلك ألحّ على أهمية حفظ الصحة اليومي قبل وقوع المرض، عبر تنظيم النوم والغذاء والراحة والحركة والرفقة الصالحة وتجنب الضغوط المرهقة.',
          bodyEn:
            'Al-Balkhi explained reciprocal causation with striking clarity: sleep loss, hunger, and illness cloud patience, while enduring grief, panic, and rage exhaust appetite and sleep. Preventive care—rest, balanced eating, movement, and calm company—anchors his entire guide.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'الأعراض النفسية الأربعة واستراتيجيات التدبير عند البلخي',
      titleEn: 'The Four Emotional Conditions & Coping Tools',
      summaryAr: 'قراءة وافية لتصنيف البلخي: الغضب، الفزع والقلق، الحزن والجزع، ووساوس النفس.',
      summaryEn: 'Exploring al-Balkhi’s structured view of anger, fear, sadness, and intrusive thoughts.',
      pages: [
        {
          headingAr: 'الغضب والفزع: التفريق بين الوقاية والعلاج الفوري',
          headingEn: 'Anger & Fear: Preventive & Immediate Steps',
          contentType: 'editorial_study',
          bodyAr:
            'يقدّم البلخي تصنيفًا عمليًا مبهرًا لأربعة أعراض نفسية رئيسة: الغضب، والفزع والخوف الشديد، والحزن والجزع، وما سماه أحاديث النفس ووساوسها. وعند كل منها يقترح منهجين متكاملين: تدبير خارجي كالاستشارة وتوجيه صديق ناصح وتخفيف المثيرات اليومية، وتدبير داخلي يبدأ بتذكّر الأفكار المهدئة وتعديل المبالغات التي تضخّم الخطر في الخيال قبل وقوعه. وبذلك وضع بذورًا لافتة لما نعرفه اليوم بإعادة التقييم المعرفي وإدارة التوتر.',
          bodyEn:
            'Al-Balkhi organized emotional struggles around four core patterns—anger, intense fear, sadness, and intrusive inner chatter—pairing outer support (counsel from trusted companions, reducing triggers) with inner cognitive calming before threats are magnified in imagination.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-002'],
        },
        {
          headingAr: 'الحزن وأحاديث النفس المزعجة والتشابه الحذر مع الوسواس',
          headingEn: 'Sadness & Intrusive Thoughts',
          contentType: 'editorial_study',
          bodyAr:
            'يفرّق البلخي بلطافة ودقة بين حزن له سبب واضح عارض يزول بالصبر والتسلية، وبين حزن مقيم يغلق على صاحبه أبواب السرور والأمل بلا سبب ظاهر مستمر. كما يشرح أن بعض الأفكار المقلقة تقتحم الذهن فجأة رغم أن صاحبها يكرهها ولا يريدها، وينصح بعدم الاستغراق في مجادلتها أو الاستسلام للعزلة معها؛ بل إشغال النفس بما ينفع ومشاركة إنسان أمين والاعتدال في الراحة.',
          bodyEn:
            'He distinguishes situational grief from lingering heaviness without clear ongoing cause, and observes how unwanted intrusive thoughts strike people who actively dislike them—recommending gentle disengagement, meaningful activity, and trusted company rather than lonely wrestling.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-002'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'ضوابط الاحتفاء بالبلخي دون إسقاطات متسرعة',
      titleEn: 'Honoring al-Balkhi Without Anachronism',
      summaryAr: 'القراءة العلمية المنصفة لسبق البلخي مع احترام خصوصية الطب والعلاج المعاصر.',
      summaryEn: 'Recognizing remarkable historical insight while respecting modern clinical rigor.',
      pages: [
        {
          headingAr: 'الفرق بين التشابه المفاهيمي والمطابقة السريرية',
          headingEn: 'Conceptual Resonance vs. Exact Clinical Identity',
          contentType: 'conceptual_analysis',
          bodyAr:
            'مع الإعجاب المستحق بنضج البلخي ورصانته، تؤكد موسوعة الزاهد تجنّب العبارات المبالِغة التي تدّعي أنه «اكتشف» كل نظريات العلاج المعرفي السلوكي الحديث بحذافيرها. الأمانة العلمية تقول إنه قدّم سبقًا إسلاميًا مذهلًا في التمييز بين الوقاية والعلاج، والبدن والنفس، والفكرة والانفعال، ضمن لغة وأدوات القرن الرابع الهجري، بينما أضاف العلم الحديث التجارب المنضبطة والأدلة الإكلينيكية والوسائل الدوائية.',
          bodyEn:
            'Academic honesty celebrates al-Balkhi’s extraordinary fourth-century AH foresight without claiming he invented modern clinical manuals verbatim. His lasting brilliance lies in recognizing prevention, mind-body unity, and thought-emotion links centuries ahead of his time.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-002'],
        },
        {
          headingAr: 'قيمة البلخي في كسر الوصم النفسي',
          headingEn: 'Destigmatizing Emotional Care',
          contentType: 'conceptual_analysis',
          bodyAr:
            'من أعظم رسائل كتاب مصالح الأبدان والأنفس أنه ينظر إلى اضطراب المزاج والخوف والحزن المفرط باعتبارها أعراضًا تستحق العناية والرحمة والتدبير، تمامًا كما يُعتنى بالبدن المريض، مما يجعله سندًا تراثيًا قويًا لمحاربة الخجل من طلب المساعدة النفسية اليوم.',
          bodyEn:
            'By placing emotional pain alongside bodily illness as worthy of gentle care, al-Balkhi offers enduring heritage support against the shame of seeking mental health help.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-002'],
        },
      ],
    },
  ]),

  'WRK-008': buildChapters('WRK-008', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'ابن مسكويه وتأسيس علم تهذيب الأخلاق',
      titleEn: 'Ibn Miskawayh’s Ethics of Character Formation',
      summaryAr: 'نظرة تعريفية على كتاب تهذيب الأخلاق وتطهير الأعراق ومنهجه التربوي المتكامل.',
      summaryEn: 'Introducing Tahdhib al-Akhlaq and its practical philosophy of moral growth.',
      pages: [
        {
          headingAr: 'قابلية الخُلق للتغيير والتهذيب',
          headingEn: 'Why Character Can Be Cultivated',
          contentType: 'bibliographic_note',
          bodyAr:
            'كتب أبو علي أحمد بن محمد بن مسكويه، المتوفى سنة أربعمئة وإحدى وعشرين هجرية، كتاب تهذيب الأخلاق وتطهير الأعراق ليجيب عن سؤال تربوي جوهري: هل طبع الإنسان جامد لا يتغير، أم إن الأخلاق قابلة للتعديل والارتقاء بالتدريب والعادة والرفقة؟ ويحسم ابن مسكويه الإجابة بواقعية متفائلة: قد تختلف استعدادات الناس فطرية ومزاجيًا، لكن ما من خلق إنساني إلا وهو قابل للتهذيب والتدرّج نحو الاعتدال متى اقترن بالمعرفة والمجاهدة الهادئة.',
          bodyEn:
            'Abu Ali Ahmad ibn Miskawayh (d. 421 AH) centered Tahdhib al-Akhlaq on a hopeful educational premise: although temperaments vary, human character is never sealed in stone—it grows steadily through habit, reflection, and wise companionship.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-003'],
        },
        {
          headingAr: 'مصادر الكتاب الفكرية وموقعه التراثي',
          headingEn: 'Intellectual Roots & Ethical Synthesis',
          contentType: 'editorial_study',
          bodyAr:
            'مزج ابن مسكويه بين الروح الإسلامية والنظام الفلسفي الأخلاقي الكلاسيكي في قراءة متزنة للفضائل الإنسانية الكبرى. ولذلك يُقرأ الكتاب بوصفه جسرًا معرفيًا مهمًا في تاريخ الأخلاق والتربية، مع التمييز الدائم بين ما يوافقه من القواعد الشرعية وبين ما يُعد اجتهادًا فلسفيًا قابلًا للنقاش.',
          bodyEn:
            'Blending Islamic sensibility with classical virtue philosophy, Ibn Miskawayh built an influential bridge between ethics and psychology—honored thoughtfully while distinguishing philosophical models from revelation.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-003'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'الفضائل الأربع والوسطية والصداقة الفاضلة',
      titleEn: 'Four Core Virtues, Balance & Friendship',
      summaryAr: 'عرض لمفاهيم الحكمة والشجاعة والعفة والعدالة وأثر المجتمع والصداقة في البناء النفسي.',
      summaryEn: 'Examining wisdom, courage, temperance, justice, and the shaping power of community.',
      pages: [
        {
          headingAr: 'قوى النفس الأربع وتوازنها عند الاعتدال',
          headingEn: 'Balance Among the Four Core Virtues',
          contentType: 'editorial_study',
          bodyAr:
            'يربط ابن مسكويه توازن النفس بأربع فضائل محورية تقوم كل منها في موضع الوسط بين إفراط مدمّر وتفريط عاجز: الحكمة وسط بين الخبث والبلادة، والشجاعة وسط بين التهور والجبن، والعفة وسط بين الشره والجمود، والعدالة هي النظام الجامع الذي يمنح كل قوة حقها دون طغيان. ومن جميل رؤيته أنه يرى السعادة الإنسانية متحققة بقدر ما ينضج هذا التوازن داخل الإنسان وفي علاقاته مع محيطه.',
          bodyEn:
            'Character matures around four virtues resting in balanced proportion: wisdom between cunning and dullness, courage between recklessness and cowardice, temperance between indulgence and numbness, and justice harmonizing them all.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-003'],
        },
        {
          headingAr: 'الصداقة والمدنية وأثر البيئة التربوية',
          headingEn: 'Friendship, Society & Habit Formation',
          contentType: 'editorial_study',
          bodyAr:
            'لا يرى ابن مسكويه الإنسان كائنًا ينمو في عزلة، بل يخصّ المحبة والصداقة الصادقة بفصول عميقة بوصفهما المدرسة العملية للفضيلة والإنصاف. ويشرح كيف تتشكّل عادات الطفل تدريجيًا عبر المحاكاة والقدوة والمدح المتزن واللطف، داعيًا إلى حفظ كرامة المتعلّم وإبعاده عن البيئة التي تشوّه الحياء والصدق. وهنا تتجلى نقاط التقاء واضحة مع أبحاث النمو الاجتماعي والتعلّم بالقدوة.',
          bodyEn:
            'Ibn Miskawayh insists virtue rarely ripens in isolation: loyal friendship and healthy community serve as character’s living school. Children absorb habits through modeling, gentle praise, and protected dignity—anticipating key insights of modern developmental science.',
          relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-003'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'طب النفوس وبناء العادة اليومية برفق',
      titleEn: 'Gentle Habit Building & Moral Healing',
      summaryAr: 'قراءة تطبيقية لجزء علاج أمراض النفس في آخر الكتاب مع ضوابط واقعية.',
      summaryEn: 'Applying Ibn Miskawayh’s counsel on gradual change without harsh perfectionism.',
      pages: [
        {
          headingAr: 'حفظ الصحة الخُلقية واستردادها بالتدرّج',
          headingEn: 'Preserving & Restoring Character Gradually',
          contentType: 'conceptual_analysis',
          bodyAr:
            'كما فعل البلخي في البدن والنفس، قسم ابن مسكويه الرعاية الأخلاقية إلى حفظ الصحة القائمة واستعادة الصحة المفقودة. ومن حكمته العملية أنه ينصح بالبدء بتعديل السهل فالأصعب خطوةً فخطوةً، وبإعادة الفرح إلى ما هو صحيح بدل القمع الفجّ الذي يورث النفور والانتكاسة.',
          bodyEn:
            'Mirroring medical hygiene, Ibn Miskawayh pairs preserving healthy habits with repairing damaged ones—recommending gentle, step-by-step practice starting with manageable goals rather than abrupt self-punishment.',
          relatedArticleIds: ['M01.B03.C01.S01.A04'],
          citationRefIds: ['REF-T-003'],
        },
        {
          headingAr: 'تقاطع الفضيلة مع الفروسية والزهد الإيجابي',
          headingEn: 'Chivalry & Balanced Restraint',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تلتقي شجاعة ابن مسكويه وعدالته مع معنى الفروسية في موسوعة الزاهد، وتلتقي عفته ووسطيته مع الزهد الإيجابي الذي يرفض الشره المادي والحرمان القاسي معًا.',
          bodyEn:
            'His vision of courage and justice harmonizes naturally with noble chivalry, while his measured temperance mirrors positive zuhd—rejecting both greed and harsh deprivation.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-003'],
        },
      ],
    },
  ]),

  'WRK-009': buildChapters('WRK-009', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'كتاب النفس لابن سينا ضمن موسوعة الشفاء',
      titleEn: 'Ibn Sina’s Book of the Soul in al-Shifa',
      summaryAr: 'التعريف بالمكانة التاريخية والفلسفية لتحليل ابن سينا للإدراك والذاكرة والخيال.',
      summaryEn: 'Situating Ibn Sina’s influential treatise on perception, memory, and cognition.',
      pages: [
        {
          headingAr: 'ابن سينا بين الطب والفلسفة الطبيعية',
          headingEn: 'Between Classical Medicine & Philosophy of Mind',
          contentType: 'bibliographic_note',
          bodyAr:
            'ألّف الشيخ الرئيس أبو علي الحسين بن عبد الله بن سينا، المتوفى سنة أربعمئة وثمان وعشرين هجرية، كتاب النفس ضمن قسم الطبيعيات من موسوعة الشفاء، فصار واحدًا من أعمق الأعمال التي حلّلت الإدراك الإنساني في التاريخ الوسيط، وانتقل أثره الواسع لاحقًا إلى أوروبا اللاتينية عبر الترجمات. ولا ينطلق هنا من الموعظة التزكوية، بل من تحليل منظّم لقوى الإدراك الحسي والباطني وصلتها بالبدن.',
          bodyEn:
            'Ibn Sina (d. 428 AH) composed Kitab al-Nafs as part of al-Shifa’s natural sciences—producing one of history’s most influential maps of sensory and internal cognition, later studied widely across the medieval Mediterranean and Europe.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-013'],
        },
        {
          headingAr: 'التمييز المنهجي عند قراءة الفلسفة النفسية التراثية',
          headingEn: 'Contextualizing Medieval Cognitive Models',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تُدرِج الموسوعة كتاب النفس في طبقة التراث العلمي والفلسفي، لا بوصفه قولًا شرعيًا ولا بوصفه تشريحًا دماغيًا حديثًا، بل بوصفه محاولة عقلية جريئة لتقسيم وظائف الذهن البشري قبل نشأة أدوات التصوير العصبي والمختبرات المعاصرة بقرون.',
          bodyEn:
            'Zahed places Kitab al-Nafs squarely in classical scientific-philosophical heritage—neither scriptural authority nor modern neuroimaging, yet a remarkably rigorous early architecture of mental faculties.',
          relatedArticleIds: ['M01.B04.C01.S01.A02'],
          citationRefIds: ['REF-T-013'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'الحواس الباطنة والوعي بالذات والعلاقة بالبدن',
      titleEn: 'Internal Senses, Self-Awareness & Embodiment',
      summaryAr: 'شرح مبسط للحواس الباطنة الخمس وتجربة الرجل المعلّق وأثر الانفعال في الجسد.',
      summaryEn: 'Understanding the five internal senses, the Floating Man thought experiment, and mind-body effects.',
      pages: [
        {
          headingAr: 'خريطة الحواس الباطنة: من الإحساس إلى التخيّل والتذكّر',
          headingEn: 'The Five Internal Cognitive Faculties',
          contentType: 'editorial_study',
          bodyAr:
            'تتألق أصالة ابن سينا في تقسيمه الدقيق للعمليات الذهنية الداخلية إلى خمس قوى متعاونة: الحس المشترك الذي يجمع انطباعات الحواس، والخيال الذي يحفظ الصور، والمتخيلة أو المفكرة التي تركّب الصور وتفككها، والوهم الذي يدرك المعاني غير المحسوسة كإحساس الخطر أو الأنس، والذاكرة التي تختزن تلك المعاني للرجوع إليها لاحقًا. وهذه الرؤية تُظهر كيف يلتقط الإنسان الواقع ويعالجه ويفسّره لا كمجرد انعكاس سلبي في مرآة.',
          bodyEn:
            'Ibn Sina mapped five cooperating internal faculties: common sense unifying raw sensation, retentive imagination holding images, compositive imagination rearranging them, estimation grasping non-sensory meanings like threat or trust, and memory archiving those meanings—portraying perception as deeply active interpretation.',
          relatedArticleIds: ['M01.B04.C01.S01.A02', 'M01.B02.C02.S01.A01'],
          citationRefIds: ['REF-T-013'],
        },
        {
          headingAr: 'تجربة الرجل المعلّق وصلة الانفعال بالجسد',
          headingEn: 'Self-Awareness & Psychosomatic Interplay',
          contentType: 'editorial_study',
          bodyAr:
            'قدّم ابن سينا تجربته الذهنية الشهيرة المعروفة بالرجل المعلّق في الفضاء ليبرهن على أولية الوعي بالذات قبل معطيات الحواس الخارجية؛ وهي فكرة فلسفية ألهمت مناقشات الوعي لقرون طويلة. كما أبرز في سياقه الطبي كيف يغيّر الفزع الشديد أو الفرح المفاجئ أو الحزن المزمن حرارة البدن ونبضه وقوته، مؤكدًا الصلة الوثيقة بين الحالة الوجدانية وصحة الأعضاء.',
          bodyEn:
            'His famed Floating Man thought experiment argued for primary self-awareness independent of immediate external sensation—echoing through centuries of consciousness studies. Clinically, he also tracked how fear, joy, and sorrow visibly alter bodily vigor and pulse.',
          relatedArticleIds: ['M01.B02.C02.S01.A01'],
          citationRefIds: ['REF-T-013'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'لقاء الفلسفة السيناوية مع علم النفس المعرفي والأعصاب',
      titleEn: 'Dialogue with Cognitive Science & Neuroscience',
      summaryAr: 'موازنة موضوعية بين عبقرية التصنيف العقلي عند ابن سينا وبين التجارب العلمية الحديثة.',
      summaryEn: 'Honoring theoretical foresight while updating anatomy through modern neuroscience.',
      pages: [
        {
          headingAr: 'ما أيدته البحوث المعاصرة وما تجاوزته',
          headingEn: 'What Stands & What Science Updated',
          contentType: 'conceptual_analysis',
          bodyAr:
            'بينما تجاوز علم الأعصاب الحديث التوزيع القديم لبعض الوظائف في بطينات الدماغ، تظل الفكرة الجوهرية لدى ابن سينا حية ونافذة: أن الإدراك عملية طبقية متعددة المراحل، وأن الذاكرة والتفسير والعاطفة تتداخل في توجيه السلوك البشري والوعي.',
          bodyEn:
            'While neuroscience replaced medieval localization in brain ventricles, Ibn Sina’s core insight endures: perception is multi-layered, weaving memory, meaning, and emotion into conscious experience.',
          relatedArticleIds: ['M01.B04.C01.S01.A02', 'M01.B02.C02.S01.A01'],
          citationRefIds: ['REF-T-013'],
        },
        {
          headingAr: 'قيمة التواضع المعرفي وتكامل التخصصات',
          headingEn: 'Bridging Philosophy, Medicine & Ethics',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يعلّمنا تراث ابن سينا أن دراسة الإنسان لا تزدهر داخل جدران تخصص واحد مغلق، بل حين يتحاور الفكر التحليلي مع الطب والخبرة الحية ضمن حدود الإنصاف والتجربة.',
          bodyEn:
            'Ibn Sina reminds scholars that human inquiry thrives across disciplines—uniting conceptual rigor with medical observation and lived ethics.',
          relatedArticleIds: ['M01.B05.C01.S01.A07'],
          citationRefIds: ['REF-T-013'],
        },
      ],
    },
  ]),

  'WRK-010': buildChapters('WRK-010', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'ابن حزم الأندلسي وتجربة الأخلاق والسير',
      titleEn: 'Ibn Hazm & His Treatise on Healing the Soul',
      summaryAr: 'التعريف بأسلوب ابن حزم الصريح المجرَّب في تشخيص العيوب النفسية وآداب العلاقة.',
      summaryEn: 'Introducing Ibn Hazm’s candid, experience-tested reflections on human nature.',
      pages: [
        {
          headingAr: 'كتاب كُتب من قلب الخبرة لا من برج عاجي',
          headingEn: 'Born from Lived Trial & Observation',
          contentType: 'bibliographic_note',
          bodyAr:
            'صاغ الإمام أبو محمد علي بن أحمد بن حزم الأندلسي، المتوفى سنة أربعمئة وست وخمسين هجرية، كتاب الأخلاق والسير في مداواة النفوس ليكون عصارة تأملاته الشخصية بعد ما مرّ به من تقلّبات السياسة والفقد والاغتراب. ويتميز أسلوبه بوضوح العبارة وقوة الصراحة وإيجازها، إذ يعالج قضايا دقيقة مثل دافع طرد الهم، وحقيقة الصداقة، وعوائق الصدق، وشقاء التفاخر.',
          bodyEn:
            'Ibn Hazm of Córdoba (d. 456 AH) distilled al-Akhlaq wa al-Siyar from lived upheavals of politics, exile, and loss—offering crisp, unusually candid reflections on easing anxiety, testing friendship, and unmasking vanity.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-004'],
        },
        {
          headingAr: 'البحث عن طرد الهم بوصفه محورًا إنسانيًا مشتركًا',
          headingEn: 'Seeking Relief from Worry as Universal Aim',
          contentType: 'editorial_study',
          bodyAr:
            'يطرح ابن حزم فكرة لافتة في مطلع تأملاته مؤداها أن جميع البشر، على اختلاف أديانهم ومكانتهم وطبائعهم، يلتقون في مطلب واحد عاجل هو طرد الهم ودفع القلق؛ ثم يبيّن أن كثيرًا من الناس يخطئون الطريق فيبحثون عن الراحة في تكديس المال أو طلب الشهرة أو الانتقام، فلا يزدادون إلا خوفًا وقلقًا.',
          bodyEn:
            'Opening with a remarkably universal observation, Ibn Hazm argues that every human being seeks relief from worry—yet most chase cures in wealth, fame, or rivalry that only deepen restlessness.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-004'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب المادة المستفادة',
      partLabelEn: 'Part II · Core Material',
      chapterNum: 2,
      titleAr: 'مداواة النفوس: النقد، والحسد، والصداقة، والمروءة',
      titleEn: 'Feedback, Envy, Friendship & Moral Dignity',
      summaryAr: 'جولة معمقة في أبرز النصائح النفسية والاجتماعية في كتاب الأخلاق والسير.',
      summaryEn: 'Close reading of Ibn Hazm’s insights into vanity, loyalty, and self-knowledge.',
      pages: [
        {
          headingAr: 'معرفة عيوب النفس والإنصاف في تقبّل النقد',
          headingEn: 'Self-Knowledge & Honest Criticism',
          contentType: 'editorial_study',
          bodyAr:
            'يتناول ابن حزم داء العجب بصرامة ذكية: فمن أعجب برأيه استغنى عن المشورة وأغلق باب التعلم. وينبّه إلى أن الانتفاع برأي الناقد الصادق، بل وحتى برأي الخصم حين يُنبّه إلى خطأ حقيقي، علامة نضج وشجاعة أخلاقية. كما يحذّر من العجلة في الحكم على الناس من المظهر العابر أو من سماع طرف واحد.',
          bodyEn:
            'Conceit closes the door to growth by making counsel unwelcome. Ibn Hazm prizes honest feedback—even from rivals when they spotlight genuine error—and cautions against rushing to judge people from fleeting appearances or one-sided rumors.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-004'],
        },
        {
          headingAr: 'المقارنة والذل الاجتماعي والزهد العملي في التقدير',
          headingEn: 'Freedom from Comparison & Applause',
          contentType: 'editorial_study',
          bodyAr:
            'يعرض الكتاب مشاهد نافذة لحماقة التنافس على ثناء الناس، مذكّرًا أن من عاش لإرضاء الجميع خسر نفسه وخسر طمأنينته، لأن أذواق الناس متقلبة لا تستقر. ويدعو في باب الأخوة إلى الوفاء وحفظ السر وستر العيوب والصدق عند الخلاف، وهي المعاني التي تعكس روح الفروسية والزهد الإيجابي معًا.',
          bodyEn:
            'Chasing universal applause guarantees exhaustion because crowd moods never hold still. True friendship rests on loyalty, discretion, protecting dignity, and speaking truthfully without cruelty.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-004'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتطبيق',
      partLabelEn: 'Part III · Critical Reading & Practice',
      chapterNum: 3,
      titleAr: 'كيف نقرأ صراحة ابن حزم بعين متزنة؟',
      titleEn: 'Reading Ibn Hazm with Calm Balance',
      summaryAr: 'الإفادة من جرأته التحليلية مع تجنب التشاؤم أو التعميم القاسي على طبائع الناس.',
      summaryEn: 'Gaining from his honesty while tempering sharp generalizations with mercy.',
      pages: [
        {
          headingAr: 'مراعاة أثر الجراح الشخصية في لهجة الكتاب',
          headingEn: 'Contextualizing Personal Disappointment',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تُلاحظ القراءة الموضوعية أن بعض عبارات ابن حزم في ذمّ تقلب الناس أو التشدّد في التحفظ الاجتماعي تتأثر بمرارة تجربته السياسية في الأندلس. ولذلك يُنصح بأخذ بصيرته الدقيقة في الحذر والوفاء والصدق دون الانسحاب العاطفي أو سوء الظن العام بالبشر.',
          bodyEn:
            'A balanced reading notes how political betrayal in al-Andalus sharpened some of Ibn Hazm’s remarks. Readers gain most by keeping his discernment and fidelity while refusing blanket cynicism toward others.',
          relatedArticleIds: ['M01.B01.C01.S01.A01'],
          citationRefIds: ['REF-T-004'],
        },
        {
          headingAr: 'إعادة تعريف القيمة خارج سوق الشهرة',
          headingEn: 'Steadiness Beyond Fame & Status',
          contentType: 'conceptual_analysis',
          bodyAr:
            'في عصر الشبكات الرقمية والمقارنات السريعة، تكتسب نصائح ابن حزم عن ترك ملاحقة التصفيق وحفظ الأسرار والتريث قبل الحكم راهنية مدهشة تحمي النفس من الاستنزاف.',
          bodyEn:
            'In an era of rapid digital comparison, his counsel against applause-seeking and hasty judgment remains startlingly timely.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-T-004'],
        },
      ],
    },
  ]),
};
