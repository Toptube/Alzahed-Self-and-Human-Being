# ZAHED Phase 43 Open Issues & Disclosures — v43.0.0

## Resolved in Phase 43

1. **40 articles below 600 pure prose words (`bodyNoBullets`):** **RESOLVED** — now **332 / 332** >= 600 in BOTH AR and EN.
2. **2 articles with inline `• ` bullets inside body prose:** **RESOLVED** — extracted cleanly into `bulletsAr`/`bulletsEn`; **0** remaining globally.
3. **2 articles lacking a verified `REF-P-*` peer-reviewed reference:** **RESOLVED** — bound existing verified `REF-P-028/059/071/073`; **0** remaining globally.

## Remaining Open Issues (Unchanged / Disclosed Honestly)

1. **6 truncated historical backup archives in `.backups/`** (pre-existing from prior phases, ending on exact 256/512 KiB boundaries, exit code 2 on `tar -tzf`): `phase34-v33`, `phase35-v34`, `phase36-v35`, `phase39-v38`, `phase40-v39`, `phase41-v40`. `phase37` and `phase38` tarballs are absent. **Mitigation:** clean verified `phase42-v41.0.0-clean-backup.tar.gz` and `phase43-v42.0.0-baseline.tar.gz` both exist and pass 100% full-extraction checksum checks.
2. **No Git repository (`NO_GIT_REPO`):** No `.git` directory inside `/app/applet`; `.gitignore` also does not yet exclude `.backups/`.
3. **36 `partially_verified` references:** Preserved intentionally without promotion until primary-source human verification.
4. **3 unused preserved references:** `REF-T-006`, `REF-S-006`, `REF-S-007`.
5. **135 planned blueprint-only entries (`M08.B02–M10`):** Untouched by design.
6. **7 UI-only languages (`fr, tr, de, nl, id, it, es`):** UI strings only; **0** authored or translated articles.
7. **Human specialist review:** `0 / 467` completed (`humanSpecialistReviewCompleted = false`).
8. **Institutional endorsement:** `none` (no external review/contact, including Al-Azhar).
9. **Public launch readiness:** `false`.
10. **Headless browser visual testing:** Unavailable in container (`NO_BROWSER_BIN`, `NO_PLAYWRIGHT_PKG`).
11. **Pre-existing legacy `quran` section wording in `M01.B01.C01.S01.A04`:** Existing legacy ref wording untouched (not introduced by v43 overlays).
