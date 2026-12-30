# ZAHED Phase 43 Authoring Report — v43.0.0

All **40** unique articles from `ZAHED_PHASE42_QUALITY_BACKLOG.json` were expanded modularly via:
- `src/data/reauthoredV43M01M03M04.ts` (6 entries)
- `src/data/reauthoredV43M05A.ts` (11 entries)
- `src/data/reauthoredV43M05B.ts` (11 entries; includes structured bullet extraction for `M05.B06.C01.S01.A05` & `M05.B06.C02.S01.A01`)
- `src/data/reauthoredV43M06.ts` (12 entries; includes verified `REF-P-*` bindings for `M06.B01.C01.S01.A01` & `A02`)
- `src/data/reauthoredV43PolishA.ts`, `src/data/reauthoredV43PolishB.ts`, `src/data/reauthoredV43Closer.ts`, and `src/data/reauthoredV43Index.ts`

## Breakdown

- **By volume:** M01: 4, M03: 1, M04: 1, M05: 22, M06: 12
- **By mode:** 3 EN-only (Arabic preserved byte-for-byte), 37 bilingual (AR+EN)
- **By sensitivity:** standard: 13, elevated: 11, high_sensitivity: 16
- **By v41 lock status:** 12 locked in v41 (all M06), 28 unlocked
- **Word count deltas (`bodyNoBullets`):** AR `+9397`, EN `+10471`
- **Word count deltas (`bodyWithBullets`):** AR `+9519`, EN `+10585`
- **FAQs & misconceptions preserved verbatim:** 40 / 40

## Complete 40-Article Table (`bodyNoBullets`)

