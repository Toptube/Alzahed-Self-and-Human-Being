# ZAHED — PHASE 48 MASTER REPORT (`v48.0.0`)

**Project:** موسوعة النفس والإنسان في الإسلام — الزاهد (`ZAHED Human & Psychology Encyclopedia in Islam`)  
**Previous Version:** `v47.0.0`  
**New Version:** `v48.0.0`  
**Date:** `2027-01-01`  
**Exclusive Scope:** `M08.B03` — **السماحة والتعايش** (`Tolerance & Coexistence`)

## 1. Executive Summary

- Authored and internally published **10 / 10** planned articles in `M08.B03` (`C01.S01.A01`–`A09` + `C02.S01.A01`).
- **0** drift across all **345** previously published articles verified against `scripts/locked-baseline-v47.json` (`missing: []`, `metaMismatches: []`, `hashMismatches: []`).
- **112** planned articles across `M08.B04`–`M10` remain strictly untouched and `planned`.
- Pre-Phase 48 backup created and verified: `.backups/phase48-v47.0.0-baseline.tar.gz` (`55M`, `517` files, SHA-256 `127d1661e2ad6989f6ea51a01a7692edec5c7ac734fbaeea263df0a8d465d864`). Total `.backups/*.tar.gz` archives: **35** (none deleted).

## 2. Quantitative Delta (`v47.0.0` → `v48.0.0`)

| Metric | `v47.0.0` | `v48.0.0` | Delta |
|---|---:|---:|---:|
| Total Articles | 467 | 467 | 0 |
| Internally Published | 345 | 355 | +10 |
| Drafts | 0 | 0 | 0 |
| Planned (`M08.B04`–`M10`) | 122 | 112 | -10 |
| References Total (`REFERENCES_DB`) | 142 | 148 | +6 |
| Verified References | 106 | 112 | +6 |
| Partially Verified References | 36 | 36 | 0 |
| Cross-Links | 330 | 350 | +20 |
| Total Words AR (`ENCYCLOPEDIA_STATS`) | 295,875 | 305,085 | +9,210 |
| Total Words EN (`ENCYCLOPEDIA_STATS`) | 285,743 | 294,659 | +8,916 |
| Sensitivity `high_sensitivity` | 41 | 41 | 0 |
| Sensitivity `elevated` | 73 | 78 | +5 |
| Sensitivity `standard` | 353 | 348 | -5 |
| Human Specialist Reviews | 0 / 467 | 0 / 467 | 0 |
| Institutional Endorsements | `none` | `none` | 0 |

## 3. Baseline Reconciliation & Lineage

- Historical `scripts/locked-baseline-*.json` files prior to Phase 48 = **15** (`14` pre-v47 files: `v29`, `v31`–`v41`, `v43`, `v44` + `v47`). Missing versions `v30`, `v42`, `v45`, `v46` never had `locked-baseline-*.json` files (e.g., `v42` was backup/audit, `v45` was preservation, `v46` produced `scripts/reference-audit-v46.json`).
- New baseline sealed: `scripts/locked-baseline-v48.json` (**355** locked entries, SHA-256 `03f9acb42069116d8196d89c8107ab0197d77681ac45ed525f5241054e40177c`).
- Authoring manifest: `scripts/authoring-v48-m08b03.json` (**10** entries, SHA-256 `e9c4ad5a8ba7386b94c60f54d4ceb0063e631ea63af21f76a8bce6bacda18409`).
- Total `scripts/locked-baseline-*.json` files now on disk: **16**. All 15 prior files verified unchanged by SHA-256.

## 4. Verification Summary

- `npm run test:verify -- --test-reporter=dot`: **44 / 44 passed**, 8 suites, 0 failed (`9.94s`).
- `compile_applet`: **Build succeeded**.
- `lint_applet` (`tsc --noEmit`): **0 errors**.
- Search smoke check: **8 / 8** AR/EN queries found expected `M08.B03` articles (7/7 article queries ranked `#1`).
- Governance: `schemaVersion` & `governanceVersion` bumped to `'48.0.0'`; `humanSpecialistReviewCompleted: false`, `ownerFinalDecision: 'not_started'`, `institutionalEndorsement: 'none'` across all 467 entries.
