# ZAHED — Phase 42 Quality Backlog Report (v42.0.0 → Stage 43 Preparation)

**تاريخ الاستخراج:** 2026-12-30  
**المقياس المعتمد:** `countSectionBodyWords(article, Ar | En, false)` (`bodyNoBullets`)  
**لم يُعدّل أي مقال من المقالات الـ332 في هذه المرحلة.**

---

## 1. التحقق من التوزيع الإحصائي للمقالات الـ332

| الشريحة (كلمات `bodyNoBullets`) | العربية (معلن `v41`) | العربية (فعلي `v42`) | الإنجليزية (معلن `v41`) | الإنجليزية (فعلي `v42`) |
|---|---:|---:|---:|---:|
| أقل من 120 | 0 | **0** | 0 | **0** |
| 120 – 299 | 0 | **0** | 0 | **0** |
| 300 – 599 | 37 | **37** | 40 | **40** |
| 600 فأكثر | 295 | **295** | 292 | **292** |
| **المجموع** | **332** | **332** | **332** | **332** |

- **مطابقة `v41`:** `true` (`0` اختلاف عن `ZAHED_CONTENT_QUALITY_INVENTORY_v41.json`).
- **اتحاد القائمتين (المقالات الفريدة التي يقل متنها عن 600 كلمة في أي لغة):** **`40` مقالة فريدة** (وليس `37 + 40 = 77`).
  - نقص في **كلتا اللغتين (AR & EN):** `37` مقالة
  - نقص في **الإنجليزية فقط (EN only):** `3` مقالات (`M01.B01.C01.S01.A01`, `M01.B01.C01.S01.A02`, `M01.B01.C01.S01.A03`)
  - نقص في **العربية فقط (AR only):** `0`
- **التوزيع حسب المجلد:** `M01: 4` | `M03: 1` | `M04: 1` | `M05: 22` | `M06: 12`
- **التوزيع حسب الحساسية:** `standard: 13` | `elevated: 11` | `high_sensitivity: 16`
- **تنبيه مرجعي مكتشف:** توجد مقالتان فقط في الموسوعة كاملةً بلا مرجع محكّم موثّق (`REF-P-*` `verified`)، وكلتاهما داخل هذه القائمة:
  - `M06.B01.C01.S01.A01` (`310 AR / 316 EN`)
  - `M06.B01.C01.S01.A02` (`315 AR / 314 EN`)

---

## 2. فحص المقالات ذات النقاط المضمنة (`• `) داخل المتن

**اكتشاف جديد في `v42`:** الفحص الشامل لكل الـ332 مقالة كشف **مقالتين** (وليس واحدة فقط!) تحتويان على أسطر نقطية مضمنة `• ` داخل `bodyAr` و`bodyEn` معًا (وليس `bodyEn` فقط):

### أ) `M05.B06.C02.S01.A01` (مذكورة في `v41` — مبحث `three_layers_of_stigma`)
- **الحالة في `bodyEn`:** 3 أسطر تبدأ بـ `• ` (`65` توكن = `62` كلمة + `3` رموز `•`). المتن المحسوب حاليًا `340`، وبدون تلك الأسطر يكون **`275` كلمة نثرية خالصة فقط** (أقل من 300!).
- **الحالة في `bodyAr` (اكتشاف إضافي):** 3 أسطر تبدأ بـ `• ` (`69` توكن = `66` كلمة + `3` رموز `•`). المتن المحسوب حاليًا `375`، وبدونها يكون **`306` كلمات نثرية خالصة**.

### ب) `M05.B06.C01.S01.A05` (اكتشاف جديد في `v42` — مبحث `urgent_emergency_and_warning_signs`)
- **الحالة في `bodyEn`:** 3 أسطر تبدأ بـ `• ` (`55` توكن = `52` كلمة + `3` رموز `•`). المتن المحسوب حاليًا `396`، وبدونها يكون **`341` كلمة نثرية خالصة**.
- **الحالة في `bodyAr`:** 3 أسطر تبدأ بـ `• ` (`59` توكن = `56` كلمة + `3` رموز `•`). المتن المحسوب حاليًا `423`، وبدونها يكون **`364` كلمة نثرية خالصة**.

