# وثيقة جاهزية الدمج في موسوعة الزاهد الإسلامية الشاملة (`ZAHED_PARENT_ENCYCLOPEDIA_INTEGRATION_READINESS_v39.md`)

**الموسوعة الفرعية:** موسوعة النفس والإنسان في الإسلام — الزاهد (`ZAHED-PSY`)
**المشروع الأم:** موسوعة الزاهد الإسلامية الشاملة (`Zahed Comprehensive Islamic Encyclopedia`)
**إصدار المخطط:** `39.0.0` · **الحالة:** **جاهز تعاقديًا للدمج المرحلي — لم يُنفَّذ الدمج النهائي بعد**

## 1. عقد الهوية والمعرفات الثابتة (`PARENT_INTEGRATION_SCHEMA_V39`)

المصدر البرمجي: `src/data/qualityStandardV39.ts` (سطر `319–338`).

| الخاصية | القيمة المعتمدة |
| :--- | :--- |
| `subEncyclopediaCode` | `'ZAHED-PSY'` |
| `parentProjectNameAr` | `'موسوعة الزاهد الإسلامية الشاملة'` |
| `parentProjectNameEn` | `'Zahed Comprehensive Islamic Encyclopedia'` |
| `schemaVersion` | `'39.0.0'` |
| `namespacePrefixRecommended` | `'PSY::'` |
| `verifiedExportFormat` | `'zahed-human-psychology-taxonomy-v39.json'` |
| `parentDbOrApiVerifiedInRepo` | `false` *(لا توجد قاعدة بيانات أو API للمشروع الأم داخل هذا المستودع)* |

### المعرفات المحظور تعديلها عند الدمج (`preserveImmutableKeys`)
- `article.id` (النمط الهرمي `M##.B##.C##.S##.A##` — `467` سجلًا ثابتًا)
- `volume.id` (`M01`–`M10` — `10` مجلدات)
- `book.id` (`M##.B##` — `51` كتابًا)
- `reference.id` (`REF-Q-*`, `REF-S-*`, `REF-T-*`, `REF-P-*`, `REF-E-*`, `REF-I-*` — `121` مرجعًا)
- `crossLink.sourceId` و`crossLink.targetId` (`304` روابط متقاطعة موثقة دون كسر أو تكرار)
- `governance.sensitivityLevel` (`high_sensitivity: 41`, `elevated: 68`, `standard: 358`)
- `governance.institutionalEndorsement` (`'none'` حاليًا)
- `audit.cycleCompletedAt` (تاريخ إتمام دورة الـ 16 خطوة الداخلية)

عند الاستيعاب داخل قاعدة المشروع الأم، يُوصى بتطبيق البادئة `PSY::` على طبقة التوجيه/الفهرسة الخارجية فقط (مثال: `PSY::M01.B02.C01.S01.A01`) مع إبقاء الحقل الأصلي `id` دون تغيير لضمان سلامة الروابط الداخلية وبصمات `SHA-256`.

## 2. عقد التصدير الرسمي (`zahed-human-psychology-taxonomy-v39.json`)

- **الحجم الفعلي:** `14,946,377` بايت
- **`SHA-256`:** `002b7c4bbf7add2aecb1e18732616c27a4fc20201ae62018185970af40ce5bc1`
- **عدد المفاتيح العليا:** **`34`** مفتاحًا (ارتفاعًا من `31` في `v38.0.0`، **`0` مفاتيح مفقودة**):
  `schemaVersion`, `project`, `parentProject`, `exportedAt`, `qualityStandardV37`, `qualityStandardV39`, `multilingualReadinessV39`, `editorialLifecyclePolicyV39`, `stats`, `governance`, `articleGovernanceRegistry`, `ethicalCompass`, `overlapMatrix`, `overlapAudit`, `compassionAxis`, `knightEthicsStudyFrame`, `heavyEntriesAudit14`, `a01DraftEvaluation`, `m01SourceMap`, `m01B01AuthoringPlan`, `m01B01ReviewLog`, `m04AuthoringPlan`, `m05AuthoringPlan`, `m06AuthoringPlan`, `internal16StepCycle`, `internalPublicationLog`, `scholars`, `scholarWorks`, `internalBooks`, `selectedHeritageTexts`, `guidedReadingPath`, `references`, `authoredArticles`, `volumes`.

