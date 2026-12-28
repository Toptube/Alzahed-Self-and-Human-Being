# ZAHED — Phase 35 Safety & Governance Report (`v35.0.0`)

**Governance Version:** `35.0.0` (central policy only — zero parallel safety systems created).

## 1. Global Sensitivity Distribution (`467` Entries)
| Classification | `v34.0.0` | `v35.0.0` | Delta |
| --- | ---: | ---: | ---: |
| `high_sensitivity` (total) | `38` | **`41`** | **`+3`** |
| `high_sensitivity` (readable, banner active) | `37` | **`41`** | **`+4`** |
| `high_sensitivity` (planned, banner hidden) | `1` (`M07.B05.A03`) | **`0`** | **`-1`** |
| `elevated` | `61` | **`65`** | **`+4`** |
| `standard` | `368` | **`361`** | **`-7`** |

## 2. `M07.B05` Content-Driven Sensitivity Assignments
- **`high_sensitivity` (`4` entries — clinical safety banner ACTIVE in both readers):**
  - `M07.B05.C01.S01.A03` — العنف الأسري / Domestic Violence (pre-registered in `HIGH_SENSITIVITY_IDS`, now readable → banner ON).
  - `M07.B05.C01.S01.A05` — الإهمال العاطفي / Emotional Neglect (chronic emotional deprivation & safeguarding risk).
  - `M07.B05.C01.S01.A07` — حماية الأطفال أثناء النزاعات / Protecting Children During Conflict (triangulation, exposure to violence, trauma prevention).
  - `M07.B05.C02.S01.A01` — الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة / Fair Family Mediation & When It Is Unsafe (absolute domestic violence/coercion exclusions).
- **`elevated` (`4` entries — NO safety banner):**
  - `M07.B05.C01.S01.A01` — الطلاق / Divorce (distress, legal/fiqh distinction, unsafe-exit exception).
  - `M07.B05.C01.S01.A02` — الفقد / Bereavement in the Family (prolonged grief threshold & clinical referral).
  - `M07.B05.C01.S01.A04` — الخلافات الممتدة / Chronic Conflicts (escalation & abuse red flags).
  - `M07.B05.C01.S01.A06` — إعادة بناء العلاقات / Rebuilding Relationships (never pressuring reconciliation after harm).

## 3. Dual-Reader Safety Banner Parity (SSR Verified)
Tested via `renderToStaticMarkup` in both `ArticleReader` and `ZahedBookReader` (`scripts/verify-encyclopedia.ts`, Suite H):
- Exactly **1** calm banner with `role="note"`, proper `dir="rtl"` / `dir="ltr"`, and localized AR/EN text for all 4 `M07.B05` `high_sensitivity` entries (and retained parity across `M05`, `M06`, `M07.B02–B04`).
- Exactly **0** banners for all 4 `M07.B05` `elevated` entries and tested `standard`/`elevated` entries across `M06` & `M07`.
- Clean **`1 → 0 → 1`** transition across `M07.B05.C01.S01.A03 → A04 → C02.A01` in both readers.

## 4. Mandatory Honest Governance Flags
- `humanSpecialistReviewCompleted`: **`false`** for all `467` entries (`0/321` published).
- `institutionalEndorsement`: **`'none'`**.
- `ownerFinalDecision`: **`'not_started'`**.
- Mandatory expert review domains (`medical`, `psychology`, `sharia`) assigned to all 4 `M07.B05` `high_sensitivity` records.
- No fake hotlines, no unverified emergency URLs, no Al-Azhar/external outreach, no public launch.
- 7 UI-only languages remain at **`0`** authored/translated articles.
