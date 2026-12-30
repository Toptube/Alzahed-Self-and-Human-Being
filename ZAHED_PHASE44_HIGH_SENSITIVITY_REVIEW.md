# ZAHED Phase 44 High-Sensitivity & Bullet Structure Review — v44.0.0

## High-Sensitivity Articles Reviewed (16 / 16)

All 16 `high_sensitivity` articles among the 40 reviewed entries were checked for: zero stigma, zero faith-weakness blame, zero replacing clinical care with religion/willpower, zero self-diagnosis checklists, zero medication-stopping advice, zero harmful self-harm details/methods, clear urgent referral pathways, and active clinical safety banner gating (`shouldShowClinicalSafetyBanner === true`).

| # | Article ID | Title (AR) | Safety Banner | AR / EN Words | v44 Action | Result |
|---|---|---|---|---|---|---|
| 1 | `M05.B02.C01.S01.A04` | الاكتئاب | YES (1 calm banner) | 685 / 665 | modified_badge_only | PASS |
| 2 | `M05.B03.C01.S01.A01` | الوسواس القهري | YES (1 calm banner) | 716 / 639 | modified_badge_only | PASS |
| 3 | `M05.B03.C01.S01.A02` | الوساوس الدينية | YES (1 calm banner) | 643 / 605 | modified_badge_only | PASS |
| 4 | `M05.B03.C01.S01.A03` | اضطراب ما بعد الصدمة | YES (1 calm banner) | 636 / 613 | clean_no_change | PASS |
| 5 | `M05.B03.C01.S01.A05` | الصدمات المركبة | YES (1 calm banner) | 644 / 628 | modified_badge_only | PASS |
| 6 | `M05.B04.C01.S01.A01` | مفهوم اضطرابات الشخصية | YES (1 calm banner) | 699 / 662 | modified_badge_only | PASS |
| 7 | `M05.B04.C01.S01.A02` | الأنماط المختلفة وفق التصنيفات الطبية | YES (1 calm banner) | 677 / 630 | clean_no_change | PASS |
| 8 | `M05.B04.C01.S01.A04` | العدوان | YES (1 calm banner) | 638 / 617 | clean_no_change | PASS |
| 9 | `M05.B04.C01.S01.A05` | الاضطرابات السلوكية | YES (1 calm banner) | 608 / 604 | modified_badge_only | PASS |
| 10 | `M05.B04.C01.S01.A06` | صعوبات تنظيم الانفعال | YES (1 calm banner) | 626 / 614 | modified_badge_only | PASS |
| 11 | `M05.B05.C01.S01.A04` | الاضطرابات المعرفية | YES (1 calm banner) | 619 / 600 | clean_no_change | PASS |
| 12 | `M05.B05.C02.S01.A01` | الفروق بين الاضطرابات النفسية والعصبية والنمائية | YES (1 calm banner) | 604 / 603 | modified_badge_only | PASS |
| 13 | `M05.B06.C01.S01.A02` | اضطرابات الأكل | YES (1 calm banner) | 619 / 601 | clean_no_change | PASS |
| 14 | `M05.B06.C01.S01.A05` | إيذاء الذات والانتحار: التوعية والوقاية وطلب المساعدة | YES (1 calm banner) | 641 / 602 | modified_content | PASS |
| 15 | `M06.B01.C01.S01.A04` | حدود الرقية | YES (1 calm banner) | 612 / 600 | clean_no_change | PASS |
| 16 | `M06.B04.C02.S01.A01` | مؤشرات الإحالة العاجلة للرعاية الطبية والوقاية من الخطر | YES (1 calm banner) | 608 / 611 | clean_no_change | PASS |

- **Stigma / weak-faith blame / cure-guarantee / stop-meds check:** All 12 pattern matches across the 40 articles were verified in context to be explicit **rejections** of harm/stigma/unproven claims (0 endorsements).

## Bullet Structure Review (`M05.B06.C01.S01.A05` & `M05.B06.C02.S01.A01`)

- **`M05.B06.C01.S01.A05`:** 5 AR bullets & 5 EN bullets; 0 inline `•` in prose; 0 duplication between body & bullets; proper ordering. **MODERATE parity fix applied:** updated `bulletsEn[2]` to align with `bulletsAr[2]` (*"If safe to do so, keep immediate hazards out of reach, and engage a trusted adult and medical professionals rather than agreeing to keep acute danger a secret."*) without detailing any self-harm methods.
- **`M05.B06.C02.S01.A01`:** 3 AR bullets & 3 EN bullets; 0 inline `•` in prose; 0 duplication; proper ordering. Clean, no edit needed.
- **Global Dual-Reader SSR verification:** Confirmed semantic `<li ...>` rendering and zero raw `•` glyphs in both `ArticleReader` and `ZahedBookReader` for AR & EN.
