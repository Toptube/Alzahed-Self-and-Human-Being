# ZAHED — Phase 34: Safety & Governance Report

**Governance Version:** `34.0.0` (`src/data/editorialGovernance.ts`)

## Sensitivity Classifications (`M07.B04`)
Assigned strictly by actual content risk (never downgraded to avoid banners):
- **`high_sensitivity` (2 entries — safety banner active):**
  - `M07.B04.C01.S01.A02` (**الأمان / Safety at Home**): covers neglect, yelling, violence, bodily privacy/boundaries, family conflict & separation, and child protection.
  - `M07.B04.C01.S01.A07` (**العقاب / Discipline & Limits**): covers corporal punishment risks, humiliation, abuse rejection, and referral when anger/distress overwhelms caregivers.
- **`elevated` (1 entry):**
  - `M07.B04.C01.S01.A04` (**العدل بين الأبناء / Fairness Among Children**): juristic nuance on voluntary gift equity vs. need-based maintenance and favoritism harm.
- **`standard` (6 entries):** `A01`, `A03`, `A05`, `A06`, `A08`, `A09`.

## Global Governance Distribution (`467` Entries)
| Level | `v33.0.0` | `v34.0.0` | Delta |
| --- | ---: | ---: | ---: |
| `high_sensitivity` (total) | 36 | **38** | +2 |
| `high_sensitivity` (readable — banner shown) | 35 | **37** | +2 |
| `high_sensitivity` (planned — banner suppressed) | 1 (`M07.B05.A03`) | 1 (`M07.B05.A03`) | 0 |
| `elevated` | 60 | **61** | +1 |
| `standard` | 371 | **368** | -3 |

## Mandatory Safeguards Verified
- `humanSpecialistReviewCompleted`: **`false`** (`0/313` published, `0/467` total).
- `institutionalEndorsement`: **`none`** (`0`).
- `ownerFinalDecision`: **`not_started`** (`0`).
- Mandatory expert review domains (`medical`, `psychology`, `sharia`, `social`, `editorial`, `source`, `linguistic`, `owner`) assigned to both `high_sensitivity` `M07.B04` entries.
- **No fabricated hotlines or unverified emergency URLs** anywhere in `M07.B04`.
- **Dual-Reader SSR Safety Banner Parity:** Verified in Suite H across both `ArticleReader` and `ZahedBookReader` (`renderInline: true`):
  - `A02` & `A07` (AR RTL / EN LTR): exactly **`1`** banner each with `role="note"`, correct `dir`, and calm AR/EN copy.
  - `A01` (`standard`), `A04` (`elevated`), `M07.B05.A03` (`planned`): **`0`** banners.
  - Article transition `A02 → A04 → A07`: **`[1, 0, 1]`** in both readers.
- The 7 UI-only languages remain honestly at **`0`** authored/translated articles.