## 3. عقد الجودة المرن (`qualityProfileV39?`)

يدعم نوع `FullArticleContent` حقلًا اختياريًا `qualityProfileV39?: ArticleQualityProfileV39` يربط كل مقالة معالَجة بملف قياس مرن بدل رقم موحّد:
- `encyclopedicType`: `'foundational' | 'major' | 'subtopic' | 'focused' | 'intro_definition'`
- `targetMinWords` (`bodyNoBullets` لكل لغة): `foundational: 900`, `major: 800`, `subtopic: 600`, `focused: 600`, `intro_definition: 600`
- `targetMaxWords`: `foundational: 1200+`, `major: 1200`, `subtopic: 900`, `focused: 750`, `intro_definition: 900`
- `importanceAr/En`, `scopeAr/En`, `sizeRationaleAr/En`

## 4. عقد التعدد اللغوي المستقل (`contentByLang?`)

يدعم نوع `FullArticleContent` خانة `contentByLang?` لتخزين اللغات بشكل مستقل عند التوسع المستقبلي دون كسر التوافق مع الحقول الحالية:
- `ar`: النص المرجعي الأصلي المؤلَّف مباشرة بالعربية (`332` مقالة، مراجعة بشرية: `0`)
- `en`: نسخة محتوى مستقلة وموازية (`332` مقالة، مراجعة بشرية: `0`)
- `tr, id` (الموجة 1)، `fr, es` (الموجة 2)، `de, nl, it` (الموجة 3): واجهة مترجمة فقط، **`0` مقالات محتوى**، ولا يجوز اعتبار ترجمة الواجهة ترجمة للمحتوى.

## 5. عقد قفل النزاهة (`locked-baseline-v39.json`)

- **الملف:** `scripts/locked-baseline-v39.json` (`44,264` بايت، `SHA-256: 10dd726ea310220061f41db90c252ec23d7bb15519dacf8c3467a8425e50393e`).
- **المدخلات المختومة:** **`215`** مقالة منشورة داخليًا (`190` غير ممسوسة من `v38` + `24` الدفعة `2B` + `1` المسودة المحسومة `M08.B02.C01.S01.A01`).
- **خطوط الأساس التاريخية المحفوظة:** `v29, v31, v32, v33, v34, v35, v36, v37, v38` محفوظة كما هي دون أي تعديل على ملفات JSON الخاصة بها.

## 6. قائمة التحقق المطلوبة قبل الدمج الفعلي في المشروع الأم

1. **[ ]** تهيئة مستودع Git/GitHub وربطه بالمستودع الأم (غير متاح حاليًا: `NO_GIT_REPO`).
2. **[ ]** مطابقة `zahed-human-psychology-taxonomy-v39.json` مع مخطط الاستيعاب الفعلي لقاعدة بيانات/API الموسوعة الأم والتحقق من عدم تعارض مفاتيح `REFERENCES_DB` (`REF-*`) و`SCH-*` و`WRK-*`.
3. **[ ]** الحفاظ على فصل المؤشرات الستة داخل واجهة المشروع الأم (عدم عرض `internal_editorial_published` كاعتماد مؤسسي أو إطلاق عام).
4. **[ ]** استبقاء آلية عرض صندوق الأمان السريري لكل مقال يحمل `sensitivityLevel: 'high_sensitivity'` (`41` مدخلًا).
5. **[ ]** إتمام المراجعة البشرية المتخصصة (الشرعية والطبية والنفسية والتاريخية واللغوية) قبل تفعيل `public_launch_readiness: true`.
6. **[ ]** التحقق البصري في متصفح فعلي (Chromium/Playwright) على المستويات الثلاثة (سطح المكتب، لوحي، جوال) لكل من RTL وLTR قبل النشر.
