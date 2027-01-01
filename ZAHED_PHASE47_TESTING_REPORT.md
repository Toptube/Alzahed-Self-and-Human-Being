# ZAHED — Phase 47 Testing & Verification Report (`v47.0.0`)

## Automated Checks Executed
1. **`npm run test:verify`** (`scripts/verify-encyclopedia.ts`): **44/44 passed (8 suites, 0 failed)** in `15.87s`.
   - Suite A (Structural Integrity): `M08.B02` = `14/14` published (`0` draft, `0` planned); `M08.B03`–`M10` = `122/122` strictly planned; exact delta above `v29`–`v44`.
   - Suite B (References): `142` total (`106` verified, `36` partially_verified, `6` with `catalogUrl`); all 9 Phase 47 `REF-P-102..110` verified and resolved.
   - Suite C (Cross-Links): `330` total (`+26` over v44), `0` broken, `0` self-referencing, `0` duplicate.
   - Suite D (Language & Quality): `345/345` published entries >= 600 pure prose words in AR & EN, `0` inline bullets, `0` missing verified `REF-P-*`, 7 UI-only languages remain at `0` authored/translated entries.
   - Suite E (Search Ranking): All tested queries pass. Additional `searchGlobalContent` smoke checks confirmed **#1 ranking** for `الأمانة`, `الشجاعة`, `الدفاع عن المظلوم`, `المبادرة بالسلام`, `Restoring Rights`, and `Nine-Dimension`.
   - Suite F (Locked Content SHA-256):
     - `LOCKED_V44`: `missing=[]`, `metaMismatches=[]`, `hashMismatches=[]` (0 drift on all 332 prior published articles).
     - `LOCKED_V47`: `345/345` locked entries match; tamper mutation on `M08.B02.C01.S01.A06` detected; non-substantive `updatedAt` metadata change does NOT trigger false positive.
   - Suite G (Governance & Safety Banner): `high_sensitivity=41`, `elevated=73`, `standard=353`; banner shown for `41` readable high-sensitivity entries only; `0` banners for all `M08.B02` entries.
   - Suite H (Dual-Reader SSR Parity): `ArticleReader` and `ZahedBookReader` render `0` safety banners across tested standard & elevated `M08.B02` entries (`A02`, `A06`, `A08`, `A12`, `C02.S01.A01`).
2. **`npm run build`**: **Succeeded**.
3. **`npx tsc --noEmit`**: **Succeeded (0 errors)**.

## Historical Baselines & Backup Integrity
- All 14 prior baseline JSON files (`scripts/locked-baseline-v29.json` through `v44.json`) retain their exact pre-Phase 47 SHA-256 hashes.
- `scripts/locked-baseline-v47.json` SHA-256: `502be82b5c48dd1180a69c955491625cc254230c8700b242444340f87a4d4058`.
- `.backups/phase47-v46.0.0-baseline.tar.gz` SHA-256: `a1da7508709b20589d68d3be73a93dfde6a7c366045ac386fc418bd3bc72d205` (34 archives preserved).

## Not Tested in This Environment
- Headless browser rendering, visual layout screenshots, responsive mobile inspection, and live interactive click-through (Playwright/browser tooling is not installed in this container).
- Human specialist scholarly/sharia/psychological/linguistic reviews (`0/467`).
