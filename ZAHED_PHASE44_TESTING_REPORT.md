# ZAHED Phase 44 Testing Report — v44.0.0

## Automated Checks Executed

| Check | Result |
|---|---|
| Backup creation, `tar -tzf`, full extraction compare (479/479 files) | **PASS (0 missing/extra/size/hash mismatches)** |
| `npm run test:verify` inside restored backup copy | **44 / 44 PASS** |
| `npm run test:verify` after v44 review fixes (incl. permanent v44 invariants) | **44 / 44 PASS (0 fail, 0 skipped)** |
| `npx tsc --noEmit` (`lint_applet`) | **PASS (0 errors)** |
| `npm run build` (`compile_applet`) | **PASS (Build succeeded)** |
| Non-target byte-for-byte drift check (292 published + 135 planned) | **PASS (0 drift)** |
| EN-only AR freeze check (`M01.A01..A03`) | **PASS (exact equality)** |
| FAQs & misconceptions preservation (40/40) | **PASS (exact equality)** |
| Remaining EN raw IDs / mixed `P`-tag citations / inline bullets / missing verified `REF-P-*` | **PASS (0 / 0 / 0 / 0)** |
| Tamper detection & non-false-positive metadata tests on `v44` | **PASS** |

## Honest Environment Limitations

- **Real headless browser / visual screenshot testing:** **NOT performed** (`NO_BROWSER_BIN`, `NO_PLAYWRIGHT_PKG`).
- **Dual-Reader rendering parity:** Verified via React `renderToStaticMarkup` SSR tests only (not live browser pixels).
- **Human specialist peer review:** **NOT performed** (`0 / 467`).
