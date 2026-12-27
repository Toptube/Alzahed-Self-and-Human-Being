# ZAHED — Phase 28 Master Report (`v28.0.0`)

**Project:** موسوعة النفس والإنسان في الإسلام — الزاهد (`ZAHED Human & Psychology Encyclopedia in Islam`)  
**Baseline:** `v27.0.0` (backup: `.backups/phase28-v27.0.0-baseline.tar.gz`, `25M`)  
**Target Version:** `28.0.0`  
**Exclusive Scope:** Volume VI, Book 3 ONLY — `M06.B03` (`مسارات التعامل مع المشكلات النفسية` / *Practical Coping Pathways*), **`9/9` topics** (`1` chapter / `1` section)  
**Date:** `2026-12-27`

## Executive Summary
Phase 28 completes internal editorial authoring for **`M06.B03`** (`9` complete bilingual `ar`/`en` articles), bringing **Volume VI (`M06`)** to **`25/34`** internally published entries (`M06.B01`: `9`, `M06.B02`: `7`, `M06.B03`: `9`) while keeping **`M06.B04` (`9/9`)** and **`M07–M10` (`190` planned + `1` draft `M08.B02.C01.S01.A01`)** untouched.

| Metric | v27.0.0 | v28.0.0 | Delta |
|---|---:|---:|---:|
| Volumes / Parts / Books / Chapters / Sections | `10 / 20 / 51 / 72 / 72` | `10 / 20 / 51 / 72 / 72` | `0` |
| Total Articles | `467` | `467` | `0` |
| Internally Published | `258` | `267` | `+9` |
| Drafts (`M08.B02.C01.S01.A01`) | `1` | `1` | `0` |
| Planned | `208` | `199` | `-9` |
| `sampleDrafts` (Authored + Draft) | `259` | `268` | `+9` |
| Total Words (AR / EN, incl. headings) | `95,792 / 82,836` | `100,065 / 86,532` | `+4,273 / +3,696` |
| References (`total` / `verified` / `partially_verified`) | `55 / 19 / 36` | `58 / 22 / 36` | `+3 / +3 / 0` |
| Cross-Links (`0` broken, `0` dup in `M06.B03`) | `160` | `178` | `+18` |
| Governance (`high_sensitivity` / `elevated` / `standard`) | `27 / 47 / 393` | `29 / 51 / 387` | `+2 / +4 / -6` |
| Human Specialist Reviews Completed | `0` | `0` | `0` |
| Owner Final Decisions Passed | `0` | `0` | `0` |
| Institutional Endorsements | `0` | `0` | `0` |
| Export Snapshot | `v27` (`11,955,312` B) | `v28` (`12,151,908` B) | `+196,596` B (`19` prior preserved) |

## Locked & Non-Scope Verification
- `M04.B03`: `3,248 AR / 2,938 EN` (unchanged)
- `M06.B01`: `4,825 AR / 4,692 EN` (unchanged)
- `M06.B02`: `4,190 AR / 3,813 EN` (unchanged)
- `M08.B02.C01.S01.A01` (`draft`): `604 AR / 593 EN` (unchanged)
- `M06.B04`: `9/9 planned` (`0` authored)
- `M07–M10`: `190 planned`, `1 draft`, `0 published`
- 7 UI-only languages (`fr, tr, de, nl, id, it, es`): `0` false translations
- External outreach / Al-Azhar contact / public launch: `none`

## Key Technical & Search Remediation
- Resolved Phase 27 open item in `src/utils/globalSearch.ts`: hoisted `SEARCH_SYNONYMS` outside the document loop, tightened `tibb` synonym (`['تداوي', 'طب نفسي', 'الطب النفسي']`, removing bare `'طب'`), and enforced word-boundary regex matching for `<= 3`-character ASCII tokens. Query **`ACT`** now returns `art:M06.B02.C01.S01.A05` at **#1** (`score: 17`), without breaking `CBT`, `Tawakkul`, `tibb`, or Arabic queries.
