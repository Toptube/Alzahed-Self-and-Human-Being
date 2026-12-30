# ZAHED Phase 43 Bullet Structure Audit — v43.0.0

## Root Cause & Resolution

Two Volume 5 articles contained 3 inline `• ` bullet lines directly inside `bodyAr` and `bodyEn`. Because `ArticleReader.tsx:302` and `ZahedBookReader.tsx:710` render `bodyAr`/`bodyEn` inside plain `<p>` tags without `whitespace-pre-line`, inline bullets collapsed visually into running prose and inflated `bodyNoBullets` counts.

In v43, all 3 inline bullet lines in BOTH AR and EN were extracted verbatim into `bulletsAr`/`bulletsEn` (zero content loss, zero duplication), where both readers render semantic `<ul><li>` items.

- **Global scan across all 332 published articles:** **0** remaining inline bullet glyphs (`•`, `▪`, `◦`, `‣`, `●`, `■`).
- **Dual-Reader SSR verification:** Verified semantic `<li ...>` output and absence of raw `•` in both `ArticleReader` and `ZahedBookReader` for AR and EN.

## `M05.B06.C01.S01.A05` — Section `urgent_emergency_and_warning_signs`

- **Arabic bullets:** `2` → `5` (3 inline `• ` lines moved out of `bodyAr`)
- **English bullets:** `2` → `5` (3 inline `• ` lines moved out of `bodyEn`)

### `bodyAr` Before
```text
لا تحلّ هذه المقالة ولا أي محتوى قرائي أبدًا محل المساعدة المهنية الفورية. فإذا كان هناك خطر وشيك على النفس أو حديث صريح عن الرغبة في إنهاء الحياة أو عدم القدرة على البقاء آمنًا، فالمطلوب الآن فورًا ودون تردد:

• التواصل العاجل مع خدمات الطوارئ المحلية أو التوجه إلى أقرب قسم طوارئ طبي أو مستشفى.
• عدم ترك الشخص وحده إذا كان بقاؤك معه آمنًا للموجودين، والتحدث معه بنبرة هادئة ودافئة خالية من اللوم أو الجدال.
• إبعاد أي مصدر خطر محتمل فقط إن كان ذلك آمنًا، وإشراك شخص بالغ موثوق ومختص طبي دون الاكتفاء بالوعود السرية بالكتمان.

وتشمل مؤشرات الحاجة المبكرة للاهتمام والتقييم المهني: الشعور باليأس العميق أو أن الإنسان عبء على غيره، والانسحاب المفاجئ من الأسرة والأصدقاء، وتوديع الآخرين أو التغير الحاد في النوم والمزاج، أو تصاعد الشعور بالعجز وعدم وجود مخرج. ويدعو المختصون إلى الاستماع الرحيم وسؤال المتألم بلطف مباشر ومساعدته في الوصول إلى طبيب نفسي أو أخصائي مؤهل.
```

### `bodyAr` After
```text
لا تحلّ هذه المقالة ولا أي محتوى قرائي أبدًا محل المساعدة المهنية الفورية. فإذا كان هناك خطر وشيك على النفس أو حديث صريح عن الرغبة في إنهاء الحياة أو عدم القدرة على البقاء آمنًا، فالمطلوب الآن فورًا ودون تردد هو تطبيق خطوات الأمان العاجلة المبيّنة في القائمة التالية. وتشمل مؤشرات الحاجة المبكرة للاهتمام والتقييم المهني: الشعور باليأس العميق أو أن الإنسان عبء على غيره، والانسحاب المفاجئ من الأسرة والأصدقاء، وتوديع الآخرين أو التغير الحاد في النوم والمزاج، أو تصاعد الشعور بالعجز وعدم وجود مخرج. ويدعو المختصون إلى الاستماع الرحيم وسؤال المتألم بلطف مباشر ومساعدته في الوصول إلى طبيب نفسي أو أخصائي مؤهل.
```

### `bulletsAr` After (5 items)
1. التواصل العاجل مع خدمات الطوارئ المحلية أو التوجه إلى أقرب قسم طوارئ طبي أو مستشفى.
2. عدم ترك الشخص وحده إذا كان بقاؤك معه آمنًا للموجودين، والتحدث معه بنبرة هادئة ودافئة خالية من اللوم أو الجدال.
3. إبعاد أي مصدر خطر محتمل فقط إن كان ذلك آمنًا، وإشراك شخص بالغ موثوق ومختص طبي دون الاكتفاء بالوعود السرية بالكتمان.
4. رسالة لمن يمر بأزمة الآن: ألمك حقيقي لكنك لست وحدك ولا يتعين عليك حمله صامتًا؛ تواصل الآن مع شخص موثوق أو أقرب مستشفى أو خدمة طوارئ محلية فالدعم العاجل ينقذ الحياة.
5. تمييز ضروري للمقربين: السؤال الهادئ والمهتم عن سلامة شخص متألم لا يزرع الفكرة في ذهنه كما تُظهر الأبحاث، بل يفتح نافذة أمان للتحدث وطلب الرعاية.

### `bodyEn` Before
```text
This entry—and any written resource—never substitutes for immediate professional help. Whenever imminent risk exists, or someone voices intent to end their life or feels unable to stay safe, act right away:

• Contact local emergency services or go immediately to the nearest hospital emergency department.
• Do not leave the person alone if staying is safe for those present; speak with calm warmth free of lectures, blame, or debate.
• Engage a trusted adult and medical professionals rather than agreeing to keep acute danger a secret.

Earlier cues calling for caring attention and professional evaluation include deep hopelessness or feeling like a burden, sudden withdrawal from family and friends, unusual farewells, sharp shifts in sleep or mood, or feeling trapped without a way out. Clinicians emphasize compassionate listening, calm direct inquiry, and connecting promptly with a psychiatrist or licensed therapist.
```

