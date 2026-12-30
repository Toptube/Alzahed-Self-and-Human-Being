# ZAHED Phase 41 — Target Inventory Report (Pre-Authoring Audit)

**Version Target:** `v41.0.0` (Batch 2D — Historical Fingerprinted Articles)
**Audit Date:** 2026-12-29
**Baseline Audited:** Live `v40.0.0` (`scripts/locked-baseline-v40.json`, 304 locked entries)
**Backup Verified:** `.backups/phase41-v40.0.0-baseline.tar.gz` (408 entries, 389 files, 50,309,842 bytes, SHA-256: `47179f764d122c9839cbe5f8217b6567dd7864b12c55f769bb12b6c2de0c763d`)

## 1. Summary

| Metric | Value |
| --- | ---: |
| Total Target Articles | **87** |
| Overlap with Previous Migrations (v37:34, v38:57, v39:25, v40:89) | **0** |
| Excluded M06 Articles (already EN ≥ 300) | **12** |
| Old AR bodyNoBullets Sum | **20,854** |
| Old EN bodyNoBullets Sum | **18,737** |
| Sensitivity: standard | **37** |
| Sensitivity: elevated | **34** |
| Sensitivity: high_sensitivity | **16** |
| Targets Currently Lacking a Verified REF-P-* Source | **9** (to be paired with verified REF-P-* during re-authoring) |
| Targets Containing Retired REF-T-006 | **0** |

### Distribution by Volume & Book

| Book | Volume | Count |
| --- | --- | ---: |
| `M04.B03` | `M04` | 10 |
| `M06.B01` | `M06` | 5 |
| `M06.B02` | `M06` | 1 |
| `M06.B03` | `M06` | 8 |
| `M06.B04` | `M06` | 8 |
| `M07.B01` | `M07` | 7 |
| `M07.B02` | `M07` | 12 |
| `M07.B03` | `M07` | 9 |
| `M07.B04` | `M07` | 9 |
| `M07.B05` | `M07` | 8 |
| `M08.B01` | `M08` | 10 |

### Excluded M06 Entries (Already EN ≥ 300 in v40.0.0)

`M06.B01.C01.S01.A01`, `M06.B01.C01.S01.A02`, `M06.B01.C01.S01.A03`, `M06.B01.C01.S01.A04`, `M06.B02.C01.S01.A01`, `M06.B02.C01.S01.A02`, `M06.B02.C01.S01.A03`, `M06.B02.C01.S01.A04`, `M06.B02.C01.S01.A05`, `M06.B02.C01.S01.A07`, `M06.B03.C01.S01.A01`, `M06.B04.C02.S01.A01` (12 entries untouched).

## 2. Full 87-Article Pre-Authoring Inventory