### أثر المشكلة التقني والتحريري
1. **على احتساب `bodyNoBullets`:** **نعم، تؤثر!** دالة `countSectionBodyWords` في `src/data/qualityStandardV37.ts` تفصل فقط مصفوفتي `bulletsAr[]/bulletsEn[]` ولا تزيل أسطر `• ` من داخل النص النثري `bodyAr/bodyEn`.
2. **على العرض في القارئين (`ArticleReader.tsx:302` و`ZahedBookReader.tsx:710`):** **نعم، تمثل خلل تنسيق فعلي!** كلا القارئين يعرضان `cleanBody` داخل `<p>` بدون `whitespace-pre-line`, فتُدمج الأسطر النقطية في فقرة واحدة متصلة تتخللها رموز `•`.
3. **على البحث (`globalSearch.ts`):** تأثير محدود (تُدمج كنص ضمن فهرس البحث دون فصلها في حقل القوائم).
4. **قرار المرحلة 42:** لم تُعدّل المقالتان لأن الخلل لا يمنع التشغيل؛ يُعالجان مع إعادة التأليف والتوسيع ضمن المرحلة 43 (نقل النقاط إلى `bulletsAr/bulletsEn` أو صياغتها نثرًا موسوعيًا صافيًا مع رفع المتن فوق 600 كلمة).
- **فحص القوائم المرقمة (`1. / 2.`) في جميع الـ332 مقالة:** `0` حالات.

---

## 3. القائمة الكاملة للـ40 مقالة المستهدفة في المرحلة 43

*(البيانات الكاملة القابلة للبرمجة محفوظة في `ZAHED_PHASE42_QUALITY_BACKLOG.json`)*

