# ZAHED Phase 45 — Content & Baseline Integrity Report (v45.0.0)

## 1. إثبات عدم تغيير أي ملف محتوى أو مرجع أو خط أساس
أُجريت مقارنة SHA-256 كاملة لكل ملف بين نسخة `v44.0.0` النقية المستعادة في `/tmp/v45_backup_verify` وبين مساحة العمل الحية `/app/applet` (باستثناء `node_modules`, `dist`, `.aistudio`, `.backups`, `.git`, `ZAHED_PHASE45_*`):

```json
{
  "backupCount": 491,
  "liveCount": 491,
  "changed": [".gitignore"],
  "added": [],
  "removed": []
}
```
- **عدد ملفات المحتوى/البيانات/المراجع/الكود/خطوط الأساس المعدّلة:** **`0`**
- **ملفات أُضيفت قبل التقارير:** **`0`**
- **ملفات حُذفت:** **`0`**

## 2. الإحصاءات الحية للموسوعة (مطابقة تمامًا لـ `v44.0.0`)

| المؤشر | القيمة الحية | الحالة مقابل `v44.0.0` |
|---|---|---|
| `schemaVersion` (`src/data/volumes.ts:610`) | `'44.0.0'` | مطابق (دون تغيير) |
| `governanceVersion` (`src/data/editorialGovernance.ts:491`) | `'44.0.0'` | مطابق (دون تغيير) |
| إجمالي المقالات (`ALL_ARTICLES`) | `467` | مطابق |
| المنشورة داخليًا (`published`) | `332` | مطابق |
| المسودات (`drafted`) | `0` | مطابق |
| المخططة (`planned` / `blueprintOnly`) | `135` | مطابق |
| مقالات تحقق `bodyNoBullets >= 600` عربيًا | `332 / 332` (`min=600, max=1053`) | مطابق |
| مقالات تحقق `bodyNoBullets >= 600` إنجليزيًا | `332 / 332` (`min=600, max=964`) | مطابق |
| إجمالي الكلمات العربية (`totalWordsAr`) | `283,515` | مطابق |
| إجمالي الكلمات الإنجليزية (`totalWordsEn`) | `273,598` | مطابق |
| إجمالي المراجع (`REFERENCES_DB`) | `133` | مطابق |
| مراجع موثقة بالكامل (`verified`) | `97` | مطابق |
| مراجع موثقة جزئيًا (`partially_verified`) | `36` | مطابق |
| مراجع غير موثقة / غير صالحة | `0 / 0` | مطابق |
| مراجع غير مستخدمة محفوظة | `3` (`REF-T-006`, `REF-S-006`, `REF-S-007`) | مطابق |
| الروابط المتقاطعة (`ENCYCLOPEDIA_STATS.crossLinks`) | `304` | مطابق |
| `locked-baseline-v44.json` عدد المدخلات | `332` | مطابق |

## 3. بصمات SHA-256 لجميع خطوط الأساس التاريخية وسجلات الهجرة والمراجعة (دون أي تعديل)

| الملف | SHA-256 |
|---|---|
| `scripts/locked-baseline-v29.json` | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` |
| `scripts/locked-baseline-v31.json` | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` |
| `scripts/locked-baseline-v32.json` | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` |
| `scripts/locked-baseline-v33.json` | `c07759a8a17623e480405a4a0e4e2bcfb7fe3432507dc73858d308a914020a00` |
| `scripts/locked-baseline-v34.json` | `3cd054746436b438ef1c09ec7c9971953f42c86fdc29429517dbb93d06684741` |
| `scripts/locked-baseline-v35.json` | `d0f5b0961cbda8d25a119cdb95287368c2bb5f0ca6d90fb8301e31af94ae89fe` |
| `scripts/locked-baseline-v36.json` | `f6f43c5f1947a9419a114f888e5b0fa8369c438ca6ff71c86c1550e582a03883` |
| `scripts/locked-baseline-v37.json` | `a268a01687766169a16136f17f757883ac0fe94ed5d4c66b0bbe9b8d803561e7` |
| `scripts/locked-baseline-v38.json` | `6efbe7406fe937685febc9348f4ed31e70f08d11d0f2b8c1d5a0609a2ad9a53c` |
| `scripts/locked-baseline-v39.json` | `10dd726ea310220061f41db90c252ec23d7bb15519dacf8c3467a8425e50393e` |
| `scripts/locked-baseline-v40.json` | `51b591e0e9b9b0d28e706e539fed770a23e222b2be732fe9f64a3332e638a0db` |
| `scripts/locked-baseline-v41.json` | `231164fc887a23c8dfc2db53189e754a4e093eba8bfeab81706334b5ba50bee1` |
| `scripts/locked-baseline-v43.json` | `e23f7dd74f2ebfe295dfbc353274df9aac85c53f3b3d3f01388fbb5e62f0b853` |
| `scripts/locked-baseline-v44.json` | `218d8bb07264ca90dd7dee113da503af0cbd59855adc4e29dad34b3c1dcdd842` |
| `scripts/reauthor-migration-v37.json` | `55654aa7052483b0066150eb76cd9f229a73b16f2a9577fd64c02ba0405b3bd1` |
| `scripts/reauthor-migration-v38.json` | `f2632d9a6bfa6f834b5bce33c18d6c6a1b8691ac9c7946ca1e67270d49df8798` |
| `scripts/reauthor-migration-v39.json` | `e82a1f1a8498e203d65c4ddbae9993840bac763bdf5126a9b768d09d95c4fb4e` |
| `scripts/reauthor-migration-v40.json` | `614a778feda5bed469e6ed5e163ff3950ad5dabe64afc187b6ac7640c96fc939` |
| `scripts/reauthor-migration-v41.json` | `83c86b993b57fb4e1d67ecd04dfc9541007eb65b1433522708310a5f7ae08102` |
| `scripts/reauthor-migration-v43.json` | `aada9eca93d695b21a6d2d586266c639116b9745228d88280fac7b977db3c6fe` |
| `scripts/editorial-review-v44.json` | `5f677aa24b8607c341e4a08ac28db8200a0d041b8832222494ea3b762aee2800` |