| # | Article ID | Title (AR / EN) | Sensitivity | Old AR NB | Old EN NB | Earliest Baseline | V40 SHA-256 (prefix) | Reason |
| ---: | --- | --- | --- | ---: | ---: | --- | --- | --- |
| 1 | `M04.B03.C01.S01.A01` | التغيرات النفسية / Psychological Transitions | `elevated` | 275 | 221 | `v29` | `b64c201081b8…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 2 | `M04.B03.C01.S01.A02` | الهوية والاستقلال / Identity & Autonomy | `elevated` | 196 | 165 | `v29` | `542ec4850c55…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 3 | `M04.B03.C01.S01.A03` | العلاقة مع الوالدين / Relationship with Parents | `elevated` | 240 | 187 | `v29` | `0269756f129b…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 4 | `M04.B03.C01.S01.A04` | الصداقة / Youth Friendships | `elevated` | 193 | 183 | `v29` | `c8182267061b…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 5 | `M04.B03.C01.S01.A05` | الحب والمشاعر / Emotions & Affection in Youth | `elevated` | 239 | 220 | `v29` | `1aa9ee91f30a…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 6 | `M04.B03.C01.S01.A06` | ضغط الأقران / Peer Pressure | `elevated` | 205 | 176 | `v29` | `e8d45e2e9c68…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 7 | `M04.B03.C01.S01.A07` | المسؤولية / Responsibility | `elevated` | 198 | 159 | `v29` | `080e813f1a97…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 8 | `M04.B03.C01.S01.A08` | اتخاذ القرار / Decision Skills for Youth | `elevated` | 158 | 136 | `v29` | `842b14f1f6ee…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 9 | `M04.B03.C01.S01.A09` | الاستخدام الرقمي / Digital Life & Youth | `elevated` | 192 | 158 | `v29` | `380fbd0814ae…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 10 | `M04.B03.C01.S01.A10` | التوجيه والحوار / Dialogue & Mentorship | `elevated` | 223 | 224 | `v29` | `22722c011cee…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 11 | `M06.B01.C01.S01.A05` | الرقية الشرعية / Authentic Ruqyah | `elevated` | 264 | 266 | `v29` | `110292cae7bc…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 12 | `M06.B01.C01.S01.A06` | الفرق بين العلاج المشروع والشعوذة / Legitimate Care vs. Superstition | `high_sensitivity` | 292 | 278 | `v29` | `f001004b54ec…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 13 | `M06.B01.C01.S01.A07` | أخلاقيات المعالج / Therapist & Counselor Ethics | `elevated` | 257 | 244 | `v29` | `bfd169f6d640…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 14 | `M06.B01.C02.S01.A01` | المصفوفة العملية للفصل بين التزكية والإرشاد والعلاج والطب / Matrix Separating Spiritual Care, Counseling, Therapy & Medicine | `elevated` | 263 | 247 | `v29` | `41b32addd37d…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 15 | `M06.B01.C02.S01.A02` | حقوق المريض النفسي في الكرامة والسرية والموافقة المستنيرة / Patient Rights: Dignity, Confidentiality & Informed Consent | `high_sensitivity` | 272 | 237 | `v29` | `eb907dad3d02…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 16 | `M06.B02.C01.S01.A06` | العلاج المتمركز حول الشخص / Person-Centered Therapy | `standard` | 357 | 281 | `v29` | `936e825bb418…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 17 | `M06.B03.C01.S01.A02` | التعامل مع الحزن / Navigating Sadness | `standard` | 305 | 243 | `v29` | `0b713f7a7c9b…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 18 | `M06.B03.C01.S01.A03` | التعامل مع الغضب / Managing Anger | `elevated` | 327 | 284 | `v29` | `3d4697b39492…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 19 | `M06.B03.C01.S01.A04` | التعامل مع الوسواس / Navigating OCD & Intrusions | `elevated` | 303 | 246 | `v29` | `4e7d11ba1f6b…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 20 | `M06.B03.C01.S01.A05` | التعامل مع الخوف / Working Through Fear | `elevated` | 247 | 198 | `v29` | `18600dc3befe…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 21 | `M06.B03.C01.S01.A06` | التعامل مع الصدمات / Trauma Recovery | `high_sensitivity` | 351 | 297 | `v29` | `cd41e2f0a7b3…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 22 | `M06.B03.C01.S01.A07` | التعامل مع الفقد / Healing After Loss | `standard` | 307 | 245 | `v29` | `1209f497b66d…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 23 | `M06.B03.C01.S01.A08` | التعافي من الإدمان / Addiction Recovery | `high_sensitivity` | 309 | 235 | `v29` | `b60e0c958a3c…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 24 | `M06.B03.C01.S01.A09` | الوقاية من الانتكاس / Relapse Prevention | `elevated` | 259 | 230 | `v29` | `265bba6d080c…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 25 | `M06.B04.C01.S01.A01` | أثر العبادة في التعافي / Worship Supporting Recovery | `standard` | 257 | 222 | `v29` | `d4ee0489ecb4…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 26 | `M06.B04.C01.S01.A02` | الرجاء والصبر / Hope & Patience in Healing | `standard` | 232 | 203 | `v29` | `c0f41939febc…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 27 | `M06.B04.C01.S01.A03` | الدعم الاجتماعي / Social Support | `standard` | 217 | 179 | `v29` | `0ca577a2ee95…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 28 | `M06.B04.C01.S01.A04` | العلاج النفسي المتخصص / Specialized Psychotherapy | `standard` | 235 | 185 | `v29` | `df00692e2e81…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 29 | `M06.B04.C01.S01.A05` | الطب النفسي / Psychiatry | `elevated` | 234 | 184 | `v29` | `39c506903d14…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 30 | `M06.B04.C01.S01.A06` | الدواء والمتابعة الطبية / Medication & Follow-Up | `high_sensitivity` | 243 | 199 | `v29` | `fc9c40ebbb8e…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 31 | `M06.B04.C01.S01.A07` | الإحالة إلى المتخصص / Referral Standards | `elevated` | 244 | 209 | `v29` | `e6bedc592784…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 32 | `M06.B04.C01.S01.A08` | حدود التدخل غير المتخصص / Limits of Non-Specialist Help | `high_sensitivity` | 240 | 197 | `v29` | `aa9bd23af3e0…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 33 | `M07.B01.C01.S01.A01` | الخصائص والاحتياجات النفسية / Psychological Needs | `standard` | 312 | 284 | `v31` | `3abc2539c25e…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 34 | `M07.B01.C01.S01.A02` | الفروق الفردية / Individual Variation | `standard` | 286 | 252 | `v31` | `a060a5f03691…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 35 | `M07.B01.C01.S01.A03` | التواصل / Communication | `standard` | 266 | 230 | `v31` | `fcf4324576eb…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 36 | `M07.B01.C01.S01.A04` | الاحترام المتبادل / Mutual Respect | `standard` | 260 | 216 | `v31` | `51eb309397b6…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 37 | `M07.B01.C01.S01.A05` | الحقوق والواجبات / Rights & Responsibilities | `elevated` | 262 | 228 | `v31` | `83561d4f9d54…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 38 | `M07.B01.C01.S01.A06` | التصورات الخاطئة عن الجنسين / Common Myths About Gender | `elevated` | 173 | 138 | `v31` | `7f9e848bcbf5…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 39 | `M07.B01.C01.S01.A07` | التعامل مع الاختلاف / Navigating Difference | `standard` | 199 | 179 | `v31` | `e284b5290c08…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 40 | `M07.B02.C01.S01.A01` | الاستعداد النفسي / Emotional Readiness | `standard` | 204 | 193 | `v32` | `f359ac600d9f…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 41 | `M07.B02.C01.S01.A02` | الاختيار / Choosing a Spouse | `elevated` | 203 | 199 | `v32` | `5fcc6dee3397…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 42 | `M07.B02.C01.S01.A03` | التوقعات / Expectations | `standard` | 169 | 155 | `v32` | `fd9af22bdd16…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 43 | `M07.B02.C01.S01.A04` | المودة والرحمة / Affection & Mercy | `standard` | 186 | 170 | `v32` | `24be08d9bf46…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 44 | `M07.B02.C01.S01.A05` | الاحتياجات العاطفية / Emotional Needs | `standard` | 148 | 138 | `v32` | `98b559640373…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 45 | `M07.B02.C01.S01.A06` | التواصل الزوجي / Marital Communication | `standard` | 150 | 126 | `v32` | `ef94f426383c…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 46 | `M07.B02.C01.S01.A07` | الخلافات / Disagreements | `standard` | 151 | 150 | `v32` | `e91368454808…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 47 | `M07.B02.C01.S01.A08` | إدارة النزاعات / Conflict Resolution | `elevated` | 171 | 159 | `v32` | `3237ad5db54f…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 48 | `M07.B02.C01.S01.A09` | الثقة والغيرة / Trust & Jealousy | `high_sensitivity` | 224 | 215 | `v32` | `2278ce2fa5b5…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 49 | `M07.B02.C01.S01.A10` | الحدود الشخصية / Personal Boundaries | `elevated` | 142 | 140 | `v32` | `26a38106358a…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 50 | `M07.B02.C01.S01.A11` | الانفصال والتعافي / Separation & Recovery | `high_sensitivity` | 187 | 169 | `v32` | `1ea3a420b16f…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 51 | `M07.B02.C02.S01.A01` | الرحمة بين الزوجين وتوازن المنظورين في الحياة اليومية / Mercy in Marriage: Balanced Perspectives of Both Spouses | `elevated` | 186 | 171 | `v32` | `1ddc9440a9be…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 52 | `M07.B03.C01.S01.A01` | العلاقة بين الأبناء والوالدين / Parent-Child Relationship | `standard` | 246 | 238 | `v33` | `b6dc1327f72d…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 53 | `M07.B03.C01.S01.A02` | البر / Filial Kindness (Birr) | `standard` | 217 | 232 | `v33` | `56ce2e5042ef…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 54 | `M07.B03.C01.S01.A03` | حقوق الوالدين / Rights of Parents | `elevated` | 216 | 217 | `v33` | `3505ec23b2e1…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 55 | `M07.B03.C01.S01.A04` | مسؤولية الأب / Father’s Role | `standard` | 205 | 202 | `v33` | `2802ede72ab3…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 56 | `M07.B03.C01.S01.A05` | مسؤولية الأم / Mother’s Role | `standard` | 198 | 208 | `v33` | `24eca1464183…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 57 | `M07.B03.C01.S01.A06` | التربية المشتركة / Co-Parenting | `standard` | 191 | 187 | `v33` | `692b5869d5ce…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 58 | `M07.B03.C01.S01.A07` | التعامل مع الخلافات / Managing Family Disagreements | `high_sensitivity` | 246 | 261 | `v33` | `ffa97cdbd360…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 59 | `M07.B03.C01.S01.A08` | الوالدان المسنان / Aging Parents | `high_sensitivity` | 250 | 238 | `v33` | `c1ca961c907f…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 60 | `M07.B03.C01.S01.A09` | العلاقات بين الإخوة / Sibling Relationships | `standard` | 211 | 211 | `v33` | `79bb752f3e8d…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 61 | `M07.B04.C01.S01.A01` | الاحتواء / Emotional Holding | `standard` | 277 | 262 | `v34` | `11c53fe61916…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 62 | `M07.B04.C01.S01.A02` | الأمان / Safety at Home | `high_sensitivity` | 291 | 296 | `v34` | `1a349eb68b2e…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 63 | `M07.B04.C01.S01.A03` | الحب والتقدير / Love & Affirmation | `standard` | 227 | 210 | `v34` | `918b934c3d5e…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 64 | `M07.B04.C01.S01.A04` | العدل بين الأبناء / Fairness Among Children | `elevated` | 265 | 258 | `v34` | `9d28da9c5c33…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 65 | `M07.B04.C01.S01.A05` | التعامل مع الغيرة / Addressing Sibling Jealousy | `standard` | 222 | 239 | `v34` | `4e2560ce044e…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 66 | `M07.B04.C01.S01.A06` | الحوار / Family Dialogue | `standard` | 209 | 187 | `v34` | `53453a3b00ea…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 67 | `M07.B04.C01.S01.A07` | العقاب / Discipline & Limits | `high_sensitivity` | 310 | 278 | `v34` | `596e0b0b7e03…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 68 | `M07.B04.C01.S01.A08` | بناء الشخصية / Character Building at Home | `standard` | 221 | 199 | `v34` | `8b335a7cdd75…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 69 | `M07.B04.C01.S01.A09` | الاستقلال والمسؤولية / Autonomy & Duty | `standard` | 228 | 188 | `v34` | `276fe2f2caa8…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 70 | `M07.B05.C01.S01.A01` | الطلاق / Divorce | `elevated` | 294 | 267 | `v35` | `6356e93bc00c…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 71 | `M07.B05.C01.S01.A02` | الفقد / Bereavement in the Family | `elevated` | 286 | 290 | `v35` | `2eb58071d2d9…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 72 | `M07.B05.C01.S01.A03` | العنف الأسري / Domestic Violence | `high_sensitivity` | 264 | 255 | `v35` | `cb4d81bd791a…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 73 | `M07.B05.C01.S01.A04` | الخلافات الممتدة / Chronic Conflicts | `elevated` | 243 | 203 | `v35` | `d62d21a25509…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 74 | `M07.B05.C01.S01.A05` | الإهمال العاطفي / Emotional Neglect | `high_sensitivity` | 250 | 230 | `v35` | `7180fdde3717…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 75 | `M07.B05.C01.S01.A06` | إعادة بناء العلاقات / Rebuilding Relationships | `elevated` | 210 | 190 | `v35` | `9c037dea1a8a…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 76 | `M07.B05.C01.S01.A07` | حماية الأطفال أثناء النزاعات / Protecting Children During Conflict | `high_sensitivity` | 215 | 207 | `v35` | `983fb96452fe…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 77 | `M07.B05.C02.S01.A01` | الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة / Fair Family Mediation & When It Is Unsafe | `high_sensitivity` | 255 | 238 | `v35` | `b9d874da0974…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 78 | `M08.B01.C01.S01.A01` | التعارف / Getting to Know Others | `standard` | 256 | 250 | `v36` | `809f6e89d475…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 79 | `M08.B01.C01.S01.A02` | الصداقة / Friendship | `standard` | 264 | 224 | `v36` | `3414637f1ada…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 80 | `M08.B01.C01.S01.A03` | الصحبة / Companionship | `standard` | 274 | 233 | `v36` | `ed9b6e58c3be…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 81 | `M08.B01.C01.S01.A04` | الجوار / Neighborliness | `standard` | 289 | 247 | `v36` | `60efb095ee11…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 82 | `M08.B01.C01.S01.A05` | صلة الرحم / Kinship Ties | `elevated` | 284 | 244 | `v36` | `f76f49e04c66…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 83 | `M08.B01.C01.S01.A06` | الاحترام / Respect | `standard` | 243 | 217 | `v36` | `20c0fd561f79…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 84 | `M08.B01.C01.S01.A07` | الثقة / Trust | `standard` | 257 | 213 | `v36` | `3bf6811e8d81…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 85 | `M08.B01.C01.S01.A08` | التسامح / Forgiveness | `elevated` | 240 | 226 | `v36` | `474ff1c090d0…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 86 | `M08.B01.C01.S01.A09` | الاعتذار / Apology | `standard` | 231 | 200 | `v36` | `927d4fe93242…` | EN bodyNoBullets 120–299 under historical fingerprint |
| 87 | `M08.B01.C01.S01.A10` | المصالحة / Reconciliation | `elevated` | 256 | 242 | `v36` | `8d495d07cd26…` | EN bodyNoBullets 120–299 under historical fingerprint |

## 3. Existing Targets Without Verified Peer-Reviewed Reference (REF-P-*)

These 9 targets currently contain zero `sourceClass === "P" && verificationStatus === "verified"` references and will receive strictly relevant verified `REF-P-*` citations from the existing verified catalog during Phase 41 authoring:

- `M04.B03.C01.S01.A02`, `M04.B03.C01.S01.A03`, `M04.B03.C01.S01.A04`, `M04.B03.C01.S01.A05`, `M04.B03.C01.S01.A07`, `M04.B03.C01.S01.A10`
- `M06.B01.C01.S01.A05`
- `M07.B01.C01.S01.A05`
- `M08.B01.C01.S01.A03`

## 4. Non-Negotiable Constraints

1. Historical baseline files `scripts/locked-baseline-v29.json` through `scripts/locked-baseline-v40.json` remain byte-for-byte untouched.
2. None of the 36 `partially_verified` references may be promoted to `verified`.
3. None of the 135 `planned` entries (`M08.B02–M10`) may be started.
4. No 7-language translation work (`fr, tr, de, nl, id, it, es`) may begin.
5. Every re-authored entry must satisfy `FLEXIBLE_QUALITY_TIERS_V39` independently in both AR and EN (`bodyNoBullets`).
