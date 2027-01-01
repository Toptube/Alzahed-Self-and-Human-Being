# ZAHED Phase 50 — Open Issues & Pending Governance (`v50.0.0`)

## Pre-Existing Locked Errata (Read-Only — NOT Modified)

1. **`M08.B02.C01.S01.A08` (حفظ اللسان — locked under `v47`):**
   - `src/data/authoredM08B02B.ts:66` cites `REF-T-002` (al-Balkhi) where the section prose names al-Muhasibi (`REF-T-001`).
   - `src/data/internalPublicationLog.ts:572` references al-Ghazali (`REF-T-005`).
   - Kept strictly untouched in Phase 50 to preserve the `v47`/`v48`/`v49` SHA-256 locks. Requires an owner-authorized errata phase before human sign-off.

## Remaining Planned Encyclopedia Content (Strictly Untouched)

- **`93` planned articles** remain across **`M08.B06`**, **`M09`**, and **`M10`** (`0` drafted, `0` published).
- Pre-existing outbound planned link preserved intentionally: `M08.B05.C01.S01.A03 -> M08.B06.C03.S01.A02`.
- Pre-existing inbound planned links from `M08.B06` pointing to `M08.B05`:
  - `M08.B06.C03.S01.A01 -> M08.B05.C01.S01.A01`
  - `M08.B06.C03.S01.A02 -> M08.B05.C01.S01.A03`
  - `M08.B06.C03.S01.A04 -> M08.B05.C01.S01.A04`

## Bibliographic & Human Governance Items

- **`36` `partially_verified` references:** Print-edition volume/page collation for classical Islamic heritage works remains pending.
- **Human specialist reviews:** `0 / 467` completed.
- **Owner final decisions:** `0 / 467` passed.
- **Institutional endorsements:** `none`.
- **Public launch readiness:** `false` (internal editorial publication only).
- **Version control / remote:** `.git` directory is absent in this workspace; project preservation relies on immutable `.backups/*.tar.gz` archives (`37` total) and `scripts/locked-baseline-*.json` SHA-256 manifests (`18` total).
- **Visual QA:** Dual-Reader SSR parity is verified automatically; live interactive browser visual QA remains pending.
