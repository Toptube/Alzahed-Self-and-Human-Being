# ZAHED Phase 50 — Testing & Checksum Report (`v50.0.0`)

## Automated Verification Suite

- **Command:** `npm run test:verify -- --test-reporter=dot`
- **Result:** **`44 / 44` passed (`8` suites, `0` failed, `0` skipped, `22.63s`)**
- **Build (`compile_applet`):** Build succeeded (`vite build`).
- **Type Check (`lint_applet` / `tsc --noEmit`):** Completed successfully with `0` errors.
- **Restore-Copy Test:** `npm --prefix /tmp/v50_backup_verify run test:verify -- --test-reporter=dot` — **`44 / 44` passed (`8` suites, `0` failed, `12.58s`)**.

## Key Phase 50 Assertions Verified

- `LOCKED_V49` verification on live codebase: `missing: []`, `metaMismatches: []`, `hashMismatches: []` (`365/365` prior entries intact).
- `LOCKED_V50` self-verification (`374/374` entries) + tamper detection on `M08.B05.C01.S01.A07` (`bodyEn` single-word mutation caught) + non-false-positive metadata check (`updatedAt: '2099-08-08'` ignored).
- Global compliance: `374/374` published articles `>= 600` pure prose words in both AR and EN, `0` inline bullets, `0` missing verified `REF-P-*`.
- Cross-link integrity: `388` total (`370 + 18`), `0` broken, `0` self, `0` duplicate; `M08.B05.C01.S01.A03 -> M08.B06.C03.S01.A02` preserved; `M07.B05.C02.S01.A01 -> M08.B05.C01.S01.A07` now resolves to `published`.
- Sensitivity & Dual-Reader SSR Parity: `41` `high_sensitivity` (banner shown), `83` `elevated` / `343` `standard` (`0` clinical banners rendered in BOTH `ArticleReader` and `ZahedBookReader` for `A01`, `A04`, `A07`, and `A09`).

## Bilingual Search Smoke Test (`searchGlobalContent`)

- **16 / 18** AR/EN queries ranked their target `M08.B05` article **`#1`**: `التكافل` (`A01 #1`), `Solidarity` (`A01 #1`), `التعاون` (`A02 #1`), `Cooperation` (`A02 #1`), `جبر الخواطر` (`A03 #1`), `Consoling` (`A03 #1`), `العدالة` (`A04 #1`), `Social Justice` (`A04 #1`), `حفظ الحقوق` (`A05 #1`), `Protection of Rights` (`A05 #1`), `الإنصاف` (`A06 #1`), `Equity & Fairness` (`A06 #1`), `الإصلاح بين الناس` (`A07 #1`), `المسؤولية المشتركة` (`A08 #1`), `ازدهار المجتمعات` (`A09 #1`), `Societal Flourishing` (`A09 #1`).
- **2 / 18** ranked **`#2`**: `Mediation` (`#2` behind `M07.B05.C02.S01.A01`), `Stewardship` (`#2` behind `M01.B02.C02.S01.A03`).

## SHA-256 Checksums (All 18 Locked Baselines + Manifest + Backup)

| Artifact | SHA-256 |
|---|---|
| `scripts/locked-baseline-v29.json` | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` |
| `scripts/locked-baseline-v31.json` | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` |
| `scripts/locked-baseline-v32.json` | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` |
| `scripts/locked-baseline-v33.json` | `c07759a8a17623e480405a4a0e4e2bcfb7fe3432507dc73858d308a914020a00` |
| `scripts/locked-baseline-v34.json` | `3cd054746436b438ef1c09ec7c9971953f42c86fdc29429517dbb93d06684741` |
| `scripts/locked-baseline-v35.json` | `d0f5b0961cbda8d25a119cdb95287368c2bb5f0ca6d90fb8301e31af94ae89fe` |
| `scripts/locked-baseline-v36.json` | `f6f43c5f1947a9419a114f888e5b0fa8369c438ca6ff71c86c1550e582a03883` |
| `scripts/locked-baseline-v37.json` | `a268a01687766169a16136f17f757883ac0fe94ed5d4c66b0bbe9b8d803561e7` |
| `scripts/locked-baseline-v38.json` | `6efbe7406fe937685febc9348f4ed31e70f08d11d0f2b8c1d5a0609a2ad9a53c` |
| `scripts/locked-baseline-v39.json` | `10dd726ea310220061f41db90c252ec23d7bb15519dacf8c3467a8425e50393e` |
| `scripts/locked-baseline-v40.json` | `51b591e0e9b9b0d28e706e539fed770a23e222b2be732fe9f64a3332e638a0db` |
| `scripts/locked-baseline-v41.json` | `231164fc887a23c8dfc2db53189e754a4e093eba8bfeab81706334b5ba50bee1` |
| `scripts/locked-baseline-v43.json` | `e23f7dd74f2ebfe295dfbc353274df9aac85c53f3b3d3f01388fbb5e62f0b853` |
| `scripts/locked-baseline-v44.json` | `218d8bb07264ca90dd7dee113da503af0cbd59855adc4e29dad34b3c1dcdd842` |
| `scripts/locked-baseline-v47.json` | `502be82b5c48dd1180a69c955491625cc254230c8700b242444340f87a4d4058` |
| `scripts/locked-baseline-v48.json` | `03f9acb42069116d8196d89c8107ab0197d77681ac45ed525f5241054e40177c` |
| `scripts/locked-baseline-v49.json` | `0d216dfe3684aa087d2226e8cf0b57a43251b450b698c6b38e296f6c38f9b3cb` |
| `scripts/locked-baseline-v50.json` | `0a381525a68c9142dd4c8f3edfa70672c1ce1ea9afa9bf89dbf2dbf91c6e8f86` |
| `scripts/authoring-v50-m08b05.json` | `5b8f09b8460bc09304da9d3884a13eefaf8464e8aa0274d0f2c869e6bb91ec4b` |
| `.backups/phase50-v49.0.0-baseline.tar.gz` | `15474e9c9c52d20e5e8216a52daec3d6cf912b1065cff76693bd679999bea579` |
