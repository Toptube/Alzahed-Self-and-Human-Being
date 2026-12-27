# ZAHED — Phase 29 Reference Report & 13 Legacy `extraCited` Audit

**Registry Total (`src/data/references.ts`):** **`60`** (`59` external + `1` internal `REF-I-001`)  
**Verification Breakdown:** **`24` `verified`** · **`36` `partially_verified`** · `6` `catalogUrl` · `0` `invalid`  
**`M06.B04` `REF-T-006` / `extraRef` / broken citations:** **`0 / 0 / 0`**

## New Verified References Added in Phase 29 (`+2`)
1. **`REF-E-003`** — World Health Organization (WHO) (2016). *mhGAP Intervention Guide for Mental, Neurological and Substance Use Disorders in Non-specialized Health Settings (Version 2.0)*. `ISBN 978-92-4-154979-0` / `ISBN-10 92-4-154979-3`. Status: **`verified`**.
2. **`REF-P-028`** — Koenig, Harold G., VanderWeele, Tyler J., & Peteet, John R. (2024). *Handbook of Religion and Health* (3rd ed.). Oxford University Press. Hardcover `ISBN 978-0190088859` / eBook `ISBN 978-0190088866`. Status: **`verified`**.

## Read-Only Audit of the 13 Legacy `extraCited` References (`8` Articles — Untouched)

| Article ID | Extra Ref ID | Status | Mentioned in Prose? | Impact & Recommended Remediation (Future Dedicated Audit Phase) |
|---|---|---|---|---|
| `M01.B03.C01.S01.A05` | `REF-T-010` | `partially_verified` | No (AR/EN) | Low-moderate (listed without inline link). Verify whether lexical definition draws on al-Raghib; either cite in definition section or remove from `refIds`. |
| `M01.B03.C01.S01.A05` | `REF-T-011` | `partially_verified` | AR only (EN: no) | Low (technical linking gap). Attach `REF-T-011` to the Arabic linguistic section `citationIds` after confirming claim wording. |
| `M01.B03.C01.S01.A06` | `REF-T-005` | `partially_verified` | No (AR/EN) | Low-moderate. Check if al-Ghazali conceptually underpins a section; otherwise move to suggested reading or drop after editorial review. |
| `M01.B04.C01.S01.A08` | `REF-T-001` | `partially_verified` | Yes (AR & EN) | Low (technical linking gap only). Add `REF-T-001` to the section mentioning al-Muhasibi. |
| `M01.B04.C01.S01.A08` | `REF-T-004` | `partially_verified` | No (AR/EN) | Low-moderate. Confirm whether Ibn Hazm informs the argument; otherwise drop during editorial audit. |
| `M01.B04.C01.S01.A08` | `REF-T-016` | `partially_verified` | Yes (AR & EN) | Low (technical linking gap only). Add `REF-T-016` to the section mentioning Ibn al-Jawzi. |
| `M01.B04.C01.S01.A09` | `REF-T-007` | `partially_verified` | No (AR/EN) | Moderate (from Phase 5 split of `REF-T-006`). Confirm which section cites *Ighathat al-Lahfan* and link or prune. |
| `M01.B04.C01.S01.A09` | `REF-T-008` | `partially_verified` | No (AR/EN) | Moderate (from Phase 5 split of `REF-T-006`). Confirm which section cites *Madarij al-Salikin* and link or prune. |
| `M03.B04.C01.S01.A05` | `REF-I-001` | `verified` | No (internal charter) | Negligible. Background editorial charter; either attach to governance/intro note or remove from claim-level `refIds`. |
| `M03.B04.C01.S01.A08` | `REF-I-001` | `verified` | No (internal charter) | Negligible. Same as above. |
| `M03.B05.C01.S01.A03` | `REF-T-004` | `partially_verified` | No (AR/EN) | Low-moderate. Confirm whether Ibn Hazm supports a claim; otherwise prune after review. |
| `M04.B01.C01.S01.A07` | `REF-T-009` | `partially_verified` | Yes (AR & EN) | Low (technical linking gap only). Attach `REF-T-009` to the section referencing al-Shatibi. |
| `M04.B01.C01.S01.A07` | `REF-T-014` | `partially_verified` | No (AR/EN) | Low-moderate. Confirm whether Ibn Khaldun supports the claim; otherwise prune after editorial review. |

**Total:** **`13`** (`3` mentioned AR+EN + `1` mentioned AR-only + `7` unmentioned heritage refs + `2` background `REF-I-001`). **Zero modifications were made to these 8 locked articles in Phase 29.**
