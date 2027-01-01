import type { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 50 (v50.0.0) — Volume VIII, Book 5 (M08.B05): المجتمع المتصالح (The Reconciled Society)
 * Part A: Entries A01 through A05 (5 of 9 newly authored entries in M08.B05).
 * Strict epistemic separation (Q / S / T / P / I), zero script mixing, zero raw IDs/HTML/inline bullets.
 */

const PHASE50_DATE = '2027-01-01';

export const AUTHORED_M08_B05_A: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M08.B05.C01.S01.A01 — التكافل (Social Solidarity) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A01': {
    articleId: 'M08.B05.C01.S01.A01',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يؤسس لمفهوم التكافل الاجتماعي بوصفه شبكة رحمة وعدل تصون كرامة الضعفاء وتجمع بين المساندة الأسرية والمجتمعية والمؤسسية دون استعراض أو تبعية مهينة.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Frames social solidarity as a network of mercy and justice preserving dignity across family, neighborhood, and civic institutions without humiliation or paternalistic display.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_solidarity',
        headingAr: 'ماهية التكافل الاجتماعي وتمييزه عن الصدقة العابرة',
        headingEn: 'Defining Social Solidarity vs. Episodic Charity',
        epistemicTag: 'I',
        bodyAr:
          'التكافل الاجتماعي التزام أخلاقي ومجتمعي مستمر يجعل أفراد الجماعة ومؤسساتها متساندين في حفظ الكرامة وتأمين الحاجات الأساسية ومواجهة الأزمات الصحية والمالية والنفسية معًا. وهو أوسع بكثير من التبرع الموسمي العفوي؛ لأن الصدقة العابرة قد تسد جوع يوم ثم تعود الهشاشة غدًا، بينما يجمع التكافل الرشيد بين الإغاثة العاجلة عند الشدة وبين بناء القدرة والاستقلال والعمل الكريم حتى يقف المحتاج على قدميه دون انكسار أو منّة. كما يشمل التكافل البعد المعنوي والنفسي إلى جانب البعد المادي، فيحضر في رعاية المسنين والأيتام، ومؤازرة الأسر المكلومة، واستقبال الوافد الجديد، وتخفيف أعباء الرعاية عن ذوي الإعاقة، بحيث يشعر كل فرد في الحي والمجتمع أنه جزء من شبكة أمان إنسانية عادلة لا يُترك فيها أحد لمصيره وحيدًا.',
        bodyEn:
          'Social solidarity is a sustained moral and civic commitment uniting individuals and institutions to safeguard dignity, meet essential needs, and weather economic, medical, and personal shocks together. It reaches far deeper than sporadic seasonal charity: a one-time gift may bridge a single hard evening, whereas mature solidarity joins urgent relief with pathways to skill, livelihood, and independent agency so supported households regain stability without lingering humiliation. Crucially, solidarity encompasses emotional and practical presence alongside financial support—checking in on elders and bereaved neighbors, welcoming newcomers, easing caregiver strain around disability, and upholding shared safety nets so nobody in a neighborhood is quietly abandoned during moments of acute vulnerability.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_solidarity',
        headingAr: 'التكافل والجسد الواحد في القرآن الكريم والسنة الصحيحة',
        headingEn: 'Quranic Foundations and the Prophetic Parable of One Body',
        epistemicTag: 'Q',
        bodyAr:
          'يرسّخ القرآن الكريم التكافل الاجتماعي كفريضة أخلاقية وقانونية تنبض في قلب المجتمع لا كفضل اختياري عابر؛ فيجعل للفقير والمحروم حقًا معلومًا في أموال المقتدرين، ويمدح الإيثار والرحمة باليتيم والمسكين وابن السبيل، وينهى صراحةً عن إذلال المحتاج بالمنّ والأذى في قوله تعالى: ﴿لَا تُبْطِلُوا صَدَقَاتِكُم بِالْمَنِّ وَالْأَذَىٰ﴾ (سورة البقرة: 264). وفي السنة النبوية الصحيحة يقدّم النبي صلى الله عليه وسلم أبلغ صورة بصرية ونفسية للتكافل حين يقول: «مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ، إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى» (صحيح البخاري: 6011؛ وصحيح مسلم: 2586). وتؤصل هذه النصوص أن سلامة المجتمع تقاس بمدى يقظته لآلام أعضائه الضعفاء لا بحجم مظاهر الثراء لدى أقليته.',
        bodyEn:
          'The Quran anchors social solidarity as a binding ethical and institutional obligation rather than optional sentiment, assigning rightful claims to those in hardship and forbidding humiliation alongside generosity: "Do not invalidate your charities with reminders of your generosity or injury" (Surah al-Baqarah, 2:264). Authentic Prophetic tradition conveys the living psychology of mutual care through the enduring image of a single body: "The believers in their mutual kindness, compassion, and sympathy are just like one body; when any part aches, the whole body responds with sleeplessness and fever" (Sahih al-Bukhari 6011; Sahih Muslim 2586). Together these primary texts measure a community’s moral health not by the visible splendor of its wealthy minority, but by how promptly and respectfully it answers suffering among its most vulnerable members.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_solidarity',
        headingAr: 'المقاصد التكافلية والزهد النافع في التراث الإسلامي',
        headingEn: 'Classical Maqasid Reasoning and Active Zuhd in Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يشرح الشاطبي في «الموافقات» أن نظام التكافل — من زكاة وأوقاف وكفالة ونفقة — يجسّد حفظ الضرورات الخمس على المستوى الجماعي، ويمنع تركز الثروة والقدرة في أيدٍ قليلة مع حرمان شرائح واسعة من أسباب الحياة الكريمة. ويبيّن الغزالي في «إحياء علوم الدين» أن حقيقة الزهد ليست انكفاءً سلبيًا عن المجتمع، بل تحرر القلب من الجشع والاستكثار الذي يحجب الإنسان عن حاجة جاره وأخيه، فتصبح القناعة الداخلية طاقةً مباشرةً تفتح باب البذل والإيثار السري. كما يؤكد ابن خلدون في «المقدمة» أن التضامن الاجتماعي والتعاضد الصادق يشكلان عماد الأمان العمراني، ومتى تفككت أواصر التكافل وحلّت الأنانية المفرطة ضعفت قدرة الجماعة على الصمود أمام الأزمات الاقتصادية والطبيعية.',
        bodyEn:
          'In his theory of universal objectives, al-Shatibi frames institutions of solidarity—almsgiving, endowments, kinship duties, and public relief—as collective safeguards upholding life, dignity, and livelihood across society rather than concentrating security inside a few hands. Al-Ghazali deepens the inner psychology of giving, clarifying that authentic zuhd never retreats coldly from human need; freeing the heart from greed and hoarding opens practical generosity free of ostentation. Ibn Khaldun similarly identifies mutual solidarity and dependable social bonds as pillars of durable civilization, warning that unchecked self-absorption fractures resilience whenever economic downturns, disasters, or social shocks strike a community.',
        citationIds: ['REF-T-005', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'empirical_research_solidarity',
        headingAr: 'الأدلة العلمية حول الفاعلية الجماعية وشبكات المساندة',
        headingEn: 'Empirical Evidence on Collective Efficacy and Social Support',
        epistemicTag: 'P',
        bodyAr:
          'في علم الاجتماع الحضري المعاصر، قدّم سامبسون وراودنبوش وإيرلز (1997) في دورية «ساينس» دليلًا متعدد المستويات على مفهوم «الفاعلية الجماعية»؛ إذ تبيّن أن الأحياء التي تجتمع فيها الثقة المتبادلة والتماسك مع استعداد السكان للتدخل السلمي الإيجابي من أجل الصالح العام تسجل معدلات أقل بصورة واضحة من العنف والتفكك مقارنةً بأحياء متشابهة اقتصاديًا تفتقر إلى هذه الشبكة. كما يوثق التحليل التلوي الواسع لهولت-لونستاد وزملائها (2010) ارتباط قوة الروابط الاجتماعية والمساندة الفعلية بانخفاض مخاطر الوفاة وتحسن الصحة العامة. وتُظهر هذه الدراسات الوصفية كيف يترجم التكافل اليومي إلى أمان وصحة ملموسين على مستوى المجتمع، مع الإقرار بأن العلاقات الاجتماعية لا تغني وحدها عن السياسات الاقتصادية العادلة والرعاية المهنية.',
        bodyEn:
          'In urban sociology, Sampson, Raudenbush, and Earls (1997) established compelling multilevel evidence around "collective efficacy": neighborhoods combining mutual trust and social cohesion with shared readiness to intervene peacefully for the common good experienced substantially lower rates of violent crime than economically comparable neighborhoods lacking those bonds. Complementing that neighborhood view, the wide meta-analysis by Holt-Lunstad and colleagues (2010) demonstrates that dependable social support and integrated ties correlate strongly with improved survival and general health outcomes. Epistemically, these empirical findings describe measurable protective patterns across populations without pretending community support alone replaces fair public policy or qualified healthcare.',
        citationIds: ['REF-P-123', 'REF-P-046'],
      },
      {
        key: 'practical_dignified_solidarity',
        headingAr: 'ممارسات التكافل الكريم وحفظ خصوصية المستفيدين',
        headingEn: 'Practical Standards for Dignified, Transparent Solidarity',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب التكافل المعاصر الجمع بين دفء الرحمة وانضباط الشفافية واحترام الكرامة. وأولى قواعده حفظ ستر المستفيدين؛ فلا يجوز تصوير الأسر المحتاجة أو نشر قصص فقرها وأمراضها على المنصات الرقمية لجذب التفاعل أو التبرعات، لأن الكرامة الإنسانية أثمن من أي حملة دعائية. كما يُفضّل توجيه الدعم عبر مؤسسات موثوقة تخضع للتدقيق المحاسبي والإشراف القانوني، أو عبر مبادرات حيّ صغيرة شفافة تركز على التمكين طويل الأمد كسداد رسوم التعليم، والتدريب المهني، وتأهيل المشاريع الأسرية الصغيرة، وتبادل خدمات الرعاية والمساندة العملية مع الجيران ذوي الظروف الصعبة، مع الحرص على إشراك المستفيدين أنفسهم في القرار لا معاملتهم كمتلقين سلبيين.',
        bodyEn:
          'Contemporary solidarity unites warm mercy with firm transparency and dignity protection. Its first rule is strict privacy: never photograph struggling families, publish medical vulnerabilities, or dramatize poverty online to attract donations, because human dignity outweighs every fundraising metric. Channeling aid through audited, lawful community organizations or transparent local circles allows support to shift from fleeting handouts toward durable empowerment—covering school fees, practical job training, micro-enterprises, and shared caregiving for overburdened neighbors. Equally vital is listening respectfully to what recipients actually need rather than imposing top-down solutions that treat adults as passive spectators.',
        bulletsAr: [
          'حظر تصوير المستفيدين أو كشف هوياتهم وظروفهم الخاصة في حملات الجمع والتبرع الرقمية.',
          'تغليب الدعم التمكيني كالتعليم والتدريب والعلاج على المساعدات الاستهلاكية العشوائية.',
          'التحقق من الموثوقية والشفافية المالية للجهات والمبادرات الخيرية قبل المشاركة أو الترويج.',
          'تكامل المساعدة المادية مع الحضور الإنساني الهادئ كالزيارة والمساندة اللوجستية ومؤازرة كبار السن.',
        ],
        bulletsEn: [
          'Forbid photographing beneficiaries or exposing private hardship details during fundraising campaigns.',
          'Favor empowering support—education, vocational training, and care—over uncoordinated one-off handouts.',
          'Verify financial accountability and legal oversight of charitable organizations before contributing or promoting.',
          'Pair financial help with quiet human presence such as check-ins, errands, and respite for family caregivers.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'sustaining_solidarity_long_term',
        headingAr: 'بناء ثقافة التكافل المستدام دون إنهاك المبادرين',
        headingEn: 'Building Sustainable Solidarity Without Burning Out Givers',
        epistemicTag: 'I',
        bodyAr:
          'أحد التحديات الصامتة في العمل التكافلي هو الاعتماد المفرط على أفراد قلائل ينفقون طاقتهم وأموالهم حتى يبلغوا الإرهاق والانقطاع، بينما تظل أغلبية المجتمع متفرجة. ويعالج المجتمع المتصالح هذه الهشاشة بتوزيع المسؤولية في خطوات صغيرة منتظمة يشارك فيها الجميع: مساهمة مالية يسيرة ثابتة من الأسر المقتدرة، وتخصيص ساعات تطوع محددة من الشباب والمهنيين، ومبادرات وقف مجتمعي تضمن استمرارية الرعاية عبر الأجيال. ومتى صار التكافل عادة يومية هادئة ومنظمة لا فزعة عاطفية موسمية، استعاد المجتمع ثقته بنفسه وشعر كل إنسان بأن الأمان الحقيقي ثمرة تراحم منضبط يتقاسمه الجميع. وبمرور الوقت يصبح التكافل مدرسةً تربويةً حيّةً يتعلّم فيها الأطفال قيمة المشاركة والرحمة الفعلية، فتتراجع الأنانية المفرطة وتنمو روابط الجوار والتراحم التي تصون الاستقرار النفسي والاجتماعي في أوقات الرخاء والشدة على حد سواء.',
        bodyEn:
          'A quiet vulnerability undermines many charitable circles: leaning heavily on a handful of selfless individuals until exhaustion forces sudden withdrawal while wider society watches passively. Reconciled communities cure that fragility by spreading care across small, predictable habits everyone can sustain—modest recurring contributions, bounded weekly hours of volunteer skill, and transparent endowments preserving continuity across generations. When solidarity matures from frantic emergency bursts into calm, organized everyday culture, trust deepens steadily and every resident discovers that real security grows through disciplined compassion shared across the whole neighborhood. Over time, lived solidarity becomes a practical school where children absorb generosity, mutual care, and dignity-centered responsibility—shrinking isolation and building enduring psychological and civic resilience through both prosperity and unexpected adversity.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'حصر التكافل في إخراج المال فقط وإغفال الدعم النفسي والتنظيمي ومشاركة الوقت والخبرة.',
      'تبرير تصوير المحتاجين وإظهار مآسيهم علنًا بحجة تحفيز المتبرعين وزيادة حجم التبرعات.',
      'الاعتقاد بأن وجود أنظمة رعاية رسمية يلغي دور الأسرة والحي والتعاضد المجتمعي.',
    ],
    misconceptionsEn: [
      'Reducing solidarity to cash donations while overlooking emotional presence, time, and practical skill-sharing.',
      'Excusing public photos of needy families as necessary marketing to boost donation numbers.',
      'Assuming formal welfare systems eliminate the ethical role of family, neighborhood, and civic solidarity.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق الجوهري بين التكافل والصدقة العشوائية؟',
        a: 'الصدقة الفردية عمل كريم لكنها قد تكون عابرة ومرتجلة، بينما التكافل منظومة مستدامة تحفظ كرامة المستفيد وتنتقل به من الإغاثة المؤقتة إلى الاستقلال والتمكين متى أمكن.',
      },
      {
        q: 'كيف أشارك في التكافل إذا كان دخلي المالي محدودًا؟',
        a: 'يمتد التكافل إلى الوقت والخبرة واللطف العملي: مساعدة طالب في دروسه، ومرافقة مسن، وإصلاح مرافق الحي، والتعريف الصادق بمبادرات موثقة تحترم خصوصية الناس.',
      },
      {
        q: 'كيف أحمي كرامة أسرة أعلم أنها تمر بضائقة؟',
        a: 'تقديم العون سرًا وبالصورة التي تحفظ ماء وجهها كإهداء مستلزمات أو سداد فاتورة دون إعلان أو سؤال محرج، أو ربطها بقناة موثوقة تحمي سرية بياناتها.',
      },
    ],
    faqsEn: [
      {
        q: 'How does structured solidarity differ from spontaneous charity?',
        a: 'Spontaneous charity offers welcome relief in the moment, whereas solidarity builds dependable, dignity-preserving systems aimed at moving vulnerable households toward lasting stability and autonomy.',
      },
      {
        q: 'How can someone practice solidarity on a tight budget?',
        a: 'Solidarity equally honors time, skill, and presence: tutoring a student, assisting an older neighbor with errands, helping maintain shared spaces, or connecting families to trustworthy audited programs.',
      },
      {
        q: 'How can I help a struggling family without causing embarrassment?',
        a: 'Offer support discreetly—directing essential supplies or covering a bill quietly without announcement or intrusive questioning—or link them with an accountable program that strictly protects confidentiality.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-009', 'REF-T-014', 'REF-P-046', 'REF-P-123', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M08.B05.C01.S01.A02 — التعاون (Cooperation) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A02': {
    articleId: 'M08.B05.C01.S01.A02',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يعالج التعاون على البر والعمل المدني والمهني النافع، ويميزه عن التواطؤ أو الانصياع الأعمى، مع ربطه بآليات التعاون البشري الموثقة علميًا.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Explores principled cooperation in civic and workplace life, clearly separating ethical collaboration from complicity in harm while connecting to empirical cooperation research.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_cooperation',
        headingAr: 'تعريف التعاون الأخلاقي وتفريقه عن التواطؤ والمجاملة',
        headingEn: 'Ethical Cooperation vs. Complicity and Passive Agreement',
        epistemicTag: 'I',
        bodyAr:
          'التعاون هو تنسيق الجهود والإمكانات وتبادل المهارات بين فردين أو أكثر لتحقيق غاية نافعة مشتركة لا يبلغها الفرد منفردًا بالقدر نفسه من الجودة والاستدامة. وتكمن القيمة الحقيقية للتعاون في معياره الأخلاقي لا في مجرد العمل الجماعي؛ فالمجموعات قد تجتمع على البناء والابتكار والإغاثة، وقد تتآلف للأسف على الغش أو الاحتكار أو التستر على الفساد. لذلك يرسم المنهج الزاهدي حدًا فاصلًا وواضحًا بين التعاون المشروع القائم على الصدق والشفافية والعدل في توزيع الأدوار والمنافع، وبين التواطؤ المذموم أو المجاملة المهنية التي تسكت عن الخطأ لحفظ الود الظاهري. فالتعاون الناضج لا يلغي الاختلاف الفكري بل يستثمر تنوع التخصصات ووجهات النظر لخدمة الهدف المشترك الأسمى.',
        bodyEn:
          'Cooperation is the deliberate coordination of effort, resources, and diverse strengths toward a worthwhile shared goal that isolated individuals could not achieve as effectively or durably. Its moral worth rests strictly on the aim and conduct guiding it rather than teamwork alone: groups can unite around healing, discovery, and public service, yet also around fraud, exclusion, or covering up misconduct. Clear ethical framing therefore separates principled cooperation—grounded in honesty, transparent roles, and fair credit—from complicity or polite silence protecting wrong behavior. Mature collaboration never demands identical opinions; it harnesses varied skills and candid feedback in service of common good.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_cooperation',
        headingAr: 'التعاون على البر والتقوى ومثل البنيان في الوحي',
        headingEn: 'Quranic Charter for Cooperation and the Prophetic Edifice',
        epistemicTag: 'Q',
        bodyAr:
          'يقدّم القرآن الكريم أوسع وأدق قاعدة أخلاقية للتعاون الإنساني في قوله تعالى: ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾ (سورة المائدة: 2)، فيجعل التعاون مقيدًا بصلاح الغاية وسلامة الوسيلة، وممتدًا مع كل إنسان يصدق في فعل الخير وإزالة الضرر. وفي السنة النبوية الصحيحة يعبّر النبي صلى الله عليه وسلم عن بنية التكامل والتعاون في قوله المتفق عليه: «الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا، ثُمَّ شَبَّكَ بَيْنَ أَصَابِعِهِ» (صحيح البخاري: 481 و6026؛ وصحيح مسلم: 2585). ويبرز هذا التشبيه النبوي أن قوة البناء الجماعي لا تقوم على تشابه الطوب كله في الشكل والموقع، بل على تداخل الأدوار وتماسكها بحيث يسند كل عنصر ما يليه دون استعلاء أو تواكل.',
        bodyEn:
          'The Quran sets forth the clearest possible charter distinguishing constructive collaboration from harmful collusion: "Cooperate in righteousness and piety, but do not cooperate in sin and aggression" (Surah al-Maidah, 5:2). That single verse anchors cooperation in both worthy purpose and lawful means, welcoming shared goodness across humanity. Authentic Prophetic tradition captures collaborative structure vividly through the mutually agreed image of masonry interlocking under shared load: "A believer to another believer is like a building whose different parts reinforce one another"—and the Prophet interlaced his fingers to illustrate (Sahih al-Bukhari 481, 6026; Sahih Muslim 2585). A sturdy edifice never requires identical bricks; it relies on complementary placement where every piece steadies its neighbors.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_cooperation',
        headingAr: 'التعاون بوصفه ضرورة للعمران وتمام الفضيلة في التراث',
        headingEn: 'Classical Thought on Cooperation, Civilization, and Virtue',
        epistemicTag: 'T',
        bodyAr:
          'يجعل ابن خلدون في «المقدمة» التعاون وتقسيم العمل الشرط الأول لقيام العمران البشري وبقاء الإنسان نفسه؛ إذ لا تكفي قدرة الفرد الواحد على تأمين غذائه ومأواه وحمايته وعلمه، مما يحتم تضافر الصناعات والخبرات ضمن نظام عادل يمنع الظلم والتغالب. ويفسر الراغب الأصفهاني في «المفردات» مفهوم المعاونة والبر بوصفهما استعانة متبادلة تتكامل فيها نية الخير مع إتقان العمل. كما يؤكد ابن مسكويه في «تهذيب الأخلاق» أن الإنسان لا ينال كماله الأخلاقي بمعزل عن الجماعة، لأن فضائل الصبر والإنصاف والأمانة والإيثار إنما تُختبر وتنمو وسط التعاون الفعلي مع الناس وتبادل المنافع المشروعة في البيت والسوق والمدينة.',
        bodyEn:
          'Ibn Khaldun places cooperation and division of labor at the very foundation of human civilization in his Prolegomena: no solitary person can secure food, shelter, protection, and knowledge alone, making coordinated expertise under fair rules indispensable to survival and flourishing. Al-Raghib al-Isfahani ties cooperation conceptually to mutual assistance rooted in sincere goodwill and disciplined competence. Ibn Miskawayh similarly maintains that moral excellence unfolds inside real cooperative community rather than isolated retreat, because patience, fairness, fidelity, and generosity are tested and sharpened precisely through shared endeavors in families, markets, and cities.',
        citationIds: ['REF-T-003', 'REF-T-010', 'REF-T-014'],
      },
      {
        key: 'empirical_research_cooperation',
        headingAr: 'الآليات العلمية لقيام التعاون واستدامته في المجتمعات',
        headingEn: 'Empirical Mechanisms Sustaining Human Cooperation',
        epistemicTag: 'P',
        bodyAr:
          'تلخّص المراجعة العلمية لراند ونواك (2013) خمس آليات رئيسة تفسّر كيف ينمو التعاون ويتماسك في المجتمعات البشرية رغم إغراء الأنانية القصيرة المدى: المعاملة بالمثل المباشرة، والسمعة الإيجابية عبر المعاملة بالمثل غير المباشرة، والتقارب المكاني وشبكات العلاقات المستقرة، والتكافل بين المجموعات، وروابط القرابة. وتؤكد المراجعة أن البيئات التي تكافئ الصدق وتجعل خيانة الأمانة مكشوفةً ومكلفةً ترفع من منسوب التعاون التلقائي بين الغرباء لا الأقارب وحدهم. وتنسجم مع ذلك مراجعة كاري وزملائه (2018) التي توثق أثرًا إيجابيًا مستقرًا لأعمال اللطف والمساعدة في الرفاه النفسي للفاعل، مع التشديد المعرفي على أن القيم الأخلاقية تتجاوز الحساب النفعي الآلي وتثبت حتى عند غياب المقابل العاجل.',
        bodyEn:
          'The landmark synthesis by Rand and Nowak (2013) maps five core mechanisms explaining how cooperation evolves and persists despite short-term temptations to free-ride: direct reciprocity, indirect reciprocity through trustworthy reputation, spatial and network clustering, group-level dynamics, and kinship ties. Their review highlights that transparent settings where reliability earns trust and exploitation carries visible cost markedly expand cooperation even among strangers. Complementing this structural account, the meta-analysis by Curry and colleagues (2018) records a consistent small-to-medium boost in well-being from performing helpful acts for others. Epistemically, empirical mechanisms clarify supportive incentives without reducing sincere moral goodness to mere calculation.',
        citationIds: ['REF-P-124', 'REF-P-116'],
      },
      {
        key: 'practical_collaboration_habits',
        headingAr: 'قواعد عملية لبناء فرق عمل ومبادرات متعاونة وعادلة',
        headingEn: 'Practical Rules for Fair, High-Trust Collaborative Teams',
        epistemicTag: 'I',
        bodyAr:
          'يفشل كثير من المشاريع التعاونية ليس بسبب نقص الحماس، بل بسبب غموض الأدوار وغياب الإنصاف في تقاسم الجهد والتقدير. لذا يبدأ التعاون الناجح بكتابة الهدف بوضوح، وتحديد مسؤولية كل عضو وموعده ومعيار جودة عمله قبل الانطلاق، وتأسيس قنوات تواصل صريحة ترحب بتنبيهات المخاطر المبكرة دون غضب أو شخصنة. ومن العدل المهني نسبة الفضل إلى أصحابه بأسمائهم وعدم احتكار الإنجاز الجماعي، ومعالجة التقصير بلطف مباشر وحازم يحمي بقية الفريق من الشعور بالاستغلال، إذ إن أسرع ما يقتل روح التعاون هو صمت القيادة عن المتخاذل وتحميل المتفاني أضعاف جهده.',
        bodyEn:
          'Well-intentioned collaborations rarely collapse from lack of enthusiasm; they stall under fuzzy roles, invisible expectations, and unfair credit. Durable teamwork starts by naming the shared goal plainly, agreeing on each member’s responsibilities and deadlines upfront, and keeping candid communication channels open so risks surface early without defensiveness. Fair leadership credits contributions openly by name rather than hoarding collective success, and addresses chronic free-riding calmly yet firmly—because nothing extinguishes cooperative goodwill faster than silently piling extra burdens onto reliable teammates while letting neglect pass unaddressed.',
        bulletsAr: [
          'تحديد الأهداف والأدوار ومعايير الإنجاز والمواعيد كتابةً لتقليل سوء الفهم والتداخل.',
          'حفظ حق كل مشارك في التقدير الأدبي والمادي وعدم نسب جهد الفريق إلى شخص واحد.',
          'إتاحة مساحة آمنة للاختلاف في الرأي الفني مع وحدة الالتزام بالقرار المشترك النهائي.',
          'رفض التعاون على أي ممارسة تمس الأمانة أو تضر بحقوق العملاء أو الفضاء العام.',
        ],
        bulletsEn: [
          'Document shared goals, individual roles, quality benchmarks, and timelines before launching work.',
          'Credit every contributor accurately in reputation and reward rather than claiming team results solo.',
          'Welcome respectful debate during planning while uniting behind agreed ethical decisions.',
          'Decline participation whenever a group task compromises honesty, safety, or public trust.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'cooperation_vs_individualism',
        headingAr: 'توازن التعاون بين روح الفريق والمسؤولية الفردية',
        headingEn: 'Balancing Cooperative Spirit with Personal Accountability',
        epistemicTag: 'I',
        bodyAr:
          'قد يقع العمل الاجتماعي في خطأين متقابلين: فردية متناحرة تتعامل مع كل زميل كخصم يهدد موقعها، أو ذوبان جماعي يخفي التقصير خلف ستار «نحن» فلا يُعرف المنجز من المتقاعس. ويقدم التعاون المتزن معادلةً تحفظ الخيرين معًا: وضوح المحاسبة الفردية لكل إنسان في مهمته، مع سخاء الجماعة في الدعم والمشورة وتغطية الثغرات الطارئة عند المرض أو الأزمة. وبذلك تتحول بيئات الدراسة والعمل والأسرة والمبادرات المدنية إلى مساحات منتجة ومطمئنة ينمو فيها الإتقان الفردي وتزدهر فيها الثقة المشتركة دون إقصاء أو احتراق. وتتجلى ثمرة هذا التوازن بوضوح عند الأزمات المفاجئة؛ حيث تستجيب الفرق المتعاونة بهدوء وسرعة، فتتقاسم المعلومات الدقيقة وتعيد توزيع الأعباء بمرونة وإنصاف، بدل أن تنشغل بتبادل اللوم أو إخفاء الأخطاء خوفًا من العقاب، مما يحمي جودة العمل ويحافظ على سلامة العلاقات الإنسانية طويلة الأمد. وعندما يتعلّم الجيل الصاعد هذه المهارات داخل البيت والمدرسة، يكتسب مناعةً عمليةً ضد الاستقطاب والعزلة، ويصبح أكثر استعدادًا لبناء شراكات ناضجة تحترم التنوع وتستثمره لخدمة الصالح العام.',
        bodyEn:
          'Healthy collaboration steers between two mirrors of failure: hyper-competitive individualism treating every peer as a rival, and blurry collectivism hiding accountability behind vague "we" language where nobody owns mistakes. Balanced cooperation preserves both strengths together: crystal-clear personal responsibility for assigned work paired with generous mutual backing, coaching, and backup whenever illness or crisis hits a teammate. Across classrooms, offices, households, and civic projects, that equilibrium unlocks both personal excellence and enduring collective trust. Its value shines brightest during sudden disruption: cohesive teams share accurate information early and redistribute workloads calmly instead of trading blame or hiding warning signs, protecting both work quality and long-term human relationships. Children who practice these habits early at home and in school develop lasting resilience against polarization and isolation, growing into adults ready to form mature partnerships that honor diverse strengths in service of shared public good.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن التعاون يعني غياب المنافسة الإيجابية أو التخلي عن معايير الإتقان الفردي.',
      'تفسير التعاون بأن يساند المرء زميله أو قريبه حتى عند ارتكاب خطأ أو مخالفة أخلاقية.',
      'الظن بأن تقسيم المهام المتساوي حرفيًا هو العدل دائمًا دون مراعاة التخصص والطاقة.',
    ],
    misconceptionsEn: [
      'Assuming cooperation excludes healthy ambition, excellence, or measurable personal accountability.',
      'Treating loyalty as backing a colleague or relative even during dishonest or harmful conduct.',
      'Mistaking mechanically identical workloads for fair division ignoring skill, role, and capacity.',
    ],
    faqsAr: [
      {
        q: 'ما الذي يحمي التعاون من أن يتحول إلى تواكل وتراخٍ؟',
        a: 'وضوح المسؤولية الفردية لكل مهمة، والمراجعة الدورية الهادئة للإنجاز، وتقدير الملتزم ومساءلة المقصّر بلطف وحزم دون تحميل المجتهد عبء الجميع.',
      },
      {
        q: 'هل يجوز التعاون في مشاريع نافعة مع أناس يختلفون معنا في الفكر أو العقيدة؟',
        a: 'نعم؛ فقاعدة التعاون على البر والتقوى تشمل كل عمل إنساني مشروع يخدم العدل والبيئة والصحة والمعرفة وحقوق الإنسان دون إكراه أو تنازل عن الثوابت.',
      },
      {
        q: 'كيف أتعامل مع زميل يحاول الاستئثار بنتيجة العمل الجماعي؟',
        a: 'التوثيق الهادئ والمهني للإسهامات ومواعيدها أثناء المشروع، وتقديم الشكر الجماعي الواضح بالأدوار في الاجتماعات والتقارير الرسمية بدل الصدام العاطفي.',
      },
    ],
    faqsEn: [
      {
        q: 'What keeps cooperative teams from sliding into free-riding?',
        a: 'Explicit individual ownership of deliverables, calm periodic check-ins, visible credit for dependable work, and respectful accountability before reliable teammates burn out.',
      },
      {
        q: 'Should people cooperate on public good with partners holding differing beliefs?',
        a: 'Yes. Shared action around health, education, neighborhood care, ecology, and justice welcomes honest collaboration across differing worldviews without sacrificing personal convictions.',
      },
      {
        q: 'How should I handle a colleague who repeatedly claims credit for shared work?',
        a: 'Keep calm, factual records of milestones during the project and clearly name specific contributions inside updates and team summaries rather than resorting to heated confrontation.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-010', 'REF-T-014', 'REF-P-116', 'REF-P-124', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 3. M08.B05.C01.S01.A03 — جبر الخواطر (Consoling & Lifting Hearts) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A03': {
    articleId: 'M08.B05.C01.S01.A03',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يبرز القيمة النفسية والاجتماعية للكلمة الطيبة والحضور الرحيم في الأزمات، مع الحفاظ الكامل على الرابط المخطط المسبق إلى M08.B06.C03.S01.A02 وتمييز جبر الخاطر عن المجاملة الكاذبة.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Explores the psychological and civic value of gentle speech and compassionate presence during hardship, preserving the existing planned link while distinguishing consolation from dishonest flattery.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_consoling',
        headingAr: 'معنى جبر الخواطر وتمييزه عن المجاملة الكاذبة والتهوين',
        headingEn: 'Consoling Hearts vs. Dishonest Flattery and Toxic Positivity',
        epistemicTag: 'I',
        bodyAr:
          'جبر الخواطر عبادة اجتماعية وأخلاقية رفيعة تقوم على ترميم الكسر الوجداني وحفظ كرامة الإنسان في لحظات الانكسار أو الفقد أو الخسارة أو الإحراج عبر كلمة صادقة لطيفة، أو إصغاء صبور بلا استعجال، أو مبادرة عملية خفّفت عبئًا ثقيلًا. ويقتضي الوعي الأخلاقي التمييز الدقيق بين جبر الخاطر الحقيقي وبين صورتين مشوهتين تضرّان أكثر مما تنفعان: الأولى المجاملة الكاذبة أو النفاق الذي يمدح الباطل أو يَعِد بما لا يملك إرضاءً مؤقتًا للشخص، والثانية التهوين السطحي من الألم بعبارات سريعة تطلب من الحزين أن يتجاوز مصابه فورًا أو تخجل شعوره الإنساني الطبيعي. فجبر الخاطر الصادق يعترف بحجم الجرح أولًا، ثم يحيط صاحبه بدفء الأمان والرجاء المتزن دون تزييف للواقع.',
        bodyEn:
          'Consoling and lifting hearts is a refined moral practice focused on mending emotional hurt and protecting human dignity during loss, failure, illness, or embarrassment through honest kindness, patient listening, or a timely practical gesture. Clear discernment separates true consolation from two misleading look-alikes: dishonest flattery that praises wrongdoing or makes empty promises merely to please someone briefly, and dismissive positivity that pressures grieving people to cheer up instantly or feel guilty for normal pain. Authentic consolation acknowledges the real weight of suffering first, then surrounds the person with steady warmth, respect, and realistic hope without distorting reality.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_consoling',
        headingAr: 'الكلمة الطيبة وتفريج الكربات في القرآن والسنة الصحيحة',
        headingEn: 'Kind Speech and Relieving Distress in Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يُعلي القرآن الكريم من شأن الكلمة الطيبة والحفظ النفسي للخواطر، ولا سيما في مواطن الضعف واليتم والفقر والاعتذار؛ فيقول الله تعالى: ﴿قَوْلٌ مَّعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِّن صَدَقَةٍ يَتْبَعُهَا أَذًى﴾ (سورة البقرة: 263)، ويأمر بإكرام السائل واليتيم بالقول الليّن الحسن، وينهى عن النهر والقهر. وفي السنة النبوية الصحيحة يجمع النبي صلى الله عليه وسلم بين قيمة الكلمة المجبِرة للخاطر وبين قيمة التنفيس العملي عن المكروب؛ فيثبت في الصحيحين قوله: «وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ» (صحيح البخاري: 2989؛ وصحيح مسلم: 1009)، وفي صحيح مسلم (2699): «مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ».',
        bodyEn:
          'The Quran elevates gracious speech and emotional protection remarkably high—especially around vulnerable hearts in poverty, grief, or disappointment: "Kind speech and forgiveness are better than charity followed by injury" (Surah al-Baqarah, 2:263). It likewise commands gentle treatment of the orphan and petitioner rather than harshness. Authentic Prophetic tradition affirms both tender speech and concrete relief: "A good word is charity" (Sahih al-Bukhari 2989; Sahih Muslim 1009), and in Sahih Muslim (2699): "Whoever relieves a believer of one hardship among the hardships of this world, Allah will relieve him of a hardship on the Day of Resurrection; and Allah remains in the aid of a servant as long as the servant aids his brother."',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_consoling',
        headingAr: 'رعاية القلوب المنكسرة وحسن العزاء في التراث الأخلاقي',
        headingEn: 'Classical Wisdom on Healing Broken Hearts and Gentle Conduct',
        epistemicTag: 'T',
        bodyAr:
          'يلفت الغزالي في «إحياء علوم الدين» نظر القارئ إلى لطائف الأخوة وحفظ مشاعر الجليس: كالمبادرة بالثناء الصادق على جهد المبادر، وتغطية الزلة العفوية في المجلس حتى لا يتبدل وجه صاحبها خجلًا، وحسن الإصغاء للمتكلم دون مقاطعة تُشعره بضآلة كلامه. ويضع ابن مسكويه في «تهذيب الأخلاق» حسن العشرة ومشاركة الصديق في أحزانه ومسراته ضمن أرقى صور الفضيلة الاجتماعية التي تميز الإنسان الحليم عن القاسي المتعالي. كما يوصي ابن حزم في «الأخلاق والسير» بالرفق عند النصح والتوجيه وعدم تذكير المخطئ التائب بهفوته السابقة، لأن الكلمة الجارحة قد تهدم في لحظة جسر ثقة بُني خلال سنوات طويلة.',
        bodyEn:
          'Al-Ghazali attends closely to the subtle courtesies that guard fragile hearts inside friendship and community: noticing sincere effort aloud, sparing someone public embarrassment over an innocent slip, and listening fully without impatient interruption that diminishes their worth. Ibn Miskawayh situates sharing both sorrow and joy within the noblest graces of civic virtue distinguishing generous minds from cold detachment. Ibn Hazm cautions firmly against harsh reprimand or dragging up past mistakes already repented, observing that a single wounding remark can tear down trust patiently built over years.',
        citationIds: ['REF-T-003', 'REF-T-004', 'REF-T-005'],
      },
      {
        key: 'empirical_research_consoling',
        headingAr: 'النتائج النفسية حول التعاطف السليم وأثر الإحسان في الطرفين',
        headingEn: 'Empirical Insights on Empathy, Perspective-Taking, and Kindness',
        epistemicTag: 'P',
        bodyAr:
          'توضح مراجعة باتسون وأحمد (2009) أن «التعاطف» ليس حالة عاطفية غامضة واحدة، بل يشمل أبعادًا معرفية ووجدانية مختلفة؛ ويؤدي تبنّي منظور الشخص المتألم بفهم صادق وغير متطفل إلى تحسين التفاعل وتقليص القسوة وسوء الظن، شرط ألا يتحول إلى شفقة متعالية أو إنكار لحقوق الطرف المقابل. كما يُبرز التحليل التلوي لكاري وزملائه (2018) للتجارب المضبوطة أن ممارسة أعمال اللطف والإحسان للآخرين تنعكس بإيجابية موثوقة صغيرة إلى متوسطة على الرفاه النفسي للفاعل نفسه، بما يؤكد أن جبر الخاطر يبني صمودًا مشتركًا يرمم المتلقي وينفع المبادر. وتبقى هذه النتائج وصفية إنسانية ولا تغني عن الرعاية النفسية المتخصصة عند الاكتئاب الشديد أو الصدمات المعقدة.',
        bodyEn:
          'Batson and Ahmad’s review (2009) clarifies that empathy encompasses distinct cognitive and emotional states rather than one vague sentiment; thoughtful perspective-taking—seeking to understand another’s lived experience without intrusion or condescension—meaningfully improves warmth and reduces harsh judgment when paired with genuine respect. Alongside it, the experimental meta-analysis by Curry and colleagues (2018) documents a small-to-medium reliable lift in actor well-being from performing acts of kindness, underscoring that gentle care strengthens giver and recipient alike. Epistemically, these empirical findings illuminate everyday resilience while reminding readers that compassionate presence never replaces licensed clinical care for severe depression or complex trauma.',
        citationIds: ['REF-P-115', 'REF-P-116'],
      },
      {
        key: 'practical_consoling_skills',
        headingAr: 'تطبيقات يومية لجبر الخواطر في البيت والعمل والأزمات',
        headingEn: 'Daily Practices for Lifting Hearts Across Home, Work, and Grief',
        epistemicTag: 'I',
        bodyAr:
          'لا يحتاج جبر الخاطر إلى خطب بليغة أو هدايا باهظة، بل إلى حضور صادق منتبه للتفاصيل الإنسانية الصغيرة: شكر العامل أو الزميل بوضوح وتقدير جهده المجهول، وتجنب إحراج طفل أو موظف مبتدئ أمام المجموعة، وتأجيل العتاب إلى جلسة خاصة هادئة، وطرق باب الجار المهموم بسؤال دافئ لا يحمل فضولًا. وعند المصائب والفقد، كثيرًا ما يكون الصمت المتعاطف وإرسال وجبة طعام أو إنجاز مهمة عملية للمكلوم أنفع من عشرات الوعود والمواعظ المطولة، مع الانتباه لعدم الضغط على المتألم بعبارات المقارنة القاسية كقول «غيرك أسوأ حالًا»، بل منحه مساحةً آمنةً يتنفس فيها ألمه بوقار حتى يستعيد توازنه.',
        bodyEn:
          'Lifting hearts rarely depends on eloquent speeches or expensive gifts; it grows from attentive, sincere conduct around ordinary moments: thanking quiet contributors explicitly, shielding a child or newcomer from embarrassment in front of peers, saving corrective feedback for a calm private talk, and offering warm check-ins free of prying curiosity. During bereavement or sharp crisis, steady presence, a shared meal, or handling one practical errand frequently comforts far more than lengthy lectures. Avoid minimizing grief with harsh comparisons like reminding someone others have it worse; hold respectful space allowing pain to breathe until steadiness gradually returns.',
        bulletsAr: [
          'تقديم الإصغاء الهادئ والاعتراف بصدق الألم قبل اقتراح أي نصيحة أو حل سريع.',
          'موازنة الكلمة الطيبة بمبادرة عملية ميسورة كالمساعدة في مهمة أو قضاء حاجة يومية.',
          'تجنب الإحراج العلني والمقارنات القاسية أو تذكير المتعثرين بأخطائهم السابقة.',
          'توجيه المتضرر بلطف إلى طلب الدعم الطبي أو النفسي المتخصص حين تطول شدة المعاناة.',
        ],
        bulletsEn: [
          'Offer unhurried listening and honest acknowledgment before rushing into advice or quick fixes.',
          'Pair comforting words with one small practical gesture lifting an immediate daily burden.',
          'Avoid public embarrassment, harsh comparisons, or resurrecting past forgiven mistakes.',
          'Gently encourage qualified medical or mental health support whenever deep distress persists.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'consoling_civic_climate',
        headingAr: 'أثر جبر الخواطر في تلطيف قسوة الحياة العامة',
        headingEn: 'How Gentle Presence Softens the Harshness of Public Life',
        epistemicTag: 'I',
        bodyAr:
          'في مدن مزدحمة يطغى فيها التنافس السريع وضغط الأرقام، قد يمر الإنسان بأيام متتابعة دون أن يسمع كلمة امتنان واحدة أو يشعر بأن أحدًا انتبه إلى تعبه. ومن هنا يتحول جبر الخواطر إلى قوة اجتماعية ناعمة تعيد الدفء إلى الفضاء العام، وتخفض حدة الغضب العفوي في الأسواق والطرقات والمكاتب، وتذكر الناس بأن القيمة الحقيقية لا تُقاس بالإنتاجية أو المظهر وحدهما. وحين يغدو اللطف الصادق خلقًا راسخًا داخل البيت والمدرسة والحي، يتربى النشء على قوة القلب الرحيم الذي يجبر المنكسر دون استعلاء ويصون الكرامة دون مقابل. كما يسهم هذا الخلق في الوقاية من العزلة الصامتة التي قد تصيب كبار السن والمرضى والوافدين الجدد ومن يمرون بخسارات مفاجئة؛ فمجرد تواصل منتظم مهذب أو تهنئة صادقة أو سؤال بسيط بعد موقف صعب يعيد للشخص إحساسه بالانتماء والأمان، ويصنع فارقًا إنسانيًا عميقًا يتجاوز كلفتَه المادية اليسيرة.',
        bodyEn:
          'Inside hurried cities governed by schedules and metrics, ordinary people can pass whole weeks without hearing genuine appreciation or feeling noticed when exhausted. Everyday consolation operates as quiet civic medicine in such climates—lowering tempers in traffic, softening tense counters and offices, and reminding neighbors that human worth outlives productivity charts or social polish. Children raised around steady tenderness discover early that true moral strength carries gentleness toward wounded hearts without arrogance or hidden scorekeeping. Just as importantly, steady kindness guards against quiet loneliness affecting elders, chronically ill residents, newcomers, and anyone navigating abrupt loss. A reliable, unhurried message, sincere recognition of unseen work, or calm follow-up after a difficult day restores a sense of belonging and dignity whose human value vastly outweighs its modest cost in time or effort.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين جبر الخاطر الصادق وبين المديح الكاذب أو تبرير الخطأ لإرضاء الناس.',
      'ظن أن التخفيف عن الحزين يكون بإسكاته أو التقليل من ألمه ومقارنته بمصائب أكبر.',
      'اعتبار الكلام اللطيف والمبادرات البسيطة مجاملة سطحية قليلة الأثر في حياة المجتمع.',
    ],
    misconceptionsEn: [
      'Confusing sincere consolation with dishonest flattery or excusing harmful conduct to avoid awkwardness.',
      'Assuming comforting someone means rushing them past grief or minimizing their loss through comparisons.',
      'Dismissing gentle words and modest gestures as shallow manners with negligible civic impact.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط عبارة تساعد مكلومًا أو محزونًا عندما أخشى قول الخطأ؟',
        a: 'عبارة صادقة بسيطة مثل: «أعلم أن ما تمر به صعب وأنا بجانبك إن احتجت لأي عون أو فقط للحديث»، فهي أفضل كثيرًا من الوعظ الطويل أو التهوين السريع.',
      },
      {
        q: 'هل يتعارض جبر الخاطر مع الصدق عند تقديم تقييم مهني أو نصيحة؟',
        a: 'لا؛ فالصدق اللطيف يذكر ملاحظة التطوير بوضوح وموضوعية في جلسة خاصة مع حفظ تقدير الجهد وكرامة الشخص دون تجريح أو استهزاء.',
      },
      {
        q: 'متى لا يكفي جبر الخاطر وحده ويجب الإرشاد للدعم المتخصص؟',
        a: 'عند استمرار اليأس الشديد أو فقدان القدرة على أداء الحياة اليومية أو ظهور مؤشرات أذى نفسي عميق؛ فالمؤازرة الاجتماعية حينها تساند الرعاية المختصة ولا تحل محلها.',
      },
    ],
    faqsEn: [
      {
        q: 'What is a safe, comforting thing to say when afraid of saying the wrong thing?',
        a: 'Simple honesty works best: acknowledging that the moment is genuinely hard and offering steady availability for quiet company, practical help, or listening—rather than lengthy lectures.',
      },
      {
        q: 'Does kindness conflict with giving honest corrective feedback at work or school?',
        a: 'Not at all. Kind honesty shares clear, factual feedback privately while affirming effort and preserving dignity, free of sarcasm or public shaming.',
      },
      {
        q: 'When should compassionate friends encourage professional care?',
        a: 'Whenever severe despair, prolonged inability to function, or acute emotional distress persists—caring community complements licensed care rather than substituting for it.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-004', 'REF-T-005', 'REF-P-115', 'REF-P-116', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M08.B05.C01.S01.A04 — العدالة (Social Justice) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A04': {
    articleId: 'M08.B05.C01.S01.A04',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يعالج العدالة الاجتماعية والمؤسسية بوصفها أساس السلم الأهلي والثقة العامة، مكملًا مدخل «العدل» الفردي في الكتاب الثاني دون تكراره.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Addresses social and institutional justice as the bedrock of civic peace and public trust, complementing the personal virtue entry in Book 2 without duplication.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_social_justice',
        headingAr: 'العدالة الاجتماعية والمؤسسية بوصفها شرط السلم الأهلي',
        headingEn: 'Social and Institutional Justice as the Bedrock of Civic Peace',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل العدالة على مستوى البنية المجتمعية والمؤسسات العامة، استكمالًا للحديث عن خلق العدل الفردي في المجلد نفسه. ويُقصد بالعدالة الاجتماعية انتظام القواعد والفرص والموارد والخدمات العامة بصورة تضمن لكل مواطن ومقيم كرامته وحقوقه الأساسية وحمايته القانونية المتكافئة بعيدًا عن المحسوبية والنفوذ والاستثناءات المزاجية. وتقوم العدالة المتكاملة على ثلاثة أبعاد مترابطة: عدالة «توزيعية» تضمن الحد الأدنى الكريم وتمنع الحرمان الجائر، وعدالة «إجرائية» تُوحِّد القواعد وتتيح لكل طرف أن يُسمع صوته بحياد، وعدالة «تفاعلية» تصون احترام المراجع وكرامته أثناء التعامل اليومي مع المؤسسة. فإذا اختل أحد هذه الأبعاد اهتزت الثقة العامة وتحوّل المجتمع من شراكة هادئة إلى تنافس مرير.',
        bodyEn:
          'Building beyond personal integrity, this entry examines justice across civic architecture and public institutions. Social justice denotes rules, opportunities, essential services, and legal protections operating consistently for every resident free of favoritism, patronage, or arbitrary exceptions. Complete justice rests on three interlocking pillars: distributive fairness protecting baseline dignity and opportunity, procedural fairness applying uniform standards while giving affected voices a fair hearing, and interactional fairness upholding respectful conduct in everyday encounters with authority. When any pillar collapses, public trust fractures swiftly and shared civic life degenerates into cynical rivalry.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_social_justice',
        headingAr: 'أمر القرآن بإقامة القسط ومنزلة المقسطين في السنة الصحيحة',
        headingEn: 'Quranic Command for Equity and Prophetic Honor for the Just',
        epistemicTag: 'Q',
        bodyAr:
          'تتجلى مركزية العدالة الاجتماعية في القرآن الكريم في قوله تعالى: ﴿لَقَدْ أَرْسَلْنَا رُسُلَنَا بِالْبَيِّنَاتِ وَأَنزَلْنَا مَعَهُمُ الْكِتَابَ وَالْمِيزَانَ لِيَقُومَ النَّاسُ بِالْقِسْطِ﴾ (سورة الحديد: 25)، فجعل قيام الناس بالقسط غايةً كبرى للرسالات السماوية، وأمر بالعدل والإحسان وأداء الأمانات إلى أهلها والحكم بين الناس بالعدل دون ميل لهوى القرابة أو النفوذ (سورة النساء: 58 و135). وفي السنة النبوية الصحيحة يرفع النبي صلى الله عليه وسلم مكانة أهل العدل المسؤول في المجتمع والحكم والأسرة بقوله: «إِنَّ الْمُقْسِطِينَ عِنْدَ اللَّهِ عَلَى مَنَابِرَ مِنْ نُورٍ، الَّذِينَ يَعْدِلُونَ فِي حُكْمِهِمْ وَأَهْلِيهِمْ وَمَا وَلُوا» (صحيح مسلم: 1827). وهذا النص الصحيح يؤكد أن العدالة لا تقتصر على ساحة القضاء بل تمتد لكل دائرة سلطة أو مسؤولية.',
        bodyEn:
          'The Quran frames establishing justice as a defining mission of revealed guidance: "We have already sent Our messengers with clear evidences and sent down with them the Scripture and the balance that the people may maintain their affairs in justice" (Surah al-Hadid, 57:25). Surah al-Nisa (4:58, 135) reinforces impartial rendering of trusts and fair judgment regardless of wealth, kinship, or status. Authentic Prophetic tradition affirms the lofty honor of fair stewardship across public and private roles alike: "Those who act justly will be upon pulpits of light with Allah—those who are fair in their judgments, with their families, and in whatever they are entrusted with" (Sahih Muslim 1827). Justice belongs to every circle carrying authority, not courtrooms alone.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_social_justice',
        headingAr: 'الظلم مؤذن بخراب العمران في فقه المقاصد والفلسفة الاجتماعية',
        headingEn: 'Classical Thought: Injustice as the Root of Societal Decline',
        epistemicTag: 'T',
        bodyAr:
          'يصوغ ابن خلدون في «المقدمة» إحدى أرسخ قواعد الفكر الاجتماعي حين يخصص فصلًا كاملًا لبيان أن «الظلم مؤذن بخراب العمران»؛ موضحًا أن الاعتداء على أموال الناس وحقوقهم وثمرات أعمالهم يطفئ دافعية العمل والإبداع ويفقد المجتمع أسباب نهضته حتى لو كثرت موارده الطبيعية. ويفسر الشاطبي في «الموافقات» أن مقصود الشريعة من انتظام القواعد العامة هو إقامة العدل العام ورفع الترجيح بالهوى، لتصبح الحقوق محفوظةً بميزان ثابت لا يتبدل بتبدل الأشخاص. ويضيف ابن مسكويه في «تهذيب الأخلاق» أن العدالة تجمع الفضائل كلها في حيز التوازن، وأن المدينة الصالحة هي التي تصون فيها القوانين والأعراف الفاضلة كرامة الضعيف أمام القوي.',
        bodyEn:
          'In his Prolegomena, Ibn Khaldun advances a timeless sociological principle: systemic injustice inevitably ruins civilization, because seizing rights, fruits of labor, or legal security kills civic energy and investment regardless of natural abundance. Al-Shatibi frames universal legal rules as safeguards lifting public affairs above personal whim so entitlements remain dependable rather than shifting with influential personalities. Ibn Miskawayh similarly views justice as the crowning virtue harmonizing all others, portraying a healthy city as one whose laws and moral norms protect the vulnerable securely before the powerful.',
        citationIds: ['REF-T-003', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'empirical_research_social_justice',
        headingAr: 'الأدلة العلمية حول العدالة الإجرائية والشرعية المؤسسية',
        headingEn: 'Empirical Evidence on Procedural Justice and Institutional Trust',
        epistemicTag: 'P',
        bodyAr:
          'تبرهن المراجعة الشاملة التي أنجزها تايلر (2003) في علم النفس القانوني والاجتماعي أن احترام المواطنين للقانون وتعاونهم الطوعي مع المؤسسات لا يتحققان بالخوف من العقوبة والردع وحدهما، بل يتوقفان بصورة جوهرية على شعورهم بـ«العدالة الإجرائية» وشرعية السلطة؛ أي قناعتهم بأن الإجراءات محايدة وشفافة، وأن أصواتهم مسموعة، وأن التعامل معهم يحترم كرامتهم الإنسانية. ويعزز التحليل التلوي لكولكيت وزملائه (2001) في بيئات العمل والمنظمات النتيجة نفسها؛ إذ ترتبط العدالة التوزيعية والإجرائية والتفاعلية بارتفاع الثقة والأداء والسلوكيات التعاونية وتراجع النزاع والانسحاب. وتوضح هذه الدراسات أهمية تصميم المؤسسات العادلة لا مجرد الاكتفاء بتشديد العقوبات.',
        bodyEn:
          'Tom Tyler’s authoritative synthesis (2003) demonstrates across legal and civic settings that voluntary compliance with law and trust in public institutions stem far less from fear of punishment alone than from perceived procedural justice and legitimacy—people’s confidence that decisions are neutral, transparent, attentive to their voice, and respectful of their dignity. Colquitt and colleagues’ wide meta-analysis (2001) confirms the same dynamic inside workplaces and organizations: distributive, procedural, and interactional fairness reliably predict trust, cooperation, and commitment while lowering withdrawal and conflict. Empirically, fairness builds durable compliance that brute coercion alone never sustains.',
        citationIds: ['REF-P-125', 'REF-P-104'],
      },
      {
        key: 'practical_institutional_justice',
        headingAr: 'مؤشرات عملية للعدالة اليومية في المؤسسات والأسر والمجتمع',
        headingEn: 'Practical Indicators of Everyday Justice in Organizations and Homes',
        epistemicTag: 'I',
        bodyAr:
          'تُقاس العدالة الاجتماعية في تفاصيل الممارسة اليومية لا في النصوص الإنشائية: في نشر معايير القبول والتوظيف والترقية بوضوح قبل فتح الباب، وفي إتاحة حق التظلم والمراجعة أمام طرف مستقل لا ينظر في شكوى ضد نفسه، وفي المساواة الفعلية في تطبيق اللوائح على الكبير والصغير، وفي شرح أسباب القرارات للناس بشفافية تقلل الشك والريبة. كما تبدأ العدالة المؤسسية من داخل الأسرة والمدرسة حين يتدرب الأبناء على أن القواعد ثابتة وعادلة للجميع لا تتبدل بالمزاج، وأن المظلوم يجد أذنًا مصغيةً تنصفه حتى لو كان خصمه أقرب الناس أو أعلاهم مكانةً.',
        bodyEn:
          'Real justice shows up inside concrete everyday procedures rather than framed mission statements: publishing hiring, admission, and promotion standards before opening applications; guaranteeing independent review so no decision-maker judges complaints against themselves; applying rules uniformly across rank and seniority; and explaining decisions clearly to replace suspicion with clarity. That civic habit begins inside homes and classrooms whenever children see stable rules protecting everyone evenly, learning early that fairness hears the weakest voice even against someone influential or well-liked.',
        bulletsAr: [
          'إعلان قواعد الاختيار والتقييم والجزاء مسبقًا وتطبيقها بمعيار موحد على الجميع دون استثناء.',
          'تمكين المتضررين من شرح موقفهم والاستماع لهم بإنصاف وتوفير قناة تظلم مستقلة وآمنة.',
          'مراقبة تضارب المصالح وإلزام صاحب القرار بالإفصاح والتنحي عند وجود قرابة أو منفعة شخصية.',
          'تحري التوازن بين حقوق الأفراد في التميز وبين واجب المجتمع في تأمين حد الكرامة للضعفاء.',
        ],
        bulletsEn: [
          'Publish objective criteria for selection, evaluation, and discipline ahead of time and enforce them evenly.',
          'Give affected people a real hearing alongside independent, retaliation-free appeal channels.',
          'Disclose conflicts of interest and require recusal whenever personal ties or gain intersect decisions.',
          'Balance recognition of individual effort with societal guarantees safeguarding dignity for the vulnerable.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'justice_and_reconciliation',
        headingAr: 'لا سلام اجتماعي دائم ولا تسامح عميق بغير عدالة',
        headingEn: 'Why Lasting Peace and Trust Require Justice First',
        epistemicTag: 'I',
        bodyAr:
          'قد تُطلب أحيانًا من المتضررين دعوات متعجلة للتجاوز والنسيان باسم وحدة الصف والاستقرار، لكن التجارب الإنسانية والتاريخية تؤكد أن الهدوء المبني على كبت المظالم هدوء هش ينفجر مع أول أزمة عابرة. فالعدالة ليست نقيضًا للرحمة أو التسامح، بل هي الأرض الصلبة التي يثبت فوقها التسامح الحر والصلح الكريم؛ فعندما يعود الحق إلى صاحبه وتُحترم قواعد الإنصاف، يشعر المجتمع كله بالأمان، ويغدو العفو الاختياري فعلَ قوة ونبل لا استسلامًا مريرًا للأمر الواقع. وتستلزم حماية هذه الثقة يقظةً مستمرةً لمراجعة السياسات والأعراف التي قد تنتج تمييزًا غير مقصود بحق الأسر محدودة الدخل أو النساء أو ذوي الإعاقة أو الوافدين أو كبار السن، وإبقاء قنوات الشكوى والمساءلة مفتوحةً وآمنةً من أي انتقام أو تضييق. كما يحمي الوعي بالعدالة الاجتماعية المجتمع من التبرير العاطفي للأخطاء؛ فالمصلحة الحقيقية للدولة والمؤسسة والأسرة تقوم دائمًا على تصحيح المسار بشجاعة وشفافية، لأن الاعتراف بالمظلمة وإصلاحها يجددان الشرعية ويعززان الانتماء الصادق، بينما يعمق إنكارها فجوة الاغتراب وفقدان الأمل لدى الأجيال الجديدة.',
        bodyEn:
          'Calls to "move on for the sake of harmony" sometimes urge injured people to bury real grievances quickly; yet human history consistently shows that quiet built upon suppressed injustice stays fragile and ruptures at the first tremor. Justice never stands opposed to mercy or forgiveness—it provides the sturdy ground where free forgiveness and dignified peace actually hold. When entitlements are honored and fair procedures work visibly, trust settles deeply across society, and mercy becomes a voluntary act of strength rather than bitter surrender. Sustaining that trust requires continuous review of policies and informal norms that may unintentionally exclude low-income households, elders, persons with disabilities, newcomers, or quiet voices, paired with accessible appeal channels protected strictly from retaliation. Mature justice also resists hiding institutional errors to protect appearances: correcting a real flaw openly renews legitimacy and deepens honest belonging, whereas denying grievances steadily breeds alienation and erodes civic hope across younger generations.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين العدالة الاجتماعية وبين المساواة الحسابية المطلقة التي تنكر الفروق في الجهد والمسؤولية.',
      'الظن بأن تشديد العقوبات وحده يكفي لإقرار الأمن والاستقرار دون عدالة إجرائية وشفافية.',
      'تصور أن المطالبة بالعدل والتظلم القانوني تتنافى مع التسامح أو وحدة المجتمع.',
    ],
    misconceptionsEn: [
      'Confusing social justice with rigid sameness ignoring real differences in effort, skill, or role.',
      'Believing harsher penalties alone secure stability without procedural fairness and institutional trust.',
      'Treating peaceful legal advocacy for fair rights as hostile to harmony or forgiveness.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق بين العدالة التوزيعية والعدالة الإجرائية؟',
        a: 'العدالة التوزيعية تتعلق بإنصاف نتائج التوزيع كالأجور والفرص والخدمات، أما العدالة الإجرائية فتتعلق بنزاهة الخطوات والمعايير والحياد وإسماع صوت الأطراف أثناء اتخاذ القرار.',
      },
      {
        q: 'لماذا قد يفقد الناس الثقة بمؤسسة حتى عندما تبدو بعض قراراتها صحيحة؟',
        a: 'لأن غياب الشفافية أو الاستماع أو الاحترام في الإجراءات يترك انطباعًا بالتحيز والمزاجية، مما يضعف الشرعية والقبول الطوعي للقرارات.',
      },
      {
        q: 'كيف يدعم المواطن العادي ثقافة العدالة الاجتماعية؟',
        a: 'برفض الواسطة والمحاباة لنفسه قبل غيره، وتحري الدقة في الشهادة والتقييم، ودعم الإجراءات الشفافة والقنوات القانونية العادلة في محيطه العملي والمجتمعي.',
      },
    ],
    faqsEn: [
      {
        q: 'How do distributive and procedural justice differ?',
        a: 'Distributive justice asks whether outcomes—pay, resources, opportunities—are fair, while procedural justice asks whether the process itself is neutral, transparent, respectful, and open to voice.',
      },
      {
        q: 'Why can institutions lose public trust even when some outcomes look reasonable?',
        a: 'Opaque, dismissive, or inconsistent procedures breed suspicion of favoritism, stripping decisions of perceived legitimacy and voluntary respect.',
      },
      {
        q: 'How can an ordinary citizen reinforce social justice daily?',
        a: 'Refuse patronage and unfair shortcuts for oneself first, give honest testimony and evaluations, and back transparent rules and fair review mechanisms in workplaces and neighborhoods.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-003', 'REF-T-009', 'REF-T-014', 'REF-P-104', 'REF-P-125', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M08.B05.C01.S01.A05 — حفظ الحقوق (Protection of Rights) [standard]
  // ---------------------------------------------------------------------------
  'M08.B05.C01.S01.A05': {
    articleId: 'M08.B05.C01.S01.A05',
    lastRevisedAt: PHASE50_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الخمسين (الكتاب الخامس من المجلد الثامن: المجتمع المتصالح). يعالج صيانة الحقوق المادية والمعنوية والرقمية للجميع بوصفها حجر الأساس للأمان المجتمعي وردّ المظالم.',
    editorialNoteEn:
      'Phase 50 new authoring (Volume VIII, Book 5: The Reconciled Society). Addresses safeguarding material, moral, reputational, and digital rights for all people as a pillar of civic security and fairness.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_rights',
        headingAr: 'شمول منظومة الحقوق المادية والمعنوية والرقمية',
        headingEn: 'The Full Spectrum of Material, Moral, and Digital Rights',
        epistemicTag: 'I',
        bodyAr:
          'يتجاوز مفهوم «حفظ الحقوق» حماية الأموال والعقارات إلى صيانة كامل ما يستحقه الإنسان من ضمانات مادية ومعنوية وقانونية تكفل له حياةً كريمةً وآمنةً. وتشمل هذه المنظومة الحق في سلامة النفس والجسد، والحق في الملكية والأجر العادل مقابل العمل، والحق في الكرامة والسمعة وعدم التشهير، والحق في الخصوصية وحماية البيانات الشخصية في العصر الرقمي، وحقوق الملكية الفكرية للأعمال العلمية والإبداعية، والحق في الاعتقاد السلمي والتعبير المسؤول والإنصاف القضائي. وتستمد هذه الحقوق قوتها العملية من اقترانها بالواجبات المتبادلة؛ فلا يستقيم مجتمع يطالب فيه كل طرف بحقه وحده ويتحلل من واجب صيانة حقوق غيره.',
        bodyEn:
          'Protecting rights stretches far beyond guarding money and real estate to encompass the full bundle of material, moral, and legal entitlements sustaining dignified, secure life. That spectrum includes bodily safety, fair pay and lawful property, reputation free of defamation, privacy and personal-data protection in digital life, intellectual property honoring creative and scholarly labor, peaceful freedom of conscience, responsible speech, and equal access to fair adjudication. Rights remain sturdy only when paired with reciprocal duties: no community survives when every group demands its own entitlements while neglecting obligations owed to neighbors.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_rights',
        headingAr: 'عصمة الدماء والأموال والأعراض في القرآن والسنة',
        headingEn: 'Inviolability of Life, Property, and Honor in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'يحذّر القرآن الكريم بصرامة من التعدي على حقوق الناس وأموالهم بالباطل في قوله تعالى: ﴿وَلَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ﴾ (سورة البقرة: 188)، ويأمر بإيفاء الكيل والميزان وأداء الأمانات وتوثيق الحقوق والديون حفظًا لها من الضياع والنزاع. وفي السنة النبوية الصحيحة تتأكد جدية استيفاء الحقوق أمام الله يوم القيامة؛ إذ يثبت في صحيح مسلم (2582): «لَتُؤَدُّنَّ الْحُقُوقَ إِلَى أَهْلِهَا يَوْمَ الْقِيَامَةِ»، كما تتكرر التحذيرات القاطعة من الظلم في الحديث المتفق عليه (صحيح البخاري: 2447؛ وصحيح مسلم: 2579)، ومن أكل أجر العامل أو بخس الناس أشياءهم، ليصبح أداء الحق واجبًا أخلاقيًا متقدمًا على النوافل والتطوعات.',
        bodyEn:
          'The Quran bars consuming or seizing others’ rights unjustly: "Do not consume one another’s wealth unjustly" (Surah al-Baqarah, 2:188), reinforced by strict mandates for honest weights, fulfilled trusts, and written documentation of obligations so disputes stay minimal. Authentic Prophetic tradition underscores enduring accountability for every withheld entitlement: "All rights will surely be restored to those to whom they belong on the Day of Resurrection" (Sahih Muslim 2582), standing beside the agreed warning that injustice brings layers of darkness (Sahih al-Bukhari 2447; Sahih Muslim 2579). Fulfilling owed rights therefore precedes voluntary pious extras in moral priority.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_rights',
        headingAr: 'تقعيد حقوق العباد والضرورات في التراث الفقهي والأخلاقي',
        headingEn: 'Classical Jurisprudence on Human Claims and Safeguards',
        epistemicTag: 'T',
        bodyAr:
          'يرى الشاطبي في «الموافقات» أن منظومة الضرورات الخمس تمثل أصول الحقوق الكلية التي يجب على المجتمع والقانون والدولة حفظها من جانب الوجود ومن جانب العدم؛ فلا يكفي منع الاعتداء الظاهر بل تلزم تهيئة المؤسسات التي تصون الحياة والعقل والمال والنسل والدين. ويفرّق التراث الفقهي بدقة بين الحقوق التي يتسامح فيها صاحبها برضاه الكامل، وبين حقوق الغير التي لا يملك أحد التنازل عنها نيابةً عنهم أو إسقاطها بضغط اجتماعي أو وساطة غير عادلة. ويؤكد ابن حزم في «الأخلاق والسير» أن من المروءة والصدق المبادرة برد الحق قبل المطالبة به لا المماطلة فيه حتى يضطر صاحبه إلى الخصومة والمحاكم.',
        bodyEn:
          'Al-Shatibi explains that universal objectives of law protect foundational human entitlements both negatively (preventing violation) and positively (sustaining institutions safeguarding life, intellect, dignity, lineage, and property). Classical jurisprudence draws an equally vital line separating claims an adult may voluntarily waive from third-party rights nobody may surrender through pressure, bias, or informal brokerage. Ibn Hazm captures the ethics of everyday honor succinctly: true integrity hastens to deliver what is owed before the claimant has to plead or pursue litigation.',
        citationIds: ['REF-T-004', 'REF-T-009'],
      },
      {
        key: 'empirical_research_rights',
        headingAr: 'أدلة الثقة والالتزام القانوني عند حماية الحقوق بعدالة',
        headingEn: 'Empirical Evidence Linking Rights Protection to Public Trust',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد دراسة تايلر (2003) حول العدالة الإجرائية وسيادة القانون أن شعور الأفراد بحماية حقوقهم بشكل متكافئ ومحترم داخل المنظومة القانونية يرفع ثقتهم بالمؤسسات واستعدادهم لحل النزاعات عبر القنوات السلمية بدل اللجوء إلى الثأر الشخصي أو الفوضى. كما يُظهر التحليل التلوي لكولكيت وزملائه (2001) أن وضوح الحقوق والواجبات وإنصاف التعامل التفاعلي داخل المؤسسات يقلصان السلوكيات المضادة للإنتاجية والتظلمات المتكررة ويعززان الاستقرار الوظيفي. وتوضح هذه النتائج الوصفية أن حماية الحقوق ليست عبئًا يعطّل الكفاءة بل هي استثمار اجتماعي واقتصادي يحمي استدامة المؤسسة والسلم العام معًا.',
        bodyEn:
          'Tyler’s research on procedural justice and the rule of law (2003) indicates that when citizens experience consistent, dignified protection of rights through impartial institutions, public legitimacy rises and people favor lawful dispute resolution over private retaliation. Inside organizations, Colquitt and colleagues’ meta-analysis (2001) shows that transparent recognition of entitlements alongside respectful treatment reduces grievances and counterproductive friction while strengthening commitment and stability. Empirically, safeguarding rights operates not as bureaucratic drag but as vital infrastructure sustaining both institutional performance and civic peace.',
        citationIds: ['REF-P-125', 'REF-P-104'],
      },
      {
        key: 'practical_rights_protection',
        headingAr: 'تطبيقات يومية لصيانة الحقوق ومنع ضياعها أو انتهاكها',
        headingEn: 'Everyday Practices for Documenting and Honoring Rights',
        epistemicTag: 'I',
        bodyAr:
          'كثير من النزاعات المرهقة داخل الأسر والشراكات التجارية تبدأ بحسن نية مفرط يترك العقود والديون والأنصبة دون كتابة واضحة، فتتحول الخلافات لاحقًا إلى خصومات مريرة وتشكيك في الذمم. لذا يجمع السلوك الرشيد بين حسن الظن والأخوة وبين التوثيق الكتابي الدقيق للشراكات والعقود وساعات العمل والالتزامات المالية. كما تبرز في العصر الرقمي مسؤوليات جديدة لصيانة حقوق الغير: عدم نسخ أعمال المؤلفين والمصممين دون إذن أو إسناد، وعدم تصوير الأشخاص أو نشر رسائلهم الخاصة دون موافقتهم، وتسديد حقوق العاملين والعمال في مواعيدها المقررة دون مماطلة أو استغلال لحاجتهم.',
        bodyEn:
          'Many painful disputes inside families and partnerships start from overly casual goodwill leaving agreements, loans, and shares unwritten—until memories diverge and suspicion poisons trust. Wise stewardship pairs genuine warmth with clear written records of contracts, duties, compensation, and shared assets. Digital life adds urgent newer obligations as well: respecting copyright and crediting authors and creators honestly, refusing to record or publish private messages and photos without consent, and paying wages and invoices promptly on agreed dates without exploiting a worker’s financial need.',
        bulletsAr: [
          'توثيق العقود والديون والشراكات والاتفاقات الأسرية كتابةً حفظًا للحقوق والمودة معًا.',
          'دفع أجور العاملين ومستحقات المتعاقدين كاملةً وفي مواعيدها دون تأخير أو مساومة.',
          'احترام الخصوصية الرقمية وعدم نشر صور أو محادثات أو بيانات الغير دون إذن صريح.',
          'صيانة حقوق الملكية الفكرية والأكاديمية والإبداعية بالإسناد الدقيق وعدم الانتحال أو القرصنة.',
        ],
        bulletsEn: [
          'Record contracts, loans, partnerships, and family financial arrangements clearly in writing.',
          'Pay wages and contractor invoices completely and on schedule without coercive delay.',
          'Respect digital privacy by never sharing private photos, messages, or personal data without consent.',
          'Honor intellectual and creative property through accurate attribution and refusal of plagiarism or piracy.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'rights_for_the_voiceless',
        headingAr: 'المقياس الأخلاقي الأعلى: حماية حقوق من لا صوت لهم',
        headingEn: 'The Highest Measure: Protecting Rights of the Vulnerable',
        epistemicTag: 'I',
        bodyAr:
          'يستطيع القوي وصاحب النفوذ غالبًا أن يحمي حقوقه بنفسه عبر المحامين والعلاقات والإعلام، لكن المقياس الصادق لمروءة المجتمع وتماسكه يظهر عند حماية حقوق من لا يملك صوتًا عاليًا أو قدرةً على الخصومة: الأطفال، وكبار السن، وذوو الإعاقة، والعمال ذوو الدخل المحدود، والوافدون، والمخطئون في معاملتهم الإدارية. فكلما صانت القوانين والأعراف اليومية هذه الفئات دون انتظار استغاثتها، ارتقى المجتمع من قانون الغاب الخفي إلى مجتمع متصالح يشعر فيه كل إنسان بالأمان والكرامة المتكافئة. ويشمل هذا الواجب أيضًا التوعية الواضحة بالحقوق والواجبات بلغة بسيطة يفهمها الجميع، لأن الجهل بالإجراءات القانونية أو صعوبة الوصول إلى الدعم القضائي والرقمي يفتحان باب الاستغلال الصامت حتى في ظل نصوص قانونية جيدة. وتتعزز حماية الحقوق حين تعمل المدارس والمؤسسات ووسائل الإعلام الرصينة معًا على ترسيخ ثقافة احترام الخصوصية والصدق التعاقدي وعدم التشهير، ليعرف كل فرد أن صون حق غيره هو ذاته الضمانة التي تحمي حقه وحق أبنائه غدًا. وحين تصبح المساءلة هادئةً ومتاحةً للجميع دون محاباة أو تعقيد مرهق، تنمو طمأنينة مدنية راسخة تجعل الناس أكثر إقبالًا على العمل الشريف والمشاركة الواثقة في الحياة العامة.',
        bodyEn:
          'Wealthy and well-connected citizens can usually guard their own claims through lawyers, influence, or visibility. The truest measure of a reconciled society reveals itself elsewhere—in faithfully shielding people who hold weak bargaining power or quiet voices: children, elders, persons with disabilities, low-wage workers, newcomers, and ordinary residents confronting administrative red tape. When laws and everyday ethics guard vulnerable rights automatically before pleas turn desperate, society rises decisively from hidden privilege toward shared dignity and security. That commitment equally demands accessible civic literacy so people understand their real rights and duties in plain language; opaque procedures and unequal access to legal or digital help enable quiet exploitation even where strong written laws exist. Protection deepens further when families, schools, employers, and responsible media consistently cultivate privacy, contractual honesty, and restraint from defamation—reminding everyone that honoring a neighbor’s claim protects their own family’s security tomorrow. Whenever fair, uncluttered remedies remain open to every resident without intimidation or favoritism, calm civic confidence grows and invites honest enterprise and wholehearted public life. Above all, a rights-respecting culture treats every delayed obligation as an urgent breach of shared trust rather than a routine delay, restoring fairness swiftly whenever honest mistakes occur so dignity never depends on wealth or volume.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن توثيق العقود والاتفاقات بين الأقارب والأصدقاء علامة سوء ظن يفسد العلاقة.',
      'التهاون في حقوق الملكية الفكرية والخصوصية الرقمية بحجة أنها غير ملموسة ماديًا.',
      'الظن بأن تأخير أجور العاملين أو الموردين رغم القدرة مجرد مخالفة إدارية بسيطة.',
    ],
    misconceptionsEn: [
      'Treating written contracts among relatives or friends as insulting distrust rather than mutual protection.',
      'Dismissing intellectual property and digital privacy as trivial because they are intangible.',
      'Downplaying delayed wages or unpaid invoices despite ability to pay as minor administrative hiccups.',
    ],
    faqsAr: [
      {
        q: 'لماذا يُعد توثيق الديون والشراكات وسيلةً لحفظ المودة لا لهدمها؟',
        a: 'لأن الذاكرة البشرية تختلف مع الوقت وتتعرض للملابسات؛ فالوثيقة المكتوبة الواضحة تمنع سوء الفهم والتأويل وتبقي العلاقة صافية ومستقرة عند أي ظرف طارئ.',
      },
      {
        q: 'هل يشمل حفظ الحقوق ما يفعله المرء من خلف الكواليس في الفضاء الرقمي؟',
        a: 'نعم؛ فحماية سمعة الناس وخصوصياتهم وبياناتهم وأعمالهم الفكرية واجب أخلاقي وقانوني كامل سواء في الواقع أو عبر الإنترنت.',
      },
      {
        q: 'ما موقف الأخلاق من المماطلة المتعمدة في رد الحقوق؟',
        a: 'تعد المماطلة مع القدرة ظلمًا صريحًا يضر بثقة المجتمع واستقرار المعاملات، ويستوجب المسارعة بالوفاء أو التواصل الصريح بالاعتذار وجدولة عادلة يتفق عليها الطرفان.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do written agreements protect warm friendships rather than undermine them?',
        a: 'Human memory fades and shifts over time; clear written terms prevent honest misunderstandings and safeguard affection even when unexpected circumstances arise.',
      },
      {
        q: 'Do privacy and intellectual property protections apply equally online?',
        a: 'Yes. Respecting reputation, personal data, private messages, and creative attribution binds equally across digital platforms and face-to-face life.',
      },
      {
        q: 'What is the ethical view of delaying payment when fully able to pay?',
        a: 'Deliberate delay despite ability harms trust and livelihoods unfairly; honest conduct pays on schedule or communicates transparently to arrange a mutually agreed plan.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-004', 'REF-T-009', 'REF-P-104', 'REF-P-125', 'REF-I-001'],
  },
};