| # | Article ID | Title (AR) | Mode | Sensitivity | AR (before → after) | EN (before → after) | Refs (P-ver) | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | `M01.B01.C01.S01.A01` | مفهوم علم النفس الإسلامي | EN-only (AR preserved) | standard | 652 → 652 (+0) | 545 → 806 (+261) | 19 (P-ver: 5) | unlocked |
| 2 | `M01.B01.C01.S01.A02` | تاريخ دراسة النفس عند المسلمين | EN-only (AR preserved) | standard | 725 → 725 (+0) | 525 → 788 (+263) | 22 (P-ver: 2) | unlocked |
| 3 | `M01.B01.C01.S01.A03` | مصادر المعرفة النفسية | EN-only (AR preserved) | standard | 646 → 646 (+0) | 458 → 774 (+316) | 8 (P-ver: 2) | unlocked |
| 4 | `M01.B01.C01.S01.A04` | العلاقة بين الوحي والعقل والتجربة | Bilingual (AR+EN) | standard | 438 → 742 (+304) | 318 → 633 (+315) | 7 (P-ver: 2) | unlocked |
| 5 | `M03.B02.C01.S01.A02` | التفكير النقدي | Bilingual (AR+EN) | standard | 424 → 708 (+284) | 304 → 603 (+299) | 7 (P-ver: 3) | unlocked |
| 6 | `M04.B04.C01.S01.A01` | التعلم | Bilingual (AR+EN) | standard | 353 → 640 (+287) | 357 → 644 (+287) | 10 (P-ver: 4) | unlocked |
| 7 | `M05.B01.C01.S01.A01` | مفهوم الصحة النفسية | Bilingual (AR+EN) | elevated | 395 → 650 (+255) | 385 → 648 (+263) | 8 (P-ver: 4) | unlocked |
| 8 | `M05.B02.C01.S01.A01` | القلق العام | Bilingual (AR+EN) | elevated | 485 → 694 (+209) | 434 → 626 (+192) | 11 (P-ver: 6) | unlocked |
| 9 | `M05.B02.C01.S01.A04` | الاكتئاب | Bilingual (AR+EN) | high_sensitivity | 470 → 685 (+215) | 460 → 665 (+205) | 10 (P-ver: 4) | unlocked |
| 10 | `M05.B02.C01.S01.A06` | الاضطراب ثنائي القطب | Bilingual (AR+EN) | elevated | 395 → 681 (+286) | 332 → 609 (+277) | 6 (P-ver: 4) | unlocked |
| 11 | `M05.B02.C01.S01.A07` | الحزن والفقد والحدود الفاصلة بينه وبين الاضطراب | Bilingual (AR+EN) | elevated | 358 → 649 (+291) | 341 → 621 (+280) | 7 (P-ver: 2) | unlocked |
| 12 | `M05.B03.C01.S01.A01` | الوسواس القهري | Bilingual (AR+EN) | high_sensitivity | 441 → 716 (+275) | 378 → 639 (+261) | 7 (P-ver: 4) | unlocked |
| 13 | `M05.B03.C01.S01.A02` | الوساوس الدينية | Bilingual (AR+EN) | high_sensitivity | 365 → 643 (+278) | 304 → 605 (+301) | 9 (P-ver: 3) | unlocked |
| 14 | `M05.B03.C01.S01.A03` | اضطراب ما بعد الصدمة | Bilingual (AR+EN) | high_sensitivity | 360 → 636 (+276) | 319 → 613 (+294) | 8 (P-ver: 5) | unlocked |
| 15 | `M05.B03.C01.S01.A05` | الصدمات المركبة | Bilingual (AR+EN) | high_sensitivity | 355 → 644 (+289) | 321 → 628 (+307) | 7 (P-ver: 3) | unlocked |
| 16 | `M05.B04.C01.S01.A01` | مفهوم اضطرابات الشخصية | Bilingual (AR+EN) | high_sensitivity | 509 → 699 (+190) | 490 → 662 (+172) | 7 (P-ver: 4) | unlocked |
| 17 | `M05.B04.C01.S01.A02` | الأنماط المختلفة وفق التصنيفات الطبية | Bilingual (AR+EN) | high_sensitivity | 431 → 677 (+246) | 406 → 630 (+224) | 6 (P-ver: 5) | unlocked |
| 18 | `M05.B04.C01.S01.A03` | الاندفاع | Bilingual (AR+EN) | elevated | 314 → 622 (+308) | 304 → 605 (+301) | 7 (P-ver: 4) | unlocked |
| 19 | `M05.B04.C01.S01.A04` | العدوان | Bilingual (AR+EN) | high_sensitivity | 448 → 638 (+190) | 442 → 617 (+175) | 8 (P-ver: 3) | unlocked |
| 20 | `M05.B04.C01.S01.A05` | الاضطرابات السلوكية | Bilingual (AR+EN) | high_sensitivity | 328 → 608 (+280) | 312 → 604 (+292) | 8 (P-ver: 4) | unlocked |
| 21 | `M05.B04.C01.S01.A06` | صعوبات تنظيم الانفعال | Bilingual (AR+EN) | high_sensitivity | 355 → 626 (+271) | 361 → 614 (+253) | 9 (P-ver: 4) | unlocked |
| 22 | `M05.B05.C01.S01.A01` | التوحد | Bilingual (AR+EN) | elevated | 441 → 661 (+220) | 407 → 612 (+205) | 7 (P-ver: 5) | unlocked |
| 23 | `M05.B05.C01.S01.A02` | اضطراب فرط الحركة وتشتت الانتباه | Bilingual (AR+EN) | elevated | 370 → 622 (+252) | 335 → 614 (+279) | 7 (P-ver: 5) | unlocked |
| 24 | `M05.B05.C01.S01.A04` | الاضطرابات المعرفية | Bilingual (AR+EN) | high_sensitivity | 360 → 619 (+259) | 300 → 600 (+300) | 7 (P-ver: 5) | unlocked |
| 25 | `M05.B05.C02.S01.A01` | الفروق بين الاضطرابات النفسية والعصبية والنمائية | Bilingual (AR+EN) | high_sensitivity | 347 → 604 (+257) | 313 → 603 (+290) | 8 (P-ver: 6) | unlocked |
| 26 | `M05.B06.C01.S01.A02` | اضطرابات الأكل | Bilingual (AR+EN) | high_sensitivity | 338 → 619 (+281) | 304 → 601 (+297) | 6 (P-ver: 4) | unlocked |
| 27 | `M05.B06.C01.S01.A05` | إيذاء الذات والانتحار: التوعية والوقاية وطلب المساعدة | Bilingual (AR+EN) | high_sensitivity | 423 → 641 (+218) | 396 → 602 (+206) | 7 (P-ver: 3) | unlocked; bullets extracted |
| 28 | `M05.B06.C02.S01.A01` | مناهضة وصمة المرض النفسي ومسؤولية المجتمع في تيسير العلاج | Bilingual (AR+EN) | elevated | 375 → 613 (+238) | 340 → 603 (+263) | 8 (P-ver: 5) | unlocked; bullets extracted |
| 29 | `M06.B01.C01.S01.A01` | مفهوم المرض والابتلاء | Bilingual (AR+EN) | standard | 310 → 612 (+302) | 316 → 620 (+304) | 9 (P-ver: 3) | v41-locked; +refs: REF-P-028, REF-P-059, REF-P-071 |
| 30 | `M06.B01.C01.S01.A02` | التوكل والأخذ بالأسباب | Bilingual (AR+EN) | standard | 315 → 614 (+299) | 314 → 612 (+298) | 9 (P-ver: 3) | v41-locked; +refs: REF-P-028, REF-P-059, REF-P-073 |
| 31 | `M06.B01.C01.S01.A03` | مشروعية التداوي | Bilingual (AR+EN) | standard | 332 → 614 (+282) | 328 → 600 (+272) | 8 (P-ver: 2) | v41-locked |
| 32 | `M06.B01.C01.S01.A04` | حدود الرقية | Bilingual (AR+EN) | high_sensitivity | 367 → 612 (+245) | 330 → 600 (+270) | 8 (P-ver: 2) | v41-locked |
| 33 | `M06.B02.C01.S01.A01` | العلاج المعرفي السلوكي | Bilingual (AR+EN) | standard | 558 → 746 (+188) | 523 → 678 (+155) | 6 (P-ver: 3) | v41-locked |
| 34 | `M06.B02.C01.S01.A02` | العلاج السلوكي | Bilingual (AR+EN) | elevated | 406 → 616 (+210) | 369 → 604 (+235) | 5 (P-ver: 4) | v41-locked |
| 35 | `M06.B02.C01.S01.A03` | العلاج الداعم | Bilingual (AR+EN) | standard | 380 → 608 (+228) | 332 → 606 (+274) | 5 (P-ver: 3) | v41-locked |
| 36 | `M06.B02.C01.S01.A04` | العلاج الأسري | Bilingual (AR+EN) | elevated | 418 → 637 (+219) | 349 → 600 (+251) | 5 (P-ver: 2) | v41-locked |
| 37 | `M06.B02.C01.S01.A05` | العلاج بالقبول والالتزام | Bilingual (AR+EN) | standard | 441 → 655 (+214) | 386 → 608 (+222) | 5 (P-ver: 4) | v41-locked |
| 38 | `M06.B02.C01.S01.A07` | العلاج النفسي الحديث ومراجعة أدلته | Bilingual (AR+EN) | elevated | 374 → 613 (+239) | 355 → 603 (+248) | 6 (P-ver: 5) | v41-locked |
| 39 | `M06.B03.C01.S01.A01` | التعامل مع القلق | Bilingual (AR+EN) | standard | 361 → 616 (+255) | 331 → 602 (+271) | 5 (P-ver: 3) | v41-locked |
| 40 | `M06.B04.C02.S01.A01` | مؤشرات الإحالة العاجلة للرعاية الطبية والوقاية من الخطر | Bilingual (AR+EN) | high_sensitivity | 351 → 608 (+257) | 318 → 611 (+293) | 5 (P-ver: 2) | v41-locked |
