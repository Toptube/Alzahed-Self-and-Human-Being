# ZAHED — Phase 47 Master Report (`v47.0.0`)

**Project:** موسوعة النفس والإنسان في الإسلام — الزاهد (`ZAHED Human & Psychology Encyclopedia in Islam`)  
**Previous Version:** `v46.0.0`  
**New Internal Version:** `v47.0.0`  
**Exclusive Authorized Scope:** `M08.B02` — الكتاب الثاني من المجلد الثامن: **أخلاق الفارس** (`Ethics of the Knight`)  
**Status:** Internally published editorial milestone (`internal_editorial_published`); **NOT** human-reviewed (`0/467`), **NOT** institutionally endorsed (`none`), and **NOT** public-launch ready (`publicLaunchReady: false`).

## 1. Pre-Authoring Baseline & Backup
- Pre-Phase 47 backup created & verified: `.backups/phase47-v46.0.0-baseline.tar.gz` (`55M`, SHA-256: `a1da7508709b20589d68d3be73a93dfde6a7c366045ac386fc418bd3bc72d205`).
- Extraction test to `/tmp/v47_backup_verify`: `506/506` files matched identically (`missing=0, extra=0, sizeMis=0, hashMis=0`); verification suite passed `44/44`.
- Total archives preserved in `.backups/*.tar.gz`: **34** (zero archives deleted).
- All 14 prior baseline JSON files (`v29`–`v44`) match their recorded SHA-256 hashes identically.
- Environment disclosure: `.git` repository directory is absent in this workspace (`NO_REMOTE`); no `git init` performed and no GitHub sync claimed.

## 2. Scope Summary (`M08.B02`)
- **Volume:** `M08` (المجلد الثامن: علم النفس الاجتماعي وأخلاق التعامل)
- **Part:** `M08.P01` (الباب الأول: العلاقات وأخلاق الفارس والتعايش)
- **Book:** `M08.B02` — أخلاق الفارس (`Ethics of the Knight`) — **14 articles total** across 2 chapters / 2 sections:
  - `M08.B02.C01.S01.A01` — الصدق (`Truthfulness`): previously published in v39/v44 — **locked & untouched**.
  - **13 newly authored articles** (`A02`–`A13` + `C02.S01.A01`), promoted from `planned` to `published` (internal editorial publication only) after completing the 16-step internal cycle.
- **Strictly untouched tail:** `M08.B03`–`M10` (**122** planned entries, **0** published, **0** drafts).

## 3. Global Metrics Delta (`v46.0.0` → `v47.0.0`)
| Metric | Before (`v44/v46`) | After (`v47.0.0`) | Delta |
|---|---:|---:|---:|
| Total Articles | 467 | 467 | 0 |
| Internally Published | 332 | 345 | +13 |
| Open Drafts | 0 | 0 | 0 |
| Planned (Blueprint Only) | 135 | 122 | -13 |
| Total Words (AR) | 283,515 | 295,875 | +12,360 |
| Total Words (EN) | 273,598 | 285,743 | +12,145 |
| References (`REFERENCES_DB`) | 133 | 142 | +9 |
| Verified References | 97 | 106 | +9 |
| Partially Verified References | 36 | 36 | 0 |
| Cross-Links | 304 | 330 | +26 |
| `high_sensitivity` | 41 | 41 | 0 |
| `elevated` | 68 | 73 | +5 |
| `standard` | 358 | 353 | -5 |
| `schemaVersion` / `governanceVersion` | `44.0.0` | `47.0.0` | — |
| Human Specialist Reviews Completed | 0 | 0 | 0 |
| Institutional Endorsements | 0 | 0 | 0 |

## 4. Verification Snapshot
- `npm run test:verify`: **44/44 passed (8 suites, 0 failed)**.
- `npm run build`: **Succeeded**.
- `tsc --noEmit`: **Succeeded (0 errors)**.
- `LOCKED_V44` on live codebase: `missing=[]`, `metaMismatches=[]`, `hashMismatches=[]` (0 drift across all 332 prior published entries).
- `LOCKED_V47`: `scripts/locked-baseline-v47.json` (345 locked entries, SHA-256: `502be82b5c48dd1180a69c955491625cc254230c8700b242444340f87a4d4058`).
- Unused preserved references: `REF-T-006`, `REF-S-006`, `REF-S-007` (untouched and uncited).
- Authoring manifest: `scripts/authoring-v47-m08b02.json`.

## 5. Stop Point
Work halted strictly after completing `M08.B02` (`v47.0.0`). `M08.B03` and Volumes `M09`–`M10` were **not** started.
