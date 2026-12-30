# ZAHED Phase 44 Open Issues & Disclosures — v44.0.0

## Resolved in Phase 44

1. **`M06.B01.A01` (`REF-P-071`) & `M06.B01.A02` (`REF-P-059/073`) claim-scope overreach:** **RESOLVED** (added Schnitker preliminary/student-sample caveat; tightened Pargament & Scheier-Carver phrasing).
2. **`M05.B06.C01.S01.A05` AR/EN safety bullet #3 asymmetry:** **RESOLVED** (aligned without method details).
3. **7 raw technical IDs leaked inside reader-facing EN prose (`M01.A01..A04`):** **RESOLVED**.
4. **16 mixed-source sections badged `P` while citing `Q`/`T` sources:** **RESOLVED** (aligned to `I`).
5. **2 minor repeated n-gram phrases (`M05.B01.A01` EN; `M06.B02.A05` AR):** **RESOLVED**.

## Open Issues (Honest Disclosures — Unresolved / Out of Scope)

1. **4 legacy Arabic raw technical ID markers inside `M01.B01.C01.S01.A01` (`definition`, `quran`) & `A02` (`synthesis_tazkiya`, `modern_separation`):** Intentionally preserved to keep the AR text frozen verbatim as in v43. Recommend cleaning in a future explicit Arabic copy-editing pass if approved by owner.
2. **36 `partially_verified` references** across `REFERENCES_DB` (28 cited across the 40 reviewed articles): preserved without promotion pending primary-source human verification.
3. **3 unused preserved references:** `REF-T-006`, `REF-S-006`, `REF-S-007`.
4. **6 truncated pre-existing historical backup archives** in `.backups/` (`phase34..36`, `phase39..41`) and absent `phase37`/`phase38`. Mitigated by clean verified `phase42`, `phase43`, and `phase44` backups.
5. **No Git repository (`NO_GIT_REPO`)** inside workspace; `.gitignore` does not yet exclude `.backups/`.
6. **135 planned blueprint entries (`M08.B02–M10`)** untouched by design.
7. **7 UI-only languages (`fr, tr, de, nl, id, it, es`)** remain at 0 authored/translated articles.
8. **Human specialist review:** `0 / 467` completed (`false`).
9. **Institutional endorsement:** `none`.
10. **Public launch readiness:** `false`.
11. **Headless browser visual testing:** Unavailable in container (`NO_BROWSER_BIN`, `NO_PLAYWRIGHT_PKG`).
