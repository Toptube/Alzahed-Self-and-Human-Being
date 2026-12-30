# تقرير الاختبارات والبناء — المرحلة `v41.0.0`

## 1. نتائج الفحوص الآلية الفعلية

| الفحص | الأمر | النتيجة الفعلية |
| :--- | :--- | :--- |
| التحقق الدائم (`node:test`) | `npm run test:verify` | **ناجح — `42/42` اختبارًا · `8` مجموعات · `0` إخفاق · `8,668 ms`** |
| فحص الأنواع (`TypeScript`) | `npm run lint` (`tsc --noEmit`) | **ناجح — رمز خروج `0`، صفر أخطاء** |
| بناء الإنتاج (`Vite`) | `compile_applet` | **ناجح — `Build succeeded - the applet is compiled`** |
| تكافؤ لافتة السلامة (`SSR`) | `ArticleReader` & `ZahedBookReader` (`renderToStaticMarkup`) | **ناجح — `1` لافتة في `high_sensitivity`، `0` في `standard`/`elevated`، انتقال `1→0→1`** |

*(ملاحظة عن عدد الاختبارات: انخفض من `48` إلى `42` نتيجة دمج اختبارات السلسلة التاريخية `v32–v40` في اختبار واحد شامل يتحقق من السلسلة كاملة ويفحص كل خط أساس على حدة مع إضافة اختبار المرحلة `41` الكامل).*

## 2. الإصلاحات التقنية المكتشفة والمغلقة أثناء التحقق

1. تصحيح أسماء مفاتيح الأقسام الإضافية من `titleAr:/titleEn:` إلى `headingAr:/headingEn:` في `28` ملف إثراء وتصحيح (`reauthoredV41{Closer,Enrich,Final,Polish,Topup}*.ts`).
2. حفظ `faqsAr/En` و`misconceptionsAr/En` الأصلية للـ `87` مقالة عبر `ORIG_V41_META` داخل `src/data/reauthoredV41Index.ts` لمنع أي فقد محتوى وضمان توافق `computeEncyclopediaStats()` مع `FullArticleContent`.
3. ضبط تصنيف `Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>` في الملفات الأساسية العشرين (`reauthoredV41M*.ts`) و`BASE_V41` في `reauthoredV41Index.ts` لإغلاق أخطاء `TS2739` و`TS2339` نهائيًا.

## 3. حدود بيئة الاختبار (إفصاح صريح)

- لم يُجرَ اختبار متصفح بصري فعلي عبر Chromium/Playwright (التحقق المرئي بديل `SSR` عبر `renderToStaticMarkup`).
- لا يوجد مستودع `.git` داخل `/app/applet` (`NO_GIT_REPO`).
