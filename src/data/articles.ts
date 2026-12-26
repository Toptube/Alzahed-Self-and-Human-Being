import { FullArticleContent } from '../types/encyclopedia';
import { AUTHORED_M01_B01 } from './authoredM01B01';
import { AUTHORED_M01_B02 } from './authoredM01B02';
import { AUTHORED_M01_B03_AND_FITRAH } from './authoredM01B03';
import { AUTHORED_M01_B04 } from './authoredM01B04';
import { AUTHORED_M01_B05 } from './authoredM01B05';
import { AUTHORED_M02_B01 } from './authoredM02B01';
import { AUTHORED_M02_B02 } from './authoredM02B02';
import { AUTHORED_M02_B03 } from './authoredM02B03';
import { AUTHORED_M02_B04 } from './authoredM02B04';
import { AUTHORED_M02_B05 } from './authoredM02B05';
import { AUTHORED_M03_B01 } from './authoredM03B01';
import { AUTHORED_M03_B02 } from './authoredM03B02';
import { AUTHORED_M03_B03 } from './authoredM03B03';
import { AUTHORED_M03_B04 } from './authoredM03B04';
import { AUTHORED_M03_B05 } from './authoredM03B05';
import { AUTHORED_M04_B01 } from './authoredM04B01';
import { AUTHORED_M04_B02 } from './authoredM04B02';
import { AUTHORED_M04_B03 } from './authoredM04B03';
import { AUTHORED_M04_B04 } from './authoredM04B04';
import { AUTHORED_M04_B05 } from './authoredM04B05';
import { AUTHORED_M05_B01 } from './authoredM05B01';
import { AUTHORED_M05_B02 } from './authoredM05B02';
import { INTERNAL_AUDIT_BY_ARTICLE_ID } from './internalPublicationLog';

