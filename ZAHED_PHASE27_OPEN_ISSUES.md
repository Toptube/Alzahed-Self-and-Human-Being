# ZAHED — Phase 27 Open Issues Ledger

All unresolved items remain documented honestly without silent claims of completion.

## 1. Closed or Advanced from Phase 26

1. **English search discoverability for `Tawakkul` (`M06.B01.C01.S01.A02`):** **Closed** via scoped synonym mapping in `src/utils/globalSearch.ts` (zero edits to `M06.B01` prose).
2. **Standalone catalog records for *Sunan Abi Dawud* (`3855`), *Jami' al-Tirmidhi* (`2038`, `2517`), *Musnad Ahmad* (`8952`), and *al-Adab al-Mufrad* (`273`):** **Catalog gap closed** via `REF-S-004`–`REF-S-007` (kept honestly `partially_verified` pending individual Hadith print-page inspection).

## 2. Remaining Open Items

| # | Category | Open Issue | Current Status | Required Owner / Next Action |
|---|---|---|---|---|
| 1 | Human Review | Independent human specialist reviews (Sharia, Hadith, clinical psychology, psychiatry, family/safeguarding, linguistics, methodology) | `0 / 258` completed | External review panels required before any public launch. |
| 2 | Print Pagination | Physical copy & page-number verification for **`36` `partially_verified` references** (including `7` used in `M06.B01`, `4` new Hadith collections `REF-S-004..007`, and `5` cited in `M06.B02`: `REF-P-003`, `REF-P-016`, `REF-P-017`, `REF-E-001`, `REF-T-001`, `REF-T-002`, `REF-T-009`) | Open | Manual copy inspection & Hadith grading review. |
| 3 | Cross-Link Refresh (Optional) | `M06.B01` and `M08.B02.C01.S01.A01` still mention *Abi Dawud*, *al-Tirmidhi*, *Musnad Ahmad*, and *al-Adab al-Mufrad* in notes without re-linking to `REF-S-004..007` (kept untouched in Phase 27 per non-destructive scope) | Open | Link cleanly during the dedicated `M06` final audit or `M08` authoring phase. |
| 4 | Search Precision | Short-acronym English query `ACT` matches substrings inside common words (`action`, `active`), pushing `M06.B02.C01.S01.A05` out of the top 5 results | Open (minor UX) | Add word-boundary matching for short (`<= 3`-char) ASCII acronyms in `src/utils/globalSearch.ts` in a future maintenance pass. |
| 5 | Legacy `extraRef` | `13` uncited extra refs across `8` pre-existing older articles | Open (non-blocking) | Leave untouched until targeted editorial audit of those older volumes. |
| 6 | Unauthored Volumes | `M06.B03` (`9`), `M06.B04` (`9`), and `M07–M10` (`190`) = **`208` planned blueprints** | Planned | Proceed next with `M06.B03` (`v28.0.0`). |
| 7 | Multilingual Content | `7` UI-only languages (`fr, tr, de, nl, id, it, es`) have `0` translated articles | UI-only | Defer content translation until Arabic/English human reviews pass. |
| 8 | Institutional Endorsement | External endorsements & owner final decision | `0 / none / not_started` | Do not contact external institutions until explicitly authorized by owner. |
