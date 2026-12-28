# ZAHED — Phase 35 Testing & Verification Report (`v35.0.0`)

## Command Outcomes & Exit Codes
| Check | Command | Exit Code | Result |
| --- | --- | ---: | --- |
| Permanent Verification Suite | `npm run test:verify` | **`0`** | **`38/38` passed (`8` suites, `0` failed, `0` cancelled, `0` skipped, `3,027.35 ms`)** |
| TypeScript Check | `npx tsc --noEmit` (`lint_applet`) | **`0`** | **0 errors** |
| Production Build | `npm run build` (`compile_applet`) | **`0`** | **`Build succeeded - the applet is compiled`** |
| JSON Taxonomy Export | `exportTaxonomySchemaJson()` → `zahed-human-psychology-taxonomy-v35.json` | **`0`** | **Valid JSON, `13,227,242` bytes (`+174,598` vs `v34`), `27` preserved exports** |

## Suite Breakdown (`scripts/verify-encyclopedia.ts`)
- **Suite A — Structural Integrity & Unique Identifiers:** Zero duplicates; `10` volumes, `51` books, `467` articles; `M06` `34/34`, `M07` **`45/45`** (`B01:7, B02:12, B03:9, B04:9, B05:8`), `M08–M10` untouched (`0` pub, `1` draft, `145` planned); exact Phase 35 delta (`+8`, `+3,250 AR`, `+3,141 EN`).
- **Suite B — References, Citations & Linked Works:** All `refIds`/`citationIds`/`linkedWorkIds` resolve; `76` total (`40 verified`, `36 partially_verified`, `6 catalogUrl`); `10` documented legacy `extraCited` unchanged.
- **Suite C — Cross-Links Integrity:** `284` total (`0` broken, `0` self, `0` duplicate); **both legacy `M07.B03 → M07.B05` links resolve to `published` entries**; all `16` new Phase 35 links point strictly to `published` entries.
- **Suite D — Language Boundaries & Anti-Misrepresentation:** `M07` complete (`45/45`) script-pure (zero Latin in AR, zero Arabic in EN), zero raw HTML, zero leaked IDs, zero `REF-T-006`, 100% synced citations, 7 UI-only languages at `0` articles, calm safety strings present.
- **Suite E — Global Search Ranking:** All `12` new `M07.B05` queries discovered in top 3 (`11/12` ranked `#1`: `الطلاق`, `العنف الأسري`, `الإهمال العاطفي`, `حماية الأطفال أثناء النزاعات`, `الوساطة والإصلاح الأسري`, `Domestic Violence`, `Emotional Neglect`, `Fair Family Mediation`, `Bereavement in the Family`, `Rebuilding Relationships`, `Chronic Conflicts`; `الفقد` ranked `#3` behind `M05.B02.A07` and `M06.B03.A07`).
- **Suite F — Locked Content Protection:** `v29` (`45`), `v31` (`52`), `v32` (`64`), `v33` (`73`), `v34` (`82`), and `v35` (`90`) all pass; single-word tamper test on `M07.B05.C01.S01.A03` detected cleanly; unrelated metadata change produced zero false positives.
- **Suite G — Governance & Safety Gating:** `41` HS (`41` readable banner ON, `0` planned HS), `65` elevated, `361` standard; `humanSpecialistReviewCompleted: false` across all `467` entries.
- **Suite H — Dual-Reader SSR Parity:** `1` banner with exact `dir` and text in both `ArticleReader` and `ZahedBookReader` for tested HS entries; `0` banners for standard/elevated; `[1, 0, 1]` transition for `A03 → A04 → C02.A01`.

## Honest Environment Limitation
- **No headless Chromium/Playwright browser** is installed in this container. Visual browser screenshot testing was **not** executed or claimed. UI safety-banner checks used React SSR (`renderToStaticMarkup`) + `tsc --noEmit` + `vite build`.
- Initial `test:verify` run caught an entry-schema mismatch inside the newly created `scripts/locked-baseline-v35.json` (`1` failed subtest). Re-sealed immediately with the canonical `{ bookId, status, sha256, sectionsCount }` shape and re-ran to `38/38` passing.
