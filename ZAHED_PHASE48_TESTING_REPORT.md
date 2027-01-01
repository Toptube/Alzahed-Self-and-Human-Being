# ZAHED — PHASE 48 TESTING REPORT (`v48.0.0`)

## 1. Automated Verification Results

- **Suite:** `npm run test:verify -- --test-reporter=dot`
  - Result: **44 / 44 passed**, **8 suites**, **0 failed**, **0 cancelled**, **0 skipped**, **0 todo** (`9.94s`).
  - Covers `M08.B03` 10/10 published, `M08.B04`–`M10` 112/112 planned, 355/355 global `>= 600` pure-prose words in AR & EN, 0 inline bullets, 0 missing verified `REF-P-*`, 148 references (`112` verified / `36` partially verified), 350 cross-links (0 broken/self/duplicate), `41 / 78 / 348` sensitivity distribution, `LOCKED_V47` zero-drift check, `LOCKED_V48` 355-entry seal + tamper test + non-false-positive metadata test, and Dual-Reader SSR banner checks for `M08.B03` standard & elevated entries.
- **Build:** `compile_applet` → **Build succeeded**.
- **Typecheck / Lint:** `lint_applet` (`tsc --noEmit`) → **0 errors**.

## 2. Search Smoke Check (`searchGlobalContent(q, 'all', 20)`)

| Query | Hits | Top 3 | Expected Found |
|---|---:|---|---|
| التعامل مع غير المسلمين | 7 | `art:M08.B03.C01.S01.A01`, `art:M01.B01.C01.S01.A05`, `art:M05.B03.C01.S01.A06` | Yes (`#1`) |
| حقوق المخالف | 20 | `art:M08.B03.C01.S01.A02`, `art:M01.B02.C02.S01.A02`, `art:M08.B03.C02.S01.A01` | Yes (`#1`) |
| الدعوة بالحكمة | 1 | `art:M08.B03.C01.S01.A08` | Yes (`#1`) |
| رفض الكراهية والاعتداء | 1 | `art:M08.B03.C01.S01.A09` | Yes (`#1`) |
| الرحمة بالمخالف | 1 | `art:M08.B03.C02.S01.A01` | Yes (`#1`) |
| Constructive Dialogue | 20 | `art:M08.B03.C01.S01.A03`, `art:M01.B02.C01.S01.A02`, `art:M01.B02.C01.S01.A06` | Yes (`#1`) |
| Good Neighborliness | 3 | `art:M08.B03.C01.S01.A06`, `art:M08.B01.C01.S01.A04`, `art:M08.B01.C01.S01.A10` | Yes (`#1`) |
| Dehumanization | 4 | `ref:REF-P-114`, `art:M01.B02.C01.S01.A01`, `art:M05.B06.C01.S01.A03` | Yes (via `ref:REF-P-114`) |

## 3. Backup & Historical Baseline Integrity

- Pre-Phase 48 archive: `.backups/phase48-v47.0.0-baseline.tar.gz` (`55M`, `517` files, SHA-256 `127d1661e2ad6989f6ea51a01a7692edec5c7ac734fbaeea263df0a8d465d864`). Extracted to temp directory and verified `44/44` passing before Phase 48 edits.
- All **15** prior `scripts/locked-baseline-*.json` files (`v29`, `v31`–`v41`, `v43`, `v44`, `v47`) match their original SHA-256 hashes unchanged.
- New baseline `scripts/locked-baseline-v48.json`: SHA-256 `03f9acb42069116d8196d89c8107ab0197d77681ac45ed525f5241054e40177c`.
- Authoring manifest `scripts/authoring-v48-m08b03.json`: SHA-256 `e9c4ad5a8ba7386b94c60f54d4ceb0063e631ea63af21f76a8bce6bacda18409`.

## 4. Notable Testing Defect Caught & Fixed During Phase 48

- Initial `locked-baseline-v48.json` generation called `canonicalizeArticle(sample)` instead of `canonicalizeArticle(art, sample)`, triggering 355 hash mismatches in suite F. Fixed immediately by passing `(art, sample)`, adding an explicit v47-hash equality assertion for all 345 prior entries, and re-running `test:verify` to **44/44 pass**.
- Initial `M08.B03` draft audit flagged 5 entries (`A06`–`A09`, `C02.S01.A01`) below 600 pure-prose EN words (`546`–`575`); expanded their closing analytical sections and fixed 3 minor copyedit typos prior to sealing `v48`.

## 5. Testing Limitations

- **No Playwright / headless browser** exists in this container: automated UI parity used React SSR (`renderToStaticMarkup`), not visual pixel/screenshot QA.