const BASE_ARTICLES: Record<string, FullArticleContent> = {
  'M01.B01.C01.S01.A01': {
    articleId: 'M01.B01.C01.S01.A01',
    lastRevisedAt: '2026-12-23',
    editorialNoteAr:
      'تم إصلاح فجوات التدقيق الهيكلي والاستشهادي المرصودة في A01_DRAFT_EVALUATION (المرحلة الخامسة): مطابقة refIds مع جميع citationIds، واستبدال REF-T-006 بـ REF-T-007 وREF-T-008، وإضافة قسم مستقل للسنة النبوية الصحيحة، وتوثيق ابن مسكويه وابن حزم والراغب الأصفهاني ومراجع المنهج والتكامل المعاصر، وحذف ذكر ACT غير المسند بمرجع محكم. تبقى أرقام الصفحات في النسخ الورقية للمصادر التراثية قيد المطابقة البشرية.',
    editorialNoteEn:
      'Phase 5 revision resolving all structural and citation issues flagged in A01_DRAFT_EVALUATION: synced refIds with every citationId, replaced umbrella REF-T-006 with standalone REF-T-007 and REF-T-008, added a verified Prophetic Sunnah section, cited Ibn Miskawayh, Ibn Hazm, al-Raghib, methodology, and TIIP, and removed the unreferenced mention of ACT. Exact heritage print pagination remains pending manual verification.',
    reviewNoteAr:
      'مسودة أولية مُنقَّحة هيكليًا؛ لم تبدأ المراجعة الشرعية أو العلمية النفسية أو اللغوية أو التوثيقية أو مراجعة حقوق الملكية الفكرية البشرية بعد.',
    reviewNoteEn:
      'Structurally revised initial draft; human Sharia, psychological, linguistic, documentation, and IP reviews have not started yet.',
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد يوضح أهمية الموضوع',
        headingEn: 'Introduction & Significance',
        epistemicTag: 'I',
        bodyAr:
          'يمثل ضبط مفهوم «علم النفس الإسلامي» حجر الزاوية في هذه الموسوعة كلها؛ لأن الخلط في التعريف يجرّ إلى أحد خطأين شائعين: إما حصر فهم الإنسان في وعظ تقليدي يتجاهل منجزات العلم التجريبي وواقع الاضطرابات النفسية، وإما استنساخ مدارس غربية حديثة كما هي دون تمحيص لافتراضاتها الفلسفية حول معنى الوجود والقيمة والأخلاق. يفتح هذا المدخل أفقًا متزنًا يضع كل معرفة في موضعها الصحيح.',
        bodyEn:
          'Defining the scope of "Islamic psychology" anchors the entire encyclopedia. Confusion here typically leads to one of two imbalances: reducing human psychology purely to exhortation while ignoring empirical findings and clinical realities, or importing modern psychological frameworks wholesale without examining their philosophical assumptions about meaning, agency, and moral purpose. This entry establishes a disciplined middle path.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'definition',
        headingAr: 'التعريف والمفهوم والتمييز عن المجالات المجاورة',
        headingEn: 'Definition, Scope & Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'يُقصد بعلم النفس الإسلامي في الرؤية التحريرية لموسوعة الزاهد: الدراسة المنظمة للإنسان بوصفه كيانًا متكاملًا من روح ونفس وقلب وعقل وجسد (راجع التفريق المعجمي والاصطلاحي المفصل في مدخل M01.B03.C01.S01.A01)، تستهدي بمبادئ الوحي في فهم المعنى والغاية والقيم، وتستثمر مناهج الملاحظة والبحث التجريبي المحكم في فهم الآليات المعرفية والانفعالية والسلوكية. ويتميز هذا المجال المعرفي عن «الوعظ والإرشاد الديني العام» باعتماده المنهجية والبحث والتحقق، كما يتميز عن «الطب النفسي السريري» بأنه إطار معرفي وتربوي تكاملي لا يغني أبدًا عن التشخيص الطبي أو العلاج المرخّص.',
        bodyEn:
          'Within Zahed’s editorial framework, Islamic psychology refers to the structured study of the human being as an integrated whole—spirit, soul, heart, intellect, and body (detailed lexically in M01.B03.C01.S01.A01)—guided by revealed principles concerning meaning, ethics, and accountability, while rigorously employing empirical methods to understand cognitive, emotional, and behavioral mechanisms. It differs from general religious exhortation through methodological discipline, and from clinical psychiatry by serving as an educational framework that never replaces licensed diagnosis or care.',
        citationIds: ['REF-T-010', 'REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'التأصيل القرآني (Q) والفهم التفسيري (T)',
        headingEn: 'Quranic Foundation (Q) & Classical Exegesis (T)',
        epistemicTag: 'Q',
        bodyAr:
          'يضع القرآن الكريم أصول النظر في الطبيعة الإنسانية بين التكريم والابتلاء والمسؤولية: ﴿لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ﴾ (سورة التين: 4)، ويبيّن قابلية النفس للتزكية أو الفجور مع مسؤولية الإنسان في الاختيار: ﴿وَنَفْسٍ وَمَا سَوَّاهَا ۝ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ۝ قَدْ أَفْلَحَ مَن زَكَّاهَا﴾ (سورة الشمس: 7–9). [ملاحظة فصل معرفي: ما يلي استنباط تفسيري وتحريري — طبقة T/I — لا يُدمج لفظيًا بمنطوق الآية]: يستفيد المفسرون كابن كثير (تفسير القرآن العظيم، المرجع REF-Q-002 المصنَّف معرفيًا فعليًا ضمن التراث T) من هذه النصوص في إبراز الترابط بين تكوين الإنسان وبين التزكية والمحاسبة، وهو ما يفتح في الرؤية التحريرية للزاهد أفقًا يرفض اختزال الإنسان في بُعد مادي وحيد.',
        bodyEn:
          'The Quran anchors human nature in dignity, trial, and moral agency: humanity is created in the finest form (Surah al-Tin, 95:4), and the soul carries capacity for both transgression and refinement with success tied to purification (Surah al-Shams, 91:7–9). [Epistemic separation note: interpretive framing belongs to layers T/I, distinct from scriptural wording]: Classical exegetes such as Ibn Kathir (REF-Q-002, effectively heritage class T) illuminate how creation and moral responsibility interlock, supporting Zahed’s editorial rejection of strictly reductive accounts of the human person.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-I-001'],
      },
      {
        key: 'sunnah',
        headingAr: 'التأصيل من السنة النبوية الصحيحة (S)',
        headingEn: 'Foundation in Authentic Prophetic Sunnah (S)',
        epistemicTag: 'S',
        bodyAr:
          'ترسخ السنة النبوية الثابتة ثلاثة أصول مباشرة في فهم النفس ورعايتها: الأول محورية القصد والنية الباطنة في السلوك، كما في حديث عمر بن الخطاب رضي الله عنه: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى» (صحيح البخاري، كتاب بدء الوحي، رقم 1؛ وصحيح مسلم، كتاب الإمارة، رقم 1907). والثاني التوازن بين حقوق الله وحقوق النفس والبدن والأهل، كما في قصة سلمان وأبي الدرداء وإقرار النبي صلى الله عليه وسلم بقوله: «صَدَقَ سَلْمَانُ» (صحيح البخاري، كتاب الصوم، رقم 1968 — مع مراعاة اختلافات الترقيم الطفيفة بين الطبعات). والثالث شرعية طلب العلاج والتداوي في قوله صلى الله عليه وسلم: «مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً» (صحيح البخاري، كتاب الطب، رقم 5678).',
        bodyEn:
          'Authentic Sunnah anchors three pillars relevant to studying and caring for the self: (1) centrality of intention in action (Sahih al-Bukhari, Book of Revelation, #1; Sahih Muslim #1907); (2) balanced stewardship of duties toward God, one’s own body/soul, and family, affirmed by the Prophet’s endorsement "Salman has spoken the truth" (Sahih al-Bukhari, Book of Fasting, #1968); and (3) the legitimacy of seeking medical remedy: "God has not sent down a disease except that He has sent down its cure" (Sahih al-Bukhari, Book of Medicine, #5678).',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage',
        headingAr: 'أقوال العلماء والتراث الإسلامي (T)',
        headingEn: 'Classical Scholars & Islamic Heritage (T)',
        epistemicTag: 'T',
        bodyAr:
          'لم ينتظر المسلمون العصر الحديث لدراسة الانفعالات والسلوك والعلاج؛ فقد أسّس أبو زيد البلخي في «مصالح الأبدان والأنفس» تمييزًا مبكرًا بين العوارض الجسدية والأعراض النفسية كالحزن والغضب والفزع والوسواس، وقدّم الحارث المحاسبي في «الرعاية لحقوق الله» تحليلات دقيقة لمحاسبة الذات والدوافع الخفية. وتناول ابن مسكويه في «تهذيب الأخلاق» أثر التربية وتكوين العادات، ودوّن ابن حزم الأندلسي ملاحظاته السلوكية في «الأخلاق والسير في مداواة النفوس»، وحلّل الغزالي عجائب القلب وآفاته في «إحياء علوم الدين» (مع التنبيه الملزم بعدم الاستدلال بأي حديث وارد في الإحياء دون تخريج مستقل). كما تناول ابن قيم الجوزية أمراض القلوب والوسوسة في «إغاثة اللهفان» ومنازل السلوك في «مدارج السالكين». وتقرأ الموسوعة هذا التراث بأكمله بعين الفهم والنقد العلمي لا بعين التقديس الأعمى.',
        bodyEn:
          'Muslim scholars studied emotions, habits, and distress centuries before modern departments emerged. Abu Zayd al-Balkhi distinguished somatic from psychological distress in Masalih al-Abdan wa al-Anfus; al-Harith al-Muhasibi examined hidden motives in al-Riaya; Ibn Miskawayh explored character and habit formation in Tahdhib al-Akhlaq; Ibn Hazm observed behavioral remedies in al-Akhlaq wa al-Siyar; al-Ghazali analyzed the heart in Ihya Ulum al-Din (with every Hadith therein requiring independent grading); and Ibn al-Qayyim examined heart ailments and spiritual stations separately in Ighathat al-Lahfan (REF-T-007) and Madarij al-Salikin (REF-T-008). This encyclopedia reads classical heritage critically rather than treating it as infallible.',
        citationIds: ['REF-T-001', 'REF-T-002', 'REF-T-003', 'REF-T-004', 'REF-T-005', 'REF-T-007', 'REF-T-008'],
      },
      {
        key: 'modern',
        headingAr: 'الدراسة النفسية والعلمية الحديثة (P)',
        headingEn: 'Modern Psychological & Scientific Review (P)',
        epistemicTag: 'P',
        bodyAr:
          'حققت علوم النفس والطب النفسي المعاصرة تقدمًا لا يُنكر في أدوات التصنيف السريري (مثل DSM-5-TR وICD-11)، وفهم آليات الإدراك والتعلم والتوتر، وتطوير تدخلات علاجية قائمة على الدليل كالعلاج المعرفي (CBT) الذي أسس معالمه الأولى آرون بيك، إلى جانب ظهور محاولات أكاديمية معاصرة للتكامل المنضبط مثل نموذج العلاج النفسي التكاملي الإسلامي التقليدي (TIIP). وفي المقابل، تناقش أدبيات مناهج البحث وفلسفة العلم بوضوح حدود الاختبارات الذاتية، وإشكالية التعميم الثقافي، وضرورة تكرار النتائج وتكييف المقاييس قبل تعميمها عبر المجتمعات.',
        bodyEn:
          'Contemporary psychology and psychiatry have made substantial progress in clinical classification (DSM-5-TR, ICD-11), cognitive and stress research, and evidence-based therapies such as cognitive therapy (pioneered by Aaron Beck), alongside peer-reviewed integrative initiatives such as Traditional Islamically Integrated Psychotherapy (TIIP). At the same time, research methodology and philosophy-of-science literature openly discuss limits of self-report instruments, cultural generalizability, and the need for replication and cross-cultural validation.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-006', 'REF-P-008', 'REF-P-009'],
      },
      {
        key: 'editorial',
        headingAr: 'الرؤية التحريرية لموسوعة الزاهد وركائزها الأخلاقية (I)',
        headingEn: 'Zahed Editorial Perspective & Ethical Pillars (I)',
        epistemicTag: 'I',
        bodyAr:
          'ترى موسوعة الزاهد أن العلاقة السليمة بين التراث والعلم الحديث هي علاقة تكامل منضبط بالتمحيص؛ فلا نُسقط مفاهيم الطب النفسي الحديث على النصوص الشرعية قسرًا، ولا نرفض الدواء أو العلاج النفسي بحجة الاكتفاء بالنصوص العامة. وتنسجم هذه الرؤية مع الركائز الأخلاقية التحريرية الثلاث للموسوعة: «الزهد» بوصفه تحرر القلب من التعلق المرضي مع العمل والبناء وطلب العلم، و«الفروسية» بوصفها شجاعة أخلاقية وإنصافًا حتى مع المدارس المخالفة، و«الرحمة والكرامة الإنسانية» بوصفها معيار الحكم على كل خطاب نفسي أو شرعي موجه للضعفاء والمتألمين. (يُنصح القارئ بمتابعة هذا الكتاب التأسيسي عبر المداخل A02 إلى A07).',
        bodyEn:
          'Zahed views classical heritage and empirical science as complementary partners held to rigorous scrutiny—neither forcing clinical terminology onto scriptural texts nor denying medication or therapy in the name of generalized piety. This stance reflects the encyclopedia’s three editorial pillars: zuhd (inner freedom from enslavement to dunya while working and building), chivalry (moral courage and fairness even toward differing schools), and mercy/dignity as the real test of every ethical framework. Readers can follow the complete foundation across entries A02 through A07.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيقات العملية',
        headingEn: 'Practical Applications',
        epistemicTag: 'I',
        bodyAr: 'تظهر ثمرة هذا التأصيل في ثلاثة مواقف يومية عملية:',
        bodyEn: 'This balanced framework translates into three everyday habits:',
        bulletsAr: [
          'عند مواجهة أزمة نفسية أو ضيق ممتد: يجمع الإنسان بين الدعاء والصبر وبين مراجعة طبيب أو مختص نفسي مرخص دون حرج أو وصم.',
          'عند تربية الأبناء: يجمع المربي بين غرس القيم والإيمان وبين مراعاة مراحل النمو النفسي واحتياجات الأمان العاطفي.',
          'عند قراءة معلومة نفسية أو دينية شائعة: يسأل القارئ عن مرتبة مصدرها (Q/S/T/P/E/I) وحدوده العلمية قبل الحكم بها على نفسه أو على الآخرين.',
        ],
        bulletsEn: [
          'During persistent distress: unite prayer and patience with licensed professional evaluation without shame or stigma.',
          'In parenting: combine moral and spiritual guidance with developmental psychology and emotional safety.',
          'When encountering popular claims: ask about the source tier (Q/S/T/P/E/I) and methodological limits before judging yourself or others.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن علم النفس الحديث معادٍ للإسلام بطبيعته أو كله مرفوض.',
      'الاعتقاد بأن كل فكرة تراثية في باب النفس نص شرعي لا يقبل النقاش أو المراجعة.',
      'استخدام مصطلحات تشخيصية طبية مثل «الاكتئاب» أو «النرجسية» للحكم الأخلاقي أو الديني على الناس.',
      'الخلط بين التزكية والتثقيف النفسي وبين البديل عن التشخيص والعلاج الطبي المتخصص.',
    ],
    misconceptionsEn: [
      'Assuming modern psychology is inherently hostile to Islam and must be wholly rejected.',
      'Treating every classical scholarly opinion on human nature as infallible scripture.',
      'Using clinical labels like "depression" or "narcissism" as religious or moral verdicts.',
      'Confusing educational reflection or spiritual discipline with a substitute for licensed clinical treatment.',
    ],
    faqsAr: [
      {
        q: 'هل يُغني علم النفس الإسلامي عن الطبيب النفسي؟',
        a: 'لا. العلم والمعرفة التثقيفية والتزكية الروحية لا تُغني عن التشخيص السريري والعلاج الدوائي أو النفسي المتخصص عند الحاجة.',
      },
      {
        q: 'كيف نتعامل مع خلاف العلماء حول مفاهيم النفس؟',
        a: 'بعرض الآراء المعتبرة في سياقها التاريخي وبيان الراجح بدليله دون إقصاء أو تعصب لمدرسة واحدة.',
      },
      {
        q: 'ما الفرق بين علم النفس الإسلامي والإرشاد الديني التقليدي؟',
        a: 'يركز علم النفس الإسلامي — بصفته حقلًا معرفيًا تكامليًا — على دراسة الإنسان بأدوات بحثية ومنهجية واضحة مع الفصل بين النص والتراث والعلم، بينما يتجه الإرشاد الديني إلى التوجيه العملي المباشر في إطار القيم والشعائر.',
      },
      {
        q: 'لماذا استُبدل المرجع REF-T-006 بالمعرفين REF-T-007 وREF-T-008؟',
        a: 'لأن REF-T-006 كان سجل مظلة يجمع كتابين مختلفين لابن القيم. وقد فُصلا في المرحلة الرابعة إلى «إغاثة اللهفان» (REF-T-007) و«مدارج السالكين» (REF-T-008) لدقة التوثيق، مع حفظ المعرف القديم كسجل تاريخي.',
      },
    ],
    faqsEn: [
      {
        q: 'Does Islamic psychology replace a psychiatrist or therapist?',
        a: 'No. Educational knowledge and spiritual refinement do not replace clinical diagnosis, psychotherapy, or medication when indicated.',
      },
      {
        q: 'How should differing scholarly views be handled?',
        a: 'By presenting reputable views fairly within their historical context, explaining evidence transparently, and avoiding sectarian bias.',
      },
      {
        q: 'How does Islamic psychology differ from general religious counseling?',
        a: 'As an integrative academic field, it relies on explicit research methodology and source separation across revelation, heritage, and empirical science, whereas religious counseling offers direct practical guidance within faith practice.',
      },
      {
        q: 'Why was REF-T-006 replaced by REF-T-007 and REF-T-008 in citations?',
        a: 'Because REF-T-006 served as an umbrella entry combining two distinct books by Ibn al-Qayyim. Splitting them in Phase 4 into Ighathat al-Lahfan (REF-T-007) and Madarij al-Salikin (REF-T-008) preserves citation precision while keeping the legacy ID intact.',
      },
    ],
    refIds: [
      'REF-Q-001',
      'REF-Q-002',
      'REF-S-001',
      'REF-S-002',
      'REF-T-001',
      'REF-T-002',
      'REF-T-003',
      'REF-T-004',
      'REF-T-005',
      'REF-T-007',
      'REF-T-008',
      'REF-T-010',
      'REF-P-001',
      'REF-P-002',
      'REF-P-003',
      'REF-P-006',
      'REF-P-008',
      'REF-P-009',
      'REF-I-001',
    ],
  },

  ...AUTHORED_M01_B01,

  ...AUTHORED_M01_B02,

  ...AUTHORED_M01_B03_AND_FITRAH,

  ...AUTHORED_M01_B04,

  ...AUTHORED_M01_B05,

  ...AUTHORED_M02_B01,

  ...AUTHORED_M02_B02,

  ...AUTHORED_M02_B03,

  ...AUTHORED_M02_B04,

  ...AUTHORED_M02_B05,

  'M08.B02.C01.S01.A01': {
    articleId: 'M08.B02.C01.S01.A01',
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد يوضح أهمية الموضوع',
        headingEn: 'Introduction & Significance',
        bodyAr:
          'لا تُقدّم موسوعة الزاهد الأخلاق كقائمة من النصائح النظرية أو الشعارات المنبرية، بل كنموذج عملي حيّ يصف كيف يتصرف الإنسان المسلم في سوق العمل، وداخل بيته، وعند الغضب، وفي خصومته مع من يختلف معه. هذا النموذج نسميه «أخلاق الفارس»: قوة يضبطها العدل، وقدرة ترافقها الرحمة.',
        bodyEn:
          'Zahed does not present ethics as abstract slogans, but as observable daily conduct—at work, at home, during anger, and across disagreements. We call this model "Ethics of the Knight": strength governed by justice, and capability accompanied by mercy.',
      },
      {
        key: 'prophetic',
        headingAr: 'التأصيل الشرعي',
        headingEn: 'Scriptural Foundation',
        bodyAr:
          'يختصر النبي صلى الله عليه وسلم جوهر الرسالة الأخلاقية في قوله: «إنما بعثت لأتمم صالح الأخلاق» (مع توثيق الرواية ومصدرها في التحرير التفصيلي)، وفي التأكيد القرآني على العدل والإنصاف حتى مع المخالفين: ﴿وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ (سورة المائدة: 8).',
        bodyEn:
          'Prophetic guidance anchors moral character at the heart of faith, while the Quran commands unwavering fairness even toward adversaries: "Let not the hatred of a people prevent you from being just. Be just; that is nearer to righteousness" (Surah al-Maidah, 5:8).',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'practice',
        headingAr: 'أركان التطبيق السلوكي',
        headingEn: 'Core Behavioral Anchors',
        bodyAr: 'تنتظم الصفات الثماني عشرة لأخلاق الفارس في أربع دوائر سلوكية عملية:',
        bodyEn: 'The eighteen knightly ethics organize into four practical domains:',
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
      },
    ],
    misconceptionsAr: [
      'ربط الشجاعة بالقسوة أو التسلط بدلًا من ضبط النفس والاعتراف بالخطأ.',
      'قصر الأمانة والرحمة على الدائرة القريبة وحرمان المخالف منها.',
    ],
    misconceptionsEn: [
      'Mistaking harshness or dominance for courage instead of self-control and honesty.',
      'Limiting fairness and mercy solely to one’s inner circle.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الاعتذار عند الخطأ ضعفًا في الشخصية؟',
        a: 'على العكس تمامًا؛ الاعتراف بالخطأ وجبر الضرر من أوضح علامات القوة النفسية والنزاهة الأخلاقية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does apologizing signal weakness?',
        a: 'The opposite: owning mistakes and repairing harm demonstrates psychological maturity and moral courage.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-004', 'REF-I-001'],
  },
  ...AUTHORED_M03_B01,
  ...AUTHORED_M03_B02,
  ...AUTHORED_M03_B03,
  ...AUTHORED_M03_B04,
  ...AUTHORED_M03_B05,
  ...AUTHORED_M04_B01,
  ...AUTHORED_M04_B02,
  ...AUTHORED_M04_B03,
  ...AUTHORED_M04_B04,
  ...AUTHORED_M04_B05,
  ...AUTHORED_M05_B01,
  ...AUTHORED_M05_B02,
};

