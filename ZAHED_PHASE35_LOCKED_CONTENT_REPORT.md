# ZAHED — Phase 35 Locked Content Protection Report (`v35.0.0`)

## Sealed Baseline Chain (SHA-256 Verified Untouched)
| Baseline File | Locked Entries | Parent | File SHA-256 |
| --- | ---: | --- | --- |
| `scripts/locked-baseline-v29.json` | `45` | — | `4b16ef56eb7f0e0f5252c7a5230d45ec49ea0a32613c84939507ea702fe6f7d5` |
| `scripts/locked-baseline-v31.json` | `52` | `v29` | `7eeb7ad2ccd69721ca71eec78d3f38a0df4da45e1d836e5086388320f1f46483` |
| `scripts/locked-baseline-v32.json` | `64` | `v31` | `e5885377c91e765c396e4b13babecbdda06d00be22f8ce3afaa8fda20a924e78` |
| `scripts/locked-baseline-v33.json` | `73` | `v32` | `c07759a8a17623e480405a4a0e4e2bcfb7fe3432507dc73858d308a914020a00` |
| `scripts/locked-baseline-v34.json` | `82` | `v33` | `3cd054746436b438ef1c09ec7c9971953f42c86fdc29429517dbb93d06684741` |
| **`scripts/locked-baseline-v35.json`** | **`90`** | **`v34`** | **`d0f5b0961cbda8d25a119cdb95287368c2bb5f0ca6d90fb8301e31af94ae89fe`** |

## Newly Locked `M07.B05` Entries (`+8` → `90` Total)
All 8 entries use the canonical entry schema `{ bookId, status, sha256, sectionsCount }` matching `v29`–`v34`:
- `M07.B05.C01.S01.A01` (الطلاق) — `sectionsCount: 3`, `status: published`
- `M07.B05.C01.S01.A02` (الفقد) — `sectionsCount: 3`, `status: published`
- `M07.B05.C01.S01.A03` (العنف الأسري) — `sectionsCount: 3`, `status: published`
- `M07.B05.C01.S01.A04` (الخلافات الممتدة) — `sectionsCount: 3`, `status: published`
- `M07.B05.C01.S01.A05` (الإهمال العاطفي) — `sectionsCount: 3`, `status: published`
- `M07.B05.C01.S01.A06` (إعادة بناء العلاقات) — `sectionsCount: 3`, `status: published`
- `M07.B05.C01.S01.A07` (حماية الأطفال أثناء النزاعات) — `sectionsCount: 3`, `status: published`
- `M07.B05.C02.S01.A01` (الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة) — `sectionsCount: 3`, `status: published`

## Tamper & Non-False-Positive Tests (`scripts/verify-encyclopedia.ts`, Suite F)
- **Prior baseline preservation:** Exact SHA-256 identity confirmed across `v29` (45), `v31` (52), `v32` (64), `v33` (73), `v34` (82), and `v35` (90).
- **Tamper detection (`M07.B05.C01.S01.A03`):** Single-word mutation appended to `sections[0].bodyAr` reliably triggered `hashMismatches: ['M07.B05.C01.S01.A03']`.
- **Non-false-positive (`M07.B05.C01.S01.A03`):** Mutating excluded technical fields (`updatedAt`, `relatedIds`, `editorialNoteEn`) returned `missing: []`, `metaMismatches: []`, `hashMismatches: []`.
- **Schema catch fixed during Phase 35:** Initial seal omitted `status`/`sectionsCount` and included `titleAr`/`titleEn`, caught immediately by Suite F; re-sealed cleanly with `{ bookId, status, sha256, sectionsCount }` and verified `38/38` passing.
