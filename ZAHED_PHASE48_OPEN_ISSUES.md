# ZAHED — PHASE 48 OPEN ISSUES (`v48.0.0`)

## 1. Read-Only Citation Finding Discovered in Locked `M08.B02.C01.S01.A08`

- **Issue:** In locked Phase 47 article `M08.B02.C01.S01.A08` (حفظ اللسان / Guarding Speech), `sections[1]` (`heritage_and_science_speech`, line 66 of `src/data/authoredM08B02B.ts`) cites **`REF-T-002`** (Abu Zayd al-Balkhi, *Masalih al-Abdan wa al-Anfus*) while the prose names **al-Harith al-Muhasibi** (*al-Riaya*, which is **`REF-T-001`**). In addition, its Phase 47 entry in `src/data/internalPublicationLog.ts` (line 572) mentions الغزالي (`REF-T-005`) while referencing `REF-T-002/004`.
- **Action in Phase 48:** **None (read-only observation).** `M08.B02.C01.S01.A08` is strictly locked under `v47` and outside `M08.B03` scope; logged transparently for a future authorized errata pass.
- **Confirmed clean in Phase 48:** All 10 new `M08.B03` articles map every `REF-T-*` ID accurately (`REF-T-003` Ibn Miskawayh, `REF-T-004` Ibn Hazm, `REF-T-005` Al-Ghazali, `REF-T-009` Al-Shatibi, `REF-T-010` Al-Raghib, `REF-T-014` Ibn Khaldun).

## 2. Historical Baseline File Count Reconciliation

- Earlier `v47` narrative ambiguity around 14 vs 15 baseline files is resolved on disk:
  - **14** pre-v47 `scripts/locked-baseline-*.json` files exist (`v29`, `v31`–`v41`, `v43`, `v44`). Versions `v30`, `v42`, `v45`, `v46` never had `locked-baseline-*.json` files.
  - Adding `v47` brought the count to **15** prior to Phase 48.
  - Adding `v48` brings the current total to **16**.

## 3. Ongoing Open Verification & Governance Items

1. **Human specialist reviews:** `0 / 467` completed (Sharia, Hadith, psychology, medical, linguistic, social, and owner final sign-off remain `not_started`).
2. **Institutional endorsement:** `none` (no academic, medical, or religious body endorsement claimed).
3. **Public launch readiness:** `false` (internal SPA publication only).
4. **Classical print pagination & Hadith edition verification:** Still pending human verification across heritage records (`REF-T-*`, `REF-S-*`).
5. **Partially verified references:** **36** records remain `partially_verified` (unchanged from prior baselines).
6. **Legacy unused references preserved:** `REF-T-006` (umbrella), `REF-S-006`, `REF-S-007`.
7. **Non-AR/EN content languages:** 7 UI-only languages (`fr`, `tr`, `de`, `nl`, `id`, `it`, `es`) carry `0` authored or translated articles.
8. **Git / remote status:** `.git` directory is absent in this workspace (`NO_REMOTE`); no GitHub commit/push performed or claimed.
9. **Browser visual QA:** No headless browser/Playwright in this container; SSR markup checks only.
10. **Remaining planned scope:** **112** articles across `M08.B04`–`M10` remain strictly `planned` and untouched (`M08.B04` not started).
