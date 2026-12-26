import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 18 — Volume V, Book 1 (M05.B01): أسس الصحة النفسية
 * (Foundations of Mental Health) — OPENING BOOK OF VOLUME V
 *
 * All 7 immutable topics from the live M05 structure:
 *   - M05.B01.C01.S01.A01 — مفهوم الصحة النفسية (Concept of Mental Health) [Encyclopedic Research]
 *   - M05.B01.C01.S01.A02 — الاتزان النفسي (Psychological Equilibrium) [Analytical Study]
 *   - M05.B01.C01.S01.A03 — التكيف (Adaptation) [Analytical Study]
 *   - M05.B01.C01.S01.A04 — المرونة النفسية (Resilience) [Encyclopedic Research]
 *   - M05.B01.C01.S01.A05 — الوقاية النفسية (Preventive Mental Health) [Analytical Study]
 *   - M05.B01.C01.S01.A06 — العوامل المؤثرة في الصحة النفسية (Determinants of Mental Health) [Encyclopedic Research]
 *   - M05.B01.C01.S01.A07 — مؤشرات طلب المساعدة (When to Seek Professional Help) [Encyclopedic Research]
 *
 * Clinical, ethical & scriptural standards strictly enforced in every entry:
 *   - Uses approved bulletsAr / bulletsEn field names.
 *   - Zero stigma; mental disorder is never framed as moral flaw, weak faith, jinn/envy diagnosis, or lack of willpower.
 *   - Distinguishes symptom, sign, syndrome, disorder, and professional diagnosis.
 *   - Distinguishes psychoeducation, psychotherapy, and medical care; psychiatrist vs. clinical psychologist vs. licensed therapist.
 *   - Zero fabricated prevalence rates, statistics, studies, verses, hadith numbers, or print pages.
 *   - Crisis & self-harm safe messaging aligned with WHO/IASP 2023 (REF-E-002): zero methods, urgent local emergency escalation.
 *   - Pure Arabic prose (Arabic-Indic numerals only, zero Latin tokens, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic leaks).
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M05_B01: Record<string, FullArticleContent> = {
  'M05.B01.C01.S01.A01': {
    articleId: 'M05.B01.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-007', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة عشرة (بحث موسوعي — فاتحة المجلد الخامس): يضع مفهوم الصحة النفسية في إطار علمي وإنساني رصين يميّز بين العافية اليومية، والضغط العابر، والعَرَض، والمتلازمة، والاضطراب المشخَّص مهنيًا، دون وصم أو اختزال للإنسان في حالته، ودون استباق تفاصيل كتب القلق أو الاكتئاب أو الوسواس.',
    editorialNoteEn:
      'Phase 18 authoring (encyclopedic research — opening Volume 5): establishes a scientifically grounded, dignity-centered concept of mental health, distinguishing everyday distress, symptom, sign, syndrome, disorder, and licensed diagnosis without stigma or preempting later Volume 5 disorder books.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وسريرية بشرية مستقلة لضبط الفروق المصطلحية بين العَرَض والعلامة والمتلازمة والاضطراب والتشخيص',
      'مراجعة شرعية بشرية مستقلة لضمان الفصل الصريح بين الدلالة الإيمانية للطمأنينة وبين التعريف الطبي للصحة النفسية',
      'مطابقة طبعات وصفحات المصادر المصنفة قيد التحقق الجزئي (البلخي وصحيح البخاري)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric and clinical review verifying symptom, sign, syndrome, disorder, and diagnosis boundaries',
      'Independent human scriptural review confirming clear separation between spiritual serenity and clinical mental health definitions',
      'Manual print-edition and page check for partially verified references (al-Balkhi and Sahih al-Bukhari)',
    ],
    sections: [
      {
        key: 'beyond_absence_of_distress',
        headingAr: 'الصحة النفسية ليست غياب الحزن أو القلق',
        headingEn: 'Mental Health Is Not the Absence of Painful Emotions',
        epistemicTag: 'P',
        bodyAr:
          'يتصور كثير من الناس أن الإنسان السليم نفسيًا هو من يعيش هادئًا مبتسمًا بلا قلق ولا حزن ولا غضب. غير أن هذا التصور المثالي يضغط على الإنسان ويحوّل المشاعر البشرية الطبيعية إلى تهمة؛ فالحزن عند الفقد، والقلق عند الخطر الحقيقي، والتعب بعد الجهد الشاق، كلّها استجابات إنسانية طبيعية تشير إلى أن الجهاز النفسي والعصبي يعمل كما خُلِق ليعمل.\n\nتعني الصحة النفسية في الفهم العلمي المعاصر قدرة الإنسان النسبية على معرفة قدراته والتفاعل مع ضغوط الحياة اليومية، والعمل والعطاء بقدر وسعه، وبناء علاقات قائمة على الاحترام المتبادل، وتعديل مساره حين يتعثّر؛ مع إدراك صريح أن هذه القدرة ليست خطًا ثابتًا بل تتراوح صعودًا وهبوطًا عبر مراحل العمر والظروف الاقتصادية والأسرية والصحية.',
        bodyEn:
          'Many people picture a mentally healthy person as someone forever calm, cheerful, and untouched by worry or grief. That ideal turns ordinary humanity into a flaw. Sorrow after loss, alertness before genuine danger, and fatigue following heavy strain are normal protective responses—evidence that mind and body are responding to reality, not failing.\n\nIn modern clinical understanding, mental health refers to a person’s functional capacity to live with ordinary stresses, work and contribute within realistic limits, sustain reciprocal relationships, and adjust when circumstances shift. Rather than a rigid yes-or-no label, it moves along a dynamic continuum shaped by age, health, relationships, resources, and lived events.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'clinical_vocabulary_distinctions',
        headingAr: 'فروق علمية ضرورية: العَرَض، العلامة، المتلازمة، الاضطراب، والتشخيص',
        headingEn: 'Essential Distinctions: Symptom, Sign, Syndrome, Disorder, and Diagnosis',
        epistemicTag: 'P',
        bodyAr:
          'يقع خلط واسع في الخطاب اليومي ووسائل التواصل حين تُطلق صفة «مرض نفسي» أو «تشخيص» على كل شعور مؤقت أو عادة مزعجة. وتعتمد الأطر الطبية المعتمدة — مثل الدليل التشخيصي والإحصائي للاضطرابات النفسية في إصداره الخامس المراجع، والتصنيف الدولي للأمراض في إصداره الحادي عشر — تمييزًا دقيقًا بين مستويات مختلفة لا يجوز دمجها:',
        bodyEn:
          'Public discussion and social media routinely blur temporary feelings with formal medical labels. Recognized classification frameworks—including the Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR) and the International Classification of Diseases (ICD-11)—maintain sharp distinctions across five levels:',
        bulletsAr: [
          'العَرَض: تجربة داخلية يصفها الإنسان نفسه، مثل الأرق أو ضعف التركيز أو ثقل المزاج. وجود عَرَض واحد وحده لا يثبت اضطرابًا.',
          'العلامة: مؤشر موضوعي قد يلاحظه الفاحص أو المحيطون، مثل تباطؤ الكلام الملحوظ أو تغير واضح في النشاط الحركي.',
          'المتلازمة: مجموعة من الأعراض والعلامات تتكرر معًا في نمط معين، وتحتاج إلى تقييم يميّز سببها العضوي أو النفسي.',
          'الاضطراب النفسي: حالة تتجمع فيها أنماط ذات دلالة سريرية من المعاناة النفسية أو التغير في التفكير أو تنظيم الانفعال أو السلوك، وترتبط عادةً بضيق شديد أو تعطل ملموس في العمل أو الدراسة أو العلاقات أو العناية بالنفس.',
          'التشخيص: حكم مهني منظّم يصدره مختص مؤهل بعد مقابلة سريرية شاملة ومراجعة التاريخ الصحي والأسباب الجسدية والدوائية والثقافية؛ ولا يُستخلص أبدًا من استبيان على الإنترنت أو قراءة مقال موسوعي.',
        ],
        bulletsEn: [
          'Symptom: an internal experience reported by the person, such as insomnia, poor concentration, or low mood. A single symptom never establishes a disorder.',
          'Sign: an observable feature noticed by a clinician or close observer, such as markedly slowed speech or altered movement.',
          'Syndrome: a recognizable cluster of co-occurring symptoms and signs that still requires evaluation for medical, psychological, or situational causes.',
          'Mental disorder: a clinically significant disturbance in cognition, emotion regulation, or behavior reflecting underlying dysfunction and usually accompanied by meaningful distress or impairment across daily roles.',
          'Diagnosis: a structured professional judgment made by a qualified clinician after comprehensive assessment—ruling out physical illness, medication effects, and cultural context. It can never be deduced from an online quiz or encyclopedia entry.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006'],
      },
      {
        key: 'heritage_and_integrative_lens',
        headingAr: 'إرث أبي زيد البلخي وحدود الفصل بين الطب والوحي',
        headingEn: 'Historical Insight from al-Balkhi and Respecting Evidentiary Boundaries',
        epistemicTag: 'T',
        bodyAr:
          'قدّم أبو زيد البلخي في كتابه «مصالح الأبدان والأنفس» منذ القرن الرابع الهجري رؤية مبكرة ولافتة حين أدرك أن العناية بالنفس تقترن بالعناية بالبدن، وأن الأعراض النفسية كالحزن والغضب والفزع والوسواس عوارض بشرية قابلة للفهم والتخفيف لا عارًا يستدعي السكوت. غير أن الأمانة المنهجية تقتضي عدم المساواة الحرفية بين تقسيمات البلخي التاريخية وبين معايير الطب النفسي الحديث.\n\nوبالمثل، تُبرز النصوص الشرعية كرامة الإنسان واستعداد النفس للتزكية والابتلاء مع مشروعية طلب التداوي، كما في الحديث الثابت في صحيح البخاري بأن الله لم ينزل داءً إلا أنزل له شفاءً؛ لكن النص الشرعي يثبت المبدأ الإنساني والأخلاقي ومشروعية العلاج، ولا يُستعمل لإصدار تشخيص طبي فردي أو الاستغناء عن الفحص السريري، كما يؤكده إطار العلاج النفسي التكاملي الإسلامي التقليدي الذي يضع الرعاية السريرية الموثقة جنبًا إلى جنب مع الموارد القيمية والروحية لمن يرغب فيها.',
        bodyEn:
          'Centuries ago in Masalih al-Abdan wa al-Anfus, Abu Zayd al-Balkhi recognized that mental and bodily well-being belong together and that states such as grief, anger, panic, and intrusive thoughts merit compassionate care rather than silent shame. Intellectual honesty, however, avoids equating his historical framework word-for-word with contemporary diagnostic manuals.\n\nSimilarly, revealed texts affirm human dignity, moral agency, and the legitimacy of seeking medical remedy—including the authentic Prophetic teaching in Sahih al-Bukhari that God has not sent down a disease without sending down its cure. Scripture supplies ethical orientation and hope; it never replaces clinical assessment or licensed care. Contemporary integrative scholarship such as Traditional Islamically Integrated Psychotherapy (TIIP) echoes this discipline by uniting evidence-based clinical practice with spiritual resources offered gently according to a patient’s wishes.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-P-008'],
      },
      {
        key: 'zahed_dignity_frame',
        headingAr: 'الإنسان أكبر من تشخيصه: ميزان الزهد والفروسية والرحمة',
        headingEn: 'The Person Exceeds Any Label: Dignity Without Stigma',
        epistemicTag: 'I',
        bodyAr:
          'تُرسّخ هذه الموسوعة قاعدة إنسانية تحكم المجلد الخامس بأسره: الاضطراب النفسي ليس عيبًا أخلاقيًا، ولا دليلًا على ضعف الإيمان، ولا نتيجةً حتميةً لفساد التربية أو ضعف الإرادة. وكما لا نختزل إنسانًا يعاني من السكري أو الربو في مرضه، لا يجوز اختزال المصاب باضطراب نفسي في تشخيصه.\n\nوهنا تحضر الركائز الأخلاقية الثلاث في واقع التعامل مع المرضى والأسر: الزهد يحرّر القلب من عبودية نظرة المجتمع والخوف من الوصمة؛ والفروسية تمنح الإنسان الشجاعة للاعتراف بالألم وطلب الرعاية وتحمي الضعيف من السخرية أو الاستغلال؛ والرحمة تجعل الاستماع الصادق ومساندة المريض وأسرته ميزان الأخلاق الحقيقي، مع احترام خصوصية الشخص وحقه الكامل في المشاركة في قرارات علاجه.',
        bodyEn:
          'One rule anchors all of Volume 5: a mental disorder is never a moral defect, a verdict on weak faith, or proof of cowardice or broken willpower. Just as someone living with diabetes or asthma is not reduced to a condition, nobody struggling with a psychiatric illness should be reduced to a diagnostic label.\n\nThree ethical pillars shape how individuals and communities respond. Detachment frees the heart from enslavement to gossip and stigma so care can proceed honestly. Moral courage gives strength to name pain, ask for help, and defend vulnerable people against mockery or exploitation. Mercy sets the true measure—listening without judgment, easing pressure on families, and protecting each person’s privacy and active voice in care decisions.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الصحة النفسية تعني انعدام القلق أو الحزن أو الغضب طوال الوقت.',
      'الحكم بوجود اضطراب نفسي استنادًا إلى عَرَض عابر واحد أو اختبار إلكتروني سريع.',
      'الخلط بين المرض النفسي وبين ضعف الإيمان أو قلة العبادة أو نقص العزيمة.',
      'اختزال المريض النفسي في وصفه التشخيصي ومخاطبته بدونية أو وصاية تلغي استقلاليته.',
    ],
    misconceptionsEn: [
      'Believing mental health requires perpetual happiness without sorrow, worry, or fatigue.',
      'Declaring a disorder based on a single passing symptom or an unvalidated online quiz.',
      'Equating psychiatric illness with weak faith, inadequate worship, or personal laziness.',
      'Reducing a human being to a label or speaking over their autonomy with humiliating pity.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ المرور بأسبوع ثقيل من الأرق والتوتر مرضًا نفسيًا؟',
        a: 'لا بالضرورة. الضغوط اليومية والظروف الضاغطة تسبب أعراضًا مؤقتة لدى معظم البشر. يصبح التقييم المهني مهمًا عندما تطول الأعراض أو تشتد أو تبدأ في تعطيل النوم أو العمل أو الدراسة أو العلاقات أو العناية بالنفس.',
      },
      {
        q: 'هل يُلغي الالتزام الديني أو قراءة القرآن الحاجة إلى الرعاية النفسية أو الطبية؟',
        a: 'لا. العبادة والمعنى والرجاء موارد روحية داعمة لمن يرغب فيها، لكنها ليست بديلًا عن التقييم الطبي أو العلاج النفسي المؤهل، تمامًا كما لا يُستغنى بها عن علاج الكسور أو أمراض القلب أو السكري.',
      },
      {
        q: 'هل يمكنني الاعتماد على هذه الموسوعة لتشخيص حالتي أو تشخيص قريب لي؟',
        a: 'لا. الغرض من الموسوعة هو التثقيف العلمي الموثوق وبناء الوعي وتقليل الوصمة فقط؛ ولا يمكن لأي مقال أن يحلّ محل الفحص السريري الشامل لدى طبيب نفسي أو أخصائي نفسي مرخّص.',
      },
    ],
    faqsEn: [
      {
        q: 'Does a rough week of poor sleep and tension count as a mental disorder?',
        a: 'Not necessarily. Demanding circumstances routinely trigger temporary distress. Professional assessment matters when symptoms persist, intensify, or significantly interfere with sleep, work, study, relationships, or self-care.',
      },
      {
        q: 'Do religious devotion and prayer replace medical or psychological care?',
        a: 'No. Faith, prayer, meaning, and community support can serve as valuable complementary resources for those who wish to draw on them—never as substitutes for licensed clinical evaluation or treatment, just as they never replace care for a fracture or heart disease.',
      },
      {
        q: 'Can this encyclopedia diagnose my condition or a relative’s?',
        a: 'No. These entries exist strictly for reliable education, dignity, and informed help-seeking. No article can replace individualized clinical evaluation by a licensed psychiatrist or psychologist.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-008', 'REF-I-001'],
  },

  'M05.B01.C01.S01.A02': {
    articleId: 'M05.B01.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-007', 'WRK-029', 'WRK-035'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة عشرة (دراسة تحليلية): يوضح الاتزان النفسي بوصفه عملية ضبط ديناميكية متحركة بين الجسد والعقل والروح والعمل والراحة، لا جمودًا مثاليًا ولا برودًا عاطفيًا.',
    editorialNoteEn:
      'Phase 18 authoring (analytical study): explores psychological equilibrium as a dynamic self-adjusting balance across body, mind, spirit, duty, and rest—rejecting emotional flatness or rigid perfectionism.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, and scriptural reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وشرعية بشرية مستقلة حول التوازن بين المسؤوليات وحقوق البدن دون لوم المرهقين اقتصاديًا أو أسريًا',
    ],
    openVerificationItemsEn: [
      'Independent human psychological and scriptural review of balancing duty and bodily rest under real socioeconomic strain',
    ],
    sections: [
      {
        key: 'dynamic_not_static',
        headingAr: 'الاتزان حركةُ تصحيح مستمرة لا ثباتٌ جامد',
        headingEn: 'Equilibrium Is Active Adjustment, Not Frozen Stillness',
        epistemicTag: 'P',
        bodyAr:
          'يتوهم البعض أن الاتزان النفسي يعني أن تبقى كل جوانب الحياة في وضع متساوٍ ومثالي طوال السنة. غير أن علم الأعصاب وعلم النفس يوضحان أن الكائن الحي يعيش بتكيّف ديناميكي مستمر: ترتفع اليقظة عند أداء مهمة مهمة، ثم تحتاج الأجهزة البيولوجية والذهنية بعدها إلى هبوط واستعادة عافية عبر النوم والغذاء والأمان والتواصل الإنساني.\n\nالمشكلة لا تنشأ من ميل الكفة مؤقتًا في أيام عمل كثيفة أو أزمة عابرة، بل من استمرار الاستنزاف الطويل دون فترات تعافٍ، حتى تتعطّل قدرة الإنسان على الرجوع إلى خطه الهادئ فيسقط في الإرهاق المزمن أو سرعة التهيج أو الانطفاء الوجداني.',
        bodyEn:
          'It is tempting to imagine equilibrium as keeping every pillar of life perfectly level every day of the year. Neuroscience and psychology describe something far more realistic: dynamic regulation. Alertness climbs during demanding tasks and naturally settles afterward through sleep, nutrition, physical calm, and human connection.\n\nStrain becomes damaging not because the scales tilt briefly during a busy week or sudden crisis, but when prolonged pressure crowds out recovery until the nervous system loses its rhythm—leaving exhaustion, irritability, or numbness in its wake.',
        citationIds: ['REF-P-005', 'REF-P-015'],
      },
      {
        key: 'four_balances_and_salman',
        headingAr: 'الأبعاد المتكاملة للاتزان وقاعدة الحقوق المتوازنة',
        headingEn: 'Four Interlocking Dimensions and Balanced Stewardship',
        epistemicTag: 'S',
        bodyAr:
          'حفظت السنة النبوية الصحيحة مبدأً تربويًا وصحيًا بالغ العمق في قصة سلمان وأبي الدرداء، حين أقرّ النبي صلى الله عليه وسلم حكمة سلمان في الموازنة بين حق الله وحق النفس والبدن وحق الأهل وإعطاء كل ذي حق حقه (صحيح البخاري، كتاب الصوم). ويبرز هذا التوجيه الأصيل — إلى جانب اعتبار أبي زيد البلخي للترابط بين الجسد والنفس — أن إهمال النوم أو الصحة أو العائلة باسم الاجتهاد الديني أو المهني لا يصنع نضجًا بل يخلّ بالميزان الذي تقوم عليه الحياة الكريمة.',
        bodyEn:
          'Authentic Prophetic guidance recorded in Sahih al-Bukhari (Book of Fasting) preserves a remarkably humane principle in the account of Salman and Abu al-Darda: honoring duties toward God, one’s own body and soul, and one’s family—giving each rightful claim its due. Alongside al-Balkhi’s appreciation of body-soul interdependence, this insight reminds readers that neglecting sleep, health, or loved ones in the name of relentless piety or career ambition erodes the very balance sustainable living requires.',
        bulletsAr: [
          'الاتزان الجسدي: نوم كافٍ، تغذية متوازنة، حركة بدنية واقعية، وفحص طبي للأعراض العضوية كالغدة الدرقية أو نقص الفيتامينات عند اللزوم.',
          'الاتزان المعرفي: تقليل التشتت المستمر، وترتيب الأولويات، وعدم تحويل كل احتمال غير مؤكد إلى كارثة وشيكة.',
          'الاتزان العلائقي: حدود صحية تحمي الإنسان من الاستنزاف مع الحفاظ على الدفء الأسري والاجتماعي الصادق.',
          'الاتزان القيمي والروحي: وضوح المعنى والغاية اليومية دون غلوٍ مرهق أو تبلّد يفصل الإنسان عن ضميره.',
        ],
        bulletsEn: [
          'Bodily balance: adequate sleep, steady nourishment, realistic movement, and medical checks to rule out physical contributors such as thyroid or nutritional issues.',
          'Cognitive balance: limiting frantic multitasking, prioritizing honestly, and resisting the habit of treating every uncertainty as catastrophe.',
          'Relational balance: healthy boundaries that prevent burnout while keeping warm, trustworthy human ties alive.',
          'Meaning and spiritual balance: steady purpose and ethical grounding without harsh extremism or drifting numbness.',
        ],
        citationIds: ['REF-S-001', 'REF-T-002'],
      },
      {
        key: 'equilibrium_not_indifference',
        headingAr: 'الاتزان غير البرود العاطفي وغير لوم المضطرين',
        headingEn: 'Equilibrium Is Neither Cold Detachment Nor Blaming the Strained',
        epistemicTag: 'I',
        bodyAr:
          'ينبغي التمييز بين الاتزان الصحي وبين «التبلّد» أو «اللامبالاة» التي يتظاهر بها بعض الناس هروبًا من الألم. كما يقتضي الإنصاف والرحمة عدم مخاطبة أصحاب الأعمال الشاقة أو الأسر المثقلة بالأعباء الاقتصادية وكأن استعادة التوازن مجرد قرار فردي سهل. أحيانًا يكون الاتزان الواقعي هو تقليل الطموح المثالي مؤقتًا، وطلب مساعدة الأسرة، وممارسة الزهد في السباق الاستهلاكي كي يسترد القلب أنفاسه وكرامته.',
        bodyEn:
          'Healthy balance should never be confused with emotional numbness worn as armor against pain. Fairness also forbids lecturing exhausted workers or financially strained families as though restoring calm were simply a matter of better scheduling. Often, practical equilibrium means lowering rigid perfectionism, asking family for practical help, and stepping back from exhausting status competition so health and dignity can breathe.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الاتزان النفسي وبين التبلّد العاطفي أو إخفاء المشاعر الصادقة.',
      'الظن بأن إرهاق الجسد بالسهر المتواصل والانقطاع عن الأهل علامة على علوّ الهمة الدينية أو المهنية.',
      'تحميل الفرد كامل المسؤولية عن اختلال توازنه مع تجاهل ظروف العمل القاسية أو المرض العضوي.',
    ],
    misconceptionsEn: [
      'Confusing psychological balance with emotional flatness or suppressing honest feelings.',
      'Treating chronic sleep deprivation and family neglect as proof of spiritual or professional excellence.',
      'Blaming individuals alone for exhaustion while ignoring harsh working conditions or underlying illness.',
    ],
    faqsAr: [
      {
        q: 'هل يعني فقدان التوازن لبضعة أيام وجود اضطراب نفسي؟',
        a: 'لا. اختلال الإيقاع خلال الامتحانات أو السفر أو رعاية مريض أمر طبيعي؛ وتُقاس العافية بقدرة الإنسان على استعادة روتينه والتعافي بعد زوال الضغط، أو بطلب المساندة إذا تعذّر ذلك.',
      },
      {
        q: 'من أين أبدأ حين أشعر بأن كل جوانب حياتي مضطربة معًا؟',
        a: 'ابدأ بأصغر ركن جسدي يمكن ضبطه: ساعة نوم أوضح، وجبة منتظمة، ومحادثة صادقة مع شخص موثوق. لا تحاول إصلاح كل الملفات في ليلة واحدة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does feeling off-balance for several days indicate a mental disorder?',
        a: 'No. Losing rhythm during exams, travel, or caregiving is part of life. Health shows in gradually recovering once peak strain passes—or seeking support if recovery stalls.',
      },
      {
        q: 'Where should someone start when every area of life feels disordered at once?',
        a: 'Begin with one small physical anchor: steadier sleep, one regular meal, and an honest check-in with someone trustworthy. Trying to overhaul everything overnight usually deepens exhaustion.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-002', 'REF-P-005', 'REF-P-015', 'REF-I-001'],
  },

  'M05.B01.C01.S01.A03': {
    articleId: 'M05.B01.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-034', 'WRK-030', 'WRK-010', 'WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة عشرة (دراسة تحليلية): يشرح التكيف النفسي كمرونة فاعلة في مواجهة المتغيرات، مع الفصل الدقيق بين التكيف الصحي وبين الاستسلام للظلم أو الهروب التجنبي.',
    editorialNoteEn:
      'Phase 18 authoring (analytical study): examines psychological adaptation as flexible, active adjustment to change—distinguishing healthy coping from passive surrender to harm or chronic avoidance.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والأخلاقية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological and ethical reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وسريرية بشرية مستقلة حول التمييز بين استراتيجيات التكيف التنظيمية والتجنب المُغذّي للقلق',
    ],
    openVerificationItemsEn: [
      'Independent human clinical psychological review of adaptive coping versus avoidance patterns that sustain distress',
    ],
    sections: [
      {
        key: 'flexible_coping_models',
        headingAr: 'التكيف استجابةٌ مرنة تقرأ الواقع كما هو',
        headingEn: 'Adaptation Means Reading Reality Flexibly and Responding Wisely',
        epistemicTag: 'P',
        bodyAr:
          'تتغير الحياة على نحو لا تملكه الخطة المسبقة: انتقال سكن، تغيّر عمل، مرض مزمن، أو تحوّل في مسؤوليات الأسرة. ويُقصد بالتكيف النفسي قدرة الإنسان على إعادة ترتيب أدواته الفكرية والسلوكية والوجدانية للتعامل مع الواقع الجديد بقدر من الفاعلية والكرامة.\n\nتُميّز الأدبيات المعرفية والعلاجية المعاصرة — كما في أطر العلاج المعرفي عند آرون بيك وبحوث المعرفة الإنسانية — بين نمطين متكاملين من التكيف: نمط موجَّه نحو المشكلة حين يكون التغيير ممكنًا عمليًا (التخطيط، التعلّم، طلب المساعدة، تعديل البيئة)، ونمط موجَّه نحو تنظيم الانفعال حين تكون الواقعة خارجة عن السيطرة (القبول التدريجي، التفريغ الآمن، إعادة تقييم المعنى، ومواصلة الرعاية بالنفس). والخطأ الشائع أن يحاول المرء تغيير ما لا يملك تغييره، أو يستسلم لعجز مصطنع أمام ما يمكنه إصلاحه بخطوات صغيرة.',
        bodyEn:
          'Life rarely follows a neat blueprint: moves, job shifts, chronic illness, or changing family duties arrive unannounced. Psychological adaptation refers to the capacity to recalibrate thought, emotion, and daily habits to meet altered reality effectively and with dignity.\n\nCognitive and behavioral scholarship distinguishes two complementary coping paths: problem-focused coping when circumstances can realistically be altered (planning, learning skills, modifying routines, seeking practical help), and emotion-focused coping when a reality cannot be undone (gradual acceptance, calm expression, meaning-making, steady self-care). Distress deepens when people fight uncontrollables endlessly—or slip into helplessness before things small steps could still improve.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'adaptive_vs_avoidant',
        headingAr: 'التكيف الصحي غير التجنّب الهروبي وغير القبول بالظلم',
        headingEn: 'Healthy Adaptation Versus Avoidance or Submitting to Harm',
        epistemicTag: 'I',
        bodyAr:
          'يُخطئ البعض فيطلق لفظ «تكيّف» على سلوكيات تخفّف الضغط مؤقتًا لكنها تُفاقمه طويلًا، مثل الانسحاب الدائم من كل موقف مقلق، أو الإفراط في المهدئات غير الموصوفة طبيًا أو التشتت الرقمي القهري هربًا من التفكير، أو إجبار المظلوم على «التأقلم» مع إهانة أو عنف مستمر. التكيف الحقيقي يحترم الحقيقة الأخلاقية والأمان الإنساني أولًا؛ فحيث يوجد خطر أو أذى متكرر، يكون القرار التكيفي السليم هو الحماية وطلب النجدة ووضع الحدود، لا الصمت أو التأقلم مع الإيذاء.',
        bodyEn:
          'Not everything that numbs discomfort briefly counts as adaptation. Chronic avoidance of manageable situations, numbing through unprescribed substances or compulsive scrolling, or pressuring someone harmed to "just adjust" to ongoing abuse are not healthy coping—they entrench harm.\n\nTrue adaptation stays anchored in safety and fairness. Where abuse or persistent danger exists, the healthiest adjustment is securing protection, setting firm boundaries, and involving safe support rather than normalizing mistreatment.',
        bulletsAr: [
          'سؤال التمييز الأول: ما الجزء الذي يقع فعلًا داخل قدرتي الآن، وما الجزء الذي لا أملكه؟',
          'سؤال الاستمرارية: هل يمنحني أسلوب التكيف الحالي قدرة أكبر على الحياة بعد أسبوع وشهر، أم يزيد انعزالي؟',
          'الاستشارة الواقعية: عرض الصورة على شخص أمين أو مختص يكسر الدوران في الحلقة الذهنية المغلقة.',
          'التدرّج الكريم: استبدال التجنّب بخطوة صغيرة قابلة للتحقق أرحم وأكثر فاعلية من قفزات قاسية.',
        ],
        bulletsEn: [
          'The agency question: which part of this reality is genuinely within my reach right now, and which part lies outside it?',
          'The time test: does this coping habit leave me steadier a month from now, or more isolated and exhausted?',
          'Honest counsel: sharing the load with a trusted person or professional interrupts circular overthinking.',
          'Measured steps: gentle gradual engagement beats both harsh self-forcing and permanent withdrawal.',
        ],
        citationIds: ['REF-E-001', 'REF-T-004', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الصمت عن الأذى أو العنف الأسري نوعًا محمودًا من «حسن التكيّف».',
      'وصف التجنّب المستمر للمسؤوليات والانسحاب الاجتماعي بأنه «بحث عن السلام النفسي».',
      'الظن بأن سرعة التكيف تعني برود الشعور أو قلة الوفاء لما فُقد.',
    ],
    misconceptionsEn: [
      'Praising silence before ongoing abuse or injustice as "good adaptation."',
      'Labeling chronic withdrawal from life and duty as "protecting peace."',
      'Assuming steady adjustment after change means someone lacked loyalty or deep feeling.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد التباطؤ في التكيف بعد خسارة كبيرة أو مرض مزمن دليل ضعف؟',
        a: 'أبدًا. الفقد الكبير والمرض المزمن يتطلبان وقتًا ومساندة حقيقية؛ ولا يوجد جدول زمني موحّد يُلزم جميع البشر بالتعافي بنفس السرعة.',
      },
      {
        q: 'ما الفارق بين التكيّف والتقبّل السلبي؟',
        a: 'التكيف يحلل ما يمكن تحسينه ويعمل عليه خطوة بخطوة مع تهدئة الألم فيما لا يُغيَّر؛ أما الاستسلام السلبي فيتخلى عن الفعل الممكن بدافع اليأس أو الإرهاق.',
      },
    ],
    faqsEn: [
      {
        q: 'Does adjusting slowly after major loss or chronic illness signal weakness?',
        a: 'Never. Major grief and chronic health shifts demand time, patience, and real support. Human beings do not heal on a uniform factory schedule.',
      },
      {
        q: 'How does adaptation differ from passive resignation?',
        a: 'Adaptation works steadily on what can still be improved while making humane peace with what cannot. Passive resignation surrenders even workable options out of exhaustion or despair.',
      },
    ],
    refIds: ['REF-T-004', 'REF-P-003', 'REF-P-004', 'REF-E-001', 'REF-I-001'],
  },

  'M05.B01.C01.S01.A04': {
    articleId: 'M05.B01.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032', 'WRK-015', 'WRK-019', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة عشرة (بحث موسوعي): يعالج المرونة النفسية بوصفها منظومة موارد شخصية واجتماعية ومعرفية وروحية قابلة للتنمية، ويحذّر صراحةً من تحويل مفهوم المرونة إلى شعار يلوم المنهكين أو يبرر الإهمال المؤسسي.',
    editorialNoteEn:
      'Phase 18 authoring (encyclopedic research): analyzes resilience as a dynamic network of personal, relational, material, and meaning-centered resources—explicitly guarding against misusing "resilience" to blame exhausted individuals or excuse systemic neglect.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والاجتماعية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, social, and scriptural reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية واجتماعية بشرية مستقلة حول عوامل الحماية الفردية والبيئية دون الترويج للمبالغات التحفيزية',
    ],
    openVerificationItemsEn: [
      'Independent human psychological and sociological review of protective resilience factors avoiding pop-motivational overclaims',
    ],
    sections: [
      {
        key: 'resilience_is_network_not_armor',
        headingAr: 'المرونة النفسية شبكة دعم ومهارات وليست صلابـة فردية خرافية',
        headingEn: 'Resilience Is a Supportive Network, Not Solo Invulnerability',
        epistemicTag: 'P',
        bodyAr:
          'كثر في الخطاب التحفيزي تصوير الإنسان المرن كشخص حديدي لا ينكسر ولا يحتاج إلى أحد ولا يظهر عليه التعب. غير أن الأبحاث النفسية والنمائية — بما فيها دراسات التعلق والفقد والبيئات الأسرية الداعمة — ترسم صورة أكثر صدقًا ورحمةً: فالمرونة ليست صفة وراثية خارقة يحتكرها القلة، بل هي عملية تفاعل حي بين مهارات الشخص الداخلية وبين ما يتوفر حوله من علاقات آمنة، واستقرار معيشي نسبي، ورعاية صحية، وفرص حقيقية للراحة والتعافي.\n\nقد يسقط الإنسان ويبكي ويطلب العون، ويبقى مع ذلك مرنًا نفسيًا؛ لأن جوهر المرونة هو إمكانية استعادة القدرة على السير والمساهمة بمرور الوقت دون انطفاء دائم.',
        bodyEn:
          'Popular slogans often portray resilient people as armored heroes who never weep, tire, or need anyone. Developmental and attachment research paints a far truer picture. Resilience is rarely an innate superpower possessed by a fortunate few; it grows out of an ongoing interaction between personal skills and surrounding protective factors—reliable relationships, basic economic security, healthcare access, and real space to recover.\n\nA person can grieve openly, stumble, ask for help, and still embody genuine resilience. Its core lies in regaining footing and meaning over time, not in pretending pain leaves no mark.',
        citationIds: ['REF-E-001', 'REF-P-006'],
      },
      {
        key: 'pillars_of_resilience',
        headingAr: 'الركائز الواقعية لتنمية المرونة عبر التجارب',
        headingEn: 'Grounded Pillars That Strengthen Resilience Over Time',
        epistemicTag: 'P',
        bodyAr:
          'تتعاظم القدرة على النهوض بعد الأزمات حين تجتمع موارد متآزرة يمكن بناؤها تدريجيًا:',
        bodyEn:
          'Capacity to recover after hardship grows when complementary supports come together over time:',
        bulletsAr: [
          'الأمان العلائقي: وجود شخص أو أكثر يستمعون بإنصاف دون سخرية أو لوم يشكّل أحد أقوى عوامل الحماية عبر الأعمار.',
          'فهم الواقع وإعادة بناء المعنى: الاعتراف بثقل الحدث دون إنكاره، والبحث الهادئ عن خطوة ذات معنى تمنع الغرق في العدمية.',
          'الكفاءة الواقعية في خطوات صغيرة: تقسيم الأزمة الكبيرة إلى مهمات يومية ملموسة تعيد للإنسان الإحساس بالقدرة.',
          'الاستعانة بالموارد الروحية اختياريًا لمن يجد فيها سلوى: الصبر والرجاء والدعاء والذكر قد تمنح طمأنينة ومعنى، مع إدراك صريح أنها تساند العلاج ولا تحلّ محله.',
        ],
        bulletsEn: [
          'Relational safety: having at least one trustworthy listener who offers fairness instead of mockery ranks among the strongest lifelong buffers.',
          'Honest meaning-making: acknowledging hardship candidly while discovering small purposeful steps prevents sinking into total futility.',
          'Manageable action: breaking overwhelming crises into concrete daily tasks restores a grounded sense of agency.',
          'Optional spiritual resources: for those who draw comfort from faith, patience, prayer, and reflection can nurture hope and coherence—working alongside care rather than substituting for it.',
        ],
        citationIds: ['REF-P-003', 'REF-P-008', 'REF-Q-001'],
      },
      {
        key: 'anti_victim_blaming_and_heritage',
        headingAr: 'منع تحويل المرونة إلى سوط يلوم المتعبين',
        headingEn: 'Guardrail: Never Turn Resilience Into a Weapon Against the Exhausted',
        epistemicTag: 'T',
        bodyAr:
          'من أشد التشوهات الأخلاقية أن تُستخدم كلمة «المرونة» لتبرير ظروف عمل مستنزفة أو فقر مدقع أو إيذاء أسري، وكأن من ينهار تحت ثقل غير محتمل ينقصه التدريب. وفي التراث التزكوي الواعي — كما نلحظ في تأملات ابن الجوزي في «صيد الخاطر» وابن القيم في «مدارج السالكين» — يُعامَل الضعف البشري بوصفه جزءًا أصيلًا من طبيعة الإنسان يحتاج إلى رفق وتدرّج واستراحة قلبية، لا قسوةً تطالب الروح بما يفوق وسعها. وتنسجم هذه الرؤية تمامًا مع قاعدة الموسوعة في الفروسية والرحمة: شجاعة في الاعتراف بالحدود، ورفض استغلال الصبر لإسكات المظلومين.',
        bodyEn:
          'One troubling distortion turns "resilience" into a demand placed on individuals to absorb unsafe workplaces, severe poverty, or abuse without complaint—blaming anyone who breaks under unbearable weight. Thoughtful classical reflection—seen in Ibn al-Jawzi’s candid self-observations in Sayd al-Khatir and Ibn al-Qayyim’s emphasis on graded stations in Madarij al-Salikin—treats human frailty with realism, rest, and gentleness rather than demanding superhuman stamina.\n\nEthical clarity keeps the line sharp: endurance should never be weaponized to silence injustice or delay needed care.',
        citationIds: ['REF-T-008', 'REF-T-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الشخص المرن لا يتألم ولا يبكي ولا يحتاج إلى علاج نفسي أو طبي.',
      'لوم ضحايا الأزمات أو العنف بعبارة «ينقصك قليل من المرونة» بدل معالجة مصدر الأذى.',
      'حصر بناء المرونة في قراءة عبارات تحفيزية مع إهمال النوم والأمان المالي والعلاقات الداعمة.',
    ],
    misconceptionsEn: [
      'Assuming resilient people never grieve, cry, or benefit from clinical care.',
      'Telling people facing chronic harm or poverty to simply "be more resilient" instead of addressing unjust conditions.',
      'Reducing resilience to slogans while ignoring sleep, material safety, and loyal relationships.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن تنمية المرونة النفسية لدى شخص مرّ بظروف قاسية قديمة؟',
        a: 'نعم، تتسم النفس والدماغ بقابلية ملموسة للتعلّم والترميم عبر الأعمار، خاصةً عند توفر بيئة آمنة ومهارات تنظيم وعلاج نفسي مناسب عند الحاجة.',
      },
      {
        q: 'هل تعارض الرغبة في طلب الدواء أو الجلسات العلاجية مبدأ المرونة النفسية؟',
        a: 'العكس تمامًا؛ الاستعانة بالمختصين والأدوات العلاجية المثبتة قرارٌ حكيم يبني الموارد اللازمة للتعافي.',
      },
    ],
    faqsEn: [
      {
        q: 'Can resilience still grow in someone shaped by severe past hardship?',
        a: 'Yes. Human emotional and neurological capacity retains real plasticity across life, particularly when safe relationships, practical skills, and appropriate professional therapy are available.',
      },
      {
        q: 'Does using therapy or prescribed medication contradict resilience?',
        a: 'The opposite. Seeking evidence-based care is a wise, courageous way to rebuild the stability that recovery requires.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-008', 'REF-T-016', 'REF-P-003', 'REF-P-006', 'REF-P-008', 'REF-E-001', 'REF-I-001'],
  },

  'M05.B01.C01.S01.A05': {
    articleId: 'M05.B01.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-035', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة عشرة (دراسة تحليلية): يقدّم مستويات الوقاية النفسية (الأولية والثانوية والثالثية) وعوامل الحماية اليومية اليومية والمجتمعية، مع إقرار صريح بأن الوقاية تقلل المخاطر ولا تمنع كل اضطراب منعًا مطلقًا.',
    editorialNoteEn:
      'Phase 18 authoring (analytical study): presents primary, secondary, and tertiary mental health prevention alongside everyday protective factors—honestly stating that prevention lowers risk without guaranteeing immunity from illness.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical and psychological reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية ونفسية ووقائية بشرية مستقلة حول مستويات الوقاية الثلاثة وحدود عوامل نمط الحياة مقارنة بالاضطرابات البيولوجية',
    ],
    openVerificationItemsEn: [
      'Independent human medical and preventive-psychiatry review of prevention tiers and lifestyle limits relative to biological illness',
    ],
    sections: [
      {
        key: 'prevention_levels',
        headingAr: 'مستويات الوقاية النفسية الثلاثة',
        headingEn: 'The Three Levels of Mental Health Prevention',
        epistemicTag: 'P',
        bodyAr:
          'لا تقتصر الوقاية النفسية على نصائح الاسترخاء الفردية؛ بل تعتمد الصحة العامة والطب الوقائي تقسيمًا واضحًا لثلاثة مستويات متدرّجة تحفظ كرامة الإنسان وتقلّل الكلفة الشخصية والأسرية والمجتمعية:',
        bodyEn:
          'Preventive mental health reaches far beyond individual relaxation tips. Public health frameworks organize protection across three practical tiers:',
        bulletsAr: [
          'الوقاية الأولية: تعزيز عوامل الحماية قبل ظهور الأعراض، عبر التنشئة الآمنة، وجودة النوم، والحركة، والحماية من العنف والتنمر، والوعي الصحي في المدارس وأماكن العمل.',
          'الوقاية الثانوية: الاكتشاف المبكر والاستجابة السريعة حين تظهر علامات ضغط متكررة أو تغير واضح في المزاج أو النوم أو السلوك، قبل تفاقم المعاناة.',
          'الوقاية الثالثية: مساعدة المصاب باضطراب مشخص فعلًا على الحد من الانتكاسات، وصون استقلاليته وكرامته، واندماجه الكريم في العمل والأسرة والمجتمع عبر متابعة مهنية مستمرة.',
        ],
        bulletsEn: [
          'Primary prevention: strengthening protective buffers before illness emerges—safe parenting, sleep, physical activity, anti-bullying measures, and humane school or workplace conditions.',
          'Secondary prevention: early recognition and timely support when persistent shifts in sleep, mood, thinking, or functioning appear, before distress escalates.',
          'Tertiary prevention: helping someone living with an established disorder reduce relapse, protect dignity, and sustain meaningful life across family, work, and community through ongoing care.',
        ],
        citationIds: ['REF-P-002', 'REF-P-005'],
      },
      {
        key: 'daily_protective_buffers',
        headingAr: 'عوامل الحماية اليومية في ميزان الواقع لا المثالية',
        headingEn: 'Everyday Protective Buffers Grounded in Realism',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأدبيات الطبية والنفسية الرصينة إلى أن النوم المنتظم والنشاط البدني المعتدل والتغذية السليمة وتقليص العزلة والابتعاد عن المواد المخدرة والكحول وضبط التعرض للمحتوى المثير للهلع، كلّها تقلل القابلية للاضطراب وتدعم استقرار الدماغ والمزاج. ومع ذلك فإن الأمانة العلمية تقتضي قول الحقيقة بوضوح: الوقاية تقلّل المخاطر ولا تمنح حصانةً مطلقة؛ فالإنسان قد ينام جيدًا ويصلي ويحافظ على علاقاته ويظل عرضةً لاضطراب نفسي بفعل عوامل وراثية أو بيولوجية أو صدمات مفاجئة — تمامًا مثل من يمارس الرياضة ويظل عرضةً لمرض جسدي.',
        bodyEn:
          'Sound medical and psychological literature links steady sleep, moderate movement, balanced nutrition, avoiding addictive substances, curbing panic-inducing media overload, and sustaining human connection with stronger emotional regulation and lower vulnerability. Yet scientific honesty must be equally plain: protective habits lower risk—they never promise immunity. Someone can sleep soundly, eat well, pray sincerely, and still develop a psychiatric condition owing to biology, genetics, or sudden loss—just as a disciplined athlete can still develop a physical illness.',
        citationIds: ['REF-P-005', 'REF-T-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن إصابة شخص باضطراب نفسي دليل على أنه «قصّر في الوقاية» أو في الرياضة أو الذكر.',
      'حصر الوقاية النفسية في سلوكيات فردية مع تجاهل دور الأسرة والمدرسة والقانون وأماكن العمل.',
      'الاعتقاد بأن العافية النفسية تعني الاستغناء عن متابعة الطبيب بعد تحسن الأعراض مباشرة دون توجيه مهني.',
    ],
    misconceptionsEn: [
      'Treating the onset of mental illness as proof someone failed to exercise, sleep, or pray enough.',
      'Placing prevention exclusively on individuals while ignoring schools, workplaces, housing, and anti-abuse laws.',
      'Assuming preventive habits let patients abruptly stop prescribed follow-up without clinical guidance.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي ممارسة الرياضة وتحسين النوم لعلاج اكتئاب شديد أو وسواس قهري معطّل؟',
        a: 'لا. هذه العادات مساندة ومفيدة جدًا للصحة العامة وللوقاية، لكنها لا تغني عن التقييم الطبي والعلاج النفسي أو الدوائي المتخصص عند وجود اضطراب سريري واضح.',
      },
      {
        q: 'ما أبسط إجراء وقائي يومي يحمي الأسرة؟',
        a: 'حماية ساعات النوم الهادئ، وتوفير وقت استماع حقيقي يخلو من التوبيخ والهاتف، والإنصات الجاد للتغيرات المستمرة في مزاج الأبناء أو أفراد الأسرة دون سخرية.',
      },
    ],
    faqsEn: [
      {
        q: 'Are exercise and better sleep enough to treat severe depression or disabling obsessive-compulsive disorder?',
        a: 'No. Healthy routines meaningfully support recovery and overall brain health, yet they do not replace licensed psychotherapy or medical treatment for moderate or severe disorders.',
      },
      {
        q: 'What is one simple daily preventive habit that helps families?',
        a: 'Protecting quiet sleep, carving out phone-free time for judgment-free conversation, and noticing persistent mood or behavior shifts early with gentle curiosity rather than dismissal.',
      },
    ],
    refIds: ['REF-T-002', 'REF-P-002', 'REF-P-005', 'REF-I-001'],
  },

  'M05.B01.C01.S01.A06': {
    articleId: 'M05.B01.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-035', 'WRK-039', 'WRK-040', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة عشرة (بحث موسوعي): يستعرض النموذج الحيوي النفسي الاجتماعي والبعد الروحي القيمي لتعدد أسباب الصحة والاضطراب، ويفنّد بوضوح التفسيرات الأحادية والتفسيرات الخرافية غير المثبتة دون إهانة معتقدات الناس.',
    editorialNoteEn:
      'Phase 18 authoring (encyclopedic research): lays out the biopsychosocial framework alongside optional spiritual/meaning factors, respectfully dismantling single-cause reductionism and unverified supernatural diagnostic claims.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, and scriptural reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وشرعية بشرية مستقلة لقسم المعتقدات الاجتماعية المرتبطة بالحسد والسحر والمس وضمان الرصانة والإنصاف',
      'مراجعة علمية للتأكيد على عدم اختلاق أي نسب وراثية أو إحصاءات انتشار',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric and scriptural review of the respectful critique addressing envy, magic, and possession attributions',
      'Verification confirming zero fabricated heritability percentages or prevalence statistics',
    ],
    sections: [
      {
        key: 'multicausal_biopsychosocial',
        headingAr: 'تعدّد العوامل وتفاعلها: النموذج الحيوي النفسي الاجتماعي',
        headingEn: 'Interacting Causes: The Biopsychosocial Model',
        epistemicTag: 'P',
        bodyAr:
          'نادرًا ما يصدر الاضطراب النفسي عن سبب وحيد معزول؛ بل تشير الأدلة العلمية الحديثة في الطب النفسي وعلم الأعصاب المعرفي ومناهج البحث السلوكي إلى تفاعل معقد ومتغير بين ثلاث دوائر متداخلة — يضاف إليها في التجربة الإنسانية دور المعنى والقيم والروحانية بوصفه بُعدًا داعمًا ومؤثرًا في طريقة فهم المعاناة:',
        bodyEn:
          'Mental health conditions seldom arise from one isolated cause. Contemporary psychiatric, neuroscientific, and behavioral research consistently reflects a complex interplay across three core domains—joined in lived experience by meaning, ethics, and spirituality as ways people interpret adversity:',
        bulletsAr: [
          'العوامل الحيوية والطبية: الاستعدادات الوراثية المتعددة (دون أن تكون حتميةً بمفردها)، وكيمياء الدماغ وبنيته، واضطرابات النوم المزمنة، والأمراض العضوية كخلل الغدد، والآثار الجانبية لبعض الأدوية أو المواد المخدرة.',
          'العوامل النفسية والتاريخية: أنماط التفكير والتعامل مع التوتر، وخبرات الطفولة والأمان العاطفي، والصدمات والفقد، ومهارات تنظيم الانفعال وبناء المعنى.',
          'العوامل الاجتماعية والاقتصادية: جودة العلاقات والدعم الأسري، وضغوط الفقر والبطالة والديون والنزوح والحروب، والتعرض للتمييز أو التنمر أو العنف المنزلي، وسهولة الوصول إلى الرعاية الصحية المحترمة.',
        ],
        bulletsEn: [
          'Biological and medical factors: polygenic vulnerability (never lone destiny), neurobiology, chronic sleep disruption, systemic medical conditions such as endocrine disorders, and effects of certain medications or substances.',
          'Psychological and developmental factors: cognitive habits, stress-response patterns, early attachment and safety, bereavement or trauma, and emotion-regulation skills.',
          'Social and economic factors: family cohesion, poverty, unemployment, debt, displacement, violence, bullying, discrimination, and equitable access to respectful healthcare.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006'],
      },
      {
        key: 'rejecting_single_cause_reductionism',
        headingAr: 'الحذر من التفسيرات الأحادية التي تختزل الإنسان',
        headingEn: 'Guarding Against Single-Cause Reductionism',
        epistemicTag: 'P',
        bodyAr:
          'من أبرز عوائق الفهم العلمي الدقيق اختزال كل ألم نفسي في سبب واحد: كإلقاء كامل اللوم على الوراثة وحدها وإغلاق باب الأمل والعلاج النفسي، أو تحميل الوالدين مسؤولية مطلقة عن كل اضطراب يصيب ابنهما رغم تعقد العوامل الحيوية والبيئية، أو الجزم بوقوع «صدمة واحدة مكبوتة» دون تقييم سريري نزيه، أو ادّعاء أن تغيير نمط تفكير واحد يشفي كل مرض. ويكشف فحص حدود المعرفة العلمية أن كثيرًا من الآليات الدقيقة للاضطرابات النفسية ما زالت قيد البحث النشط والتحديث المستمر، مما يفرض التواضع العلمي ورفض الجزم القاطع.',
        bodyEn:
          'Reductionism damages both science and mercy. Attributing everything strictly to genetics ignores how therapy, safety, and environment matter; blaming parents wholly for a child’s illness inflicts cruel, inaccurate guilt; presuming an unverified "hidden single trauma" without careful evaluation misleads care; and promising one mindset shift cures severe illness breeds despair.\n\nHonest scientific literacy admits that many precise neurobiological and developmental mechanisms remain under active investigation—calling for intellectual humility instead of sweeping slogans.',
        citationIds: ['REF-P-006', 'REF-P-009'],
      },
      {
        key: 'cultural_and_supernatural_attributions',
        headingAr: 'قراءة مسؤولة للمعتقدات المرتبطة بالحسد والسحر والمس وضعف التدين',
        headingEn: 'Respectfully Examining Envy, Magic, Possession, and Weak-Faith Attributions',
        epistemicTag: 'I',
        bodyAr:
          'تنتشر في كثير من المجتمعات — ولا سيما عند غياب التثقيف الطبي — تفسيرات تعزو الاكتئاب أو القلق الشديد أو الوسواس أو الهلاوس تلقائيًا إلى ضعف التدين أو الحسد أو السحر أو المس. ولا يُجدي التعامل مع هذه القناعات بالسخرية أو الاستعلاء؛ بل يجب التفريق بأدب وعلم بين الإيمان العام بالغيب كعقيدة دينية، وبين استعماله كتشخيص طبي يفسّر الأعراض الجسدية والنفسية.\n\nالقاعدة الطبية والشرعية المسؤولة هي أن الأعراض النفسية والعصبية تُفحَص أولًا لدى أهل الاختصاص الطبي والنفسي؛ لأن كثيرًا من هذه الحالات له أسباب طبية ونفسية مفهومة وعلاجات موثقة تنقذ الإنسان من معاناة طويلة. كما يجب التحذير الصريح من استغلال آلام المرضى وأسرهم ماديًا أو عاطفيًا من قبل غير المختصين، أو منع المريض من دوائه وعلاجه باسم الرقية أو الأعشاب غير المثبتة. وتبقى الممارسات الإيمانية المباحة — لمن يطمئن إليها — رافدًا روحيًا لطيفًا يساند الرعاية ولا يعتدي على اختصاص الطب ولا يؤخره.',
        bodyEn:
          'Where accurate mental health literacy is scarce, communities often default to explaining severe depression, panic, obsessive thoughts, or hallucinations as weak faith, envy, sorcery, or possession. Mocking sincere beliefs alienates hurting families; yet scientific and ethical honesty demands a clear distinction between general religious belief in the unseen and turning supernatural claims into medical diagnoses.\n\nSound clinical and ethical stewardship begins with qualified medical and psychiatric assessment, because numerous psychiatric and neurological conditions carry recognizable causes and effective, evidence-based treatments. Equally crucial is warning against financial or emotional exploitation by unqualified practitioners, and never discouraging prescribed medication or therapy in favor of unverified herbs or rituals. Legitimate faith practices—for patients who welcome them—remain gentle spiritual companionship, never replacements for medical care.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-P-008', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الربط التلقائي بين الأعراض النفسية كالأرق والاكتئاب والهلوسة وبين السحر أو المس أو ضعف الإيمان.',
      'تحميل الأسرة أو التربية وحدها كامل سبب أي اضطراب نفسي يظهر لدى أحد أبنائها.',
      'اختزال الاضطرابات النفسية في «نقص كيميائي واحد» فقط وإهمال الأبعاد النفسية والاجتماعية والبيئية.',
      'قبول التأخير الطويل في الفحص الطبي بحجة تجربة وصفات أو جلسات غير طبية أولًا.',
    ],
    misconceptionsEn: [
      'Automatically equating insomnia, depression, obsessions, or hallucinations with envy, magic, possession, or weak faith.',
      'Blaming parenting alone for every psychiatric condition emerging in a child or adult.',
      'Reducing mental disorders solely to a single chemical flaw while disregarding stress, trauma, and social reality.',
      'Delaying professional medical evaluation in order to try unverified remedies first.',
    ],
    faqsAr: [
      {
        q: 'إذا لم أكن أعاني من أي صدمة واضحة، فهل يعني ذلك أنني لا أستطيع أن أصاب باضطراب نفسي؟',
        a: 'لا. قد تنشأ اضطرابات نفسية نتيجة تفاعل الاستعداد الوراثي والبيولوجي وضغوط متراكمة أو اضطرابات نوم أو أمراض جسدية دون حادثة صادمة واحدة بارزة.',
      },
      {
        q: 'كيف أنصح قريبًا مقتنعًا بأن معاناته مجرد حسد أو مس ويرفض الطبيب؟',
        a: 'تحدث باحترام وهدوء دون استهزاء بمعتقداته، ثم وضّح أن الفحص الطبي والنفسي خطوة احتياطية مشروعة لا تعارض الدعاء أو الإيمان، كما نفعل عند ارتفاع الحرارة أو آلام الصدر، واعرض مرافقته في الزيارة الأولى.',
      },
    ],
    faqsEn: [
      {
        q: 'Can someone develop a mental disorder without experiencing one dramatic trauma?',
        a: 'Yes. Disorders often emerge from interacting biological predispositions, chronic accumulated stress, sleep disruption, or medical illness without any single dramatic traumatic event.',
      },
      {
        q: 'How can a family gently encourage a relative who attributes symptoms solely to envy or possession to see a doctor?',
        a: 'Speak with respect rather than ridicule. Frame medical assessment as responsible stewardship that never conflicts with prayer—just like evaluating fever or chest pain—and offer to accompany them to the first appointment.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-I-001'],
  },

  'M05.B01.C01.S01.A07': {
    articleId: 'M05.B01.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-041', 'WRK-039', 'WRK-040', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة عشرة (بحث موسوعي — بوابة السلامة والإحالة للكتاب الأول): يوضح مؤشرات طلب التقييم المتخصص، والتمييز الواضح بين التثقيف النفسي والعلاج النفسي والتدخل الطبي، وأدوار الطبيب النفسي والأخصائي والمعالج المؤهل، مع ضوابط السلامة الصارمة لحالات الأزمات وإيذاء النفس وفق إرشادات منظمة الصحة العالمية والرابطة الدولية للوقاية من الانتحار لعام ٢٠٢٣.',
    editorialNoteEn:
      'Phase 18 authoring (encyclopedic research — Book 1 safety & help-seeking gateway): lays out clear indicators for evaluation, separates psychoeducation, psychotherapy, and medical intervention, clarifies clinician roles, and delivers safe crisis/emergency messaging aligned with WHO/IASP 2023 guidance (REF-E-002).',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية الطارئة والنفسية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human emergency-psychiatric, psychological, and scriptural reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وسريرية بشرية مستقلة لمؤشرات الإحالة العاجلة وغير العاجلة والتأكد من خلو النص من أي إيحاءات ضارة حول الأزمات',
      'التأكيد المستمر على أن أرقام الطوارئ المحلية تختلف باختلاف البلد دون اختلاق أرقام عامة موحدة',
    ],
    openVerificationItemsEn: [
      'Independent human clinical psychiatric review of routine vs. urgent escalation criteria and WHO/IASP safe-messaging compliance',
      'Note that emergency contact numbers vary by country; zero fabricated universal hotlines included',
    ],
    sections: [
      {
        key: 'clear_help_seeking_signs',
        headingAr: 'متى يصبح طلب التقييم المتخصص خطوة حكيمة؟',
        headingEn: 'Clear Indicators That Professional Evaluation Is Warranted',
        epistemicTag: 'P',
        bodyAr:
          'لا ينتظر الإنسان الحكيم حتى تنهار حياته بالكامل ليفحص قلبه أو بصره، وكذلك ينبغي في الصحة النفسية. ومن أبرز المؤشرات العامة التي تستدعي استشارة مختص مؤهل للتقييم المتكامل:',
        bodyEn:
          'People do not wait for total collapse to have their heart or vision examined; mental health deserves the same timely respect. General indicators warranting a comprehensive professional evaluation include:',
        bulletsAr: [
          'استمرار الضيق أو تغير المزاج أو القلق الشديد مدةً تمتد أسابيع دون تحسّن رغم الراحة والمساندة الأسرية.',
          'تراجع ملموس في القدرة على أداء العمل أو الدراسة أو العناية الشخصية أو رعاية الأسرة.',
          'تغيّرات حادة ومستمرة في النوم أو الشهية أو مستوى الطاقة، أو أعراض جسدية متكررة لا يفسّرها الفحص العضوي المبدئي.',
          'الانسحاب التدريجي من العلاقات والأنشطة التي كانت مهمةً ومحبوبةً للإنسان، أو سيطرة أفكار متكررة ومزعجة يصعب إسكاتها وتدفع إلى طقوس مرهقة.',
          'لجوء الإنسان إلى مواد مؤذية أو سلوكيات قهرية أو مخاطرة متزايدة للتخفيف من الألم الداخلي.',
        ],
        bulletsEn: [
          'Persistent distress, severe worry, or mood change lasting weeks without easing despite rest and family support.',
          'Noticeable decline in carrying out work, studies, basic self-care, or household responsibilities.',
          'Sustained sharp shifts in sleep, appetite, or energy—or recurring physical complaints without clear medical explanation after initial exam.',
          'Progressive withdrawal from valued people and activities, or intrusive repetitive thoughts driving exhausting rituals.',
          'Turning toward substances, compulsive behaviors, or heightened risk-taking to dull internal pain.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'care_types_and_roles',
        headingAr: 'الفارق بين التثقيف والعلاج النفسي والتدخل الطبي — ومن الذي تراجعه؟',
        headingEn: 'Psychoeducation, Psychotherapy, Medication, and Clinician Roles',
        epistemicTag: 'P',
        bodyAr:
          'كثيرًا ما يتردّد الإنسان في طلب العون لأنه لا يعرف الفرق بين أنواع الرعاية أو بين التخصصات المهنية. وتوضيح الصورة يزيل كثيرًا من الحيرة والقلق:',
        bodyEn:
          'Hesitation often stems from not knowing who does what. Clarity removes unnecessary confusion:',
        bulletsAr: [
          'التثقيف النفسي: معلومات علمية موثوقة تشرح طبيعة الضغوط والأعراض وكيفية التعامل الأولي معها، وهو الدور الذي تؤديه هذه الموسوعة؛ لكنه لا يُعدّ علاجًا سريريًا ولا تشخيصًا فرديًا.',
          'العلاج النفسي: جلسات منظمة قائمة على الدليل يقودها مختص مرخّص لبناء مهارات تنظيم التفكير والانفعال والعلاقات ومعالجة آثار الأزمات.',
          'التدخل الطبي النفسي: تقييم طبي شامل قد يتضمن استبعاد أسباب عضوية، أو وصف أدوية نفسية عند ثبوت الحاجة الطبية ومتابعة آثارها؛ ولا يجوز أبدًا تعديل دواء أو إيقافه أو بدؤه دون إشراف الطبيب المعالج.',
          'الطبيب النفسي: طبيب بشري متخصص في الطب النفسي، مخوّل بالتقييم الطبي والتشخيص وصرف الأدوية ومتابعة الحالات المعقدة والخطيرة.',
          'الأخصائي النفسي السريري والمعالج المؤهل: مختصون مدربون على التقييم النفسي القياسي وتقديم جلسات العلاج النفسي وفق ترخيص بلدهم ونطاق اختصاصهم؛ وكثيرًا ما تتكامل الأدوار بين الطبيب والأخصائي في فريق رعاية واحد.',
        ],
        bulletsEn: [
          'Psychoeducation: reliable general information explaining stress, symptoms, and supportive habits—the scope of this encyclopedia, never individual diagnosis or therapy.',
          'Psychotherapy: structured, evidence-based sessions led by a licensed clinician to address thinking patterns, emotion regulation, relationships, and recovery from hardship.',
          'Medical psychiatric intervention: comprehensive medical evaluation that may rule out physical illness and, when clinically indicated, prescribe and monitor medication. Never start, adjust, or discontinue prescribed medication without the treating physician.',
          'Psychiatrist: a licensed medical doctor specializing in mental health, authorized to evaluate physical/psychiatric causes, diagnose, prescribe medication, and coordinate complex or severe care.',
          'Clinical psychologist and licensed therapist: trained professionals qualified to conduct psychological assessment and deliver psychotherapy within their country’s licensing scope—frequently collaborating closely with physicians.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'crisis_and_self_harm_safety',
        headingAr: 'إرشاد آمن في حالات الأزمات وأفكار إيذاء النفس أو الانتحار',
        headingEn: 'Safe Guidance for Crises and Thoughts of Self-Harm or Suicide',
        epistemicTag: 'E',
        bodyAr:
          'تستحق أي عبارة أو فكرة تتعلق بإيذاء النفس أو إنهاء الحياة — أو بتهديد سلامة الآخرين — استماعًا جادًا ورحيمًا وفوريًا، خاليًا تمامًا من التوبيخ أو الاستخفاف أو التشكيك أو إلقاء اللوم. ولا ينبغي أبدًا تأجيل التعامل مع هذه الإشارات أو الاكتفاء بنقاش عابر أو بالاعتماد على قراءة مقال؛ فقراءة الموسوعة ليست بديلًا عن التدخل الطبي العاجل.\n\nعند وجود خطر وشيك على السلامة الشخصية أو سلامة الآخرين، يجب التواصل فورًا مع خدمات الطوارئ المحلية أو التوجه إلى أقرب قسم طوارئ أو مستشفى مجهّز، مع إبلاغ شخص موثوق من الأسرة أو الأصدقاء ليبقى قريبًا ومساندًا حتى يصل الدعم المختص. ويُلتزم هنا تمامًا بإرشادات الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والرابطة الدولية للوقاية من الانتحار (تحديث عام ٢٠٢٣)، فلا تُذكر أي طرق أو وسائل أو تفاصيل تنفيذية لإيذاء النفس بأي حال، بل يُركَّز على الأمان والمرافقة وتيسير الوصول إلى الرعاية العاجلة.',
        bodyEn:
          'Any thought or statement involving self-harm, ending one’s life, or danger to others deserves immediate, calm, compassionate attention—never scolding, mockery, disbelief, or blame. Reading an encyclopedia article can never substitute for urgent crisis intervention.\n\nWhen imminent danger exists to yourself or someone else, contact your local emergency services immediately or go to the nearest hospital emergency department, and reach out to a trusted family member or friend who can stay present until professional help arrives. Strictly following safe-messaging guidance issued by the World Health Organization and the International Association for Suicide Prevention (2023 update), this encyclopedia never describes methods, means, or details of self-harm; its commitment rests entirely on safety, respectful presence, and swift connection to urgent care.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
      {
        key: 'courage_to_ask_for_help',
        headingAr: 'طلب العون شجاعة وفروسية لا ضعف وهزيمة',
        headingEn: 'Asking for Help Is Moral Courage, Not Defeat',
        epistemicTag: 'I',
        bodyAr:
          'يتعطل كثير من الناس سنوات طويلة عن تلقي مساعدة تنقذ حياتهم وعلاقاتهم بسبب خجل اجتماعي أو خشية أن يُقال عنهم «ضعيف». هنا يتجلى المعنى الأصيل للفروسية والزهد في هذه الموسوعة: أن يتحرر المرء من خوف كلام الناس، وأن يتحلى بالصدق والشجاعة للاعتراف بأنه يحتاج إلى سند، ثم يشارك في خطة رعايته بوعي وكرامة، مع احترام حقه الكامل في السرية المهنية والخصوصية. وطلب المساعدة الطبية والنفسية ينسجم مع هدي التداوي المشروع، وهو أحد أرفع أشكال الوفاء للذات وللأسرة.',
        bodyEn:
          'Fear of gossip keeps countless people suffering silently for years from treatable distress. Here courage and inner freedom meet in lived practice: letting go of fear over what others might say, naming pain honestly, stepping into care with dignity, and expecting strict professional confidentiality. Seeking legitimate psychological or medical help honors both oneself and one’s family.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن طلب الطبيب النفسي يعني أن الإنسان «جنّ» أو فقد أهليته الكاملة.',
      'التعامل مع أحاديث إيذاء النفس على أنها «مجرد لفت انتباه» وتجاهلها أو توبيخ قائلها.',
      'الخلط بين الأخصائي النفسي والطبيب النفسي، أو قبول تشخيص ووصفات دوائية من غير مرخصين.',
      'إيقاف الدواء النفسي فجأة بمجرد الشعور ببعض التحسن دون الرجوع إلى الطبيب المتابع.',
    ],
    misconceptionsEn: [
      'Believing seeing a psychiatrist means losing sanity or full personal capacity.',
      'Dismissing talk of self-harm as "just seeking attention" or reacting with anger and scolding.',
      'Confusing licensed therapists with prescribing physicians, or taking prescriptions from unqualified sources.',
      'Stopping prescribed psychiatric medication abruptly upon early improvement without consulting the treating physician.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أختار طبيبًا نفسيًا أم أخصائيًا نفسيًا أولًا؟',
        a: 'إذا كانت الأعراض شديدة أو مفاجئة أو تشمل تغيرات جسدية كبيرة أو اضطرابًا حادًا في النوم أو أفكارًا تهدد السلامة، فالبداية بطبيب نفسي أو طبيب رعاية أولية لتقييم طبي شامل هي الأنسب. أما في الضغوط الممتدة ومهارات التنظيم والعلاقات فكلاهما مدخل سليم، وكثيرًا ما يعملان بالتكامل.',
      },
      {
        q: 'كيف أطمئن إلى أن المختص الذي أراجعه مناسب ومؤتمن؟',
        a: 'تحقّق من ترخيصه المهني الرسمي في بلدك، ومن وضوح اتفاق السرية المهنية (مع حدودها القانونية عند الخطر الوشيك)، ومن شعورك بالاحترام والأمان وعدم الاستغلال أو الوعد السحري بالشفاء الفوري.',
      },
      {
        q: 'ماذا أفعل لو أخبرني أحد المقربين بأفكار إيذاء نفس خطيرة الآن؟',
        a: 'استمع بهدوء دون لوم أو جدال، ولا تتركه وحده إن كان الخطر وشيكًا، وتواصل فورًا مع خدمات الطوارئ المحلية أو أقرب مستشفى طوارئ، وأبلغ بالغًا أو فردًا موثوقًا من الأسرة لمساندته بأمان.',
      },
    ],
    faqsEn: [
      {
        q: 'Should I book with a psychiatrist or a psychologist first?',
        a: 'When symptoms are severe, sudden, involve major sleep or physical disruption, or raise safety concerns, beginning with a psychiatrist or primary-care physician ensures thorough medical evaluation. For ongoing coping, relationship strain, or stress patterns, either licensed clinician is a sound starting point, and both frequently collaborate.',
      },
      {
        q: 'How can I tell if a practitioner is trustworthy and qualified?',
        a: 'Check official licensure in your jurisdiction, expect clear explanation of confidentiality (including legal safety exceptions), and look for respectful collaboration free of humiliation, exploitation, or magical guarantees.',
      },
      {
        q: 'What should I do if someone close tells me they are having serious thoughts of self-harm right now?',
        a: 'Listen calmly without blame or argument. Do not leave them alone if danger appears imminent. Contact your local emergency services or go to the nearest emergency department right away, and bring in a trusted family member or adult to help keep them safe.',
      },
    ],
    refIds: ['REF-S-001', 'REF-P-001', 'REF-P-002', 'REF-P-008', 'REF-E-002', 'REF-I-001'],
  },
};
