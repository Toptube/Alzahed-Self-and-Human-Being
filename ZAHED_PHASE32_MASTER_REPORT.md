# ZAHED Phase 32 — Master Report (`v32.0.0`)

**Project:** موسوعة النفس والإنسان في الإسلام — الزاهد (`ZAHED Human & Psychology Encyclopedia in Islam`)
**Release:** `v32.0.0` (incremental update over verified baseline `v31.0.0`)
**Date:** `2026-12-27`
**Scope:** Lock `M07.B01` (`45 → 52`), author `M07.B02 — الزواج / Marriage` (`12/12`), seal `scripts/locked-baseline-v32.json` (`64/64`), verify Dual-Reader SSR safety parity, export `zahed-human-psychology-taxonomy-v32.json`. **Stop before `M07.B03`.**

## 1. Summary of Changes (`v31.0.0` → `v32.0.0`)

| Metric | `v31.0.0` | `v32.0.0` | Delta |
| --- | ---: | ---: | ---: |
| Total Volumes | 10 | 10 | 0 |
| Total Books | 51 | 51 | 0 |
| Total Articles (Blueprint) | 467 | 467 | 0 |
| Internally Published | 283 | 295 | +12 |
| Draft (`M08.B02.C01.S01.A01`) | 1 | 1 | 0 |
| Planned (Blueprint Only) | 183 | 171 | -12 |
| Total Words (AR) | 106,780 | 110,804 | +4,024 |
| Total Words (EN) | 92,490 | 96,303 | +3,813 |
| References Total | 62 | 64 | +2 |
| Verified References | 26 | 28 | +2 |
| Partially Verified References | 36 | 36 | 0 |
| Cross-Links Total | 210 | 232 | +22 |
| Locked Articles (SHA-256) | 45 (`v29`) | 64 (`v32`) | +19 (`+7` `M07.B01` + `12` `M07.B02`) |
| `high_sensitivity` Total / Readable | 32 / 31 | 34 / 33 | +2 / +2 |
| `elevated` / `standard` | 55 / 380 | 59 / 374 | +4 / -6 |
| Automated Tests (`npm run test:verify`) | 31/31 | 35/35 | +4 |
| Taxonomy Export Size (bytes) | 12,478,095 | 12,695,560 | +217,465 |
| Preserved Taxonomy Exports | 23 | 24 | +1 |

## 2. Backup & Export Integrity
- Pre-edit archive: `.backups/phase32-v31.0.0-baseline.tar.gz` (`31,783,636` B / `30.3M`, `232` files), verified by extracting `zahed-human-psychology-taxonomy-v31.json` (`schemaVersion: '31.0.0'`, `articles: 467`, `published: 283`).
- New export: `zahed-human-psychology-taxonomy-v32.json` (`12,695,560` B, `+217,465` B vs `v31`), preserving all `23` prior exports (`24` total).

## 3. Scope Boundaries Honored
- `M07.B03` (`9`), `M07.B04` (`9`), and `M07.B05` (`8`) remain strictly planned (`26` remaining topics in `M07`).
- `M08`–`M10` remain strictly `145` planned + `1` draft (`M08.B02.C01.S01.A01`).
- `scripts/locked-baseline-v29.json` (`45`) and `scripts/locked-baseline-v31.json` (`52`) were never modified after creation.
- All `10` open legacy `extraCited` items across `7` old articles remain untouched.
- Zero of the `36` `partially_verified` references were promoted.
- `humanSpecialistReviewCompleted: false` (`0/295`), `institutionalEndorsement: 'none'`, `ownerFinalDecision: 'not_started'`, and the 7 UI-only languages remain at `0` article translations.
- No fake hotlines/emergency URLs, no abuse justification under patience/obedience/qiwamah, no external outreach, and no public launch.

## 4. Verification Status
- `npm run test:verify`: **35/35 passed** (`8` suites, `0` failed, `0` skipped)
- `tsc --noEmit`: **0 errors**
- `vite build`: **succeeded**
- Visual headless browser verification: **unavailable in this environment** (covered via SSR parity tests in Suite H).
