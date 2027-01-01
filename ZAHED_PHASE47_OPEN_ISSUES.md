# ZAHED — Phase 47 Open Issues & Governance Disclosures (`v47.0.0`)

1. **Human Specialist Reviews Not Started (`0/467`):** Sharia, hadith, psychological, medical (where applicable), linguistic, social, and owner final approvals remain `not_started`.
2. **Institutional Endorsement:** `none` (`0`). Public launch readiness remains `false`.
3. **Heritage Print Pagination Collation:** Exact print-edition page numbers for classical works cited across `M08.B02` (`REF-T-002`, `REF-T-003`, `REF-T-004`, `REF-T-009`, `REF-T-010`, `REF-T-014`) remain pending manual collation against approved physical editions.
4. **Partially Verified References (`36`):** Preserved strictly untouched from v46 (`scripts/reference-audit-v46.json`); none were inflated or converted without verified evidence.
5. **Pre-existing Planned Blueprint Cross-Links:**
   - `M08.B02.C01.S01.A06` retains legacy blueprint links to `M08.B06.C01.S01.A01` and `M08.B03.C02.S01.A01`.
   - `M08.B02.C01.S01.A08` retains legacy blueprint link to `M09.B03.C01.S01.A07`.
   - `M07.B05.C02.S01.A01` retains legacy blueprint link to `M08.B05.C01.S01.A07`.
   (All 26 newly added Phase 47 cross-links point strictly to currently published articles.)
6. **Version Control Environment Disclosure:** No `.git` directory or GitHub remote exists in this workspace (`NO_REMOTE`). Preservation relies on verified `.backups/*.tar.gz` archives (34 archives preserved, including `.backups/phase47-v46.0.0-baseline.tar.gz`) and SHA-256 baseline locks (`v29`–`v47`). No `git init` was run and no remote sync is claimed.
7. **Browser Visual QA:** Not executed in this container (no Playwright/headless browser installed). Verification relied on `tsc --noEmit`, `vite build`, `node:test` suites, and React SSR rendering parity tests.
8. **Remaining Planned Corpus:** **122** planned entries across `M08.B03`–`M10` remain untouched (`0` started).
