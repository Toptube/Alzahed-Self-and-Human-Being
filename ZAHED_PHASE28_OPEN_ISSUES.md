# ZAHED — Phase 28 Open Issues (`v28.0.0`)

## Resolved in Phase 28
- **`globalSearch.ts` short-acronym substring noise (`ACT`) & `tibb` bare-root synonym**: Fixed by hoisting `SEARCH_SYNONYMS` outside the loop, tightening `tibb` to `['تداوي', 'طب نفسي', 'الطب النفسي']`, and adding word-boundary regex matching for `<= 3`-character ASCII tokens.

## Open Issues (Honestly Retained)
1. **Independent Human Specialist Reviews (`0 / 267`)**: No Sharia, Hadith, psychiatric, clinical psychology, addiction medicine, legal, or linguistic human review has started yet. `published` denotes internal editorial publication only.
2. **Institutional Endorsement & Owner Final Decision**: `institutionalEndorsement: 'none'`; `ownerFinalDecision: 'not_started'` for all `467` records. No external institution (including Al-Azhar) has been contacted.
3. **Partially Verified References (`36 / 58`)**: Including standalone Hadith records **`REF-S-004..007`** and classical heritage print pagination across volumes — awaiting manual print-edition inspection.
4. **Pre-existing Uncited `refIds` in 8 Legacy Articles (`extraCited: 13`)**: Flagged in `M01.B03.C01.S01.A05`, `M01.B03.C01.S01.A06`, `M01.B04.C01.S01.A08`, `M01.B04.C01.S01.A09`, `M03.B04.C01.S01.A05`, `M03.B04.C01.S01.A08`, `M03.B05.C01.S01.A03`, and `M04.B01.C01.S01.A07`. Not touched in Phase 28 because prior authored volumes are locked; `M06.B03` has `0`.
5. **Remaining Unauthored Encyclopedia Scope**:
   - `M06.B04` (*Integrating Faith & Clinical Care*): `9/9 planned`
   - `M07–M10`: `190 planned` + `1 draft` (`M08.B02.C01.S01.A01`, `604 AR / 593 EN`)
6. **UI-Only Languages (`7`)**: `fr, tr, de, nl, id, it, es` remain UI-translated only (`0` translated articles).
7. **Automated Regression Test Suite**: Currently verification relies on ad-hoc `npx tsx` scripts; adding a permanent `vitest` test suite for ID uniqueness, reference sync, prose purity, and search precision is recommended.
