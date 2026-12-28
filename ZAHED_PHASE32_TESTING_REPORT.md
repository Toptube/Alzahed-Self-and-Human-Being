# ZAHED Phase 32 — Automated Testing & Build Report

## 1. Command Results
- **`npm run test:verify`** (`tsx --test scripts/verify-encyclopedia.ts`): **`35/35` passed**, `8` suites, `0` failed, `0` skipped, `0` cancelled.
- **`npm run lint`** (`tsc --noEmit`): **0 errors**.
- **`vite build`**: **succeeded** (`Build succeeded - the applet is compiled`).

## 2. Test Suite Breakdown

| Suite | Tests | Result | Notes |
| --- | ---: | --- | --- |
| A. Blueprint & Structural Counts | — | PASS | `467` total, `295` published, `1` draft, `171` planned (`M07.B02: 12/12`, `M07.B03–B05: 26`, `M08–M10: 145`) |
| B. References, Citations & Linked Works | 5 | PASS | `64` refs (`28` verified / `36` partially_verified), `<= 10` open legacy uncited items, `+2` verified in Phase 32 |
| C. Cross-Links Integrity | 1 | PASS | `232` cross-links, zero broken/self/duplicate links |
| D. Language Boundaries & Anti-Misrepresentation | 7 | PASS | `M07.B01` & `M07.B02` script-pure, `0` HTML, `0` leaked IDs, `0` `REF-T-006`, `7` UI-only languages at `0` articles |
| E. Global Search Ranking & Word-Boundary Safety | 5 | PASS | Includes `الغيرة` → `M07.B02.A09`, `الانفصال والتعافي` → `M07.B02.A11`, `Choosing a Spouse` → `M07.B02.A02` |
| F. Locked Content Protection (`v29`/`v31`/`v32`) | 5 | PASS | `v29` `45/45`, `v31` `52/52`, tamper detection, non-false-positive metadata test, `v32` `64/64` |
| G. Governance, Sensitivity & Safety Banner Gating | 3 | PASS | `34` `high_sensitivity` (`33` readable `true`, `434` `false`), `59` `elevated`, `374` `standard` |
| H. Dual-Reader Clinical Safety Banner SSR Parity | 3 | PASS | `ArticleReader` & `ZahedBookReader`: `1` banner on `A09`/`A11`, `0` on `A08`/`A01`/planned, `1 → 0 → 1` transition |
| **Total** | **35** | **35/35 PASS** | Duration ~2.8s |

## 3. Known Testing Limitation
- Headless browser visual rendering (screenshots/interactive click automation in Chromium/Playwright) is **not available** in this environment. UI safety-banner rendering and RTL/LTR directionality were verified via React SSR (`renderToStaticMarkup`), and compilation/type safety were verified via `tsc --noEmit` and `vite build`.
