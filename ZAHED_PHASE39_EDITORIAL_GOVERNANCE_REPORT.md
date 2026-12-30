# تقرير الحوكمة التحريرية ودورة الحياة (`ZAHED_PHASE39_EDITORIAL_GOVERNANCE_REPORT.md`)

**الإصدار:** `39.0.0` · **تاريخ الإعداد:** `2026-12-28` · **إصدار الحوكمة:** `governanceVersion: '39.0.0'`

## 1. فلسفة الفصل التحريري الصارم

اعتمد الإصدار `v39.0.0` عقد `EDITORIAL_LIFECYCLE_POLICY_V39` داخل `src/data/qualityStandardV39.ts`، ودمجه داخل `src/data/volumes.ts` وتصدير `zahed-human-psychology-taxonomy-v39.json`، ليفصل بشكل قاطع بين ستة مؤشرات لا يجوز دمجها أو استنتاج بعضها من بعض:

| المؤشر المستقل (`separateIndicators`) | الحالة الفعلية في `v39.0.0` | الدلالة الدقيقة |
| :--- | :---: | :--- |
| `internal_editorial_authoring_status` | **`332 / 467`** منشور داخليًا · `0` مسودة · `135` مخطط | اجتياز التأليف الداخلي ودورة الـ 16 خطوة فقط |
| `encyclopedic_quality_compliance` | **`25 / 25`** للدفعة `2B` والمسودة وفق المعيار المرن · `0/0` `<120` كلمة | لا يُقاس بعدد موحد، ولا يثبت وحده الجودة العلمية النهائية |
| `multilingual_content_completion` | **`ar/en: 332`** · اللغات السبع الأخرى: **`0`** | ترجمة واجهة الاستخدام لا تُحسب ترجمة محتوى |
| `human_specialist_review_status` | **`0 / 467`** مراجعة بشرية مكتملة | لم تُنجَز بعد مراجعة شرعية أو نفسية أو طبية أو لغوية خارجية |
| `institutional_endorsement_status` | **`none`** | لا يوجد أي اعتماد مؤسسي مُدَّعى |
| `public_launch_readiness` | **`false`** | التطبيق يعمل داخليًا ومراجعة المختصين شرط قبل الإطلاق العام |

## 2. حالات دورة الحياة المعتمدة

- **`planned` (`135` مقالة):** بطاقة هيكلية محجوزة في خريطة التصنيف (`M08.B02–M10`) لم يبدأ تأليفها بعد. لا يُستنتج منها أي إطلاق عام.
- **`draft` (`0` مقالات مفتوحة):** كانت `M08.B02.C01.S01.A01` («الصدق / Truthfulness») هي المسودة الوحيدة المفتوحة منذ المراحل السابقة؛ جرت معالجتها بالكامل وترقيتها داخليًا في `v39.0.0` مع تحديث نص ملخص اللغات ديناميكيًا في `src/data/editorialGovernance.ts` ليقرأ `0 مسودات مفتوحة`.
- **`internal_editorial_published` (`332` مقالة):** اجتازت دورة التأليف والفحص الداخلي ذات الـ 16 خطوة. يظل `humanSpecialistReviewCompleted: false` و`publicLaunchImplied: false` للجميع.

## 3. حسم المسودة الوحيدة `M08.B02.C01.S01.A01`

- أُبقي سجل `DRAFT_REMEDIATION_AUDIT` داخل `src/data/editorialGovernance.ts` مع تحديث القرار إلى `'resolved_in_v39_internal_published'` (وتوسيع نوع الحقل في `src/types/encyclopedia.ts` دون حذف القيمة التاريخية `'retain_as_draft_until_remediated'`).
- أُضيف سجل `39.0.0` في `revisionHistory`، وسجل `makeAudit` كامل من `16` خطوة داخل `src/data/internalPublicationLog.ts`، وملاحظة `isPhase39DraftResolved` داخل `statusHistory` في `src/data/volumes.ts`.
- تم الحفاظ الكامل على إطار الأخلاق الثمانية عشر للفروسية النبوية دون حذف، وتوثيق المقالة بمرجع محكّم جديد `REF-P-080` موثق بـ DOI، ورفع متنها الخالص (`bodyNoBullets`) إلى **`1,031` عربية / `964` إنجليزية**.
- **التزام النطاق:** لم يُبدأ تأليف أي مدخل مخطط آخر في `M08.B02`.

## 4. توزيع الحساسية والحوكمة (`467` سجلًا)

- `high_sensitivity`: **`41`** (جميعها مقروءة، ويظهر لها صندوق الأمان السريري في `ArticleReader` و`ZahedBookReader` عبر `shouldShowClinicalSafetyBanner`).
- `elevated`: **`68`**.
- `standard`: **`358`** (جميع الـ `25` مقالة المعالجة في `v39.0.0` ضمن هذا المستوى).
- `institutionalEndorsement`: **`none`** للجميع (`467/467`).
- `externalHumanReviewBlocksAppRuntime`: **`false`** · `externalHumanReviewRequiredBeforePublicLaunch`: **`true`**.

## 5. بوابات المراجعة البشرية المفتوحة

لا يزال التطبيق بانتظار مسارات المراجعة البشرية الخارجية الخمسة (الشرعية، الطبية/السريرية، النفسية، التاريخية/التراثية، واللغوية لكل لغة من اللغات التسع) قبل أي ترقية من النشر الداخلي إلى الإطلاق العام.