### `bodyEn` After
```text
This entry—and any written resource—never substitutes for immediate professional help. Whenever imminent risk exists, or someone voices intent to end their life or feels unable to stay safe, act right away using the urgent safety steps listed below. Earlier cues calling for caring attention and professional evaluation include deep hopelessness or feeling like a burden, sudden withdrawal from family and friends, unusual farewells, sharp shifts in sleep or mood, or feeling trapped without a way out. Clinicians emphasize compassionate listening, calm direct inquiry, and connecting promptly with a psychiatrist or licensed therapist.
```

### `bulletsEn` After (5 items)
1. Contact local emergency services or go immediately to the nearest hospital emergency department.
2. Do not leave the person alone if staying is safe for those present; speak with calm warmth free of lectures, blame, or debate.
3. Engage a trusted adult and medical professionals rather than agreeing to keep acute danger a secret.
4. If you are in distress right now: your pain is real, yet you do not have to carry it alone in silence; reach out immediately to someone you trust, the nearest emergency room, or local emergency services—urgent care saves lives.
5. Key fact for loved ones: asking calmly and compassionately whether a distressed person feels safe does not plant suicidal ideas; research shows it opens a lifeline to talk and seek help.

---

## `M05.B06.C02.S01.A01` — Section `three_layers_of_stigma`

- **Arabic bullets:** `0` → `3` (3 inline `• ` lines moved out of `bodyAr`)
- **English bullets:** `0` → `3` (3 inline `• ` lines moved out of `bodyEn`)

### `bodyAr` Before
```text
ليست الوصمة مجرد كلمة قاسية تُقال في مجلس عابر؛ بل هي منظومة أحكام نمطية وتمييز وإقصاء تجعل الإنسان يخجل من ألمه ويخفي حاجته إلى العلاج حتى تتفاقم معاناته. وتُميّز أبحاث الصحة العامة وعلم النفس الاجتماعي بين ثلاث طبقات مترابطة:

• الوصمة المجتمعية: تصوير المرضى النفسيين بالضعف أو الجنون أو الخطر، وربط الاضطرابات تلقائيًا بضعف الإيمان أو سوء التربية أو الحسد والسحر.
• الوصمة الذاتية: حين يتشرب المتألم هذه النظرة القاسية فيحتقر نفسه ويتردد في زيارة الطبيب أو الإفصاح عن تعبه.
• الوصمة الهيكلية والمؤسسية: ضعف التغطية العلاجية، ونقص العيادات المتاحة، والتمييز في فرص العمل والتعليم، والإجراءات التي تعاقب الموظف إذا طلب إجازة علاج نفسي بينما تحترم الإجازة الجسدية.
```

### `bodyAr` After
```text
ليست الوصمة مجرد كلمة قاسية تُقال في مجلس عابر؛ بل هي منظومة أحكام نمطية وتمييز وإقصاء تجعل الإنسان يخجل من ألمه ويخفي حاجته إلى العلاج حتى تتفاقم معاناته. وتُميّز أبحاث الصحة العامة وعلم النفس الاجتماعي بين ثلاث طبقات مترابطة تتضح عناصرها في القائمة التالية، وكل طبقة منها تغذي الأخرى وتطيل الفجوة بين بداية المعاناة وطلب المساعدة الطبية المتخصصة.
```

### `bulletsAr` After (3 items)
1. الوصمة المجتمعية: تصوير المرضى النفسيين بالضعف أو الجنون أو الخطر، وربط الاضطرابات تلقائيًا بضعف الإيمان أو سوء التربية أو الحسد والسحر.
2. الوصمة الذاتية: حين يتشرب المتألم هذه النظرة القاسية فيحتقر نفسه ويتردد في زيارة الطبيب أو الإفصاح عن تعبه.
3. الوصمة الهيكلية والمؤسسية: ضعف التغطية العلاجية، ونقص العيادات المتاحة، والتمييز في فرص العمل والتعليم، والإجراءات التي تعاقب الموظف إذا طلب إجازة علاج نفسي بينما تحترم الإجازة الجسدية.

### `bodyEn` Before
```text
Stigma is more than a cruel passing remark; it is an interlocking web of stereotypes, shame, and exclusion that forces people to hide real distress until suffering escalates. Public-health and psychology research distinguish three connected layers:

• Public stigma: casting people with mental health conditions as weak, defective, or dangerous, or automatically blaming low faith, bad parenting, envy, or magic.
• Self-stigma: when distressed individuals internalize those harsh judgments, feeling ashamed to speak up or step into a clinic.
• Structural stigma: inadequate care coverage, scarce accessible clinics, workplace or school discrimination, and policies penalizing mental-health leave while honoring physical-health leave.
```

### `bodyEn` After
```text
Stigma is more than a cruel passing remark; it is an interlocking web of stereotypes, shame, and exclusion that forces people to hide real distress until suffering escalates. Public-health and psychology research distinguish three connected layers summarized below, each reinforcing the others and lengthening the painful delay between symptom onset and qualified care.
```

### `bulletsEn` After (3 items)
1. Public stigma: casting people with mental health conditions as weak, defective, or dangerous, or automatically blaming low faith, bad parenting, envy, or magic.
2. Self-stigma: when distressed individuals internalize those harsh judgments, feeling ashamed to speak up or step into a clinic.
3. Structural stigma: inadequate care coverage, scarce accessible clinics, workplace or school discrimination, and policies penalizing mental-health leave while honoring physical-health leave.

