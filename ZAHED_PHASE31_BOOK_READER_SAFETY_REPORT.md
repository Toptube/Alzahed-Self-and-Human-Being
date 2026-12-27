# تقرير تكامل صندوق الأمان السريري في `ZahedBookReader` (`ZAHED_PHASE31_BOOK_READER_SAFETY_REPORT.md`)

## 1. ملخص التكامل
- **الملف المعدّل:** `src/components/ZahedBookReader.tsx`
- **السياسة المركزية المعاد استخدامها:** `shouldShowClinicalSafetyBanner(articleId, hasReadableContent)` من `src/utils/safetyPolicy.ts` (دون أي نسخ أو منطق موازٍ).
- **النصوص المعاد استخدامها:** `UI_STRINGS[lang].misc.clinicalSafetyTitle` و`UI_STRINGS[lang].misc.clinicalSafetyBody` من `src/data/i18n.ts` (اللغات السبع للواجهة ترث النص الإنجليزي المرجعي بصدق).
- **الموضع والتصميم:** `<aside role="note" data-clinical-safety-banner="high_sensitivity" dir={dir}>` مرة واحدة مباشرة بعد `</header>` وقبل جسم المقال `activeFull`، بنفس تنسيق `ArticleReader.tsx` الهادئ (`bg-olive-tint border border-forest/20 border-s-4 border-s-forest text-start` وأيقونة `ShieldAlert`).
- **التعديل المساعد للاختبار فقط:** إضافة معامل اختياري `renderInline?: boolean` (القيمة الافتراضية `false`) لا يغيّر أي سلوك تشغيلي داخل المتصفح (`createPortal` كما هو)، ويمكّن اختبارات `renderToStaticMarkup` من فحص المكون الفعلي دون محاكاة مصطنعة.

## 2. مصفوفة التحقق الفعلي عبر React SSR (`Suite H`)

| الحالة | المعرّف | اللغة / الاتجاه | `ArticleReader` | `ZahedBookReader` |
| :--- | :--- | :---: | :---: | :---: |
| مقروء `high_sensitivity` | `M06.B04.C02.S01.A01` | `ar` / `rtl` | **`1`** | **`1`** |
| مقروء `high_sensitivity` | `M06.B04.C02.S01.A01` | `en` / `ltr` | **`1`** | **`1`** |
| مقروء `high_sensitivity` | `M06.B04.C02.S01.A01` | `fr` / `ltr` (يرث `EN`) | **`1`** | **`1`** |
| مقروء `high_sensitivity` | `M05.B06.C01.S01.A05` | `ar` / `rtl` | **`1`** | **`1`** |
| مقروء `elevated` | `M06.B04.C01.S01.A05` | `ar` / `rtl` | **`0`** | **`0`** |
| مقروء `standard` | `M06.B04.C01.S01.A01` | `ar` / `rtl` | **`0`** | **`0`** |
| مقروء `M07.B01` `standard` | `M07.B01.C01.S01.A01` | `ar` / `rtl` | **`0`** | **`0`** |
| مقروء `M07.B01` `elevated` | `M07.B01.C01.S01.A05` | `en` / `ltr` | **`0`** | **`0`** |
| مخطط `high_sensitivity` | `M07.B05.C01.S01.A03` | `ar` / `rtl` | **`0`** | **`0`** |
| انتقال متسلسل (high → std → high) | `M06.B04.C02.A01` → `M07.B01.A01` → `M05.B06.A05` | `ar` / `rtl` | **`1 → 0 → 1`** | **`1 → 0 → 1`** |

## 3. حدود التحقق (أمانة تقنية)
- لا تتوفر في هذه البيئة أداة متصفح مرئي (headless browser / screenshot tool)، لذلك اقتصر التحقق على اختبارات `react-dom/server` (`renderToStaticMarkup`) + منطق السياسة على مستوى الـ `467` مقالًا (`31 true` و`436 false`). يُوصى بالفحص البصري السريع على شاشات الهاتف وسطح المكتب عند التشغيل اليدوي.
