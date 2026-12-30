# ZAHED — Phase 42 Backup Integrity Report (v42.0.0)

**تاريخ الفحص:** 2026-12-30  
**الهدف:** توثيق حالة جميع النسخ الاحتياطية في `.backups/`، وتوثيق بتر أرشيف `v40` (وبقية الأرشيفات المبتورة)، وإنشاء واختبار نسخة احتياطية نظيفة كاملة من `v41.0.0`.

---

## 1. ملخص فحص جميع الأرشيفات الموجودة في `.backups/`

- **إجمالي ملفات الأرشيف:** `33` ملفًا
- **الأرشيفات السليمة (`tar -tzf exit 0`):** `27` أرشيفًا (`phase7` حتى `phase33`)
- **الأرشيفات المبتورة/التالفة (`tar -tzf exit 2`):** `6` أرشيفات (`phase34`, `phase35`, `phase36`, `phase39`, `phase40`, `phase41`)
- **الأرشيفات الغائبة تمامًا:** `phase37` (`v36.0.0`) و`phase38` (`v37.0.0`)
- **النمط الفني المكتشف:** جميع الأرشيفات الستة المبتورة تنتهي عند مضاعفات دقيقة من `256 KiB`/`512 KiB` مع خطأ `tar: Unexpected EOF in archive`, مما يؤكد حدوث **اقتطاع جماعي للنسخ المضغوطة الكبيرة داخل بيئة الحاوية أثناء الحفظ/الاستئناف**.

### حالة النسخة محل المشكلة (`v40`)

- **المسار:** `.backups/phase41-v40.0.0-baseline.tar.gz`
- **الحجم المعلن سابقًا (في تقارير `v41`):** `50,309,842` بايت (`SHA-256: 47179f764d122c9839cbe5f8217b6567dd7864b12c55f769bb12b6c2de0c763d`)
- **الحجم الفعلي الحالي:** `13,369,344` بايت (`SHA-256: 05d2ee1f48b85dc91b116f0cad5c3c3e936fcaf1e7b2c88539f9040991fbbdf3`)
- **نتيجة `tar -tzf`:** رمز خروج `2` (`Unexpected EOF in archive`)
- **الحكم الصريح:** **فقد في سلامة الأرشيف** — تعذر التحقق من أي نسخة احتياطية مضغوطة أخرى لـ `v40` داخل مساحة العمل، ولا يوجد مستودع Git محلي (`NO_GIT_REPO`). لم يُحذف الملف المبتور ولم يُستبدل، ولم يُحاوَل إعادة تكوينه من بصمات SHA.

*(ملاحظة: ملفات التصدير/التدقيق `zahed-human-psychology-taxonomy-v40.json` و`ZAHED_CONTENT_QUALITY_INVENTORY_v40.json` و`scripts/locked-baseline-v40.json` سليمة وصالحة كـ JSON، لكنها ليست أرشيف استعادة كاملًا للمشروع.)*

---

## 2. النسخة الاحتياطية النظيفة الجديدة لـ `v41.0.0`

- **المسار:** `.backups/phase42-v41.0.0-clean-backup.tar.gz`
- **الحجم الفعلي:** `53,716,746` بايت (`51.23 MiB`)
- **SHA-256:** `c4a3de9359d9aa79aa3e54e059e268f8ce17732df12fb1b58eab46cf0a4b4622`
- **المستبعدات:** `.backups/`, `node_modules/`, `dist/`, `.aistudio/`, `*.log`, `ZAHED_PHASE42_*` (كي تمثل النسخة حالة `v41.0.0` النقية تمامًا).
- **المضمنات:** جميع ملفات `src/` (202)، `scripts/` (19)، `public/` (2)، والملفات الجذرية (226) شاملة `package.json`, `bun.lock`, `tsconfig.json`, `vite.config.ts`, `index.html`, `metadata.json`, `README.md`, `CHANGELOG.md`, `CONTENT_SCHEMA.md`, التقارير، التصدير `v8–v41`، وخطوط الأساس `v29–v41` وملفات الترحيل `v37–v41`.

### نتائج اختبار الاستعادة الفعلي (Extraction + Byte/Hash Manifest Comparison)

- **نتيجة `tar -tzf`:** `exit 0` (`461` مدخلًا تشمل المجلدات)
- **نتيجة `tar -xzf` إلى `/tmp/zahed_v42_restore_test`:** `exit 0`
- **عدد الملفات الأصلية:** `449` (`398,257,144` بايت)
- **عدد الملفات المستخرجة:** `449` (`398,257,144` بايت)
- **Missing files:** `0`
- **Unexpected omissions / extras:** `0`
- **Size mismatches:** `0`
- **Hash mismatches:** `0`
- **Extraction errors:** `0`
- **اختبار تشغيل النسخة المستخرجة:** تم ربط `node_modules` رمزيًا وتشغيل `npm run test:verify` داخل النسخة المستخرجة، فنجحت جميع الاختبارات (`42/42 PASS`, `exit 0`)، ثم حُذف المجلد المؤقت.
- **الحالة النهائية:** **VERIFIED_RESTORABLE = true**

