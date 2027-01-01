# ZAHED Phase 50 — Master Report (`v50.0.0`)

- **Project:** موسوعة النفس والإنسان في الإسلام — الزاهد (`ZAHED Human & Psychology Encyclopedia in Islam`)
- **Phase / Version:** Phase 50 — `v50.0.0` (upgraded from `v49.0.0`)
- **Exclusive Scope:** `M08.B05` — **المجتمع المتصالح** (`The Reconciled Society`), Volume VIII (`M08`), Part 2 (`P02`), Chapter `C01`, Section `S01` (`9/9` entries authored & internally published)
- **Out-of-Scope Preserved Untouched:** `M08.B06`, `M09`, `M10` (`93` planned, `0` drafted, `0` published)
- **Prior Published Entries Preserved Untouched:** `365/365` (`0` missing, `0` meta mismatches, `0` hash mismatches against `scripts/locked-baseline-v49.json`, including `M08.B02.C01.S01.A08` left strictly read-only)

## Core Metrics Transition (`v49.0.0` -> `v50.0.0`)

| Metric | `v49.0.0` | Delta | `v50.0.0` |
|---|---:|---:|---:|
| Total Articles | 467 | 0 | 467 |
| Internally Published | 365 | +9 | 374 |
| Drafted | 0 | 0 | 0 |
| Planned (Blueprint Only) | 102 | -9 | 93 |
| References Total | 154 | +5 | 159 |
| Verified References | 118 | +5 | 123 |
| Partially Verified References | 36 | 0 | 36 |
| Cross-Links | 370 | +18 | 388 |
| Total Words (AR, full article formula) | 313,866 | +7,794 | 321,660 |
| Total Words (EN, full article formula) | 303,654 | +7,705 | 311,359 |
| Sensitivity: `high_sensitivity` | 41 | 0 | 41 |
| Sensitivity: `elevated` | 82 | +1 | 83 |
| Sensitivity: `standard` | 344 | -1 | 343 |
| Locked Baselines (`scripts/locked-baseline-*.json`) | 17 | +1 | 18 |

## Backup & Integrity Proof

- **Archive:** `.backups/phase50-v49.0.0-baseline.tar.gz` (`112M`, `8,752` tar entries)
- **SHA-256:** `15474e9c9c52d20e5e8216a52daec3d6cf912b1065cff76693bd679999bea579`
- **Restore Verification:** Extracted to `/tmp/v50_backup_verify`; `8,219 / 8,219` project/package files matched byte-for-byte (`0` content diffs; sole `1/1` diff was an ephemeral rotated Vite dev-server lock file in `node_modules/.vite/lock/`). Restored copy passed `44/44` verification tests (`8` suites, `0` failed, `12.58s`). Temporary extraction folder removed. Total `.backups/*.tar.gz` archives retained: `37`.
- **Sealed Baseline:** `scripts/locked-baseline-v50.json` (`374` entries) — SHA-256 `0a381525a68c9142dd4c8f3edfa70672c1ce1ea9afa9bf89dbf2dbf91c6e8f86`
- **Authoring Manifest:** `scripts/authoring-v50-m08b05.json` — SHA-256 `5b8f09b8460bc09304da9d3884a13eefaf8464e8aa0274d0f2c869e6bb91ec4b`
- **Git Status:** `.git` directory is absent in this workspace; no `git init` run and no GitHub sync/push claimed.

## Governance & Publication Status

- `internalCyclePassed`: `true` for `374/467` (all `9/9` `M08.B05` entries internally published only).
- `humanSpecialistReviewCompleted`: `false` (`0/467`).
- `ownerFinalDecision`: `not_started` (`0/467`).
- `institutionalEndorsement`: `none`.
- `publicLaunchReady`: `false`.
- Live browser visual QA was not run in this environment; Dual-Reader SSR verification ran in Node tests.