| # | المعرّف | العنوان العربي | AR | EN | النقص | النوع | الحساسية | المراجع | الحالة | الإجراء الموصى به |
|---:|---|---|---:|---:|---|---|---|---|---|---|
| 1 | `M01.B01.C01.S01.A01` | مفهوم علم النفس الإسلامي | 652 | 545 | EN فقط | unclassified_subtopic_default | standard | 19 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع |
| 2 | `M01.B01.C01.S01.A02` | تاريخ دراسة النفس عند المسلمين | 725 | 525 | EN فقط | unclassified_subtopic_default | standard | 22 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
| 3 | `M01.B01.C01.S01.A03` | مصادر المعرفة النفسية | 646 | 458 | EN فقط | unclassified_subtopic_default | standard | 8 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
| 4 | `M01.B01.C01.S01.A04` | العلاقة بين الوحي والعقل والتجربة | 438 | 318 | كلاهما | unclassified_subtopic_default | standard | 7 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
| 5 | `M03.B02.C01.S01.A02` | التفكير النقدي | 424 | 304 | كلاهما | unclassified_subtopic_default | standard | 7 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع |
| 6 | `M04.B04.C01.S01.A01` | التعلم | 353 | 357 | كلاهما | unclassified_subtopic_default | standard | 10 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 7 | `M05.B01.C01.S01.A01` | مفهوم الصحة النفسية | 395 | 385 | كلاهما | unclassified_subtopic_default | elevated | 8 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 8 | `M05.B02.C01.S01.A01` | القلق العام | 485 | 434 | كلاهما | unclassified_subtopic_default | elevated | 11 (P-verified: 6) | medium_300_599 | إعادة تأليف/توسيع |
| 9 | `M05.B02.C01.S01.A04` | الاكتئاب | 470 | 460 | كلاهما | unclassified_subtopic_default | high_sensitivity | 10 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 10 | `M05.B02.C01.S01.A06` | الاضطراب ثنائي القطب | 395 | 332 | كلاهما | unclassified_subtopic_default | elevated | 6 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 11 | `M05.B02.C01.S01.A07` | الحزن والفقد والحدود الفاصلة بينه وبين الاضطراب | 358 | 341 | كلاهما | unclassified_subtopic_default | elevated | 7 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
| 12 | `M05.B03.C01.S01.A01` | الوسواس القهري | 441 | 378 | كلاهما | unclassified_subtopic_default | high_sensitivity | 7 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 13 | `M05.B03.C01.S01.A02` | الوساوس الدينية | 365 | 304 | كلاهما | unclassified_subtopic_default | high_sensitivity | 9 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع |
| 14 | `M05.B03.C01.S01.A03` | اضطراب ما بعد الصدمة | 360 | 319 | كلاهما | unclassified_subtopic_default | high_sensitivity | 8 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع |
| 15 | `M05.B03.C01.S01.A05` | الصدمات المركبة | 355 | 321 | كلاهما | unclassified_subtopic_default | high_sensitivity | 7 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع |
| 16 | `M05.B04.C01.S01.A01` | مفهوم اضطرابات الشخصية | 509 | 490 | كلاهما | unclassified_subtopic_default | high_sensitivity | 7 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 17 | `M05.B04.C01.S01.A02` | الأنماط المختلفة وفق التصنيفات الطبية | 431 | 406 | كلاهما | unclassified_subtopic_default | high_sensitivity | 6 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع |
| 18 | `M05.B04.C01.S01.A03` | الاندفاع | 314 | 304 | كلاهما | unclassified_subtopic_default | elevated | 7 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 19 | `M05.B04.C01.S01.A04` | العدوان | 448 | 442 | كلاهما | unclassified_subtopic_default | high_sensitivity | 8 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع |
| 20 | `M05.B04.C01.S01.A05` | الاضطرابات السلوكية | 328 | 312 | كلاهما | unclassified_subtopic_default | high_sensitivity | 8 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 21 | `M05.B04.C01.S01.A06` | صعوبات تنظيم الانفعال | 355 | 361 | كلاهما | unclassified_subtopic_default | high_sensitivity | 9 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 22 | `M05.B05.C01.S01.A01` | التوحد | 441 | 407 | كلاهما | unclassified_subtopic_default | elevated | 7 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع |
| 23 | `M05.B05.C01.S01.A02` | اضطراب فرط الحركة وتشتت الانتباه | 370 | 335 | كلاهما | unclassified_subtopic_default | elevated | 7 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع |
| 24 | `M05.B05.C01.S01.A04` | الاضطرابات المعرفية | 360 | 300 | كلاهما | unclassified_subtopic_default | high_sensitivity | 7 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع |
| 25 | `M05.B05.C02.S01.A01` | الفروق بين الاضطرابات النفسية والعصبية والنمائية | 347 | 313 | كلاهما | unclassified_subtopic_default | high_sensitivity | 8 (P-verified: 6) | medium_300_599 | إعادة تأليف/توسيع |
| 26 | `M05.B06.C01.S01.A02` | اضطرابات الأكل | 338 | 304 | كلاهما | unclassified_subtopic_default | high_sensitivity | 6 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 27 | `M05.B06.C01.S01.A05` | إيذاء الذات والانتحار: التوعية والوقاية وطلب المساعدة | 423 | 396 | كلاهما | unclassified_subtopic_default | high_sensitivity | 7 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع + إصلاح بنيوي/مرجعي |
| 28 | `M05.B06.C02.S01.A01` | مناهضة وصمة المرض النفسي ومسؤولية المجتمع في تيسير العلاج | 375 | 340 | كلاهما | unclassified_subtopic_default | elevated | 8 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع + إصلاح بنيوي/مرجعي |
| 29 | `M06.B01.C01.S01.A01` | مفهوم المرض والابتلاء | 310 | 316 | كلاهما | unclassified_subtopic_default | standard | 6 (P-verified: 0) | medium_300_599 | إعادة تأليف/توسيع + إصلاح بنيوي/مرجعي |
| 30 | `M06.B01.C01.S01.A02` | التوكل والأخذ بالأسباب | 315 | 314 | كلاهما | unclassified_subtopic_default | standard | 6 (P-verified: 0) | medium_300_599 | إعادة تأليف/توسيع + إصلاح بنيوي/مرجعي |
| 31 | `M06.B01.C01.S01.A03` | مشروعية التداوي | 332 | 328 | كلاهما | unclassified_subtopic_default | standard | 8 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
| 32 | `M06.B01.C01.S01.A04` | حدود الرقية | 367 | 330 | كلاهما | unclassified_subtopic_default | high_sensitivity | 8 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
| 33 | `M06.B02.C01.S01.A01` | العلاج المعرفي السلوكي | 558 | 523 | كلاهما | unclassified_subtopic_default | standard | 6 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع |
| 34 | `M06.B02.C01.S01.A02` | العلاج السلوكي | 406 | 369 | كلاهما | unclassified_subtopic_default | elevated | 5 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 35 | `M06.B02.C01.S01.A03` | العلاج الداعم | 380 | 332 | كلاهما | unclassified_subtopic_default | standard | 5 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع |
| 36 | `M06.B02.C01.S01.A04` | العلاج الأسري | 418 | 349 | كلاهما | unclassified_subtopic_default | elevated | 5 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
| 37 | `M06.B02.C01.S01.A05` | العلاج بالقبول والالتزام | 441 | 386 | كلاهما | unclassified_subtopic_default | standard | 5 (P-verified: 4) | medium_300_599 | إعادة تأليف/توسيع |
| 38 | `M06.B02.C01.S01.A07` | العلاج النفسي الحديث ومراجعة أدلته | 374 | 355 | كلاهما | unclassified_subtopic_default | elevated | 6 (P-verified: 5) | medium_300_599 | إعادة تأليف/توسيع |
| 39 | `M06.B03.C01.S01.A01` | التعامل مع القلق | 361 | 331 | كلاهما | unclassified_subtopic_default | standard | 5 (P-verified: 3) | medium_300_599 | إعادة تأليف/توسيع |
| 40 | `M06.B04.C02.S01.A01` | مؤشرات الإحالة العاجلة للرعاية الطبية والوقاية من الخطر | 351 | 318 | كلاهما | unclassified_subtopic_default | high_sensitivity | 5 (P-verified: 2) | medium_300_599 | إعادة تأليف/توسيع |
