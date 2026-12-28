# ZAHED — Phase 34: Testing & Verification Report

## Executed Commands & Actual Exit Codes
| Command | Result | Exit Code | Key Output |
| --- | --- | ---: | --- |
| `npm run test:verify` | **PASS** | `0` | `37/37` passed (`8` suites, `0` failed, `0` cancelled, `0` skipped, `9,435.7 ms`) |
| `npx tsc --noEmit` (`lint_applet`) | **PASS** | `0` | Zero TypeScript errors |
| `npm run build` (`compile_applet`) | **PASS** | `0` | `Build succeeded - the applet is compiled` |

## Test Suites Covered (`scripts/verify-encyclopedia.ts`)
- **Suite A (Structural Integrity & Scope Guards):** Unique IDs, hierarchy, exact counts (`467` total, `313` published, `1` draft, `153` planned, `M07.B04` `9/9`, `M07.B05` `8` planned, `M08`–`M10` untouched), exact delta vs `v33` (`+9` published, `+3,504` AR, `+3,386` EN).
- **Suite B (References & Citations):** All `citationIds`, `refIds`, `linkedWorkIds` resolve; `10` open legacy items unchanged; `+4` verified refs (`35 verified / 36 partially_verified / 6 catalogUrl`).
- **Suite C (Cross-Links Integrity):** `268` total cross-links; `0` broken, `0` self-links, `0` duplicates, and **`0` links to planned articles from `M07.B04`**.
- **Suite D (Language Boundaries):** `M07.B01`–`M07.B04` (`37` entries) 100% script-pure, free of `REF-T-006`, free of raw HTML/IDs, 100% citation-synced; 7 UI-only languages at `0` articles.
- **Suite E (Global Search Ranking):** Existing checks + new AR/EN `M07.B04` queries (`الاحتواء`, `العدل بين الأبناء`, `التعامل مع الغيرة`, `Emotional Holding`, `Safety at Home`, `Discipline & Limits`, `Sibling Jealousy`) — all hit exact target articles at **`#1`**.
- **Suite F (Locked Content Protection):** `v29` (`45`), `v31` (`52`), `v32` (`64`), `v33` (`73`), `v34` (**`82`**) SHA-256 intact; single-word tamper detected; volatile metadata ignored (no false positives).
- **Suite G (Governance & Banner Gating):** `467` governance records, `38` `high_sensitivity` (`37` readable banner `true`, `1` planned `false`), `61` `elevated`, `368` `standard`, `humanSpecialistReviewCompleted: false` everywhere.
- **Suite H (Dual-Reader SSR Parity):** `ArticleReader` & `ZahedBookReader` (`renderInline: true`) render `1` calm banner for `M07.B04.A02`/`A07` (AR RTL & EN LTR), `0` for `A01`/`A04`/planned, and `[1, 0, 1]` on switch `A02 → A04 → A07`.

## Environment Limitation (Disclosed Honestly)
No headless Chromium/Playwright browser binary is available in this container; UI rendering checks were performed strictly via React SSR (`renderToStaticMarkup`), TypeScript checking (`tsc --noEmit`), and Vite production build (`npm run build`). Visual browser inspection was **not** claimed or executed.
