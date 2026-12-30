# تقرير هجرة البصمات المشفرة (`SHA-256`) — المرحلة `v41.0.0`

## 1. ملخص سلسلة خطوط الأساس التاريخية

ظلت جميع ملفات خطوط الأساس التاريخية الـ **`11`** (`scripts/locked-baseline-v29.json` حتى `scripts/locked-baseline-v40.json`) **دون أي تعديل بايت-لبايت على القرص**. وقد وُثّقت الهجرة المصرح بها للـ **`87`** مقالة ضمن **`scripts/reauthor-migration-v41.json`** وختمت البصمات الجديدة ضمن **`scripts/locked-baseline-v41.json`**.

| خط الأساس | إجمالي البصمات | الحالة على القرص |
| :--- | :---: | :--- |
| `scripts/locked-baseline-v29.json` | `45` | محفوظ دون تعديل |
| `scripts/locked-baseline-v31.json` | `52` | محفوظ دون تعديل |
| `scripts/locked-baseline-v32.json` | `64` | محفوظ دون تعديل |
| `scripts/locked-baseline-v33.json` | `73` | محفوظ دون تعديل |
| `scripts/locked-baseline-v34.json` | `82` | محفوظ دون تعديل |
| `scripts/locked-baseline-v35.json` | `90` | محفوظ دون تعديل |
| `scripts/locked-baseline-v36.json` | `100` | محفوظ دون تعديل |
| `scripts/locked-baseline-v37.json` | `134` | محفوظ دون تعديل |
| `scripts/locked-baseline-v38.json` | `191` | محفوظ دون تعديل |
| `scripts/locked-baseline-v39.json` | `215` | محفوظ دون تعديل |
| `scripts/locked-baseline-v40.json` | `304` | محفوظ دون تعديل |
| **`scripts/locked-baseline-v41.json`** | **`304`** | **جديد (`217` متطابقة بايت-لبايت مع `v40` + `87` معاد تأليفها مصرح بها)** |

## 2. التحقق المشفر من سلسلة الهجرة

- `totalMigrated`: **`87`**
- `untouchedV40PublishedCount`: **`217`** (تحقق `SHA-256` حرفيًا بلا أي انجراف)
- `unexpectedLockedOverlapCount`: **`0`**
- لكل مدخل من الـ `87`: `oldSha256V40 === LOCKED_V40.entries[id].sha256` و`newSha256V41 === LOCKED_V41.entries[id].sha256` و`oldSha256V40 !== newSha256V41`.
- اختبار كشف التلاعب (Tamper Detection): كُشفت طفرة الكلمة الواحدة في المناطق الأربع (`M04.B03.C01.S01.A01`, `M06.B01.C02.S01.A01`, `M07.B05.C01.S01.A03`, `M08.B01.C01.S01.A05`).
- اختبار عدم الإيجابية الكاذبة: تغييرات البيانات التقنية غير الجوهرية (`updatedAt`, `relatedIds`, `editorialNoteEn`) لم تُطلق أي فشل.
