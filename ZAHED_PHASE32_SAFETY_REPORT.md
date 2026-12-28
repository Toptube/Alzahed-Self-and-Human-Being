# ZAHED Phase 32 — Safety & Clinical Governance Report

## 1. Governance Registry Distribution (`v32.0.0`, `467` total articles)

| Sensitivity Level | `v31.0.0` | `v32.0.0` | Delta | Banner Active (`shouldShowClinicalSafetyBanner`) |
| --- | ---: | ---: | ---: | --- |
| `high_sensitivity` | 32 | 34 | +2 | **33** readable (`1` planned: `M07.B05.C01.S01.A03` → `false`) |
| `elevated` | 55 | 59 | +4 | `0` (`false`) |
| `standard` | 380 | 374 | -6 | `0` (`false`) |
| **Total** | **467** | **467** | **0** | **33 `true` / 434 `false`** |

## 2. `M07.B02` Sensitivity Assignments
- **`high_sensitivity` (`2` — banner shown in both readers):**
  - `M07.B02.C01.S01.A09` — الثقة والغيرة / Trust & Jealousy
  - `M07.B02.C01.S01.A11` — الانفصال والتعافي / Separation & Recovery
- **`elevated` (`4` — banner hidden):**
  - `M07.B02.C01.S01.A02` — الاختيار / Choosing a Spouse
  - `M07.B02.C01.S01.A08` — إدارة النزاعات / Conflict Resolution
  - `M07.B02.C01.S01.A10` — الحدود الشخصية / Personal Boundaries
  - `M07.B02.C02.S01.A01` — الرحمة بين الزوجين وتوازن المنظورين في الحياة اليومية / Mercy in Marriage: Balanced Perspectives of Both Spouses
- **`standard` (`6` — banner hidden):** `A01`, `A03`, `A04`, `A05`, `A06`, `A07`.

## 3. Ethical & Safeguarding Rules Honored
- Zero abuse justification under patience, obedience, or *qiwamah*.
- Zero fake hotline numbers or invented emergency URLs.
- All governance flags remain strictly untouched across all `467` records:
  - `humanSpecialistReviewCompleted: false` (`0/295` published)
  - `institutionalEndorsement: 'none'`
  - `ownerFinalDecision: 'not_started'`

## 4. Dual-Reader SSR Safety Parity (Suite H)
- Both `ArticleReader` and `ZahedBookReader` (`renderInline: true`) were SSR-rendered via `renderToStaticMarkup`:
  - Exactly **1** calm safety banner with proper RTL/LTR `dir` and text for `M07.B02.C01.S01.A09` and `M07.B02.C01.S01.A11`.
  - Exactly **0** banners for `M07.B02.C01.S01.A08` (`elevated`), `M07.B02.C01.S01.A01` (`standard`), and planned `M07.B05.C01.S01.A03`.
  - Clean **`1 → 0 → 1`** transition across article switches in **both** readers.
