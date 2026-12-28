# تقرير حماية المحتوى وخطوط الأساس المقفلة — المرحلة 36 (`v36.0.0`)

## 1. سلسلة خطوط الأساس التاريخية (لم يُعدَّل أو يُستبدل أي خط قديم)
| الإصدار | الملف | عدد المقالات المقفلة | بصمة `SHA-256` للملف | الحالة |
| :--- | :--- | :---: | :--- | :---: |
| `v29` | `scripts/locked-baseline-v29.json` | 45 | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` | مطابق ومحفوظ |
| `v31` | `scripts/locked-baseline-v31.json` | 52 | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` | مطابق ومحفوظ |
| `v32` | `scripts/locked-baseline-v32.json` | 64 | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` | مطابق ومحفوظ |
| `v33` | `scripts/locked-baseline-v33.json` | 73 | `c07759a8a17623e480405a4a0e4e2bcfb7fe3432507dc73858d308a914020a00` | مطابق ومحفوظ |
| `v34` | `scripts/locked-baseline-v34.json` | 82 | `3cd054746436b438ef1c09ec7c9971953f42c86fdc29429517dbb93d06684741` | مطابق ومحفوظ |
| `v35` | `scripts/locked-baseline-v35.json` | 90 | `d0f5b0961cbda8d25a119cdb95287368c2bb5f0ca6d90fb8301e31af94ae89fe` | مطابق ومحفوظ |
| **`v36`** | **`scripts/locked-baseline-v36.json`** | **100** (`90 + 10 M08.B01`) | **`f6f43c5f1947a9419a114f888e5b0fa8369c438ca6ff71c86c1550e582a03883`** | **مختوم ومُتحقَّق** |

## 2. المخطط الرسمي المستخدم في `scripts/locked-baseline-v36.json`
استُخدم المحرك المشترك `scripts/content-hash.ts` (`canonicalizeArticle` + `sha256Json` + `verifyLockedEntries`) بالمخطط المعتمد لكل مدخل:
`{ bookId, status, sha256, sectionsCount }`.

- جميع بصمات المقالات الـ `90` الموروثة من `v35` (بما فيها المسودة غير المعدّلة `M08.B02.C01.S01.A01`) بقيت متطابقة حرفيًا داخل `v36`.
- أُضيفت بصمات المقالات العشر الجديدة في `M08.B01` ليصبح الإجمالي **`100`** مقالة مقفلة.

## 3. نتائج اختبارات كشف التلاعب وعدم الإنذار الكاذب
1. **اختبار كشف التلاعب (`Tamper Test` على `M08.B01.C01.S01.A05`):** عند إضافة كلمة واحدة (`تعديل`) داخل متن القسم الأول لمقالة محمية في `v36`، التقط المحرك التلاعب بدقة وأعاد `hashMismatches: ['M08.B01.C01.S01.A05']`.
2. **اختبار عدم الإنذار الكاذب (`Non-False-Positive Test`):** عند تعديل الحقول التقنية المستثناة من البصمة (`updatedAt`, `relatedIds`, `editorialNoteEn`)، مرّ الفحص بصفر تحذيرات (`missing: []`, `metaMismatches: []`, `hashMismatches: []`).