// Apply documented Phase 6 internal publication metadata solely to entries
// that actually passed the 16-step internal cycle and independent 2nd internal review.
// Human specialist reviews remain strictly NOT STARTED for every single entry.
export const SAMPLE_ARTICLES: Record<string, FullArticleContent> = Object.fromEntries(
  Object.entries(BASE_ARTICLES).map(([id, article]) => {
    const audit = INTERNAL_AUDIT_BY_ARTICLE_ID[id];
    if (!audit || !audit.secondReviewPassed) {
      return [id, { ...article, publicationStatus: article.publicationStatus || 'draft' }];
    }
    return [
      id,
      {
        ...article,
        publicationStatus: 'published',
        internalPublishedAt: article.internalPublishedAt || audit.cycleCompletedAt,
        internalReviewPassed: true,
        secondReviewSummaryAr: article.secondReviewSummaryAr || audit.checkedItemsAr.join(' '),
        secondReviewSummaryEn: article.secondReviewSummaryEn || audit.checkedItemsEn.join(' '),
        secondReviewFixesAr: article.secondReviewFixesAr || audit.fixesMadeAr,
        secondReviewFixesEn: article.secondReviewFixesEn || audit.fixesMadeEn,
        openVerificationItemsAr: article.openVerificationItemsAr || audit.openVerificationItemsAr,
        openVerificationItemsEn: article.openVerificationItemsEn || audit.openVerificationItemsEn,
      },
    ];
  })
);