*(تحذير تشغيلي مهم: نظرًا لاقتطاع الأرشيفات السابقة داخل `.backups/` عند استئناف الحاوية، تظل المزامنة الخارجية مع GitHub أو تنزيل نسخة خارج الحاوية ضرورة قصوى.)*

---

## 3. جرد كامل لكل أرشيفات `.backups/` (قبل إضافة النسخة النظيفة الجديدة)

| الملف | الحجم (بايت) | tar exit | الحالة | SHA-256 |
|---|---:|---:|---|---|
| `phase10-v9.2.0-baseline.tar.gz` | 4,119,117 | 0 | سليم (109 مدخل) | `042890bf36107ac18a51e8c39847fd3f0b0e42c54a4848d92ef3491f3d698e1a` |
| `phase11-v10.0.0-baseline.tar.gz` | 5,025,027 | 0 | سليم (115 مدخل) | `e7d99640e66c70843cba7d6ce9a5d8ccdf1283021e61c0341ee38bbd785a9b12` |
| `phase12-v11.0.0-baseline.tar.gz` | 5,970,102 | 0 | سليم (119 مدخل) | `53a40fc2deb252108d1d67fef2dbeee22d7cad07a9a09cdfe2ad3d923f2a2535` |
| `phase13-v12.0.0-baseline.tar.gz` | 6,952,076 | 0 | سليم (123 مدخل) | `73e89e5089ee60498890c8bb926248aaa0d359af3818d1de73f749a598a1e9d2` |
| `phase14-v13.0.0-baseline.tar.gz` | 7,963,482 | 0 | سليم (126 مدخل) | `a4657200cefeddb700a720dffc3ed19cbb10ce8969c65d333029b80f2f1f932d` |
| `phase15-v14.0.0-baseline.tar.gz` | 9,010,330 | 0 | سليم (129 مدخل) | `db358a4e101b9f6bce732592945d700d54ed3652dc0eb364991557a80b50e95a` |
| `phase16-v15.0.0-baseline.tar.gz` | 10,082,253 | 0 | سليم (132 مدخل) | `aad319b86170e93adddf2c2906e66f9eb4ae8d74ee00308ed7a940468446f5d5` |
| `phase17-v16.0.0-baseline.tar.gz` | 11,201,040 | 0 | سليم (135 مدخل) | `3b88ef9c8cc1b2b331daa3337bccfeebc53417bd5f768fcdf4d03172d73a2fbb` |
| `phase18-v17.0.0-baseline.tar.gz` | 12,359,713 | 0 | سليم (138 مدخل) | `cda193903c19d9f08d11a36388b5838838bc7fc1561c927d3413582b8d7a9bf2` |
| `phase19-v18.0.0-baseline.tar.gz` | 13,543,798 | 0 | سليم (141 مدخل) | `a819d8c34af39a3b125b53dcff660a9fbbb9d034209b4aa744baa264210db12f` |
| `phase20-v19.0.0-baseline.tar.gz` | 14,777,187 | 0 | سليم (144 مدخل) | `e1513c6600d720bf2f4d8e640767bc846c93eef143c3f12161557f1f17e342a2` |
| `phase21-v20.0.0-baseline.tar.gz` | 16,039,336 | 0 | سليم (147 مدخل) | `0f9948a18f9cc3a349bd8c19035ec7e0e95e42d6ddab7e3a8ae6d85c021c513e` |
| `phase22-v21.0.0-baseline.tar.gz` | 17,336,282 | 0 | سليم (150 مدخل) | `31bbc60374fa66157a589b45a6706af1f409e0af9e6bae35856b0516627a3192` |
| `phase23-v22.0.0-baseline.tar.gz` | 18,654,837 | 0 | سليم (153 مدخل) | `07b63e2b34777e21c0a99aaf244e2fa0aff73f3f28e6c16a302f2ea6609ddf2c` |
| `phase24-v23.0.0-baseline.tar.gz` | 20,015,850 | 0 | سليم (156 مدخل) | `5fcf3a64c554f1ce2d1b9f1696f797c3fbb6481068ad2004efad719003fa6cbe` |
| `phase25-v24.0.0-baseline.tar.gz` | 21,376,436 | 0 | سليم (165 مدخل) | `91f63591118b668e1f5e2ee03046c53b4e75a9c0ecdc4136a79cc438c031e722` |
| `phase26-v25.0.0-baseline.tar.gz` | 22,740,215 | 0 | سليم (173 مدخل) | `78000f29a01fedde46b4ef4cf9f9e51f2d010d6756af3ccc33d064426f4b5c7b` |
| `phase27-v26.0.0-baseline.tar.gz` | 24,178,224 | 0 | سليم (182 مدخل) | `573bdefb2b0763e36f7545b4d67c9d1cade9c1d30d99cf28878b8b817fc616e4` |
| `phase28-v27.0.0-baseline.tar.gz` | 25,654,700 | 0 | سليم (191 مدخل) | `7c6524f162be69983dec777db0347da65e6a2411bdf5af03f47ec860f5a9841e` |
| `phase29-v28.0.0-baseline.tar.gz` | 4,266,512 | 0 | سليم (180 مدخل) | `c8879f4f13770f9a3707c7be2538918de97e28554ccfe0e2e9c0ae522afc386c` |
| `phase30-v29.0.0-baseline.tar.gz` | 28,701,647 | 0 | سليم (209 مدخل) | `9f4a638e9a44c831a617a24e4ff73bec01dbff559a441ea0c78bff44c4e94470` |
| `phase31-v30.0.0-baseline.tar.gz` | 30,221,961 | 0 | سليم (222 مدخل) | `78dbf88bd78a5ea44808bbc582d6d8155dd1f821264844f27d7b2d394264970a` |
| `phase32-v31.0.0-baseline.tar.gz` | 31,783,636 | 0 | سليم (232 مدخل) | `b8fb44f614d359ce0bac1609e8180d7a71455ba5783fee56ffe10887a1568555` |
| `phase33-v32.0.0-baseline.tar.gz` | 33,388,469 | 0 | سليم (245 مدخل) | `166b9a9dc1f41acee2c7672ee32a85bd1c57d3bf3be86cea83bcbff684ab0a79` |
| `phase34-v33.0.0-baseline.tar.gz` | 14,942,208 | 2 | مبتور/تالف (tar: Unexpected EOF in archive | tar: Error is not recoverable: exiting now) | `cadd272f212c0a2fa10e9d3fd13e39ee125967799f1e7c31a0d4fd9936886250` |
| `phase35-v34.0.0-baseline.tar.gz` | 21,495,808 | 2 | مبتور/تالف (tar: Unexpected EOF in archive | tar: Error is not recoverable: exiting now) | `c8312baaf5c2310c4ec27d9fcf76377d3dcc8aeba6f5ac40ce13a0ba728ec206` |
| `phase36-v35.0.0-baseline.tar.gz` | 14,155,776 | 2 | مبتور/تالف (tar: Unexpected EOF in archive | tar: Error is not recoverable: exiting now) | `2053bf19466b342b1c020d6fd5441f463a58fa5839a3f55597ee7c3ca5699cae` |
| `phase39-v38.0.0-baseline.tar.gz` | 3,670,016 | 2 | مبتور/تالف (tar: Unexpected EOF in archive | tar: Error is not recoverable: exiting now) | `a4d0fbaafe419d7b59dd100818638a6ae8dd7cbc51f6d471714fbfe18e770740` |
| `phase40-v39.0.0-baseline.tar.gz` | 7,340,032 | 2 | مبتور/تالف (tar: Unexpected EOF in archive | tar: Error is not recoverable: exiting now) | `ddfd9122880a8f3ff0d1441a6074929de5a71e1855443def5d3244800b6a8478` |
| `phase41-v40.0.0-baseline.tar.gz` | 13,369,344 | 2 | مبتور/تالف (tar: Unexpected EOF in archive | tar: Error is not recoverable: exiting now) | `05d2ee1f48b85dc91b116f0cad5c3c3e936fcaf1e7b2c88539f9040991fbbdf3` |
| `phase7-baseline.tar.gz` | 3,184,304 | 0 | سليم (84 مدخل) | `3c7d0037a5f5efb1855e3d073fe2daaa063fe6c92733be57fc5c3ee1c15a5e59` |
| `phase8-baseline.tar.gz` | 3,920,078 | 0 | سليم (91 مدخل) | `527137817e67674659ef3b005f76bbfe5474109b5f8d40a85564165b6a40d699` |
| `phase9-v9.0.0-baseline.tar.gz` | 3,961,996 | 0 | سليم (103 مدخل) | `588b0b5295ddc68381dd5e4b12a3d595233ac932e71ec4095fdf4a2d27bfec32` |
