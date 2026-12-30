import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B05 Self & Responsibility (3 articles: A01, A08, A10)
 * Full encyclopedic depth targeting flexible tiers directly on first write.
 */

const PHASE40_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ج من المرحلة الأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع ربط مباشر للمراجع داخل المتن وتكييف البنية مع طبيعة الموضوع.';
const NOTE_EN =
  'Re-authored in Phase 40 Batch 2C (v40.0.0) under the flexible encyclopedic quality standard established in v39.0.0, with topic-adapted structure and direct in-text citation binding.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 40 quality verification; human Sharia, psychological, and linguistic specialist reviews have not started yet.';
const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V40_M03_B05: Record<string, FullArticleContent> = {
  'M03.B05.C01.S01.A01': {
    articleId: 'M03.B05.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'المدخل التأسيسي لكتاب الذات وبنائها؛ يفصل بين تقدير الذات الصحي والكبر والتقليل المذل من النفس.',
      importanceEn: 'Opening entry of the Book of Selfhood, distinguishing healthy self-worth from arrogance and self-erasure.',
      scopeAr: 'تعريف تقدير الذات، نظرية مقياس العلاقات، التعاطف مع الذات، الكرامة الإنسانية والتواضع في الإسلام، والمخاطر الاجتماعية للمقارنة.',
      scopeEn: 'Self-esteem definition, sociometer theory, self-compassion, Islamic dignity paired with humility, and comparison pitfalls.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي أساسي لكتاب بناء الذات والهوية والمسؤولية.',
      sizeRationaleEn: 'Major foundation entry anchoring self-worth, identity, and responsibility.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'تقدير الذات الصحي: كرامة ثابتة بعيدًا عن الكبر واحتقار النفس',
        headingEn: 'Healthy Self-Esteem: Grounded Dignity Between Pride and Shame',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر فهم تقدير الذات في كثير من الخطابات الشعبية حين يُختصر في تضخيم الصورة الذاتية وترديد شعارات الإعجاب المفرط بالنفس؛ وكأن الصحة النفسية تعني أن يظن الإنسان نفسه أفضل من غيره أو فوق النقد والمحاسبة. والحقيقة العلمية والأخلاقية أكثر اتزانًا بكثير: فتقدير الذات الصحي هو اعتراف هادئ وعادل بقيمتك الإنسانية بوصفك كائنًا كريمًا مسؤولًا، مع وعي صريح بحدودك ومواطن ضعفك وقدرتك على التعلم. إنه الوسط الرفيع بين طرفين مؤذيين: طرف الكبر والنرجسية الهشة التي تحتاج دائمًا إلى التصفيق وإذلال الآخرين لتشعر بقوتها؛ وطرف الدونية الساحقة التي تجعل الفرد يعتذر عن وجوده ويسكت عن حقوقه المشروعة ويقبل الإهانة بدعوى التواضع.\n\nكما يفرّق هذا المدخل بين «تقدير الذات المشروط» الذي يصعد ويهبط بعنف تبعًا لمؤشرات النجاح والمديح والشكل والمال، وبين «الكرامة الذاتية الثابتة» التي تظل مصونة حتى في لحظات التعثر والمرض وفقدان المنصب. فالشخص ذو التقدير المتزن يهنأ بنجاحه دون بطر، ويستقبل النقد العادل دون انهيار، ويعامل الآخرين بالمثل دون حاجة إلى منافسة مدمّرة.',
        bodyEn:
          'Popular advice frequently distorts self-esteem into inflated self-praise and slogans insisting one is flawless or above criticism. Rigorous psychology and ethics paint a far steadier picture: healthy self-esteem is a calm, truthful recognition of intrinsic human dignity paired with honest awareness of limits, mistakes, and room to grow. It occupies the balanced middle between two damaging poles: fragile arrogance needing constant applause or others’ humiliation to feel tall, and crushing inferiority leading a person to apologize for existing, surrender fair rights, and mistake humiliation for humility.\n\nEqually essential is separating contingent self-worth—which spikes and crashes with applause, looks, grades, or income—from grounded dignity that remains intact through illness, setback, or lost status. Someone holding steady worth enjoys achievement without boasting, welcomes fair feedback without crumbling, and treats peers warmly without envious rivalry.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychological_science',
        headingAr: 'فرضية مقياس العلاقات والتعاطف الصحي مع الذات والكفاءة',
        headingEn: 'Sociometer Theory, Self-Compassion, and Self-Efficacy',
        epistemicTag: 'P',
        bodyAr:
          'قدّم مارك ليري وزملاؤه فرضية مقياس العلاقات الاجتماعية، موضحين أن تقدير الذات يعمل في أحد مستوياته كجهاز استشعار حساس يلتقط إشارات القبول والرفض داخل المحيط الإنساني. وهذا يفسر لماذا ينهار تقدير الذات سريعًا عند التعرّض للتنمر أو الإهمال أو النقد القاسي المتكرر، ولماذا لا تنجح الشعارات الإيجابية الفارغة في ترميم جرح علائقي حقيقي. وفي مواجهة هشاشة التقييم الخارجي الدائم، أبرزت كريستين نيف قيمة «التعاطف الصحي مع الذات» بوصفه بديلًا أمتن وأكثر صدقًا: أن يتعامل الإنسان مع خطئه باللطف والإنصاف، ويعترف بكون التعثر جزءًا إنسانيًا مشتركًا، ويلاحظ ألمه دون تهويل ولا قمع.\n\nويكمل هذا المسار مفهوم «الكفاءة الذاتية» عند ألبرت باندورا؛ إذ لا يتعافى تقدير الذات بالحديث النظري وحده، بل بالخبرات الفعلية الصغيرة التي يلمس فيها الفرد أنه قادر على الوفاء بالتزام، أو إتقان مهارة، أو تجاوز تحدٍ متدرج. فحين تتضافر علاقات عادلة تحترم الكرامة، ومعاملة ذاتية رحيمة غير مسرفة، وإنجازات واقعية يومية، يتحقق توازن نفسي أصيل.',
        bodyEn:
          'Mark Leary and colleagues’ sociometer hypothesis proposes that self-esteem functions partly as an interpersonal monitor registering cues of belonging, acceptance, and exclusion. That explains why chronic bullying, ridicule, or emotional neglect erodes self-worth so sharply—and why hollow mirror affirmations rarely repair relational wounds. Addressing the fragility of constant self-rating, Kristin Neff introduced self-compassion as a sturdier alternative: meeting personal failure with fair kindness, remembering imperfection is shared across humanity, and noticing pain without exaggeration or numbness.\n\nAlbert Bandura’s research on self-efficacy completes the equation: grounded confidence rarely grows from talk alone, but from lived experiences proving one can keep small promises, build real skill, and meet manageable challenges. When fair relationships, honest self-kindness, and realistic action align, enduring worth takes root.',
        citationIds: ['REF-P-077', 'REF-P-069', 'REF-P-087'],
      },
      {
        key: 'islamic_grounding',
        headingAr: 'التكريم الإلهي والتواضع الصادق: لا ذلّ للنفس ولا كبر',
        headingEn: 'God-Given Dignity and True Humility in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يؤسس القرآن الكريم قاعدة كرامة إنسانية راسخة بقوله تعالى ولقد كرمنا بني آدم، مانحًا الإنسان قيمة فطرية لا تنتزعها الفقرية ولا الفشل الدراسي ولا رأي متعصب. وفي الوقت نفسه يربي الإسلام النفس على التواضع الذي يعرّفه الحديث النبوي برفض الكبر — أي رفض بطر الحق وغمط الناس — مع الحفاظ على عزة النفس وصيانتها عن الإذلال؛ فقد نهى النبي في الحديث الصحيح عن أن يُذِلَّ المؤمن نفسه أو يضعها في مواضع المهانة. وبذلك يتبين خطأ الخلط الشائع بين «كسر الكبر» وبين «تحطيم كرامة الإنسان»؛ فالتواضع الحقيقي قوة أخلاقية رصينة يملكها من يعرف قيمته أمام الله فلا يطغى على أحد ولا يسمح لأحد بسحق آدميته. وقد أوضح ابن حزم في الأخلاق والسير خطورة التفاخر الفارغ كما أوضح ضرر اليأس والمهانة على العقل والمروءة.',
        bodyEn:
          'Quranic teaching anchors human worth beyond wealth, grades, or social rank by declaring that God has honored the children of Adam—a baseline dignity no setback or prejudiced opinion can cancel. Simultaneously, authentic Prophetic ethics rejects arrogance—defining it cleanly as dismissing truth and looking down on people—while equally forbidding self-humiliation. True humility is never self-contempt; it is moral steadiness held by someone who knows their value before God, refusing both to dominate others and to let anyone crush their humanity. In classical reflection, Ibn Hazm likewise warned against both empty boasting and corrosive self-debasement.',
        citationIds: ['REF-Q-001', 'REF-S-002', 'REF-T-004'],
      },
      {
        key: 'practice',
        headingAr: 'بناء تقدير ذات متماسك في الأسرة والحياة اليومية',
        headingEn: 'Cultivating Steady Self-Worth in Family and Daily Life',
        epistemicTag: 'I',
        bodyAr:
          'في التعامل مع النفس، افصل دائمًا بين السلوك والهوية: قل «قصّرت في هذا الواجب وسأصلحه»، لا «أنا إنسان بلا قيمة». ومارس الوفاء بوعود يومية صغيرة لنفسك تعزز ثقتك الداخلية بصدق، كالنوم المنظم أو إنجاز مهمة واحدة أساسية أو الحفاظ على حدّ صحي ضد الاستغلال. وفي تربية الأبناء، امدح الجهد والصدق واللطف أكثر من مدح الذكاء العام أو المظهر، ووجّه التصحيح نحو الفعل دون سخرية أو مقارنة بالأقران. وحين يصبح احتقار الذات مزمنًا أو يترافق مع اكتئاب أو قلق اجتماعي حاد، فالرعاية النفسية المختصة خطوة كريمة لحفظ العافية.',
        bodyEn:
          'In everyday self-talk, always separate action from identity: say "I fell short on this task and can adjust," never "I am worthless." Build authentic trust in yourself by keeping small realistic commitments—steady sleep, finishing one meaningful step, or upholding a fair boundary. In parenting, praise effort, honesty, and kindness more than raw talent or appearance, correcting actions firmly without mockery or sibling comparison. Whenever harsh self-contempt becomes chronic or links with depression or severe social anxiety, licensed clinical care honors dignity and safety.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار التواضع الديني يعني تقبل الإهانة وإقناع النفس بأنها لا تستحق الاحترام.',
      'الظن بأن تضخيم المدح غير الواقعي للأطفال يبني لديهم ثقة صحية ومستقرة.',
      'الخلط بين الثقة الهادئة بالنفس وبين النرجسية التي تعجز عن الاعتراف بالخطأ.',
    ],
    misconceptionsEn: [
      'Confusing religious humility with accepting humiliation or claiming zero personal worth.',
      'Assuming exaggerated empty praise gives children durable, healthy confidence.',
      'Mistaking quiet self-respect for narcissism unable to admit error.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد تقدير الذات أنانية؟',
        a: 'لا؛ فالأنانية تعظيم الذات على حساب حقوق الآخرين، أما التقدير الصحي فيحفظ كرامتك لكي تقدر على العطاء والعدل دون احتقار ولا طغيان.',
      },
      {
        q: 'لماذا ينخفض تقدير الذات رغم كثرة الإنجازات الخارجية؟',
        a: 'لأن الإنجاز الخارجي لا يشفي قسوة المعيار الداخلي أو الخوف من الرفض أو غياب الانتماء الصادق، مما يتطلب معالجة المصدر القيمي والعلائقي.',
      },
    ],
    faqsEn: [
      {
        q: 'Is healthy self-esteem the same as selfishness?',
        a: 'No. Selfishness elevates oneself at others’ expense; healthy self-worth guards dignity so a person can serve and stay fair without burnout or arrogance.',
      },
      {
        q: 'Why can self-esteem stay fragile despite impressive achievements?',
        a: 'External milestones cannot heal harsh internal standards, fear of rejection, or missing honest belonging; lasting steadiness rests deeper than applause.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-069', 'REF-P-077', 'REF-P-087', 'REF-Q-001', 'REF-S-002', 'REF-T-004'],
  },

  'M03.B05.C01.S01.A08': {
    articleId: 'M03.B05.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يربط مفهوم الهوية بمسار بنائها العملي عبر الاستكشاف المتزن والالتزام الواعي.',
      importanceEn: 'Turns identity theory into the active developmental process of exploration and commitment.',
      scopeAr: 'الاستكشاف مقابل الانغلاق أو التشتت، دور الأسرة والصحبة، بناء القيم العملية عبر الزمن، ومقاومة الاستهلاك الرقمي.',
      scopeEn: 'Healthy exploration vs. premature closure or drift, supportive context, enacting values over time, and resisting curated media pressure.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي تطبيقي يكمل مدخل الهوية الشخصية في الكتاب الأول.',
      sizeRationaleEn: 'Focused applied subtopic advancing personal identity into active lifelong formation.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الهوية تُبنى بالممارسة والالتزام لا بالتقليد الأعمى ولا بالعشوائية',
        headingEn: 'Identity Is Crafted Through Practice and Commitment, Not Blind Copying',
        epistemicTag: 'I',
        bodyAr:
          'لا يهبط وعي الإنسان بذاته جاهزًا من السماء في عيد ميلاد محدد، ولا يُشترى بالانضمام السريع إلى صيحة رقمية أو جماعة مغلقة تفرض على الفرد نسخة جاهزة من التفكير واللباس والأحلام. بل «بناء الهوية» رحلة عملية تدريجية تتلاقى فيها عمليتان ضروريتان: الاستكشاف الهادف الذي يتعرّف فيه الإنسان على قدراته وأسئلته وقيمه وتجارب الحياة النافعة، والالتزام الواعي الذي يستقر معه على مبادئ واضحة وأدوار مسؤولة وخدمة حقيقية للآخرين. فحين يغيب الاستكشاف يقع الفرد في «الهوية المستعارة» التي ينسخ بها توقعات الآخرين دون قناعة فتنهار عند أول أزمة؛ وحين يغيب الالتزام يبقى الفرد في «تشتت مفتوح» يستهلك العمر دون جذور أو أثر.',
        bodyEn:
          'Clear identity never arrives fully assembled on a birthday, nor can it be purchased by joining the latest online trend or rigid clique demanding identical taste and slogans. Identity construction is an active, gradual craft uniting two necessary forces: thoughtful exploration—discovering genuine capacities, honest questions, and meaningful paths—and steady commitment—anchoring life in clear principles, dependable roles, and real service. Without exploration, a person wears borrowed expectations likely to crack under stress; without commitment, life drifts endlessly without roots or lasting contribution.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'development_science',
        headingAr: 'الاستقلال الداعم والانتماء والقيم النامية في البحث التنموي',
        headingEn: 'Autonomy Support, Belonging, and Values in Developmental Science',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث غرولنيك ورايان ونظرية تقرير المصير أن بناء الهوية الصحية يزدهر في بيئة أسرية وتعليمية تمزج بين ثلاثة شروط متكاملة: الانخراط الوجداني الدافئ، والهيكل الأخلاقي الواضح المتوقع، ودعم الاستقلال المتدرج الذي يتيح للناشئ التفكير والتجربة والاختيار المسؤول بدل الإملاء القسري أو الفوضى المهملة. كما توثّق أبحاث روبرتس والتون وفيختباور حول نمو الشخصية عبر مسار الحياة أن الهوية تكتسب تماسكها وصلابتها في الرشد حين ينخرط الفرد في أدوار واقعية ذات معنى — كالعمل المتقن والأسرة والالتزام الاجتماعي — وليس عبر العزلة التأملية الطويلة وحدها. وتساعد نظرية شوارتز في القيم على ملاحظة أن الصراعات الداخلية تهدأ كثيرًا حين يرتب المرء أولوياته القيمية بوضوح بدل محاولة إرضاء اتجاهات متناقضة في آن واحد.',
        bodyEn:
          'Developmental scholarship led by Grolnick and Ryan within self-determination theory shows healthy identity flourishes when homes and schools unite three supports: warm involvement, clear dependable structure, and graduated autonomy granting youth room to think, test, and choose responsibly rather than facing harsh coercion or neglectful drift. Roberts, Walton, and Viechtbauer’s longitudinal synthesis confirms identity stabilizes deeply as adults invest in real commitments—honest craft, family, and civic duty—rather than endless detached rumination alone. Schwartz’s values research adds that inner friction eases once competing ideals are honestly prioritized instead of chasing mutually contradictory expectations.',
        citationIds: ['REF-P-038', 'REF-P-054', 'REF-P-090', 'REF-P-092'],
      },
      {
        key: 'islamic_grounding',
        headingAr: 'التعارف والاستخلاف وتكوين الوعي الإيماني الراشد',
        headingEn: 'Purposeful Stewardship and Mature Faith Identity in Islam',
        epistemicTag: 'T',
        bodyAr:
          'يؤسس التصور الإسلامي لبناء الهوية على الجمع بين أصالة المبدأ ورحابة المعرفة؛ فالقرآن يحث الإنسان على التفكر والسؤال والفهم لا على التقليد الأعمى، ويدعو إلى تعارف إنساني متكافئ مع التنوع الثقافي مع الحفاظ الصادق على القيم والعدل والعبودية لله وحده. كما يربط التراث التربوي عند ابن خلدون والغزالي بين ثبات الخُلُق وبين البيئة الصالحة والعمل النافع والصحبة الراشدة؛ فالهوية لا تُبنى بالتفرّج السلبي، بل بممارسة الأمانة والإحسان والصبر وسط الحياة الحقيقية.',
        bodyEn:
          'Islamic thought grounds identity construction in uniting firm moral roots with open inquiry. Quranic guidance invites reflection, understanding, and discernment rather than blind imitation, honoring dignified human acquaintance across cultures while maintaining integrity, justice, and devotion to God. Classical thinkers like Ibn Khaldun and al-Ghazali emphasized how character takes shape through sound companionship, constructive craft, and daily service rather than passive spectatorship.',
        citationIds: ['REF-Q-001', 'REF-T-014', 'REF-T-005'],
      },
      {
        key: 'practice',
        headingAr: 'ثلاث ركائز عملية لبناء هوية صلبة ومرنة',
        headingEn: 'Three Practical Pillars for Crafting a Resilient Identity',
        epistemicTag: 'I',
        bodyAr:
          'اختر ثلاث مساحات ملموسة واستثمر فيها باستمرارية هادئة: مهارة حقيقية أو علم نافع تبنيه أسبوعيًا بالصبر، ودائرة صحبة وأسرة صادقة ترى حقيقتك وتعينك على الحق، وقيمتان عمليتان تترجمهما إلى سلوك ملموس في تعاملاتك اليومية. وقلّص المقارنة المستمرة بالصور المفلترة على المنصات الرقمية؛ فكل ساعة تُصرف في العيش الصادق والعمل المتقن أبلغ أثرًا في بناء هويتك من شهور من التخطيط النظري المعزول.',
        bodyEn:
          'Anchor growth in three steady investments: one useful skill or field of study practiced weekly; a truthful circle of family and friends who encourage integrity rather than image; and two core values translated into concrete daily conduct. Trim constant comparison with filtered online personas—every hour spent in honest living and meaningful craft shapes identity far deeper than months of isolated speculation.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الهوية تكتمل بالتمرد المطلق على كل إرث أو بالتقليد الأعمى لكل موروث.',
      'ظن الشباب أن عدم وضوح كامل خطة الحياة في العشرين يعني فشلًا دائمًا.',
      'محاولة استمداد الهوية بالكامل من الانتماء لمنصات التواصل أو لتيار استهلاكي عابر.',
    ],
    misconceptionsEn: [
      'Thinking identity requires either total rebellion against heritage or blind unexamined copying.',
      'Assuming unfinished career or life clarity at twenty signals permanent failure.',
      'Trying to assemble core identity exclusively from fleeting online trends or consumer brands.',
    ],
    faqsAr: [
      {
        q: 'ما الدور الصحيح للوالدين في مساعدة الأبناء على بناء هويتهم؟',
        a: 'الجمع بين الدفء والإصغاء، والحدود الأخلاقية الواضحة، وإتاحة هامش آمن للتجربة والمشورة دون سخرية أو فرض نسخ مطابقة لأحلام الوالدين.',
      },
      {
        q: 'هل يمكن تصحيح مسار الهوية بعد الثلاثين أو الأربعين؟',
        a: 'نعم تمامًا؛ فإعادة ترتيب الأولويات والأدوار في منتصف العمر علامة نضج ووعي متى تمت بحكمة وصدق ومسؤولية.',
      },
    ],
    faqsEn: [
      {
        q: 'What helps parents support healthy identity growth in youth?',
        a: 'Balancing warmth and attentive listening with clear ethical boundaries and safe room for guided exploration—without mocking questions or imposing cloned ambitions.',
      },
      {
        q: 'Can someone reshape their identity direction after thirty or forty?',
        a: 'Absolutely. Thoughtful reordering of priorities and roles in adulthood reflects maturity when pursued calmly and responsibly.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-038', 'REF-P-054', 'REF-P-090', 'REF-P-092', 'REF-Q-001', 'REF-T-005', 'REF-T-014'],
  },

  'M03.B05.C01.S01.A10': {
    articleId: 'M03.B05.C01.S01.A10',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يختتم المجلد الثالث بربط الوعي النفسي بالأمانة والمساءلة العملية العادلة.',
      importanceEn: 'Closes Volume III by uniting self-knowledge with fair, realistic personal accountability.',
      scopeAr: 'المسؤولية مقابل اللوم المفرط وجلد الذات، دائرة التأثير، الكفاءة الذاتية، والتكليف بقدر الوسع في الإسلام.',
      scopeEn: 'Accountability vs. blame or crushing guilt, locus of control, self-efficacy, and Islamic responsibility scaled to capacity.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي ختامي محدد يربط الفهم النفسي بالسلوك العملي الأمين.',
      sizeRationaleEn: 'Focused closing subtopic translating psychological literacy into steady stewardship.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'تحمل المسؤولية: قوة الحرية العادلة بين التهرب والجلد القاسي',
        headingEn: 'Personal Responsibility: Fair Agency Between Excuses and Crushing Blame',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر معنى المسؤولية الشخصية في الثقافة اليومية بسبب صورتين مشوّهتين: التهرب المزمن الذي يرمي كل إخفاق على الظروف والناس والحظ لكي ينجو صاحبه من ألم الاعتراف والتصحيح؛ أو اللوم القاسي المفرط الذي يُحمّل الإنسان وزر أخطاء الآخرين والمصائب الخارجة عن إرادته وكأنه مطالب بالسيطرة المطلقة على العالم. أما المسؤولية الناضجة فهي مساحة حرية وكرامة عادلة: أن يعترف المرء بوضوح بما يقع داخل حدود قدرته واختياره فيتحمل تبعته ويصلحه، وأن يترك بسلام وتواضع ما يخرج عن وسعه دون شعور وهمي بالذنب أو عجز مستسلم.',
        bodyEn:
          'Personal responsibility routinely breaks down along two mirrored distortions: chronic excuse-making blaming every failure on peers, luck, or past circumstances to avoid correction, and crushing over-responsibility absorbing guilt for other people’s choices or events outside human control. Mature accountability stands as dignified, realistic freedom: owning clearly what rests inside one’s actual reach and pursuing repair, while peacefully releasing what exceeds human power without false shame or passive helplessness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'الكفاءة الذاتية والتنظيم الذاتي وحدود المسؤولية في علم النفس',
        headingEn: 'Self-Efficacy, Self-Regulation, and Proportionate Accountability',
        epistemicTag: 'P',
        bodyAr:
          'أثبتت أبحاث ألبرت باندورا عن الكفاءة الذاتية، ونظرية تقرير المصير عند رايان وديسي، أن الشعور الصحي بالمسؤولية لا يتولد بالتخويف والاتهام القاسي، بل بالوضوح والقدرة الفعلية على الفعل؛ إذ حين يرى الإنسان خياراته الممكنة ويتحمل تبعات قراراته الصغيرة بتدرج آمن، تنمو ثقته بنفسه وتتراجع الحاجة إلى الكذب أو التبرير. كما تبيّن أبحاث الذنب والعار عند تانغني وزملائها أن المسؤولية المرتبطة بإصلاح السلوك تقوّي التعاطف والعلاقات، على عكس اللوم المدمّر للهوية الذي يدفع إلى الإنكار والهرب. ومن الأمانة السريرية التذكير بأن بعض الصعوبات الطبية والنفسية تتطلب عونًا علاجيًا ودعمًا مجتمعيًا؛ فطلب المساعدة هو نفسه أعلى صور تحمل المسؤولية لا عكسها.',
        bodyEn:
          'Albert Bandura’s self-efficacy research and Ryan and Deci’s self-determination theory demonstrate that enduring responsibility grows through clear ownership and attainable choices—never fear or shaming lectures. As people practice owning manageable commitments, trust in their own agency deepens and defensive excuses fade. Research by Tangney and colleagues separating guilt from shame confirms that focusing accountability on repair strengthens empathy, whereas global self-condemnation breeds denial and hiding. Clinical honesty adds an essential note: seeking licensed care for medical or mental health conditions is itself a courageous form of taking responsibility.',
        citationIds: ['REF-P-087', 'REF-P-054', 'REF-P-070'],
      },
      {
        key: 'islamic_grounding',
        headingAr: 'الأمانة والتكليف الفردي العادل في القرآن والسنة',
        headingEn: 'Individual Trust and Capacity-Scaled Duty in Islam',
        epistemicTag: 'T',
        bodyAr:
          'يضع القرآن الكريم أصلين متكاملين للمسؤولية: الفردية العادلة حين يقرّر ألا تزر وازرة وزر أخرى فلا يُعاقَب أحد بذنب غيره، ومراعاة الطاقة حين يقرّر ألا يُكلَّف إنسان إلا وسعه. وفي الحديث النبوي الصحيح يتسع المعنى الاجتماعي للأمانة في عبارة «كلكم راعٍ وكلكم مسؤول عن رعيته»، حيث تتصل المسؤولية بالرحمة والحفظ والإصلاح لا بالتسلط والسيطرة. كما يُؤصّل الحارث المحاسبي والغزالي محاسبة النفس المسؤولة الهادئة بوصفها طريق التحرر من إلقاء اللوم على الزمن والناس.',
        bodyEn:
          'Quranic ethics pairs two pillars protecting fairness: personal accountability—no soul carries another’s wrong—and compassionate capacity, assuring no person is burdened beyond actual strength. Authentic Prophetic teaching extends stewardship to every role—parent, colleague, leader, neighbor—linking authority strictly to protection and mercy rather than control. Classical ethicists like al-Muhasibi and al-Ghazali framed calm self-examination as liberation from blaming time, fortune, or neighbors.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-005'],
      },
      {
        key: 'practice',
        headingAr: 'ممارسة المسؤولية عبر فصل دائرتين: ما أملكه وما لا أملكه',
        headingEn: 'Practicing Responsibility by Separating Two Circles',
        epistemicTag: 'I',
        bodyAr:
          'عند أي أزمة أسرية أو مهنية، ارسم عمودين سريعين: في الأول دوّن ما يقع ضمن قدرتك المباشرة — صدق حديثك، التزامك بموعدك، وضع حدودك، طلب مشورة — وفي الثاني دوّن ما لا تملكه — قرارات الآخرين، الماضي الذي انتهى، نظرة كل الناس لك. ثم ركّز طاقتك بالكامل على العمود الأول. وحين تخطئ، طبّق جملة ثلاثية بسيطة: «نعم، أخطأتُ في كذا، وسأصلحه بكذا، وتعلّمتُ ألا أكرره». وهكذا يلتقي العلم النفسي بالأمانة الخلقية في بناء إنسان حر ومسؤول ورحيم.',
        bodyEn:
          'During any family or work challenge, sketch two honest columns: inside the first list what sits directly in your hands—truthfulness, keeping deadlines, setting calm boundaries, seeking counsel; inside the second list what exceeds your control—other adults’ choices, finished history, everyone’s opinion. Invest energy squarely in the first column. When you slip, practice one clean three-part sentence: "Yes, I got this wrong; here is how I will repair it; and here is what I am changing going forward." Psychology and moral stewardship meet in grounded, merciful accountability.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تحمل المسؤولية يعني جلد النفس على مصائب وأخطاء لا دخل للفرد بها.',
      'تأويل طلب الاستشارة أو العلاج النفسي بأنه ضعف في الاعتماد على الذات.',
      'الظن بأن تبرير الخطأ بظروف الطفولة يلغي القدرة على التغيير اليوم.',
    ],
    misconceptionsEn: [
      'Equating responsibility with blaming oneself for misfortunes or others’ wrong choices.',
      'Reading a request for therapy or counsel as weakness rather than responsible care.',
      'Treating past circumstances as permanent permission to avoid growth today.',
    ],
    faqsAr: [
      {
        q: 'كيف أعلّم طفلي تحمل المسؤولية دون قسوة؟',
        a: 'بإعطائه مهام متدرجة تناسب عمره، والسماح له بتجربة النتائج الطبيعية الآمنة لاختياراته البسيطة، والمدح الصادق لمحاولاته والإصلاح الهادئ عند الخطأ.',
      },
      {
        q: 'ما الفارق بين الاعتراف المسؤول بالخطأ وبين الخضوع لإساءة الآخرين؟',
        a: 'الاعتراف المسؤول ينحصر في نصيبك الفعلي من الخطأ مع حفظ كرامتك؛ أما قبول التهم الجائرة والإهانة لتهدئة الآخر فظلم للذات.',
      },
    ],
    faqsEn: [
      {
        q: 'How can parents nurture responsibility without harshness?',
        a: 'Assign age-appropriate tasks, let safe natural consequences teach, praise earnest effort, and model calm apology whenever adults slip.',
      },
      {
        q: 'How does honest ownership differ from accepting unfair blame?',
        a: 'Honest ownership takes responsibility strictly for one’s actual share while upholding dignity; absorbing unjust guilt to appease mistreatment harms fairness.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-054', 'REF-P-070', 'REF-P-087', 'REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-005'],
  },
};
