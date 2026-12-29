# تقرير ترحيل البصمات وحماية المحتوى (`ZAHED_PHASE38_CONTENT_HASH_MIGRATION.md`)

**الإصدار:** `v38.0.0` · **الأداة:** `scripts/content-hash.ts` (`SHA-256` على `canonicalizeArticle`).

## 1. خطوط الأساس المحفوظة دون تعديل (`v29–v37`)
- `scripts/locked-baseline-v29.json`: **`45/45`** سليم.
- `scripts/locked-baseline-v31.json`: **`52/52`** سليم (`v29` محفوظ حرفيًا).
- `scripts/locked-baseline-v32.json`: **`64/64`** سليم.
- `scripts/locked-baseline-v33.json`: **`73/73`** سليم.
- `scripts/locked-baseline-v34.json`: **`82/82`** سليم.
- `scripts/locked-baseline-v35.json`: **`90/90`** سليم.
- `scripts/locked-baseline-v36.json`: **`100/100`** سليم.
- `scripts/locked-baseline-v37.json`: **`134/134`** سليم (صفر تداخل مع الدفعة الثانية A).

## 2. الختم الجديد (`v38.0.0`)
- **`scripts/locked-baseline-v38.json`:** **`191`** مدخلًا مقفلًا (`134` من `v37` دون تغيير + `57` جديدة من الدفعة الثانية A).
  - `SHA-256`: `6efbe7406fe937685febc9348f4ed31e70f08d11d0f2b8c1d5a0609a2ad9a53c`
- **`scripts/reauthor-migration-v38.json`:** يوثّق **57/57** مقالة مع البصمة القديمة `oldSha256V37`، البصمة الجديدة `newSha256V38`، عدد الأقسام والكلمات قبل وبعد، المراجع القديمة والجديدة، و`lockedV37OverlapCount: 0`.
  - `SHA-256`: `f2632d9a6bfa6f834b5bce33c18d6c6a1b8691ac9c7946ca1e67270d49df8798`

## 3. اختبارات الحماية
- **اختبار كشف التلاعب (`tamper test`):** تعديل كلمة واحدة في `M03.B03.C01.S01.A05` كُشف فورًا ضمن `hashMismatches`.
- **اختبار منع الإنذار الكاذب (`non-false-positive`):** تغيير حقول فنية غير جوهرية (`updatedAt`, `relatedIds`, `editorialNoteEn`) لم يطلق أي إنذار خطأ.

## 4. النسخة الاحتياطية السابقة للترحيل
- `.backups/phase38-v37.0.0-baseline.tar.gz` (`42,235,420` بايت، `307` مدخلات، `SHA-256: caaeb07f67856b735043e1d1b3ed97569666ba89d717bc6de77663607821682a`)، جرى التحقق من فهرستها واستخراجها ومطابقتها عبر `diff -q`.
