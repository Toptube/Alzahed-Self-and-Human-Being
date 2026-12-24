import { BookChapterNode } from '../types/encyclopedia';
import { buildChapters } from './scholarStudiesClassicalA';

/**
 * In-depth multi-chapter study & thematic summary expansions for
 * Modern Psychology & Contemporary Integration Works WRK-023 through WRK-033.
 *
 * Strict epistemic & copyright honesty:
 * - Public-domain foundational works (WRK-023, WRK-024, WRK-025): comprehensive original
 *   studies covering actual sections and core concepts in clear Arabic and English prose.
 * - Protected modern works (WRK-026 through WRK-033): strictly original thematic and
 *   analytical syntheses in our own words—zero copied passages, zero fabricated quotes
 *   or print page numbers.
 * - Zero raw internal IDs or unexplained Latin acronyms in Arabic reader prose.
 */

export const MODERN_STUDIES: Record<string, BookChapterNode[]> = {
  'WRK-023': buildChapters('WRK-023', [
    {
      partLabelAr: 'القسم الأول · التأسيس والمنهج التجريبي',
      partLabelEn: 'Part I · Founding & Experimental Method',
      chapterNum: 1,
      titleAr: 'فيلهلم فونت وميلاد علم النفس المختبري',
      titleEn: 'Wilhelm Wundt & the Birth of Laboratory Psychology',
      summaryAr: 'كيف نقل فونت دراسة الإدراك والانتباه والوجدان من التأمل النظري العام إلى المختبر المضبوط في لايبزيغ.',
      summaryEn: 'How Wundt moved perception, attention, and feeling from broad speculation into a controlled laboratory in Leipzig.',
      pages: [
        {
          headingAr: 'سياق الكتاب وتحول دراسة الوعي إلى تجربة مضبوطة',
          headingEn: 'Historical Context & the Turn to Controlled Observation',
          contentType: 'bibliographic_note',
          bodyAr:
            'صدر كتاب «أسس علم النفس الفسيولوجي» لِفيلهلم فونت في النصف الثاني من القرن التاسع عشر، فمثّل محطة فارقة في استقلال علم النفس بوصفه علمًا تجريبيًا له موضوعه وأدواته. وقبل ذلك كانت قضايا الإحساس والانتباه والإرادة موزّعة بين مباحث الفلسفة وعلم وظائف الأعضاء والطب، فجمع فونت هذه المسارات تحت سؤال واحد: كيف يمكن رصد الخبرة الواعية المباشرة في ظروف قابلة للتكرار والقياس؟\n\nوبعد صدور الكتاب بسنوات قليلة، أسّس فونت مختبره الشهير في مدينة لايبزيغ، فصار مدرسة علمية تدرّب فيها باحثون من أوروبا وأمريكا، وانتقلت عبرهم فكرة الضبط التجريبي إلى الجامعات الحديثة. ومن المهم هنا أن نذكر أن فونت لم يختزل الإنسان كلّه في أجهزة القياس؛ فقد أفرد في أعماله اللاحقة مساحة واسعة لما سمّاه علم نفس الشعوب، مبيّنًا أن اللغة والأساطير والأخلاق والرموز الجمعية لا تُفهم بالتجربة الفردية البسيطة وحدها.',
          bodyEn:
            'Published in the latter half of the nineteenth century, Wilhelm Wundt’s Principles of Physiological Psychology marked a turning point in establishing psychology as an independent experimental discipline. Previously, questions of sensation, attention, and volition were scattered across philosophy, physiology, and medicine. Wundt unified them around a single methodological question: how can immediate conscious experience be observed under repeatable, controlled conditions?\n\nSoon afterward, his Leipzig laboratory trained generations of researchers across Europe and North America. Equally important for accurate historiography, Wundt never reduced the entire human being to laboratory instruments; in his later cultural psychology he argued that language, myth, morality, and shared symbols require historical and interpretive methods beyond simple sensory trials.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-010'],
        },
        {
          headingAr: 'التأمل الباطني المنظّم وضبط شروط التجربة',
          headingEn: 'Controlled Self-Observation & Experimental Rigor',
          contentType: 'editorial_study',
          bodyAr:
            'ارتبط اسم فونت بمصطلح التأمل الباطني، غير أن كثيرًا من العروض المختصرة تخلط بينه وبين السرد الذاتي الحر غير المضبوط. فقد اشترط فونت أن يصف المتطوع المدرب ما يختبره في لحظة محددة إزاء مثير بسيط معلوم الشدة والمدة، مثل ضوء خافت أو نغمة صوتية أو فرق زمني قصير، مع إمكانية إعادة التجربة ومقارنة النتائج بين عدة مشاركين.\n\nوقد سعى بهذا الأسلوب إلى تحويل الوصف الداخلي إلى مادة علمية منضبطة تقيس زمن الاستجابة، وحدود التمييز الحسي، وسرعة انتقال الانتباه من مثير إلى آخر. وحتى حين تجاوزت المدارس اللاحقة هذه التقنية إلى قياسات سلوكية وعصبية أوسع، بقي مبدأ فونت الجوهري حيًا: التثبت قبل التعميم، وتحديد شروط الملاحظة بوضوح بدل إطلاق أحكام انطباعية عامة.',
          bodyEn:
            'Wundt is closely tied to introspection, yet brief summaries often confuse his method with loose, free-form journaling. In fact, he insisted that trained observers report immediate reactions to simple, calibrated stimuli—such as a faint light, a pure tone, or a brief timing interval—under repeatable conditions that allowed comparisons across participants.\n\nBy measuring reaction times, sensory thresholds, and attentional shifts, he sought to give inner description disciplined empirical footing. Even after later schools replaced formal introspection with broader behavioral and neuroscientific tools, his core principle endured: verify before generalizing, and specify the conditions of observation rather than relying on vague impressions.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-010'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · محاور الكتاب العلمية',
      partLabelEn: 'Part II · Core Scientific Themes',
      chapterNum: 2,
      titleAr: 'الجهاز العصبي والإحساس والانتباه والإرادة',
      titleEn: 'Nervous System, Sensation, Attention & Volition',
      summaryAr: 'استعراض شامل للموضوعات الرئيسية التي يعالجها الكتاب في صلة الجسد بالإدراك وبناء الوعي الفاعل.',
      summaryEn: 'A thematic walkthrough of how the book connects bodily physiology with perception, feeling, and active consciousness.',
      pages: [
        {
          headingAr: 'الإحساس والإدراك وبنية الوجدان الأولي',
          headingEn: 'Sensation, Perception & the Structure of Basic Feeling',
          contentType: 'editorial_study',
          bodyAr:
            'يبدأ الكتاب ببيان الأساس الفسيولوجي للجهاز العصبي والمسارات الحسية، ثم ينتقل إلى تحليل الإحساسات الأولية من حيث نوعها وشدتها وارتباطها بزمن الاستجابة. ويميز فونت بين مجرد استقبال الإحساس وبين الإدراك الواعي الذي يربط العناصر المتفرقة في صورة كلية مفهومة، وهو تمييز مهّد لاحقًا لعلوم الإدراك الحديثة.\n\nوفي دراسة المشاعر البسيطة، قدّم فونت إطارًا ثلاثي الأبعاد يرى أن الخبرة الوجدانية تتحرك بين متقابلات متدرجة: اللذة والألم، والاستثارة والهدوء، والتوتر والاسترخاء. ورغم أن الأبحاث المعاصرة عدّلت هذا النموذج وطوّرته، فإنه يُظهر وعيًا مبكرًا بأن الحياة الانفعالية ليست كتلة واحدة، بل تفاعل مركّب بين الجسد والانتباه وتقدير الموقف.',
          bodyEn:
            'The work opens with the physiological organization of the nervous system and sensory pathways, then analyzes basic sensations in terms of quality, intensity, and timing. Wundt distinguishes passive sensory reception from organized perception, laying early conceptual ground for modern cognitive science.\n\nFor elementary feelings, he proposed a three-dimensional framework moving along pleasure versus displeasure, excitement versus calm, and tension versus relaxation. Though contemporary affective science has revised this map, it reveals an early recognition that emotional life is not a single flat state, but a dynamic interplay of bodily arousal and attentional focus.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-010'],
        },
        {
          headingAr: 'الإدراك الفاعل وتدريب الانتباه الإرادي',
          headingEn: 'Apperception & Active Attentional Control',
          contentType: 'conceptual_analysis',
          bodyAr:
            'من أدق أفكار فونت التي كثيرًا ما تُغفل في الكتب المدرسية فكرة التوجيه الإرادي للانتباه؛ إذ رأى أن العقل لا يكتفي بتجميع الصور الحسية آليًا كمرآة سلبية، بل يمارس فعلًا انتقائيًا يركّز به على بعض العناصر ويؤخّر أخرى، ويربطها في منظومة معنى متماسكة. وهذا ما جعله يتحدث عن نظام تطوعي في تنظيم الخبرة لا عن تداعٍ ميكانيكي صرف.\n\nكما ربط بين وضوح الانتباه وسرعة التنظيم العقلي، مبيّنًا أن تشتّت البال أو الإجهاد الحسي يخفضان دقة الإدراك واتخاذ القرار. وتلتقي هذه النتيجة الواقعية مع الملاحظة التربوية القديمة التي تؤكد أن صفاء الحضور الذهني شرط لفهم المعاني العميقة وضبط الانفعال.',
          bodyEn:
            'One of Wundt’s most overlooked contributions is his emphasis on active, voluntary attention—often termed apperception. Unlike models portraying the mind as a passive mirror mechanically linking associations, Wundt argued that consciousness actively selects, prioritizes, and synthesizes elements into coherent wholes.\n\nHe further connected attentional clarity to accuracy of judgment, noting how distraction and sensory fatigue degrade perception. That empirical observation aligns smoothly with longstanding educational wisdom stressing presence of mind as a prerequisite for deep comprehension and emotional composure.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-010'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتكامل المعرفي',
      partLabelEn: 'Part III · Critical Appraisal & Integration',
      chapterNum: 3,
      titleAr: 'حدود المنهج المختبري وحوارنا معه في الموسوعة',
      titleEn: 'Limits of the Laboratory & Balanced Engagement',
      summaryAr: 'كيف نُقدّر إنجاز فونت التجريبي دون الوقوع في الاختزال المادي أو تجاهل الأبعاد المعنوية والأخلاقية.',
      summaryEn: 'Appreciating Wundt’s experimental discipline without collapsing human meaning into pure physiology.',
      pages: [
        {
          headingAr: 'ما نأخذه من فونت وما نتوقّف عنده نقديًا',
          headingEn: 'Strengths Retained & Methodological Limits',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يعلّمنا فونت قيمة التواضع المنهجي: فالسؤال عن آلية الإحساس والانتباه وزمن رد الفعل يُحسم بالتجربة المنضبطة والقياس الدقيق، لا بالمجادلات الإنشائية. كما يُحسب له أنه أدرك بوضوح أن الظواهر الثقافية والأخلاقية واللغوية أوسع من أدوات المختبر الفردي البسيط.\n\nفي المقابل، فإن الإطار المعرفي الغربي في عصره لم يكن يتيح معالجة سؤال الغاية الأخلاقية للإنسان أو معنى الفطرة أو السكينة الإيمانية بوصفها حقائق معاشية تتجاوز الإشارات العصبية. لذلك تتعامل الموسوعة مع عمله بوصفه مرجعًا تأسيسيًا نافعًا في تاريخ المناهج والانتباه والإدراك، مع إبقائه داخل حدوده العلمية الدقيقة.',
          bodyEn:
            'Wundt teaches methodological humility: questions of sensory thresholds, attention, and response timing belong to disciplined observation rather than loose speculation. To his credit, he explicitly recognized that ethics, language, and shared culture exceed simple individual laboratory trials.\n\nAt the same time, the intellectual horizon of nineteenth-century European science left no structured room for moral purpose, innate disposition, or spiritual tranquility as realities exceeding neural signals. Within Zahed, his work is therefore valued as a foundational milestone in experimental methodology while held clearly within its proper scope.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-010'],
        },
        {
          headingAr: 'صلة التجربة الحسية بتزكية الانتباه في الرؤية الإسلامية',
          headingEn: 'Bridging Attentional Research & Ethical Presence',
          contentType: 'conceptual_analysis',
          bodyAr:
            'حين نضع نتائج دراسة الانتباه البشري في حوار متوازن مع التراث الإسلامي، يتضح أن الأمر لا يقوم على استبدال علم بعلم، بل على فهم تكاملي للمستويات: فالعلم التجريبي يشرح كيف يوزّع الدماغ موارد الانتباه ولماذا يتعب عند تعدد المثيرات، بينما توضح الهداية الشرعية والتربوية فيمَ ينبغي أن يُصرف هذا الانتباه وكيف يُصان من التشتت والهوى.\n\nوبهذا المعنى تصبح دراسة فونت خطوة أولى مفيدة لفهم أدوات الملاحظة الدقيقة، دون أن تُتّخذ بديلًا عن سؤال المعنى والقيمة والمسؤولية الأخلاقية أمام الله والناس.',
          bodyEn:
            'Placed in calm dialogue with Islamic scholarship, research on attention does not compete with ethical guidance; rather, each illuminates a distinct level. Experimental science clarifies how attentional resources are allocated and why overload fatigues judgment, while moral and spiritual teaching addresses where attention should be directed and how it is protected from vanity and distraction.\n\nRead in this layered way, Wundt’s founding project strengthens our respect for disciplined observation without replacing the deeper questions of meaning, value, and moral responsibility.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-010'],
        },
      ],
    },
  ]),

  'WRK-024': buildChapters('WRK-024', [
    {
      partLabelAr: 'القسم الأول · السياق والمنهج',
      partLabelEn: 'Part I · Context & Method',
      chapterNum: 1,
      titleAr: 'ويليام جيمس وكتابه الموسوعي في مبادئ علم النفس',
      titleEn: 'William James & The Principles of Psychology',
      summaryAr: 'التعريف بالعمل التأسيسي لجيمس الذي دمج الفلسفة والطب والملاحظة الحية للوعي والعادة والانفعال.',
      summaryEn: 'Introducing James’s landmark work uniting philosophy, physiology, and vivid observation of consciousness and habit.',
      pages: [
        {
          headingAr: 'مكانة الكتاب وتوجهه الوظيفي الواقعي',
          headingEn: 'Standing of the Work & Functionalist Orientation',
          contentType: 'bibliographic_note',
          bodyAr:
            'استغرق ويليام جيمس قرابة اثني عشر عامًا في تأليف كتابه الكبير «مبادئ علم النفس»، فصدر في مجلدين ضخمين وأصبح من أكثر الكتب أثرًا وتداولًا في تاريخ العلم النفسي الحديث. وتميّز أسلوب جيمس بالوضوح الأدبي والنفاذ الفلسفي معًا، فلم يقتصر على وصف عناصر الوعي الثابتة، بل سأل عن وظيفة العقل في حياة الإنسان اليومية: كيف يساعدنا الانتباه والذاكرة والعادة على التكيف واتخاذ القرار ومواجهة العالم؟\n\nوقد مهّد هذا المنظور الوظيفي لمدارس التربية وعلم النفس التطبيقي، لأنه نظر إلى الإنسان بوصفه كائنًا حيًا فاعلًا يتفاعل مع بيئته ويصوغ مستقبله عبر اختياراته المتكررة، لا مجرد آلة تجمع الإحساسات المنفصلة.',
          bodyEn:
            'William James spent roughly twelve years drafting his two-volume Principles of Psychology, producing one of the most influential works in the modern discipline. Combining literary clarity with philosophical depth, James shifted focus from cataloging static elements of mind to asking what mental processes do in lived reality: how attention, memory, and habit help a person adapt, choose, and act.\n\nThis functional outlook prepared the ground for educational and applied psychology by treating the human being as an active organism navigating real circumstances through repeated choices rather than a passive machine stacking isolated sensations.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-011'],
        },
        {
          headingAr: 'تيار الوعي بدل الصور المتجمدة',
          headingEn: 'The Stream of Thought Over Static Fragments',
          contentType: 'editorial_study',
          bodyAr:
            'من أشهر استعارات الكتاب تشبيه جيمس للوعي بتيار متدفق لا ينقطع، لا بسلسلة من الخرزات المنفصلة أو اللقطات الثابتة. فالخواطر تتداخل وتتبدل باستمرار، ولا يعود الفكر إلى الفكرة السابقة مطابقة تمامًا كما كانت؛ لأن الإنسان نفسه قد تغيّر بما مرّ به من خبرة وسياق.\n\nوأكد جيمس أن للوعي أربع سمات بارزة: أنه شخصي يخص صاحبه، ومتغير على الدوام، ومتصل رغم فترات النوم، وانتقائي يلتفت إلى ما يهمه ويتجاهل ما عداه. وهذه الرؤية الانتقائية تفسّر لماذا يرى شخصان الموقف الواحد من زاويتين متباينتين تمامًا تبعًا لما استحوذ على اهتمام كل منهما.',
          bodyEn:
            'James famously likened consciousness to a flowing stream rather than a chain of disconnected beads or frozen snapshots. Thoughts blend and shift continuously, and no idea returns wholly unchanged because the thinker has been subtly altered by intervening experience.\n\nHe highlighted four enduring marks of consciousness: it is deeply personal, continuously changing, experienced as continuous across gaps like sleep, and intensely selective—attending to what matters while filtering out the rest. That selectivity explains why two witnesses can interpret the same event quite differently depending on what captured their concern.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-011'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · صلب الفصول النفسية',
      partLabelEn: 'Part II · Core Psychological Chapters',
      chapterNum: 2,
      titleAr: 'العادة والانتباه ومفهوم الذات والانفعال',
      titleEn: 'Habit, Attention, Selfhood & Emotion',
      summaryAr: 'قراءة معمقة لأهم أبواب الكتاب التي ما زالت تضيء فهم التغيير السلوكي وبناء الإرادة.',
      summaryEn: 'A focused study of the chapters on habit, self-concept, emotion, and will that still inform behavioral change.',
      pages: [
        {
          headingAr: 'سيكولوجية العادة وتربية السلوك اليومي',
          headingEn: 'The Psychology of Habit & Daily Formation',
          contentType: 'editorial_study',
          bodyAr:
            'يخصص جيمس فصلًا بديعًا للعادة يصفها فيه بأنها العجلة الكبرى التي تحفظ اتزان المجتمع والحياة الفردية؛ لأنها تتيح للعقل أن يؤدي الأعمال المتكررة بيسر وتوفير للطاقة الذهنية حتى يتفرغ لما يحتاج إلى تفكير وإبداع. غير أن العادة سلاح ذو حدّين: فإن كانت صالحة صارت سندًا متينًا للإرادة، وإن كانت فاسدة استعبدت صاحبها وأثقلت مسيره.\n\nويقدم جيمس قواعد عملية لتعديل العادات ما زالت معتمدة في مضمونها اليوم: أن يبدأ الإنسان بقرار قوي ومعلن، وألا يسمح باستثناءات مبكرة قبل رسوخ السلوك الجديد، وأن يباشر التنفيذ في أول فرصة متاحة، وأن يدرّب إرادته يوميًا بجهد صغير يبقيها يقظة. وهي وصايا عملية تلتقي في روحها مع ما قرّره علماء التربية والأخلاق المسلمون في أهمية المداومة والتدرج في تزكية النفس.',
          bodyEn:
            'James devotes a celebrated chapter to habit as the stabilizing flywheel of personal and social life. By automating routine acts, habit frees deliberate thought for complex judgment. Yet it cuts both ways: well-shaped habits carry a person effortlessly toward integrity, while destructive ones quietly tighten their grip.\n\nHis practical rules for change retain remarkable force: launch a new habit with firm resolve, guard against early exceptions before the groove is set, act on the very first opportunity, and keep willpower exercised through small daily efforts. These principles harmonize closely with classical Islamic pedagogy on steady consistency and gradual character formation.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-011'],
        },
        {
          headingAr: 'أبعاد الذات وتداخل الجسد مع الانفعال',
          headingEn: 'Dimensions of Selfhood & Bodily Emotion',
          contentType: 'editorial_study',
          bodyAr:
            'يقسّم جيمس الذات التي يعيها الإنسان إلى جوانب متداخلة: الذات المادية المتصلة بالجسد والمقتنيات، والذات الاجتماعية المتشكلة في مرآة العلاقات وتقدير الآخرين، والذات الروحية أو الباطنية المتصلة بالقيم والإرادة والضمير. وهكذا ينتبه مبكرًا إلى أن كرامة الإنسان واتزانه يتأثران بتوازن هذه الأبعاد معًا.\n\nكما عرض جيمس نظريته الشهيرة في الانفعال التي تؤكد الدور العميق للاستجابات الجسدية في صياغة الشعور نفسه؛ فالخوف والحزن والغضب لا تسكن في الفكر المجرد وحده، بل تظهر في خفقان القلب وتوتر العضلات وإيقاع التنفس. ورغم أن الأبحاث اللاحقة أضافت دور التفسير المعرفي للموقف، فإن ملاحظة جيمس عن الصلة الوثيقة بين الجسد والوجدان ما زالت أساسًا لفهم الهدوء الجسدي وأثره في طمأنينة النفس.',
          bodyEn:
            'James distinguishes interlocking layers of the known self: the material self bound to body and possessions, the social self reflected through relationships and recognition, and the spiritual or inner self rooted in conscience, values, and striving. This layered view highlights how psychological balance depends on harmony across domains.\n\nHe also advanced a provocative account of emotion stressing bodily feedback—arguing that fear, grief, and anger are felt acutely through heartbeat, posture, and breath rather than disembodied thought alone. Later science rightly added cognitive appraisal to the picture, yet James’s insight into the body–emotion loop remains foundational.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-011'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة المقارنة والميزان العلمي',
      partLabelEn: 'Part III · Comparative Reading & Balance',
      chapterNum: 3,
      titleAr: 'قراءة جيمس في ميزان الموسوعة',
      titleEn: 'Reading James Within Zahed’s Framework',
      summaryAr: 'الإفادة من بصيرته بالعادة والإرادة والانتباه مع مراجعة حدود النزعة الذرائعية في سؤال الحقيقة.',
      summaryEn: 'Benefiting from his insights on habit, will, and attention while examining the limits of pragmatism on truth.',
      pages: [
        {
          headingAr: 'قيمة الخبرة المعاشة وحدود النزعة النفعية',
          headingEn: 'Value of Lived Experience & Limits of Pragmatism',
          contentType: 'conceptual_analysis',
          bodyAr:
            'أغنى جيمس الدراسات النفسية بحسه الإنساني العميق، فلم يحصر النفس في معادلة جامدة ولا أنكر واقع الإرادة والاختيار والأمل. وهذه الميزة تجعله أقرب في لغته الروحية والفكرية إلى فهم الإنسان الكلي مقارنة بكثير من الاتجاهات الاختزالية التي ظهرت بعده.\n\nلكن حين ينتقل القارئ من ملاحظاته النفسية إلى إطاره الفلسفي البراغماتي، يلزم التمييز الدقيق: فصلاحية فكرة ما في منح الطمأنينة أو تيسير العمل لا تكفي وحدها لإثبات صدقها العقدي أو الموضوعي. ففي الرؤية الإسلامية يتكامل الحق الثابت بالبرهان والوحي مع ثمرته الطيبة في استقامة السلوك وطمأنينة القلب.',
          bodyEn:
            'James enriched psychology with unusual humane sensitivity, refusing to flatten consciousness into a rigid formula or deny the reality of choice and hope. That openness keeps his writings closer to a whole-person vision than many reductive movements that followed.\n\nStill, a clear distinction is needed between his psychological observations and his broader pragmatic philosophy: an idea’s usefulness in bringing comfort or action does not by itself establish objective truth. In an Islamic epistemic frame, truth grounded in sound evidence and revelation converges with—rather than being replaced by—its beneficial fruit in character and serenity.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-011'],
        },
        {
          headingAr: 'تقارب قواعد العادة مع فقه المداومة',
          headingEn: 'Habit Formation & Steady Devotion',
          contentType: 'conceptual_analysis',
          bodyAr:
            'من أكثر النقاط ثراءً في حوار الموسوعة مع جيمس ملاحظته أن الإرادة تقوى بالتمارين الصغيرة المستمرة وتضعف بالتراخي وتبرير الاستثناءات. وتستحضر هذه الفكرة منهجًا راسخًا في التزكية الإسلامية يقرّر أن أحب الأعمال أدومها وإن قلّ، وأن النفس تُعوَّد الخير بالتدرج والمجاهدة الهادئة لا بالطفرات الانفعالية القصيرة.\n\nوبجمع هذه البصيرة مع حسن التوكل ومراقبة النية، يخرج القارئ برؤية متوازنة: بذل الجهد الواقعي في هندسة العادات والبيئة اليومية، دون الوقوع في الغرور بالذات أو اليأس عند التعثر.',
          bodyEn:
            'A particularly fruitful bridge between James and Islamic moral thought lies in his claim that willpower grows through small, steady practice and erodes through casual exceptions. This echoes the enduring ethical insight that lasting growth relies on consistent, manageable acts rather than short emotional bursts.\n\nPaired with sincere intention and trust in God, the reader gains a grounded stance: building supportive habits and environments earnestly while avoiding both arrogance in success and despair after a stumble.',
          relatedArticleIds: ['M01.B01.C01.S01.A02'],
          citationRefIds: ['REF-P-011'],
        },
      ],
    },
  ]),

  'WRK-025': buildChapters('WRK-025', [
    {
      partLabelAr: 'القسم الأول · التعريف والسياق التاريخي',
      partLabelEn: 'Part I · Context & Historical Place',
      chapterNum: 1,
      titleAr: 'فرويد وتفسير الأحلام في تاريخ علم النفس الحديث',
      titleEn: 'Freud & The Interpretation of Dreams in History',
      summaryAr: 'قراءة متزنة للكتاب الذي لفت الأنظار إلى اللاوعي والصراع الداخلي والحيل الدفاعية في مطلع القرن العشرين.',
      summaryEn: 'A balanced reading of the book that brought unconscious conflict and defense processes to twentieth-century attention.',
      pages: [
        {
          headingAr: 'نشأة التحليل النفسي ولماذا عدّ فرويد هذا الكتاب مفتاحه',
          headingEn: 'Origins of Psychoanalysis & the Dream Hypothesis',
          contentType: 'bibliographic_note',
          bodyAr:
            'نشر الطبيب النمساوي سيغموند فرويد كتاب «تفسير الأحلام» في مطلع القرن العشرين، واعتبره حجر الزاوية في مشروعه النظري حول التحليل النفسي. وجاء الكتاب في بيئة طبية كانت تنظر إلى الأحلام غالبًا بوصفها مجرد نشاط دماغي عشوائي أو أصداء جسدية لا معنى لها، فاقترح فرويد فرضية جريئة: أن الحلم تعبير مُشفَّر عن رغبات ودوافع ومخاوف لا تجد مجالًا صريحًا في الوعي اليقظ.\n\nومهما اختلف العلماء اليوم مع كثير من تفصيلاته التأويلية، فإن الأثر التاريخي للكتاب واسع النطاق؛ إذ فتح نقاشًا علميًا وثقافيًا عميقًا حول فكرة أن سلوك الإنسان لا تحركه القرارات الواعية الصريحة وحدها، بل تتدخل فيه خبرات مبكرة وذكريات مؤلمة وميول مكبوتة.',
          bodyEn:
            'Published at the turn of the twentieth century, Sigmund Freud’s The Interpretation of Dreams served as the cornerstone of psychoanalysis. Against a medical backdrop that largely dismissed dreams as random noise or bodily leftovers, Freud proposed that dreams express disguised wishes, tensions, and concerns kept out of waking awareness.\n\nHowever sharply modern science critiques many of his interpretive specifics, the book’s historical impact was immense. It forced sustained inquiry into the idea that conscious deliberation alone does not explain all human conduct; early experiences, painful memories, and unacknowledged motives play a subtle role.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-012'],
        },
        {
          headingAr: 'المحتوى الظاهر والمحتوى الكامن وآليات تشكيل الحلم',
          headingEn: 'Manifest vs. Latent Content & Dream Mechanisms',
          contentType: 'editorial_study',
          bodyAr:
            'فرّق فرويد في تحليله بين مستويين في الحلم: المحتوى الظاهر، وهو القصة والصور التي يتذكرها النائم بعد استيقاظه؛ والمحتوى الكامن، وهو المعاني والرغبات المستترة التي تفترض النظرية أنها اختفت خلف رموز الحلم. وشرح ما سمّاه عمل الحلم عبر عدة آليات: التكثيف، حيث تجتمع عدة معانٍ في صورة واحدة؛ والإزاحة، حيث ينتقل الانفعال من موضوع مؤلم أو محرج إلى تفصيل هامشي أقل تهديدًا؛ والتمثيل الرمزي الصوري.\n\nوقد لاحظ فرويد أن هذه الرقابة النفسية ليست قاصرة على النوم، بل تظهر صور قريبة منها في زلات اللسان وأحلام اليقظة والحيل الدفاعية التي يحمي بها الإنسان صورته عن نفسه حين يواجه القلق أو الذنب.',
          bodyEn:
            'Freud distinguished two layers in a dream: manifest content, the storyline and imagery remembered upon waking; and latent content, the underlying wishes and conflicts theorized to lie behind those symbols. He described “dream-work” through mechanisms such as condensation—merging multiple meanings into one image—displacement—shifting emotion from a threatening theme onto a safer detail—and visual symbolization.\n\nHe further suggested that comparable disguises operate beyond sleep, in slips of the tongue, daydreams, and defensive maneuvers used to shield self-image from anxiety or guilt.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-012'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الفهم النقدي العلمي',
      partLabelEn: 'Part II · Scientific & Methodological Critique',
      chapterNum: 2,
      titleAr: 'ما صمد من فرضيات الكتاب وما تراجعت عنه الأبحاث',
      titleEn: 'What Held Up & What Modern Research Revised',
      summaryAr: 'تمييز علمي واضح بين وجود عمليات غير واعية وتثبيت الذاكرة أثناء النوم، وبين عدم قابلية التأويلات الفرويدية للاختبار.',
      summaryEn: 'Distinguishing well-supported sleep and non-conscious findings from unfalsifiable psychoanalytic interpretations.',
      pages: [
        {
          headingAr: 'إسهامات لفتت النظر إلى التعقيد الباطني للإنسان',
          headingEn: 'Enduring Awareness of Non-Conscious Complexity',
          contentType: 'editorial_study',
          bodyAr:
            'استقر في علم النفس المعاصر أن الإنسان بالفعل لا يطّلع على كل دوافع سلوكه في كل لحظة؛ فهناك معالجة تلقائية للمعلومات، وتحيزات إدراكية، وتأثيرات لخبرات الطفولة والألم النفسي القديم على ردود الفعل الراهنة. كما يُعد توصيف فرويد للحيل الدفاعية—مثل الإنكار والإسقاط والتبرير والكبت—من أكثر الملاحظات الوصفية انتشارًا وفائدة في فهم لماذا يصعب على الإنسان أحيانًا الاعتراف بأخطائه أو مخاوفه.\n\nلكن من الدقة العلمية أن نبيّن أن اللاوعي المعرفي الحديث يختلف عن تصور فرويد: فهو في الغالب نظام معالجة وتعلم وتنظيم سريع للخبرة، وليس دائمًا مستودعًا مظلمًا مليئًا بغرائز جنسية وعدوانية مكبوتة تتحكم بكل تفصيلة صغيرة.',
          bodyEn:
            'Contemporary psychology firmly accepts that humans do not have transparent access to every motive at every moment. Automatic processing, cognitive biases, and early relational wounds genuinely shape present reactions. Likewise, defense concepts—denial, projection, rationalization, and avoidance—remain widely recognized descriptive tools for understanding reluctance to face painful truths.\n\nPrecision matters, however: the modern cognitive unconscious is largely an efficient system of learning, pattern recognition, and automatic regulation—not necessarily a hidden vault driven overwhelmingly by repressed sexual and aggressive impulses.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-012'],
        },
        {
          headingAr: 'مشكلة القابلية للتكذيب وتطورات علم النوم الحديث',
          headingEn: 'Falsifiability Concerns & Modern Sleep Science',
          contentType: 'conceptual_analysis',
          bodyAr:
            'واجهت نظرية فرويد في الأحلام نقدًا منهجيًا حادًا من فلاسفة العلم والباحثين التجريبيين، أبرزها صعوبة اختبار تفسيراتها أو تكذيبها؛ لأن الرمز الواحد يمكن تأويله بعدة وجوه متناقضة دون معيار خارجي مستقل يحسم الصواب. فإذا وافق المريض على التأويل عُدّ دليلًا عليه، وإذا رفضه عُدّ رفضه «مقاومة» تثبت التأويل نفسه، وهو ما يضعف الصرامة العلمية.\n\nكما كشفت دراسات الدماغ والنوم المعاصرة عن أدوار متعددة للأحلام تتجاوز مجرد «تحقيق الرغبات»، منها تنظيم الذاكرة العاطفية، ومعالجة أحداث النهار، واستجابة الدماغ لنشاط مرحلة حركة العين السريعة. لذلك يُقرأ الكتاب اليوم بوصفه وثيقة فكرية مؤثرة في تاريخ العلم، لا دليلًا علاجيًا أو علميًا نهائيًا.',
          bodyEn:
            'Freud’s dream theory attracted strong methodological criticism, chiefly regarding falsifiability: almost any symbol could be interpreted in contradictory ways without an independent test. If a patient agreed, the theory appeared confirmed; if the patient disagreed, disagreement was framed as resistance proving the same claim.\n\nModern sleep neuroscience also demonstrates broader functions for dreaming—emotional memory consolidation, processing daily events, and brain activity during rapid-eye-movement sleep—far beyond wish fulfillment alone. The work is therefore best read today as a pivotal historical text rather than a settled scientific manual.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-012'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الحوار مع المنظور الإسلامي',
      partLabelEn: 'Part III · Dialogue with Islamic Thought',
      chapterNum: 3,
      titleAr: 'المنامات والدوافع الخفية بين التحليل النفسي والتراث الإسلامي',
      titleEn: 'Dreams & Hidden Motives Across Traditions',
      summaryAr: 'التفريق الدقيق بين التمييز النبوي لأنواع المنامات، وبين التأويل الفرويدي الاختزالي للإرادة والأخلاق.',
      summaryEn: 'Contrasting classical Islamic categories of dreams and moral accountability with Freudian reductionism.',
      pages: [
        {
          headingAr: 'تنوع المنامات في التصور الإسلامي وخطورة الهوس بالتفسير',
          headingEn: 'Categories of Dreams & Caution Against Obsession',
          contentType: 'conceptual_analysis',
          bodyAr:
            'في التراث الإسلامي تقسيم متزن للمنامات يميز بين ثلاثة أنواع واضحة: الرؤيا الصالحة المباركة، وما يلقيه الشيطان من تحزين وتخويف لا يصح الاسترسال معه، وحديث النفس الذي ينعكس فيه انشغال المرء وهمومه اليومية وتمنّياته في منامه. وهذا النوع الثالث يقارب في جانب من معناه فكرة تأثر الحلم بأحداث النهار ومكنونات القلب، دون حصره في دافع غريزي واحد.\n\nكما يحذر العلماء العقلاء من تعليق القرارات المصيرية والأحكام الشرعية بالمنامات، أو الاستسلام لوسوسة التفسير لكل صورة عابرة، مؤكّدين أن مدار الحياة على اليقظة والبيّنة والعمل الراشد.',
          bodyEn:
            'Classical Islamic understanding divides nocturnal experience into three clear categories: true or uplifting dreams, distressing suggestions not meant to be indulged, and reflections of the soul’s own waking thoughts, worries, and hopes. The third category acknowledges how daily preoccupations shape dream imagery without reducing everything to one instinctual drive.\n\nScholars equally warn against grounding life decisions or legal rulings in dreams, or becoming preoccupied with deciphering every passing image—anchoring human life instead in waking judgment, clear evidence, and responsible action.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-012'],
        },
        {
          headingAr: 'مراجعة الاختزال الغريزي وحفظ كرامة الإرادة البشرية',
          headingEn: 'Beyond Instinctual Reductionism',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يتعارض التفسير الحتمي المغلق للإنسان—بوصفه أسير غرائز لا واعية وصراعات طفولة حتمية—مع التصور الإسلامي الذي يعترف بتأثير النشأة والضعف البشري لكنه يحفظ للإنسان نور العقل، ونداء الفطرة، وقدرة التوبة، وشرف الاختيار والمسؤولية.\n\nفالاستفادة الرشيدة من قراءة فرويد تكمن في توسيع الوعي بحيل النفس وتبريرها للأخطاء، وهو باب قديم عالجه علماء التزكية بعمق أشد أحيانًا دون تضخيم الغريزة أو هدم الأخلاق. وهكذا نتحرر من الموقفين المتطرفين: لا الرفض الجاهل لأثر الخبرات الخفية، ولا التسليم الأعمى لتأويلات غير برهانية.',
          bodyEn:
            'A strictly deterministic view depicting human beings as captives of hidden instincts conflicts with an Islamic vision that acknowledges upbringing and vulnerability yet upholds reason, innate moral sense, repentance, and accountable agency.\n\nConstructive engagement with Freud notices how readily people rationalize flaws and mask motives—a topic classical moral scholars explored deeply without inflating instinct or dissolving ethics. This avoids both extremes: neither ignoring hidden psychological influences nor surrendering uncritically to speculative interpretations.',
          relatedArticleIds: ['M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-012'],
        },
      ],
    },
  ]),

  'WRK-026': buildChapters('WRK-026', [
    {
      partLabelAr: 'القسم الأول · المدخل التطوري والمنهجي',
      partLabelEn: 'Part I · Developmental Entry',
      chapterNum: 1,
      titleAr: 'بياجيه وسؤال كيف ينمو الذكاء عند الإنسان',
      titleEn: 'Piaget & How Intelligence Develops',
      summaryAr: 'عرض تحليلي أصلي لفلسفة جان بياجيه في دراسة تفكير الطفل بوصفه بناءً نشطًا لا نسخة مصغرة من تفكير الراشد.',
      summaryEn: 'An original analytical summary of Piaget’s insight that children actively construct knowledge rather than thinking as miniature adults.',
      pages: [
        {
          headingAr: 'الأخطاء الذكية للطفل بوصفها نافذة إلى طريقة تفكيره',
          headingEn: 'Children’s Errors as Windows into Active Thought',
          contentType: 'bibliographic_note',
          bodyAr:
            'انطلق الباحث السويسري جان بياجيه من ملاحظة لافتة أثناء اختباره لأداء الأطفال: فما أثار اهتمامه لم يكن مجرد إجاباتهم الصحيحة، بل تشابه أخطائهم بحسب أعمارهم. ومن هنا صاغ أطروحته المحورية في كتاب «نشأة الذكاء عند الأطفال»: أن الطفل ليس صفحة فارغة يُصب فيها العلم صبًا، ولا راشدًا صغير الحجم يفتقر إلى كمية من المعلومات، بل كائن مفكر نشط يبني فهمه للعالم عبر التفاعل المباشر والتجريب المستمر.\n\nوتعرض هذه الدراسة التحليلية الأصلية أهم أفكار الكتاب ومفاهيمه بأسلوبنا الخاص دون نسخ نصه المحمي، لبيان قيمته العلمية في التربية وفهم النمو المعرفي.',
          bodyEn:
            'Swiss researcher Jean Piaget began from a striking observation while testing children: what fascinated him was not merely which answers were right, but how similarly aged children made strikingly similar mistakes. In The Origins of Intelligence in Children, he proposed that a child is neither an empty slate waiting to be filled nor a miniature adult missing facts, but an active thinker constructing understanding through direct interaction.\n\nThis original thematic study summarizes the book’s key ideas in our own words—without reproducing protected text—to highlight its lasting significance for education and cognitive development.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M01.B04.C01.S01.A09', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-013'],
        },
        {
          headingAr: 'المخططات العقلية والاستيعاب والمواءمة والاتزان',
          headingEn: 'Schemas, Assimilation, Accommodation & Equilibrium',
          contentType: 'editorial_study',
          bodyAr:
            'يشرح بياجيه آلية النمو العقلي عبر أربعة مفاهيم مترابطة ما تزال أساسًا في علم النفس التربوي. فأولًا، يمتلك الإنسان مخططات ذهنية، وهي قوالب تنظيمية لفهم الأشياء والمواقف. وثانيًا، حين يواجه خبرة جديدة تشبه ما يعرفه يدمجها داخل قوالبه الحالية فيما يُسمى بالاستيعاب. وثالثًا، حين تتحدى الخبرة الجديدة قوالبه القائمة فلا تتسع لها، يضطر إلى تعديل هذه القوالب وبناء فهم أدق فيما يُسمى بالمواءمة.\n\nورابعًا، تمثل حركة الاتزان المعرفي السعي المتواصل بين الاستيعاب والمواءمة؛ فالتعلم الحقيقي يحدث في لحظة دهشة صحية تدفع العقل من فهم ضيق إلى فهم أرحب دون إغراقه بعجز مربك. وهذه القاعدة ثمينة جدًا للمربين والمعلمين في تصميم التدرج المعرفي المناسب.',
          bodyEn:
            'Piaget explains cognitive growth through four interlocking concepts still central to educational psychology. First, learners hold mental schemas—organized patterns for interpreting objects and events. Second, through assimilation, new experiences are fitted into existing schemas. Third, when reality challenges those expectations, accommodation reshapes or expands the schemas themselves.\n\nFourth, equilibration describes the ongoing drive to restore coherence between the two. Genuine learning happens in a productive zone of surprise—stretching understanding toward greater accuracy without overwhelming the learner.',
          relatedArticleIds: ['M01.B04.C01.S01.A09', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-013'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · مسار المراحل التطورية',
      partLabelEn: 'Part II · Developmental Progression',
      chapterNum: 2,
      titleAr: 'من الاستكشاف الحسي الحركي إلى التفكير المجرد',
      titleEn: 'From Sensorimotor Exploration to Abstract Reasoning',
      summaryAr: 'نظرة منظمة على المراحل التي صاغها بياجيه لتفسير ارتقاء الإدراك عبر الطفولة والمراهقة.',
      summaryEn: 'An organized overview of Piaget’s stages tracing how reasoning matures from infancy through adolescence.',
      pages: [
        {
          headingAr: 'بداية الذكاء في الحركة والحواس وثبات الشيء',
          headingEn: 'Sensorimotor Intelligence & Object Permanence',
          contentType: 'editorial_study',
          bodyAr:
            'يركّز هذا الكتاب بشكل خاص على المرحلة الحسية الحركية في العامين الأولين من العمر، حيث يتعلم الرضيع عبر اللمس والنظر والسمع وتحريك يديه وتجربة أثر أفعاله على المحيط. ويمثل إدراك ثبات الشيء—أي أن اللعبة أو الأم ما تزال موجودة حتى حين تختفي عن مدى البصر—قفزة كبرى في بناء الذاكرة وتوقع العالم المستقر.\n\nومن هنا تبرز القيمة التربوية للعب الحر الآمن والتواصل الدافئ في السنوات الأولى؛ فالعقل لا ينفصل عن حركة الجسد واستكشاف الواقع الملموس، وتكرار التجربة البسيطة يبني ثقة الطفل في السببية والنظام.',
          bodyEn:
            'This volume concentrates especially on the sensorimotor period of the first two years, when infants discover reality through touch, sight, sound, and purposeful movement. Grasping object permanence—realizing that a toy or caregiver still exists when hidden from view—marks a decisive leap in memory and stable expectation.\n\nThe educational implication is clear: safe, tactile play and warm responsiveness nourish early intellect. Abstract thought grows out of rich bodily interaction with the concrete world, establishing early confidence in cause and effect.',
          relatedArticleIds: ['M01.B02.C02.S01.A05'],
          citationRefIds: ['REF-P-013'],
        },
        {
          headingAr: 'التمهيد للمراحل اللاحقة: الرموز والمنطق العياني والمجرد',
          headingEn: 'Subsequent Horizons: Symbolic, Concrete & Formal Thought',
          contentType: 'editorial_study',
          bodyAr:
            'في امتداد مشروع بياجيه عبر أعماله اللاحقة، يتطور العقل من التفكير الرمزي التمثيلي في الطفولة المبكرة، حيث ينمو الخيال واللغة مع صعوبة تبني زاوية نظر الآخر، إلى مرحلة العمليات العيانية في سن المدرسة الابتدائية، حيث يقدر الطفل على التصنيف العادل وإدراك حفظ الكمية والمنطق الملموس، ثم إلى مرحلة العمليات الصورية المجردة في المراهقة وما بعدها، حيث تتشكل القدرة على التفكير الفرضي وطرح الأسئلة القيمية الكبرى.\n\nورغم أن الأبحاث الأحدث أظهرت أن بعض هذه القدرات تظهر أبكر قليلًا مما ظن بياجيه، فإن فكرة التدرج واحترام نضج المتعلم تبقى من أثمن قواعد التربية السليمة.',
          bodyEn:
            'Across Piaget’s wider body of work, thought expands from early symbolic representation—rich in language and pretend play yet still learning perspective-taking—to concrete operational logic in school years, able to classify and grasp conservation, and eventually to formal abstract reasoning in adolescence capable of hypothesis testing and ethical reflection.\n\nAlthough later studies showed that several abilities emerge earlier than Piaget estimated, his core lesson of respecting developmental readiness remains indispensable in sound teaching.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M01.B04.C01.S01.A09'],
          citationRefIds: ['REF-P-013'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · المراجعة النقدية والتطبيق التربوي',
      partLabelEn: 'Part III · Critique & Educational Guidance',
      chapterNum: 3,
      titleAr: 'بياجيه بين التقدير العلمي ومراعاة البيئة والثقافة',
      titleEn: 'Appreciating Piaget & Accounting for Culture',
      summaryAr: 'كيف نُكمّل رؤية بياجيه الفردية بدور الأسرة واللغة والمجتمع في التربية الإسلامية الرشيدة.',
      summaryEn: 'Balancing Piaget’s focus on individual discovery with the vital roles of language, family, and moral guidance.',
      pages: [
        {
          headingAr: 'المآخذ العلمية الحديثة على صرامة المراحل',
          headingEn: 'Modern Revisions to Rigid Stages',
          contentType: 'conceptual_analysis',
          bodyAr:
            'بيّنت الدراسات التجريبية المعاصرة أن نمو الإنسان أقل حدّة وتقطّعًا من الفواصل الحادة بين المراحل؛ فقد يُظهر الطفل مهارة منطقية في موضوع ألفَه وخبره قبل أن يظهرها في موضوع جديد عليه. كما لاحظ النقاد أن بياجيه قلّل نسبيًا من شأن اللغة والحوار الاجتماعي والتوجيه الأسري، إذ ركّز على صورة الطفل كمستكشف فردي مستقل.\n\nومن ثم يصبح الجمع بين رؤيته ورؤية فيغوتسكي والتربية الأسرية الإسلامية أشد توازنًا وأكثر واقعية في وصف كيفية تفتّح العقل الإنساني.',
          bodyEn:
            'Subsequent research shows that cognitive growth is more continuous and uneven than rigid stage boundaries suggest; a child may reason shrewdly inside a familiar domain while struggling in an unfamiliar one. Critics also note that Piaget underemphasized language, social dialogue, and adult guidance by spotlighting the child primarily as a solitary explorer.\n\nCombining his insights with Vygotsky’s social-learning view and warm family-centered education yields a richer, more realistic account of human development.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-013'],
        },
        {
          headingAr: 'مخاطبة الناس على قدر عقولهم كقاعدة تربوية',
          headingEn: 'Developmental Wisdom in Islamic Pedagogy',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تتلاقى فكرة المواءمة والتدرج العمري مع مبدأ تربوي عريق في التراث الإسلامي يقوم على مخاطبة الناس على قدر عقولهم، والتدرج في تعليم الأحكام والمعاني الكبيرة من المحسوس القريب إلى المجرد العميق. فلا يُثقَل الطفل الصغير بمسائل جدلية تفوق استعداده، ولا يُحرم المراهق من الحوار العقلي المقنع بحجة صغر سنه.\n\nوبهذا المعنى تقدم قراءة بياجيه أداة رحيمة للمربين والآباء تحمي الأطفال من المقارنات القاسية وتذكّرهم بأن النمو مسار متزن يحتاج إلى صبر وحضور وبيئة آمنة.',
          bodyEn:
            'Developmental pacing resonates naturally with longstanding Islamic educational wisdom that counsels addressing learners according to their level of comprehension, moving gently from tangible examples to deeper principles. Young children are spared abstractions beyond their readiness, while adolescents receive thoughtful reasoning worthy of their maturing minds.\n\nRead empathetically, Piaget protects children from harsh comparisons and reminds parents and teachers that growth is a patient journey requiring safety and steady presence.',
          relatedArticleIds: ['M01.B02.C02.S01.A05'],
          citationRefIds: ['REF-P-013'],
        },
      ],
    },
  ]),

  'WRK-027': buildChapters('WRK-027', [
    {
      partLabelAr: 'القسم الأول · الإطار الاجتماعي للعلم',
      partLabelEn: 'Part I · Social-Historical Framework',
      chapterNum: 1,
      titleAr: 'فيغوتسكي ودور اللغة والمجتمع في تشكيل الفكر',
      titleEn: 'Vygotsky on Language, Culture & Mind',
      summaryAr: 'ملخص تحليلي أصلي يبيّن كيف رأى فيغوتسكي أن العقل البشري يتشكل في رحم الحوار والبيئة الثقافية والتربية.',
      summaryEn: 'An original analytical summary of how Vygotsky traced higher human thought to dialogue, culture, and guided learning.',
      pages: [
        {
          headingAr: 'الإنسان يتعلم مع غيره قبل أن يستقل بذاته',
          headingEn: 'Social Origins of Higher Mental Functions',
          contentType: 'bibliographic_note',
          bodyAr:
            'في مقابل النماذج التي تعاملت مع العقل وكأنه ينمو داخل جزيرة معزولة، قدّم العالم الروسي ليف فيغوتسكي في أعماله التأسيسية—ومن أشهرها «الفكر واللغة» ومختارات «العقل في المجتمع»—رؤية ثقافية اجتماعية عميقة. وفكرته الجوهرية واضحة وقريبة من واقع الأسر والمدارس: الوظائف العقلية العليا كالانتباه المقصود، والذاكرة المنظمة، والتفكير الأخلاقي، والتخطيط، تظهر أولًا في التفاعل بين الإنسان ومن حوله من والدين ومعلمين وأقران، ثم تنتقل تدريجيًا إلى داخله فتصير قدرة ذاتية مستقلة.\n\nوتعرض هذه الدراسة التحليلية الأصلية أبرز محاور المشروع بأسلوب موسوعة الزاهد دون نسخ نصوص محمية بحقوق النشر.',
          bodyEn:
            'Countering models that treat cognition as growing in isolation, Lev Vygotsky advanced a compelling sociocultural vision across Thought and Language and the Mind in Society collection. His core insight feels immediately true to family and school life: higher mental capacities—deliberate attention, organized memory, moral reasoning, and planning—first appear between people in shared interaction before becoming internalized as independent skills.\n\nThis original analytical summary synthesizes his main themes in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-014'],
        },
        {
          headingAr: 'اللغة أداة للتفكير وتنظيم النفس لا مجرد نقل للأخبار',
          headingEn: 'Language as an Instrument of Thought & Self-Regulation',
          contentType: 'editorial_study',
          bodyAr:
            'من أعظم بصائر فيغوتسكي تتبّعه للتحول الدقيق في وظيفة اللغة عند الطفل: فهي تبدأ لغةً اجتماعية للتواصل وطلب الحاجات من الأبوين، ثم تمر بمرحلة الكلام المسموع موجَّهًا للذات أثناء اللعب أو حل مسألة صعبة، ثم تتحول إلى كلام داخلي صامت ينظّم به الإنسان خطواته ويكبح به اندفاعه ويحاسب به نفسه.\n\nولذلك لا يُنظر إلى ثراء الحوار الأسري بوصفه رفاهية لغوية؛ بل هو البنية التي ينمو فيها التفكير الدقيق، والقدرة على تسمية المشاعر بدل تفريغها بالعنف أو الكتمان.',
          bodyEn:
            'One of Vygotsky’s finest observations traces how speech changes function across childhood. It begins as social language reaching out to caregivers, moves through audible private speech guiding play or difficult tasks, and matures into silent inner speech used to plan, pause, and self-regulate.\n\nRich family conversation is therefore not merely polite refinement; it supplies the very scaffolding through which nuanced thought and healthy emotional naming develop.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-014'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · أبرز المفاهيم التعليمية',
      partLabelEn: 'Part II · Core Pedagogical Concepts',
      chapterNum: 2,
      titleAr: 'منطقة النمو القريب والدعم التدريجي المتزن',
      titleEn: 'Zone of Proximal Development & Scaffolding',
      summaryAr: 'كيف يصبح المربي والمعلم جسرًا ذكيًا يرفع المتعلم من القدرة الحالية إلى الاستقلال الواثق.',
      summaryEn: 'How mentors act as a thoughtful bridge lifting learners from current capability toward confident independence.',
      pages: [
        {
          headingAr: 'الفارق بين ما يستطيعه المتعلم وحده وما ينجزه بمساعدة حكيمة',
          headingEn: 'Independent Performance vs. Guided Potential',
          contentType: 'editorial_study',
          bodyAr:
            'يُعد مفهوم «منطقة النمو القريب» أشهر إسهامات فيغوتسكي العملية في التعليم والتربية. ويقصد بها المسافة الخصبة بين ما يستطيع الإنسان إنجازه وحده الآن، وبين ما يستطيع تحقيقه بتوجيه داعم من شخص أكثر خبرة أو بالتعاون مع زميل متعاون. فالتعليم إن اقتصر على ما يعرفه الطفل بالفعل أصابه بالملل، وإن قفز إلى ما يعجز عنه تمامًا ولو مع المساعدة أورثه الإحباط والانسحاب.\n\nومن هنا يُبنى الدعم التعليمي الحكيم على قاعدة السقالة المؤقتة: يُقدَّم السند الكافي وقت التعلم، ثم يُسحب تدريجيًا كلما اشتد عود المتعلم وزادت ثقته بنفسه حتى يقف مستقلًا.',
          bodyEn:
            'The zone of proximal development stands as Vygotsky’s most influential practical concept. It names the fertile gap between what a learner can accomplish alone today and what they can achieve with thoughtful guidance or collaboration. Work confined to current mastery breeds boredom, while tasks far beyond supported reach breed helplessness.\n\nWise mentoring—often described as scaffolding—offers just enough structure during struggle, then gradually withdraws support as competence and confidence take root.',
          relatedArticleIds: ['M01.B02.C02.S01.A05'],
          citationRefIds: ['REF-P-014'],
        },
        {
          headingAr: 'قيمة اللعب التخيلي والوسائط الثقافية في تهذيب الإرادة',
          headingEn: 'Imaginative Play & Cultural Tools',
          contentType: 'editorial_study',
          bodyAr:
            'لفت فيغوتسكي الأنظار إلى أن اللعب التخيلي ليس تضييعًا للوقت عند الصغار، بل هو من أعمق ميادين التدريب على ضبط النفس؛ لأن الطفل الذي يتقمص دورًا يتعلم طواعيةً الالتزام بقواعد ذلك الدور وتأجيل رغبته اللحظية من أجل نجاح المشهد المشترك.\n\nكما نبّه إلى أثر الوسائط الثقافية—من قصص وأمثال وعادات ورموز وكتب—في نقل حكمة الأجيال، مما يبيّن أن جودة المحيط الثقافي تصوغ ذائقة الإنسان ومعايير تفكيره في سن مبكرة.',
          bodyEn:
            'Vygotsky drew attention to imaginative play as a serious arena for self-control: when a child steps into a pretend role, they voluntarily obey the role’s rules and restrain immediate impulses to sustain the shared story.\n\nHe likewise stressed cultural tools—stories, proverbs, writing, and shared practices—as channels carrying accumulated wisdom across generations, reminding us how profoundly cultural surroundings shape taste and reasoning early on.',
          relatedArticleIds: ['M01.B02.C02.S01.A05'],
          citationRefIds: ['REF-P-014'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والتلاقي التربوي',
      partLabelEn: 'Part III · Critical Appraisal & Dialogue',
      chapterNum: 3,
      titleAr: 'التكامل مع مفهوم الصحبة الصالحة والقدوة الحية',
      titleEn: 'Dialogue with Companionship & Living Exemplars',
      summaryAr: 'كيف تُقارب فكرة التعلّم الاجتماعي عند فيغوتسكي مع التراث الإسلامي دون تجاهل حرية الاختيار الفردي.',
      summaryEn: 'Connecting sociocultural learning with Islamic concepts of companionship and mentorship while preserving individual agency.',
      pages: [
        {
          headingAr: 'التأثر بالبيئة دون إلغاء مسؤولية الإنسان',
          headingEn: 'Cultural Shaping Without Fatalism',
          contentType: 'conceptual_analysis',
          bodyAr:
            'رغم القوة الاستثنائية لرؤية فيغوتسكي في إبراز أثر المجتمع واللغة، يحتاج القارئ المتزن إلى الحذر من طرف مقابل: وهو الاعتقاد بأن الإنسان مجرد نسخة سلبية من ثقافته أو طبقته الاجتماعية لا يملك نقدها أو تجاوزها. فالتأثر بالبيئة حقيقة لا تُنكر، غير أن الإنسان يحمل في داخله استعدادًا فطريًا وعقلًا مميزًا يسمحان له بالارتقاء ومراجعة ما اعتاد عليه قومه.\n\nكما يُنبَّه إلى أن نصوص فيغوتسكي كُتبت في سياق فكري تاريخي مخصوص لم يتضمن البعد الديني أو الروحي، ولذلك نستفيد من أدواته التربوية القيمة دون تبني فلسفته المادية التاريخية.',
          bodyEn:
            'Despite the strength of Vygotsky’s emphasis on language and community, balanced readers guard against the opposite extreme: portraying people as passive replicas of culture unable to critique or transcend their surroundings. Social shaping is real, yet innate moral sense and reflective reason allow individuals to question inherited habits.\n\nHis writings also emerged within a specific historical materialist milieu lacking a spiritual horizon, so we benefit from his educational insights without adopting his underlying philosophical worldview.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-014'],
        },
        {
          headingAr: 'أثر المعلم المربي وحلقات الحوار في بناء الإنسان',
          headingEn: 'Living Mentorship & Shared Learning Circles',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يتناغم منطق فيغوتسكي على نحو لافت مع تقاليد التعليم والتربية في الحضارة الإسلامية التي قدّرت الصحبة الصالحة، والمجالسة المباشرة للعلماء، والتدرج في تعليم الآداب قبل كثرة المعلومات. فالطالب لا يكتسب الفهم والوقار من الصفحات وحدها، بل من حوار دافئ يرى فيه كيف تُطبَّق الحكمة في المواقف الواقعية.\n\nوبهذا المعنى تقدم دراسة فيغوتسكي سندًا علميًا حديثًا لأهمية الأسرة المتماسكة والمدرسة الرحيمة والبيئة الحاضنة التي ترفع الإنسان خطوة بعد خطوة نحو الرشد.',
          bodyEn:
            'Vygotsky’s framework harmonizes strikingly with the Islamic scholarly tradition’s esteem for good companionship, direct mentorship, and steady apprenticeship in character alongside knowledge. Learners absorb wisdom and composure not from isolated pages alone, but from living dialogue showing how principle works under real pressure.\n\nRead in this spirit, his scholarship reinforces the enduring value of supportive families, compassionate schools, and learning communities that lift people steadily toward maturity.',
          relatedArticleIds: ['M01.B02.C02.S01.A05'],
          citationRefIds: ['REF-P-014'],
        },
      ],
    },
  ]),

  'WRK-028': buildChapters('WRK-028', [
    {
      partLabelAr: 'القسم الأول · التوجه الإنساني والعلاقة العلاجية',
      partLabelEn: 'Part I · Humanistic Turn & Therapy',
      chapterNum: 1,
      titleAr: 'كارل روجرز والتحول نحو الإصغاء والاحترام الإنساني',
      titleEn: 'Carl Rogers & the Turn Toward Deep Listening',
      summaryAr: 'ملخص تحليلي أصلي لمضامين «عن صيرورة الإنسان» ودوره في تأسيس العلاقة المساعدة القائمة على الرحمة والصدق.',
      summaryEn: 'An original analytical summary of On Becoming a Person and its focus on empathy, honesty, and respectful support.',
      pages: [
        {
          headingAr: 'بديل إنساني عن البرود الآلي والتسلط التشخيصي',
          headingEn: 'A Humane Alternative to Cold Detachment',
          contentType: 'bibliographic_note',
          bodyAr:
            'صدر كتاب «عن صيرورة الإنسان» لكارل روجرز في مطلع ستينيات القرن العشرين فترك أثرًا واسعًا في الإرشاد النفسي والتربية وإدارة الحوار الإنساني. فقد لاحظ روجرز من خلال سنواته السريرية الطويلة أن كثيرًا من الناس لا يختنقون بسبب نقص المعلومات والنصائح السريعة، بل بسبب غياب مساحة آمنة يُنصت فيها إليهم بصدق دون تسرع في السخرية أو التجريم.\n\nوتعرض هذه الصفحات دراسة موضوعية أصلية بأسلوبنا الخاص لأبرز محاور الكتاب، دون إعادة نشر أي جزء من نصه المحمي.',
          bodyEn:
            'Published in the early 1960s, Carl Rogers’s On Becoming a Person reshaped counseling, education, and interpersonal dialogue. From decades of clinical listening, Rogers observed that people often struggle less from a lack of quick advice than from lacking a safe space where they can speak honestly without being mocked, dismissed, or hastily labeled.\n\nThese pages present an original thematic study of the work’s core ideas in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B02.C01.S01.A05', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-016'],
        },
        {
          headingAr: 'الأركان الثلاثة للعلاقة المعينة على النمو',
          headingEn: 'Three Conditions of a Helping Relationship',
          contentType: 'editorial_study',
          bodyAr:
            'لخّص روجرز شروط البيئة الداعمة للشفاء والتغيير في ثلاث خصال متكاملة. الأولى الصدق والانسجام، أي أن يظهر المرشد أو المربي إنسانًا حقيقيًا متوازنًا لا يختبئ خلف قناع مصطنع أو لهجة استعلاء. والثانية التقدير الإيجابي غير المشروط، أي احترام كرامة الإنسان ذاته والفصل الواضح بين شخصه وبين الخطأ أو الضعف الذي يمر به. والثالثة التفهم التعاطفي الدقيق، أي السعي لفهم عالم الشخص الداخلي كما يختبره هو، لا كما تفترضه توقعاتنا الجاهزة.\n\nوحين تجتمع هذه الشروط الثلاثة يخفّ خوف الإنسان الدفاعي، فيغدو أقدر على رؤية أخطائه بنفسه والانفتاح على التغيير الصادق.',
          bodyEn:
            'Rogers distilled the helping climate into three interlocking qualities. First is genuineness or congruence: the helper shows up as an honest, grounded person rather than hiding behind a stiff professional mask. Second is unconditional positive regard: honoring the person’s basic dignity while separating their worth from a present struggle or mistake. Third is accurate empathy: striving to sense the other person’s inner world as they actually experience it.\n\nWhen these three conditions are present, defensiveness softens and people become far more able to face reality honestly and grow.',
          relatedArticleIds: ['M01.B02.C01.S01.A05', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-016'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · مسار الصيرورة والنضج',
      partLabelEn: 'Part II · The Process of Becoming',
      chapterNum: 2,
      titleAr: 'من إرضاء الأقنعة إلى الصدق مع النفس والخبرة',
      titleEn: 'From Masks to Inner Honesty & Congruence',
      summaryAr: 'تحليل لفكرة الفجوة بين الصورة المثالية المزعومة وبين الواقع الحي للانسان وتبعات ذلك على القلق.',
      summaryEn: 'Examining the painful gap between idealized self-image and lived reality—and how honesty reduces anxiety.',
      pages: [
        {
          headingAr: 'إرهاق التصنّع والفجوة بين الذات الواقعية والمثالية',
          headingEn: 'The Exhaustion of Masks & Self-Discrepancy',
          contentType: 'editorial_study',
          bodyAr:
            'بيّن روجرز أن جزءًا كبيرًا من القلق المزمن والتوتر الاجتماعي ينشأ حين يتسع الخندق بين ما يعيشه الإنسان حقًا في داخله وبين القناع الذي يشعر أنه مضطر لارتدائه لينال قبول أسرته أو محيطه. وكلما اشتد الخوف من الرفض، زاد إنكار المشاعر الحقيقية وتعاظم الشعور بالاغتراب عن النفس.\n\nوفي المقابل، فإن الشخص الذي يخطو نحو النضج يقلّل اعتماده على إرضاء الجميع، ويتعلم قراءة مشاعره وأخطائه بهدوء دون تهويل ولا مكابرة، ويتقبّل أن النمو مسيرة مستمرة لا محطة مثالية جامدة.',
          bodyEn:
            'Rogers argued that substantial chronic anxiety arises when a wide gap opens between what a person actually feels inside and the rigid mask they think they must wear to earn approval. As fear of rejection intensifies, real feelings are pushed underground and inner alienation grows.\n\nBy contrast, maturing individuals depend less on constant applause. They learn to notice both strengths and faults calmly—neither catastrophizing nor denying—recognizing personal growth as an ongoing journey rather than a frozen perfection.',
          relatedArticleIds: ['M01.B02.C01.S01.A05'],
          citationRefIds: ['REF-P-016'],
        },
        {
          headingAr: 'الإصغاء الفعّال وأثره في الأسرة والتربية والتعليم',
          headingEn: 'Active Listening in Family & Education',
          contentType: 'editorial_study',
          bodyAr:
            'تجاوز أثر أفكار روجرز غرف الإرشاد ليغيّر فهم الحوار التربوي والأسري؛ فالإنسان يتعلم بعمق حين يشعر بأن صوته مسموع وأن خطأه لا يُستثمر لإهانته. وهذا الأسلوب لا يعني الفوضى أو غياب الحدود، بل يتيح توصيل الحدود والقيم بلهجة هادئة يقبلها القلب بدل أن يثور عليها عنادًا.\n\nفعندما يستمع الأب أو المعلم أولًا ليفهم ألم الشاب أو مخاوفه، تتحول النصيحة اللاحقة من خطاب بارد فوقي إلى سند حي يُنصت له بجدية.',
          bodyEn:
            'Rogers’s influence reached well beyond clinical rooms into family communication and teaching. People learn more deeply when they feel heard rather than humiliated for making mistakes. Respectful listening does not abolish clear boundaries; rather, it allows guidance to reach the heart calmly instead of provoking stubborn resistance.\n\nWhen a parent or teacher listens first to understand fear or hurt, later counsel lands as trustworthy support rather than a cold lecture from above.',
          relatedArticleIds: ['M01.B02.C01.S01.A05'],
          citationRefIds: ['REF-P-016'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الميزان النقدي والأخلاقي',
      partLabelEn: 'Part III · Critical & Ethical Balance',
      chapterNum: 3,
      titleAr: 'التمييز بين الرحمة بالشخص وإقرار الخطأ الأخلاقي',
      titleEn: 'Compassion for the Person vs. Moral Truth',
      summaryAr: 'ضبط مهم في قراءة روجرز: كيف نحتفظ بدفئه ورحمته دون الوقوع في النسبية القيمية المطلقة.',
      summaryEn: 'Retaining Rogers’s humane warmth without drifting into absolute moral relativism.',
      pages: [
        {
          headingAr: 'حدود النزعة الفردية المطلقة في مرجعية القيم',
          headingEn: 'Limits of Purely Individual Value Authority',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يميل الإطار الفلسفي لروجرز إلى جعل الخبرة الذاتية للفرد هي المعيار الأعلى للصواب والخطأ، وهو اتجاه يحمل مخاطرة واضحة حين تنفصل النفس عن الهداية الموضوعية والمسؤولية الجماعية. فالمشاعر الذاتية قد تكون صادقة في كونها مؤلمة، لكنها ليست معصومة من الهوى أو التحيز أو خداع الذات.\n\nولهذا توازن موسوعة الزاهد بين احترام صوت الإنسان ومشاعره من جهة، وبين وجود مرجعية أخلاقية وشرعية ثابتة تحمي الإنسان نفسه من أن ينخدع برغباته العابرة.',
          bodyEn:
            'Rogers’s philosophical backdrop tends to treat private individual feeling as the ultimate arbiter of right and wrong—a stance carrying clear risks when detached from objective moral guidance and communal responsibility. Feelings deserve sincere respect as real inner experiences, yet they are not immune to bias, wishful thinking, or self-deception.\n\nZahed therefore pairs empathetic listening with enduring ethical standards that protect the person even from passing impulses.',
          relatedArticleIds: ['M01.B02.C01.S01.A05', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-016'],
        },
        {
          headingAr: 'رحمة الحوار مع ثبات الحق في المنظور الإسلامي',
          headingEn: 'Merciful Dialogue & Principled Truth',
          contentType: 'conceptual_analysis',
          bodyAr:
            'في الهدي النبوي والتراث التربوي الإسلامي فصل بديع سبق الإرشاد الحديث في روحه: كراهية الذنب والظلم لا تستلزم إهانة كرامة الإنسان ولا تيئيسه من رحمة الله والعودة إلى الصواب. فاللين في الخطاب، وحسن الاستماع إلى المهموم، وعدم فضح العيوب، كلها قيم أصيلة تعين الناس على الصدق والتوبة.\n\nوعليه فإن الاستفادة من أسلوب روجرز في الإصغاء والتعاطف لا تتعارض مع الثبات على القيم، بل تجعل البيان الأخلاقي أرحم وأصدق وأكثر قدرة على شفاء القلوب.',
          bodyEn:
            'Islamic ethical teaching draws a luminous distinction akin in spirit to the best of humane counseling: opposing wrongdoing never requires degrading a person’s dignity or driving them to despair of mercy and renewal. Gentleness of speech, attentive listening to the distressed, and shielding others’ dignity are rooted moral virtues.\n\nPracticing deep empathy does not soften moral truth; it makes principled guidance humbler, warmer, and far more healing.',
          relatedArticleIds: ['M01.B02.C01.S01.A05'],
          citationRefIds: ['REF-P-016'],
        },
      ],
    },
  ]),

  'WRK-029': buildChapters('WRK-029', [
    {
      partLabelAr: 'القسم الأول · نظرية الدافعية الإنسانية',
      partLabelEn: 'Part I · Human Motivation',
      chapterNum: 1,
      titleAr: 'ماسلو وقراءة الدوافع البشرية من الحاجة إلى المعنى',
      titleEn: 'Maslow on Needs, Growth & Meaning',
      summaryAr: 'دراسة تحليلية أصلية لكتاب «الدافعية والشخصية» وكيف أعاد توجيه البحث نحو الصحة النفسية لا المرض وحده.',
      summaryEn: 'An original analytical study of Motivation and Personality and its shift toward studying psychological health alongside illness.',
      pages: [
        {
          headingAr: 'من دراسة الاضطراب فقط إلى دراسة الإنسان السوي والمرتقي',
          headingEn: 'From Studying Pathology Alone to Studying Health',
          contentType: 'bibliographic_note',
          bodyAr:
            'نشر أبراهام ماسلو كتاب «الدافعية والشخصية» في منتصف القرن العشرين داعيًا إلى توسيع أفق علم النفس؛ إذ رأى أن التركيز شبه الحصري على الأمراض النفسية والنماذج الحيوانية المبسطة يعطينا صورة مشوهة وناقصة عن طبيعة الإنسان. وتكمن أهمية مشروعه في طرح سؤال إيجابي جاد: ما الذي يدفع البشر إلى الكرامة والإبداع والرحمة والإنجاز حين تُلبّى احتياجاتهم الأساسية؟\n\nتقدم هذه الصفحات قراءة موضوعية أصلية لمحاور الكتاب بأسلوبنا الخاص دون نسخ أي نص محمي بحقوق النشر.',
          bodyEn:
            'In the mid-twentieth century, Abraham Maslow’s Motivation and Personality urged psychology to widen its lens. Focusing almost exclusively on mental illness and simplified animal experiments, he argued, produced a skewed picture of humanity. He posed a constructive counterpart question: what motivates people toward dignity, creativity, compassion, and growth when basic needs are met?\n\nThese pages offer an original thematic study of the book’s core concepts in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B02.C01.S01.A03', 'M01.B02.C02.S01.A04', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-015'],
        },
        {
          headingAr: 'تدرّج الحاجات الإنسانية: الأصل والمرونة الشائعة خطؤها',
          headingEn: 'The Hierarchy of Needs & Its Real Flexibility',
          contentType: 'editorial_study',
          bodyAr:
            'اشتهر ماسلو بتنظيم الحاجات البشرية في طبقات مترابطة تشمل: الحاجات الفسيولوجية الأساسية لحفظ البقاء، ثم الحاجة إلى الأمان والاستقرار والحماية، ثم الانتماء والمحبة داخل الأسرة والمجتمع، ثم تقدير الذات والكفاءة والاحترام، ثم السعي إلى تحقيق الذات واستثمار الطاقات النافعة.\n\nغير أن من الدقة العلمية تصحيح صورة شائعة في الرسومات الدعائية؛ فلم يرَ ماسلو هذه الحاجات كسلّم جامد لا يبدأ فيه الإنسان بمستوى قبل أن يشبع ما تحته بنسبة كاملة، بل أوضح أن البشر يسعون في العادة إلى عدة حاجات معًا بنسب متفاوتة، وأن السياقات الثقافية والأخلاقية قد تجعل الإنسان يقدم معنى ساميًا أو تضحية نبيلة على راحته المادية.',
          bodyEn:
            'Maslow is widely known for arranging human needs in interlocking layers: physiological survival needs, safety and stability, belonging and love, esteem and competence, and self-actualization—the striving to realize constructive potential.\n\nAccuracy requires correcting a rigid textbook myth: Maslow did not view this progression as an airtight ladder requiring total fulfillment of one tier before the next awakens. In lived reality people pursue multiple needs simultaneously, and moral conviction can move individuals to sacrifice comfort for a higher duty.',
          relatedArticleIds: ['M01.B02.C01.S01.A03', 'M01.B02.C02.S01.A04'],
          citationRefIds: ['REF-P-015'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الحاجات والمعنى',
      partLabelEn: 'Part II · Needs, Deficiency & Growth',
      chapterNum: 2,
      titleAr: 'الفرق بين دوافع النقص ودوافع النمو والعطاء',
      titleEn: 'Deficiency Motives vs. Growth Motives',
      summaryAr: 'نظرة عميقة على الفرق بين لهفة الحرمان المزعج وبين سكينة النضج والإسهام في خير الآخرين.',
      summaryEn: 'Contrasting anxious striving driven by scarcity with calm maturity oriented toward contribution.',
      pages: [
        {
          headingAr: 'الحاجات الأساسية كوقاية نفسية واجتماعية',
          headingEn: 'Basic Needs as Psychological & Social Protection',
          contentType: 'editorial_study',
          bodyAr:
            'يلفت الكتاب النظر إلى أن الفقر المدقع أو الخوف المزمن أو الحرمان العاطفي الشديد لا تُرهق الجسد وحده، بل تستنزف انتباه الإنسان وتُضيّق أفقه وتضعف قدرته على التخطيط الهادئ. لذلك فإن توفير الأمان الأسري والسكينة المادية الكريمة والعدالة الاجتماعية ليس ترفًا ثانويًا، بل هو بيئة واقعية تُعين على الاستقامة والنضج.\n\nوكلما أُشبعت حاجات الأمان والانتماء باعتدال، تحررت طاقة الإنسان من هاجس النجاة القلِق إلى رحابة البناء والتعلم والمبادرة.',
          bodyEn:
            'The book emphasizes that severe deprivation, chronic fear, and emotional neglect drain far more than bodily energy; they consume attention, narrow perspective, and hamper calm planning. Basic safety, dignified provision, and fair community support therefore serve as practical foundations for steady maturity.\n\nAs core needs for safety and belonging are reasonably met, human energy shifts from anxious survival toward learning, building, and generosity.',
          relatedArticleIds: ['M01.B02.C01.S01.A03', 'M01.B02.C02.S01.A04'],
          citationRefIds: ['REF-P-015'],
        },
        {
          headingAr: 'خصائص الشخصية الناضجة والارتقاء من الذات إلى الرسالة',
          headingEn: 'Maturity & Moving Beyond the Self',
          contentType: 'editorial_study',
          bodyAr:
            'في تحليله للأشخاص الذين وصفهم بأنهم أكثر نضجًا وتوازنًا، أشار ماسلو إلى صفات بارزة: قبول الواقع دون أوهام ولا قسوة، والقدرة على العمق في العلاقات القليلة الصادقة، والاستقلال الهادئ عن ضغط التقليد الأعمى، والتمتع بروح التواضع والاستغراب الجميل أمام الحياة، والشعور بمسؤولية إنسانية تتجاوز المصالح الضيقة.\n\nومن الإنصاف العلمي التذكير بأن ماسلو نفسه في أواخر حياته أدرك أن قمة النضج ليست مجرد تضخيم الذات، بل تجاوز الذات نحو قيم كالحق والعدل والرحمة وخدمة الناس.',
          bodyEn:
            'Describing mature, flourishing individuals, Maslow noted recurring traits: realistic perception free of denial or cruelty, capacity for deep sincere relationships, calm independence from blind conformity, humility, and genuine concern for human welfare.\n\nFair scholarship also recalls that in his later writings Maslow recognized the summit of growth is not mere self-expression, but self-transcendence toward truth, justice, mercy, and service.',
          relatedArticleIds: ['M01.B02.C01.S01.A03', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-015'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة النقدية والمقارنة',
      partLabelEn: 'Part III · Critical Appraisal',
      chapterNum: 3,
      titleAr: 'مراجعة ماسلو علميًا وفي ضوء الأولويات الشرعية',
      titleEn: 'Scientific Limits & Islamic Priorities',
      summaryAr: 'تمييز دقيق بين واقعية رعاية الحاجات الأساسية وبين محدودية عينات الدراسة وخطر الفردانية المفرطة.',
      summaryEn: 'Balancing the realism of caring for basic needs with sampling limits and the risks of excessive individualism.',
      pages: [
        {
          headingAr: 'الملاحظات المنهجية حول تعميم الهرم وعينة الدراسة',
          headingEn: 'Methodological Critiques of Sampling & Universality',
          contentType: 'conceptual_analysis',
          bodyAr:
            'أشارت المراجعات الأكاديمية اللاحقة إلى ضعفين رئيسيين في منهج ماسلو: الأول أنه اعتمد في وصف الشخصيات الناضجة على اختيار ذاتي لعدد محدود من النماذج التاريخية والمعاصرة دون معايير قياس محايدة مستقلة. والثاني أن أبحاث الثقافات المقارنة أظهرت اختلاف ترتيب الأولويات بين المجتمعات الفردية والمجتمعات الأسرية المترابطة، حيث قد يتقدم الانتماء وحفظ الكرامة العائلية على كثير من المطالب الشخصية.\n\nولهذا تُستخدم خريطة ماسلو بوصفها نموذجًا إرشاديًا مرنًا يفتح الذهن لتعدد الدوافع، لا قانونًا كليًا صارمًا لا يتخلف.',
          bodyEn:
            'Later scholars noted two main methodological limits: Maslow selected his admired exemplars largely by personal judgment rather than independent standardized measures, and cross-cultural studies reveal that priorities vary across communities—especially where family belonging and shared honor outweigh individual autonomy.\n\nHis framework is thus best used as a flexible heuristic illustrating diverse human motives rather than a rigid universal law.',
          relatedArticleIds: ['M01.B02.C01.S01.A03', 'M01.B05.C01.S01.A08'],
          citationRefIds: ['REF-P-015'],
        },
        {
          headingAr: 'تقاطع رعاية الحاجات مع مقاصد الشريعة وسمو الغاية',
          headingEn: 'Resonance with Maqasid & Higher Purpose',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تلتقي واقعية ماسلو في تقدير الحاجات الأساسية مع نظرة الشريعة الحكيمة التي قرّرت حفظ الدين والنفس والعقل والنسل والمال، وأمرت بإطعام الجائع وتأمين الخائف وإعالة الأسرة قبل مطالبة الضعفاء بأداء ما يفوق وسعهم. لكن الإسلام يتجاوز مفهوم «تحقيق الذات» الفردي ليضع الإنسان في علاقة عبودية راقية ومعنى رسالي يستمر حتى في أوقات البلاء.\n\nولهذا قد تجد إنسانًا يعيش ظروفًا مادية ضيقة ومع ذلك يتمتع بطمأنينة عميقة وكرامة سامية، لأن روحه متصلة بمعنى أكبر من حدود الماديات.',
          bodyEn:
            'Maslow’s realism about foundational needs echoes the Islamic framework of protecting faith, life, intellect, family, and livelihood—caring for hunger and fear rather than expecting flourishing out of ruin. Yet Islam moves beyond individual self-fulfillment toward higher purpose, service, and enduring meaning that sustains dignity even under hardship.\n\nThat explains why a person facing modest material means can still carry profound serenity and moral stature when anchored in a purpose larger than the ego.',
          relatedArticleIds: ['M01.B02.C01.S01.A03', 'M01.B02.C02.S01.A04'],
          citationRefIds: ['REF-P-015'],
        },
      ],
    },
  ]),

  'WRK-030': buildChapters('WRK-030', [
    {
      partLabelAr: 'القسم الأول · الثورة المعرفية في العلاج',
      partLabelEn: 'Part I · Cognitive Revolution in Therapy',
      chapterNum: 1,
      titleAr: 'آرون بيك وإعادة قراءة صلة الأفكار بالانفعال والسلوك',
      titleEn: 'Aaron Beck on Thought, Emotion & Behavior',
      summaryAr: 'دراسة موضوعية أصلية لكتاب «العلاج المعرفي والاضطرابات الانفعالية» وأثره العميق في فهم الحزن والقلق.',
      summaryEn: 'An original thematic study of Cognitive Therapy and the Emotional Disorders and its lasting impact on mood and anxiety care.',
      pages: [
        {
          headingAr: 'كيف وُلد النموذج المعرفي من الملاحظة السريرية الصادقة',
          headingEn: 'How Clinical Observation Gave Birth to the Cognitive Model',
          contentType: 'bibliographic_note',
          bodyAr:
            'أحدث الطبيب النفسي آرون بيك في كتابه «العلاج المعرفي والاضطرابات الانفعالية» تحولًا جوهريًا في فهم القلق والاكتئاب. فبعد أن تدرّب على النماذج التحليلية التقليدية، لاحظ عند استماعه الدقيق لمرضاه أن كثيرًا من المعاناة الشديدة يصاحبها تيار سريع من الأفكار التلقائية القاسية التي يمررها الشخص على نفسه دون فحص: كالاستنتاج بأنه فاشل تمامًا، أو أن مستقبله مسدود لا مخرج منه، أو أن العالم يعاديه.\n\nوتعرض هذه الدراسة الأصلية محاور الكتاب وأفكاره بأسلوبنا الخاص دون نسخ أي نص محمي، وتضعه في موضعه العلمي الصحيح داخل الموسوعة.',
          bodyEn:
            'Psychiatrist Aaron Beck’s Cognitive Therapy and the Emotional Disorders transformed modern understanding of depression and anxiety. Trained originally in classical psychoanalysis, Beck noticed while listening closely to patients that severe distress was reliably accompanied by rapid streams of automatic negative thoughts passing unexamined—sweeping conclusions of personal worthlessness, hopeless futures, or relentless threat.\n\nThis original study synthesizes the book’s key contributions in our own words without reproducing protected passages.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-003'],
        },
        {
          headingAr: 'المعنى المضاف للحدث: لماذا تختلف استجابة الناس؟',
          headingEn: 'Appraisal & Meaning: Why Reactions Differ',
          contentType: 'editorial_study',
          bodyAr:
            'تقوم القاعدة المحورية عند بيك على حقيقة يومية مألوفة: ما يثير الحزن أو الخوف أو الغضب ليس الحدث وحده دائمًا، بل التفسير الذي يمنحه العقل لذلك الحدث في ضوء معتقداته الراسخة. فقد يتلقى موظفان الملاحظة النقدية نفسها، فيراها أحدهما فرصة للتجويد ويحافظ على هدوئه، ويراها الآخر برهانًا قاطعًا على هلاكه المهني فينهار قلقًا.\n\nويحرص النموذج المعرفي الواعي على التنبيه إلى أن المشاعر الصعبة حقيقية ومؤلمة ولا يُستهان بها، غير أن الأفكار المصاحبة لها كثيرًا ما تحمل مبالغات غير منصفة يمكن رصدها ومناقشتها بالأدلة الواقعية.',
          bodyEn:
            'Beck’s central premise captures an everyday truth: distress is shaped not solely by an event itself, but by the meaning a mind assigns to it through deeper beliefs. Two colleagues may hear the same critique; one treats it as practical feedback and stays steady, while the other interprets it as proof of total ruin and spirals into panic.\n\nThoughtful cognitive work never belittles painful emotion as imaginary; rather, it distinguishes real suffering from unexamined exaggerations that can be weighed calmly against evidence.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-003'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الأدوات والمفاهيم الأساسية',
      partLabelEn: 'Part II · Core Concepts & Tools',
      chapterNum: 2,
      titleAr: 'التشوهات الإدراكية والثالوث المعرفي وتعديل المعتقدات',
      titleEn: 'Cognitive Distortions, the Triad & Reality Testing',
      summaryAr: 'بيان واضح لأبرز أنماط التفكير المبالغ فيه وكيفية فحصها برفق وموضوعية لا بسذاجة التفاؤل السطحي.',
      summaryEn: 'A clear look at common thinking traps and how to examine them fairly rather than forcing naive optimism.',
      pages: [
        {
          headingAr: 'رصد أخطاء التفكير المتكررة في لحظات الضيق',
          headingEn: 'Spotting Common Thinking Traps Under Distress',
          contentType: 'editorial_study',
          bodyAr:
            'فصّل بيك وتلامذته قائمة معروفة من التحيزات الفكرية التي تتسلل إلى الذهن أثناء الحزن أو الخوف: التفكير بالكل أو لا شيء، حيث يرى الإنسان نفسه إما كاملًا أو فاشلًا؛ والتعميم المفرط، كتحويل خطأ واحد إلى قانون أبدي؛ والترشيح الذهني الذي يتجاهل عشر إيجابيات ليحدّق في سلبية واحدة؛ والتهويل الذي يضخّم أسوأ احتمال ممكن؛ وقراءة الغيب أو نوايا الناس بلا دليل كافٍ.\n\nومعرفة هذه الأنماط لا تعني لوم المصاب على مرضه، بل تمنحه لغة لطيفة تساعده على التمهّل والتساؤل: هل أستنتج هذا من وقائع ثابتة أم من أثر الخوف والإنهاك؟',
          bodyEn:
            'Beck and his colleagues cataloged familiar thinking biases that creep in under sadness or threat: all-or-nothing judgment, overgeneralization from a single setback, selective filtering that overlooks ten steadying facts to fixate on one flaw, catastrophizing worst-case outcomes, and mind-reading others’ motives without proof.\n\nNaming these patterns is never meant to blame a struggling person; it supplies gentle language to pause and ask whether a conclusion rests on evidence or on exhaustion and fear.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-003'],
        },
        {
          headingAr: 'التعاون التجريبي وإعادة البناء الواقعي المتزن',
          headingEn: 'Collaborative Empiricism & Balanced Reframing',
          contentType: 'editorial_study',
          bodyAr:
            'في الاكتئاب، رصد بيك ما سُمّي بالثالوث المعرفي: نظرة قاتمة إلى النفس، وتفسير مظلم للواقع الراهن، وتوقع يائس للمستقبل. ولذلك لا يقوم العلاج المعرفي على ترديد شعارات متفائلة فارغة أو إنكار المشكلات الحقيقية، بل على ما سماه بيك التعاون التجريبي: شراكة محترمة بين المعالج والمستفيد تفحص الأفكار القاسية كفرضيات قابلة للتحقق، وتجمع الأدلة المؤيدة والمعارضة، ثم تصوغ نظرة أكثر إنصافًا وتوازنًا، وتدعمها بتجارب سلوكية متدرجة تعيد الثقة والأمل.\n\nوقد أثبت هذا النهج فعالية عالية موثقة في دراسات محكّمة متعددة لعلاج الاكتئاب واضطرابات القلق والوسواس.',
          bodyEn:
            'In depression, Beck identified a pervasive negative triad encompassing dark views of the self, the current world, and the future. Cognitive therapy therefore avoids hollow cheerleading or denying real loss. Instead, it relies on collaborative empiricism: therapist and client work as partners treating harsh thoughts as testable hypotheses, weighing evidence calmly, arriving at fairer interpretations, and practicing gradual behavioral steps that rebuild agency.\n\nDecades of peer-reviewed clinical trials affirm its strong effectiveness across depression, anxiety, and related conditions.',
          relatedArticleIds: ['M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-003'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · القراءة التكاملية مع الرؤية الإسلامية',
      partLabelEn: 'Part III · Integration & Boundaries',
      chapterNum: 3,
      titleAr: 'فحص الخواطر بين العلاج المعرفي والأدب الإسلامي',
      titleEn: 'Examining Thoughts Across Traditions',
      summaryAr: 'كيف نُفيد من دقة أدوات بيك دون إهمال العوامل الجسدية والاجتماعية والروحية للمعاناة.',
      summaryEn: 'Drawing on Beck’s practical tools while honoring biological, social, and spiritual dimensions of suffering.',
      pages: [
        {
          headingAr: 'حدود النموذج المعرفي وضرورة الرعاية الشاملة',
          headingEn: 'Limits of Thinking-Only Accounts',
          contentType: 'conceptual_analysis',
          bodyAr:
            'مع القوة الكبيرة للعلاج المعرفي، ينبغي التنبه إلى أنه ليس تفسيرًا وحيدًا لكل ألم نفسي؛ فهناك حالات يدخل فيها الاستعداد الوراثي والاختلال الحيوي العصبي، وحالات أخرى يكون مصدر ألمها ظلمًا واقعًا، أو فقدًا فادحًا، أو فقرًا وخذلانًا اجتماعيًا حقيقيًا لا يعالجه تعديل الفكرة وحده.\n\nولهذا تؤكد الممارسة المهنية الرشيدة على تكامل التقييم الطبي المتخصص، والدعم الأسري والمجتمعي، والمقاربة المعرفية والسلوكية، ومراعاة الإيمان والقيم لدى المستفيد.',
          bodyEn:
            'Despite its remarkable strength, cognitive therapy does not explain every form of suffering on its own. Some conditions involve biological vulnerability requiring medical assessment, while other wounds stem from real injustice, bereavement, or social hardship that cannot be solved simply by adjusting thoughts.\n\nResponsible care therefore combines medical evaluation where needed, tangible social support, structured therapeutic skills, and respect for a person’s faith and values.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-003'],
        },
        {
          headingAr: 'الإنصاف مع النفس وحسن الظن ومقاومة اليأس',
          headingEn: 'Fairness, Sound Hope & Avoiding Despair',
          contentType: 'conceptual_analysis',
          bodyAr:
            'يجد القارئ المسلم صلة قريبة ومطَمْئِنة بين فحص التشوهات الفكرية وبين أخلاقيات التثبت والإنصاف والرجاء في الإسلام. فالنهي عن سوء الظن بلا بينة، والتنبيه إلى خطورة القنوط واليأس من رحمة الله، والأمر بتفريج الكرب والتدرج في الصبر، كلها تصنع أرضية إيمانية راقية تتعاون بانسجام مع مهارات التفكير الواقعي.\n\nوالفرق الدقيق أن العلاج المعرفي يقدّم أداة مهارية عملية لتفكيك المبالغة الذهنية، بينما يمنح الإيمان معنًى عميقًا للألم، وأملًا ممتدًا يتجاوز ضيق اللحظة الراهنة.',
          bodyEn:
            'Muslim readers often recognize a reassuring kinship between checking cognitive distortions and Islamic ethics of verification, fairness, and hope. Rejecting unfounded suspicion, guarding against despair of divine mercy, and cultivating steady patience supply a rich inner soil that harmonizes naturally with realistic reframing.\n\nCognitive tools offer practical skill for untangling harsh mental exaggerations, while faith anchors suffering within a larger horizon of mercy and enduring meaning.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-003'],
        },
      ],
    },
  ]),

  'WRK-031': buildChapters('WRK-031', [
    {
      partLabelAr: 'القسم الأول · التعلم الاجتماعي المعرفي',
      partLabelEn: 'Part I · Social Cognitive Foundations',
      chapterNum: 1,
      titleAr: 'باندورا وتجاوز الثنائية الجامدة بين الداخل والخارج',
      titleEn: 'Bandura Beyond Simple Inner–Outer Binaries',
      summaryAr: 'ملخص تحليلي أصلي لكتاب «الأسس الاجتماعية للفكر والفعل» وشرح نموذج التفاعل المتبادل بين الفرد والبيئة والسلوك.',
      summaryEn: 'An original summary of Social Foundations of Thought and Action and its model of reciprocal interaction.',
      pages: [
        {
          headingAr: 'كيف يتعلم الإنسان بالملاحظة والقدوة قبل التجربة المكلفة',
          headingEn: 'Learning by Observation & Living Models',
          contentType: 'bibliographic_note',
          bodyAr:
            'أرسى ألبرت باندورا في كتابه الموسوعي «الأسس الاجتماعية للفكر والفعل» نموذجًا ناضجًا تجاوز به النظريات السلوكية الضيقة التي حصرت التعلم في الثواب والعقاب المباشر. فالإنسان كما يوضّح باندورا كائن عاقل يختصر كثيرًا من التجارب الخطرة عبر مراقبة نماذج الآخرين: فيتعلم آداب الحوار، وإدارة الغضب، ومهارات العمل، وحتى بعض المخاوف، بمشاهدة سلوك الأسرة والأصدقاء والمحتوى الإعلامي وما يترتب عليه من عواقب.\n\nتقدم هذه الدراسة الأصلية أهم مبادئ الكتاب بأسلوبنا الخاص دون نسخ أي جزء من نصه المحمي.',
          bodyEn:
            'In Social Foundations of Thought and Action, Albert Bandura moved beyond narrow behavioral models limiting learning to direct reward and punishment. Human beings, he demonstrated, avoid costly trial-and-error by observing others: absorbing manners, anger management, craft skills, and even certain fears by watching family, peers, and media models and noting their consequences.\n\nThis original study synthesizes the book’s main principles in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B02.C01.S01.A04', 'M01.B02.C02.S01.A05', 'M02.B01.C01.S01.A05'],
          citationRefIds: ['REF-P-017'],
        },
        {
          headingAr: 'الحتمية المتبادلة: الإنسان يؤثر في بيئته ويتأثر بها',
          headingEn: 'Reciprocal Determinism: Shaping & Being Shaped',
          contentType: 'editorial_study',
          bodyAr:
            'قدّم باندورا تصورًا ثلاثيًا ديناميكيًا لتفسير الفعل البشري، يجمع بين ثلاثة عوامل يؤثر كل واحد منها في الآخرين: العوامل الشخصية الداخلية مثل المعتقدات والانفعالات والقيم، والسلوك الفعلي الذي يصدر عن الإنسان، والبيئة الاجتماعية والمادية التي يعيش فيها.\n\nوتبرز أهمية هذا النموذج في أنه يحررنا من تفسيرين غير متوازنين: لا القول بأن الإنسان صنيعة مطلقة لبيئته بلا إرادة، ولا الزعم بأن الإرادة وحدها تكفي في تجاهل تام لقوة الصحبة والبيئة والظروف المحيطة.',
          bodyEn:
            'Bandura framed human conduct through a dynamic triad of mutually influencing factors: personal variables (beliefs, emotions, values), actual behavior, and the surrounding social and physical environment.\n\nThis perspective frees us from two lopsided extremes: neither reducing a person to a helpless product of environment, nor pretending sheer willpower operates without help from supportive surroundings and companionship.',
          relatedArticleIds: ['M01.B02.C01.S01.A04', 'M02.B01.C01.S01.A05'],
          citationRefIds: ['REF-P-017'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الفاعلية والتنظيم الذاتي',
      partLabelEn: 'Part II · Self-Efficacy & Self-Regulation',
      chapterNum: 2,
      titleAr: 'الكفاءة الذاتية والضبط الذاتي ومصادر الثقة المتزنة',
      titleEn: 'Self-Efficacy, Agency & Balanced Confidence',
      summaryAr: 'كيف يبني الإنسان اعتقادًا واقعيًا بقدرته على إنجاز المهمة، وما الفرق بين ذلك وبين الغرور.',
      summaryEn: 'How people build realistic confidence in handling specific challenges—and how that differs from arrogance.',
      pages: [
        {
          headingAr: 'أربعة مصادر عملية لبناء الثقة بقدرتنا على الفعل',
          headingEn: 'Four Practical Sources of Self-Efficacy',
          contentType: 'editorial_study',
          bodyAr:
            'يُعد مفهوم الكفاءة الذاتية—أي اعتقاد الإنسان الواقعي بقدرته على تنظيم وتنفيذ الخطوات اللازمة لمواجهة موقف محدد—من أكثر مفاهيم علم النفس الحديث نفعًا وتطبيقًا. ويحدد باندورا أربعة مصادر تبنيه وترعاه: أولها وأقواها تجارب الإنجاز المتدرج التي يذوق فيها المرء ثمرة نجاح واقعي صغير بعد صغير. وثانيها رؤية قدوات قريبة من حاله استطاعت التغلب على الصعوبة نفسها.\n\nوثالثها التشجيع الهادئ الصادق الذي يربط الثقة بالجهد لا بالمدح الأجوف. ورابعها حسن قراءة الإشارات الجسدية والانفعالية، فلا يُفسَّر خفقان القلب الطبيعي قبل التحدي على أنه دليل عجز مطلق، بل استعداد طبيعي للبذل.',
          bodyEn:
            'Self-efficacy—a person’s realistic belief in their ability to organize and carry out the steps needed for a specific task—stands among modern psychology’s most practical constructs. Bandura names four sources that build it: first and strongest, mastery experiences earned through manageable successes; second, seeing relatable peers overcome similar hurdles.\n\nThird is honest, specific encouragement tied to effort rather than empty flattery; fourth is calm interpretation of bodily arousal, reading natural pre-task nervousness as readiness rather than inevitable failure.',
          relatedArticleIds: ['M01.B02.C01.S01.A04', 'M01.B02.C02.S01.A05'],
          citationRefIds: ['REF-P-017'],
        },
        {
          headingAr: 'خطوات التعلم بالملاحظة وتنظيم السلوك الأخلاقي',
          headingEn: 'Observational Learning & Moral Self-Regulation',
          contentType: 'editorial_study',
          bodyAr:
            'لخّص باندورا التعلم بالملاحظة في أربع عمليات متسلسلة: الانتباه إلى النموذج، ثم الاحتفاظ بصورة السلوك في الذاكرة، ثم القدرة على استدعائه وتنفيذه عمليًا، ثم وجود الدافع الحقيقي لتطبيقه. وهكذا يفسّر لماذا لا تكفي الوصايا النظرية وحدها إذا كان الأب أو المعلم يفعل نقيض ما يقول؛ لأن السلوك المشاهَد يترك أثرًا أعمق من الشعار المسموع.\n\nكما أشار بوضوح إلى ظاهرة خطيرة سمّاها الانفصال الأخلاقي، حيث يرتكب الإنسان أو الجماعة الظلم بعد تسويغه بشعارات براقة أو إلقاء اللوم على الضحية أو تخفيف مسؤولية الفرد داخل المجموعة.',
          bodyEn:
            'Bandura broke observational learning into four linked steps: paying attention to a model, retaining the pattern in memory, having the capacity to reproduce it, and feeling motivated to enact it. This clarifies why verbal sermons fall flat when role models contradict their own words.\n\nHe also diagnosed moral disengagement—the unsettling process by which individuals or groups excuse cruelty through euphemisms, shifting blame onto victims, or diffusing personal accountability inside a crowd.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M02.B01.C01.S01.A05'],
          citationRefIds: ['REF-P-017'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الحوار القيمي والتربوي',
      partLabelEn: 'Part III · Values & Educational Dialogue',
      chapterNum: 3,
      titleAr: 'القدوة الحسنة والفاعلية المتوكّلة لا الغرور',
      titleEn: 'Living Exemplars & Humble Agency',
      summaryAr: 'قراءة متزنة تربط بين نظرية باندورا في القدوة والأثر البيئي وبين فقه التربية والمجاهدة الإسلامية.',
      summaryEn: 'Linking Bandura’s insights on modeling and environment with Islamic ethics of exemplars and humble effort.',
      pages: [
        {
          headingAr: 'أهمية القدوة الصالحة والإعلام المسؤول',
          headingEn: 'Role Models & Responsible Media Environments',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تؤكد نتائج باندورا قيمة مبدأ تربوي عميق في الثقافة الإسلامية: تأثير القدوة الصادقة، وحسن اختيار الصحبة، وصيانة البيئة التي يتغذى منها الأطفال والشباب بصريًا وسلوكيًا. فقد يُنفق الأهل ساعات طويلة في النصح المباشر، لكن ما تراه العين باستمرار في البيت أو الشاشة يبني الخريطة الأعمق لما يبدو مألوفًا ومقبولًا.\n\nوتفتح هذه الرؤية بابًا بنّاءً لإصلاح المحيط بدل الاكتفاء بلوم الأفراد عند التقصير.',
          bodyEn:
            'Bandura’s findings underscore a timeless Islamic educational truth: the decisive force of sincere exemplars, sound companionship, and wholesome environments for children and youth. Families may spend hours lecturing, yet what young eyes witness repeatedly at home and on screens quietly defines what feels normal and admirable.\n\nThis invites constructive repair of shared environments rather than merely blaming individuals after harm occurs.',
          relatedArticleIds: ['M01.B02.C02.S01.A05', 'M02.B01.C01.S01.A05'],
          citationRefIds: ['REF-P-017'],
        },
        {
          headingAr: 'بين الكفاءة الذاتية والاعتماد المتوازن على الله',
          headingEn: 'Balancing Self-Efficacy with Humble Reliance',
          contentType: 'conceptual_analysis',
          bodyAr:
            'حين تُقرأ الكفاءة الذاتية في الإطار الإسلامي، تنضبط على ميزان جميل يجمع بين بذل الأسباب والافتقار إلى توفيق الله. فلا تتحول الثقة بالقدرة إلى عُجب وغرور واستغناء عن العون الإلهي أو مساعدة الناس، ولا يتحول التواضع إلى تواكل وعجز عن المبادرة.\n\nفالمؤمن الواعي يعمل بجد وتخطيط متدرج كما لو أن الأمر يتطلب أفضل ما عنده، ويعلّق قلبه بتوفيق الله وطلب السداد في كل خطوة.',
          bodyEn:
            'Within an Islamic ethical horizon, realistic self-efficacy rests cleanly between two pitfalls. It never hardens into boastful self-sufficiency, nor does humility decay into passive helplessness.\n\nMature agency pairs careful preparation and steady incremental effort with sincere reliance on God—working diligently with the means at hand while keeping the heart grounded in gratitude and humility.',
          relatedArticleIds: ['M01.B02.C01.S01.A04'],
          citationRefIds: ['REF-P-017'],
        },
      ],
    },
  ]),

  'WRK-032': buildChapters('WRK-032', [
    {
      partLabelAr: 'القسم الأول · جذور نظرية التعلق',
      partLabelEn: 'Part I · Roots of Attachment Theory',
      chapterNum: 1,
      titleAr: 'جون بولبي واكتشاف الحاجة الفطرية إلى الأمان العاطفي',
      titleEn: 'John Bowlby & the Innate Need for Emotional Security',
      summaryAr: 'دراسة موضوعية أصلية لثلاثية «التعلق والفقد» وما كشفته عن أثر الرعاية الدافئة في سنوات العمر الأولى.',
      summaryEn: 'An original analytical summary of Attachment and Loss and what it revealed about warm, reliable early care.',
      pages: [
        {
          headingAr: 'الحنان ليس ترفًا ثانويًا بل حاجة نمائية أصيلة',
          headingEn: 'Safety & Affection as Core Developmental Needs',
          contentType: 'bibliographic_note',
          bodyAr:
            'قدّم الطبيب النفسي البريطاني جون بولبي في ثلاثيته الكلاسيكية «التعلق والفقد» تحولًا علميًا وإنسانيًا عميقًا. ففي زمن كانت فيه بعض النصائح الطبية السائدة تخشى من «إفساد» الرضيع بالاحتضان أو الحضور السريع عند البكاء، أوضحت ملاحظات بولبي وأبحاثه الميدانية أن بحث الطفل عن قرب راعيه الدافئ ليست عادة مدلّلة، بل حاجة فطرية أساسية تمنحه الشعور بالأمان والقدرة على استكشاف العالم.\n\nتقدم هذه الصفحات قراءة تحليلية أصلية بأسلوبنا الخاص لمحاور الثلاثية دون نسخ أي نص محمي.',
          bodyEn:
            'British psychiatrist John Bowlby transformed developmental science and humane childcare through his classic trilogy Attachment and Loss. During an era when certain medical manuals warned against “spoiling” infants by holding or soothing them promptly, Bowlby showed that seeking a warm, reliable caregiver is not indulgence—it is a foundational biological and emotional need enabling safe exploration of the world.\n\nThese pages present an original thematic summary of the trilogy’s core insights in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B01.C01.S01.A06', 'M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-E-001'],
        },
        {
          headingAr: 'القاعدة الآمنة والنماذج الداخلية للعلاقات والثقة',
          headingEn: 'The Secure Base & Internal Working Models',
          contentType: 'editorial_study',
          bodyAr:
            'استخدم بولبي صورة بديعة لشرح صحة التعلق، هي القاعدة الآمنة: فالطفل يحتاج إلى حضن مستقر وموثوق يعود إليه حين يخاف أو يتعب، حتى يطمئن قلبه فينطلق من جديد للاستكشاف والتعلم. ومن خلال استجابة المربي المتكررة—بين حضور رحيم، أو قسوة، أو تقلب مربك—يكوّن الطفل ما سمّاه بولبي نماذج العمل الداخلية: تصورات عميقة مبكرة تجيب عن سؤالين صامتين: هل أستحق المحبة والرعاية؟ وهل الناس جديرون بالثقة حين أحتاجهم؟\n\nومع تقدم العمر قد تستمر هذه النماذج في التأثير على علاقات الراشدين وصداقاتهم وزواجهم، لكنها ليست قدرًا حتميًا مغلقًا لا يمكن إصلاحه.',
          bodyEn:
            'Bowlby illustrated healthy bonding with the image of a secure base: a child needs a trustworthy refuge to return to when frightened or tired so that curiosity and confidence can flourish outward. Through repeated caregiver responses—steady warmth, harsh rejection, or confusing inconsistency—children gradually form internal working models answering two quiet questions: am I worthy of care, and can others be relied upon when I need help?\n\nThese early templates often echo into adult friendships and marriage, yet they remain open to healing and revision.',
          relatedArticleIds: ['M01.B01.C01.S01.A06', 'M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-E-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · الانفصال والفقد والأسى',
      partLabelEn: 'Part II · Separation, Loss & Grief',
      chapterNum: 2,
      titleAr: 'فهم القلق من الفقد ومسار الحزن الطبيعي',
      titleEn: 'Understanding Separation Distress & Natural Grief',
      summaryAr: 'نظرة وافية على أثر الانقطاع الطويل وفقد الأحبة وكيف يفرّق العلم بين الحزن الصحي والانكسار المزمن.',
      summaryEn: 'A careful look at prolonged separation and bereavement, distinguishing natural sorrow from enduring despair.',
      pages: [
        {
          headingAr: 'استجابة الطفل للانفصال وأهمية الطمأنة المستمرة',
          headingEn: 'Childhood Separation & Reassurance',
          contentType: 'editorial_study',
          bodyAr:
            'خصّص بولبي جزأين كاملين من مشروعه لدراسة الانفصال والفقدان، راصدًا ألم الطفل حين يُفصل فجأة عن أمه أو راعيه الأساسي في المستشفيات أو دور الرعاية الباردة. وقد أسهمت هذه الملاحظات في تغيير سياسات المستشفيات حول العالم لتسمح للوالدين بمرافقة أطفالهم أثناء العلاج بدل تركهم في عزلة خائفة.\n\nكما وضّح كيف يمكن أن يظهر أثر التوتر العلائقي في صور متباينة: إما قلق مفرط من الهجر وتشبّث مؤلم، أو تبلّد ظاهري وانسحاب يحاول به الإنسان حماية نفسه من تكرار الخيبة.',
          bodyEn:
            'Two full volumes of Bowlby’s trilogy examine separation and loss, documenting the acute distress young children feel when abruptly cut off from primary caregivers in hospitals or impersonal institutions. His evidence helped transform pediatric policies worldwide, welcoming parents to stay beside ill children.\n\nHe also showed how insecure bonds can take contrasting forms: heightened anxiety over abandonment and clinging fear, or protective emotional withdrawal meant to guard against repeated disappointment.',
          relatedArticleIds: ['M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-E-001'],
        },
        {
          headingAr: 'الحزن ليس ضعفًا، والتعافي يحتاج وقتًا ومواساة صادقة',
          headingEn: 'Grief Is Not Weakness & Healing Needs Care',
          contentType: 'editorial_study',
          bodyAr:
            'في دراسة الحداد والفقد لدى الراشدين، بيّن بولبي أن الحزن الصادق ليس علامة ضعف أو عجز، بل ثمن طبيعي لمحبة عميقة. ورصد أن المتألم يمر بموجات متداخلة من الصدمة والبحث والشوق والحزن العميق قبل أن يتعلّم تدريجيًا إعادة ترتيب حياته مع بقاء ذكرى من فقد في قلبه.\n\nوتذكّرنا هذه الرؤية بأهمية الصبر على المحزونين وعدم مطالبتهم بالتجاوز السريع المفتعل؛ بل إشعارهم بأنهم محاطون برعاية حقيقية وأمان يعينهم على استعادة التوازن.',
          bodyEn:
            'In analyzing adult bereavement, Bowlby emphasized that genuine grief is not weakness or defect, but the natural cost of deep love. Mourning moves in overlapping waves of numbness, yearning, sorrow, and eventual reorganization as a person learns to carry memory forward into a reshaped life.\n\nThis perspective counsels patience toward the bereaved—never demanding brisk, forced closure, and instead offering steady presence and reliable care.',
          relatedArticleIds: ['M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-E-001'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · الحذر العلمي والرحمة الأسرية',
      partLabelEn: 'Part III · Balance & Family Mercy',
      chapterNum: 3,
      titleAr: 'التعلق بين الوقاية من الحتمية القاسية ومبادئ الرحمة الإسلامية',
      titleEn: 'Avoiding Determinism & Honoring Mercy',
      summaryAr: 'التنبيه إلى أن جروح البدايات قابلة للتعافي، وأن الرؤية الإسلامية تقدّم أعلى معاني المودة والرحمة والسكينة.',
      summaryEn: 'Affirming that early wounds can heal and highlighting the deep kinship with Islamic ethics of mercy and family calm.',
      pages: [
        {
          headingAr: 'جروح الطفولة مؤثرة لكنها ليست حكمًا أبديًا',
          headingEn: 'Early Wounds Matter Without Sealing Destiny',
          contentType: 'conceptual_analysis',
          bodyAr:
            'عند عرض نظرية التعلق أمام الأسر والمربين، تلتزم الموسوعة بحذر علمي وأخلاقي مهم: ألا تتحول النظرية إلى سوط يجلد به الآباء أنفسهم على كل خطأ عابر، وألا تُصوَّر بوصفها حكمًا قدريًا ييأس بسببه من نشأ في بيئة مضطربة. فقد أثبتت الأبحاث المعاصرة قدرة الإنسان العالية على بناء «أمان مكتسب» في الكبر عبر علاقات ناضجة صادقة، وعمل علاجي راشد، وبيئة مجتمعية حاضنة.\n\nفالبدايات الصعبة تشرح جزءًا من حساسية القلب، لكنها لا تغلق أبواب الشفاء والنمو.',
          bodyEn:
            'In presenting attachment theory to families, Zahed maintains an essential ethical guardrail: it must neither whip parents with guilt over ordinary imperfections nor lock those raised in hardship inside fatalism. Modern research confirms the reality of “earned security”—healing attachment injuries later in life through trustworthy relationships, reflective growth, and supportive care.\n\nPainful beginnings help explain tender sensitivities without shutting the door on renewal.',
          relatedArticleIds: ['M01.B01.C01.S01.A06', 'M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-E-001'],
        },
        {
          headingAr: 'المودة والرحمة وبكاء الفراق الرحيم في الهدي النبوي',
          headingEn: 'Affection, Mercy & Gentle Grief in Islam',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تجد نظرية بولبي في الرعاية الدافئة صدى مشرقًا في الهدي النبوي الذي احتفى بتقبيل الصغار وملاعبتهم وحملهم، واستنكر القسوة وجفاف القلب مع الأبناء، وشرّع الأسرة سكنًا للمودة والرحمة، كما أباح دموع الحزن الرحيم عند فقد الأحبة دون إساءة ظن بالله أو جزع مدمّر.\n\nوعندما يلتقي الأمان الأسري الدافئ بالصلة الإيمانية الثابتة برب رحيم لا يغيب، يظفر الإنسان بأعمق قاعدة أمان تعرفها النفس البشرية.',
          bodyEn:
            'Bowlby’s call for warm, dependable care finds radiant harmony in Prophetic practice: cherishing children with affection, rejecting emotional harshness, grounding family life in calm compassion, and permitting natural tears of grief at parting while keeping the heart anchored in trust.\n\nWhen dependable human warmth meets living confidence in a merciful God who never abandons His servant, the soul gains the deepest secure base imaginable.',
          relatedArticleIds: ['M01.B02.C01.S01.A02'],
          citationRefIds: ['REF-E-001'],
        },
      ],
    },
  ]),

  'WRK-033': buildChapters('WRK-033', [
    {
      partLabelAr: 'القسم الأول · مشروع التأصيل العلاجي المعاصر',
      partLabelEn: 'Part I · Contemporary Clinical Integration',
      chapterNum: 1,
      titleAr: 'التعريف بنموذج العلاج النفسي التكاملي الإسلامي التقليدي',
      titleEn: 'Introducing Traditional Islamically Integrated Psychotherapy',
      summaryAr: 'دراسة موضوعية أصلية للكتاب المحرَّر الذي جمع باحثين وأطباء معاصرين لصياغة إطار علاجي أصيل ومحكّم.',
      summaryEn: 'An original analytical study of the edited volume bridging classical Islamic anthropology with modern clinical ethics.',
      pages: [
        {
          headingAr: 'دوافع ظهور هذا المشروع الأكاديمي الجماعي',
          headingEn: 'Why This Collaborative Academic Volume Emerged',
          contentType: 'bibliographic_note',
          bodyAr:
            'يمثّل هذا الكتاب المحرَّر من مجموعة من الباحثين والأطباء النفسيين—منهم هومان كيشافارزي وفهد خان وبلال علي ورانيا عواد—إحدى أبرز المحاولات الأكاديمية المعاصرة لبناء جسر منهجي منضبط بين مفاهيم دراسة النفس في التراث الإسلامي وبين أصول الممارسة السريرية الحديثة. وقد نشأ من شعور عملي حقيقي بأن كثيرًا من المستفيدين المسلمين يحتاجون إلى رعاية نفسية لا تتجاهل معتقداتهم وقيمهم الأخلاقية، وفي الوقت ذاته لا تستبدل الخبرة الطبية المحترفة بوعظ عام غير مختص.\n\nوتقدم هذه الدراسة الموضوعية الأصلية محاور الكتاب بأسلوبنا الخاص دون نسخ أي نص محمي بحقوق النشر.',
          bodyEn:
            'Edited by scholar-clinicians Hooman Keshavarzi, Fahad Khan, Bilal Ali, and Rania Awaad, this volume represents a leading peer-reviewed effort to build a disciplined bridge between classical Islamic views of the human being and modern clinical care. It grew from a real practical need: many Muslim clients seek professional mental healthcare that respects their faith and moral framework without replacing clinical competence with vague preaching.\n\nThis original study synthesizes the book’s themes in our own words without reproducing protected text.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-008'],
        },
        {
          headingAr: 'بنية الإنسان المتكاملة: الروح والعقل والنفس والقلب والإحساس',
          headingEn: 'A Whole-Person Architecture of the Human Self',
          contentType: 'editorial_study',
          bodyAr:
            'يستمد هذا الإطار بنيته من فهم تراثي شمولي يرى الإنسان مركبًا من أبعاد مترابطة تؤثر في بعضها البعض: العقل في تفكيره وحكمه، والنفس في رغباتها وعاداتها وانفعالاتها، والروح في حاجتها إلى المعنى والصلة بالله، والقلب بوصفه مركز الوعي والبصيرة والنية، إلى جانب الجسد والإحساس والسلوك الظاهر.\n\nويُتيح هذا التعدد للممارس المتخصص ألا يعالج الاضطراب من زاوية واحدة ضيقة، بل يقدّر أين تقع بؤرة الألم: هل هي في فكرة قاسية تحتاج إلى فحص، أم عادة سلوكية منهكة، أم جرح وجداني، أم أزمة معنى وفتور روحي، أم خلل جسدي يحتاج إلى فحص طبي؟',
          bodyEn:
            'The framework draws upon a holistic classical view portraying human life as an interplay of distinct yet connected faculties: intellect in judgment, the self in drives and habits, spirit in longing for meaning and transcendence, the heart as the center of intention and inner awareness, alongside body, sensation, and outward behavior.\n\nThis layered map helps clinicians avoid one-dimensional treatment—asking calmly whether pain centers in distorted thinking, exhausting habits, emotional injury, crisis of meaning, or bodily illness needing medical care.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-008'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثاني · المنهج العلاجي وأدواره',
      partLabelEn: 'Part II · Therapeutic Process & Safeguards',
      chapterNum: 2,
      titleAr: 'التشخيص المتكامل ودور المعالج وآداب الممارسة',
      titleEn: 'Holistic Assessment, Clinician Ethics & Practice',
      summaryAr: 'نظرة على كيفية الجمع بين المهارة الإكلينيكية والأمانة الأخلاقية والرجوع إلى المختصين عند الحاجة.',
      summaryEn: 'Exploring how clinical skill, ethical integrity, and interdisciplinary referral work together.',
      pages: [
        {
          headingAr: 'التكامل مع التخصصات الأخرى وعدم خلط الصلاحيات',
          headingEn: 'Clear Roles & Respecting Specialized Boundaries',
          contentType: 'editorial_study',
          bodyAr:
            'من أبرز محاسن هذا العمل حرصه على ضبط الحدود المهنية والأخلاقية: فالمعالج النفسي ليس مفتيًا يصدر أحكام الحلال والحرام، كما أن الداعية أو المفتي ليس طبيبًا يشخص الاكتئاب الشديد أو يوقف الأدوية أو يدير حالات الذهان والخطر على الحياة. وبدل التنافس أو التخوين المتبادل، يقترح الكتاب تعاونًا محترمًا يدرك فيه كل طرف حدود علمه ومتى يحيل الحالة إلى المختص المناسب.\n\nكما يتطلب هذا النهج التزام السرية المهنية، والصدق في التوثيق، واستخدام الأدوات العلمية المعتمدة عند تقييم المخاطر والحاجات العلاجية.',
          bodyEn:
            'A notable strength of this volume is its careful respect for professional boundaries: a therapist is not a jurist issuing legal rulings, and a religious guide is not a physician diagnosing severe depression, adjusting medication, or managing acute crisis. Rather than rivalry or distrust, the model fosters humble collaboration and timely referral.\n\nIt likewise honors confidentiality, informed consent, honest assessment, and validated clinical safeguards.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-008'],
        },
        {
          headingAr: 'أدوات عملية تجمع التزكية بالمهارة النفسية الرصينة',
          headingEn: 'Bridging Moral Cultivation & Clinical Skills',
          contentType: 'editorial_study',
          bodyAr:
            'يعرض الكتاب تطبيقات عملية لدمج معاني الصدق والمحاسبة المتزنة والصبر والرضا والتوكل مع أساليب سريرية مدروسة، مثل تنظيم السلوك، وفحص الخواطر المبالغ فيها، وإدارة الانفعالات، والعمل الأسري. لكنه يشدّد على أن الممارسة الروحية لا تُفرض قسرًا على مستفيد غير مستعد لها، بل تُطرح برفق واحترام لدرجة استعداده وتصوره.\n\nوبهذا يصبح الدين داخل الجلسة مصدر أمان ورحمة ومساندة، لا أداة تأنيب تضاعف الشعور بالذنب لدى المرهقين نفسيًا.',
          bodyEn:
            'Chapters illustrate practical ways of integrating moral concepts—balanced self-reflection, patience, gratitude, and trust—alongside proven behavioral, cognitive, emotional, and family-based interventions. Crucially, spiritual tools are never forced onto an unwilling client; they are offered gently in accordance with readiness and context.\n\nFaith thus enters care as a source of steadying mercy and support rather than a whip increasing guilt in exhausted people.',
          relatedArticleIds: ['M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-008'],
        },
      ],
    },
    {
      partLabelAr: 'القسم الثالث · التصنيف المنهجي داخل الموسوعة',
      partLabelEn: 'Part III · Epistemic Placement in Zahed',
      chapterNum: 3,
      titleAr: 'الترحيب بالاجتهاد الأكاديمي مع بقائه مفتوحًا للمراجعة',
      titleEn: 'Honoring Scholarship While Keeping It Open to Review',
      summaryAr: 'لماذا تضعه موسوعة الزاهد في طبقة الاجتهاد العلمي المعاصر، لا بوصفه نصًا معصومًا أو بديلًا عن البحث المستمر.',
      summaryEn: 'Why Zahed places this work in contemporary peer-reviewed scholarship rather than treating it as unchallengeable dogma.',
      pages: [
        {
          headingAr: 'قوة الريادة وتحدي الإثبات السريري طويل المدى',
          headingEn: 'Pioneering Value & the Need for Ongoing Trials',
          contentType: 'conceptual_analysis',
          bodyAr:
            'على الرغم من جودة البناء الفكري للكتاب، يظل هذا المجال حديث النشأة نسبيًا، ولا يزال بحاجة إلى المزيد من التجارب السريرية العشوائية والمقارنات المستقلة عبر ثقافات ولغات إسلامية متعددة لإثبات فعالية كل مكون منه بدقة علمية صارمة.\n\nوالاعتراف بهذه الحقيقة لا يقلل من قيمة الكتاب، بل يحميه من الحماس العاطفي المفرط ويجعله نموذجًا علميًا جادًا قابلًا للتطوير والاختبار والتنقيح.',
          bodyEn:
            'As impressive as its conceptual foundation is, Islamically integrated psychotherapy remains a relatively young clinical field that needs larger, independent, cross-cultural trials to test each component rigorously.\n\nAcknowledging that frontier strengthens rather than diminishes the project, shielding it from premature hype and keeping it open to honest refinement.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-008'],
        },
        {
          headingAr: 'رسالة الموسوعة في التعامل مع المدارس التكاملية الحديثة',
          headingEn: 'Zahed’s Principle for Modern Integrative Models',
          contentType: 'conceptual_analysis',
          bodyAr:
            'تفرح موسوعة الزاهد بكل جهد علمي صادق يربط تراث الأمة بعلوم العصر في أدب وأمانة، لكنها تفرّق بوضوح بين ثوابت الوحي، واجتهادات الأئمة المتقدمين، والنماذج الأكاديمية المعاصرة. ولذلك تحتفي بهذا المرجع بوصفه مصدرًا علميًا نافعًا ومُلهِمًا للحوار المهني، مع دعوة القراء والمختصين إلى قراءته بعقل ناقد متفتح يخدم الإنسان ويرعى كرامته.',
          bodyEn:
            'Zahed welcomes sincere scholarly efforts bridging Islamic heritage with contemporary science, while maintaining clear epistemic tiers separating revelation, classical scholarship, and modern integrative models. This work is therefore honored as a vital contemporary reference inviting constructive, rigorous dialogue centered on human dignity and sound care.',
          relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
          citationRefIds: ['REF-P-008'],
        },
      ],
    },
  ]),
};
