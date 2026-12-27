# ZAHED — Phase 29 Master Report (`v29.0.0`)

**Project:** موسوعة النفس والإنسان في الإسلام — الزاهد (`ZAHED Human & Psychology Encyclopedia in Islam`)  
**Baseline:** `v28.0.0` (backup: `.backups/phase29-v28.0.0-baseline.tar.gz`, `4.1M`)  
**Target Version:** `29.0.0`  
**Exclusive Scope:** Volume VI, Book 4 ONLY — `M06.B04` (`التكامل بين الإيمان والعلاج` / *Integrating Faith & Clinical Care*), **`9/9` topics** (`2` chapters / `2` sections) — **closing Volume VI (`M06`) internally at `34/34`**.  
**Date:** `2026-12-27`

| Metric | v28.0.0 | v29.0.0 | Delta |
|---|---:|---:|---:|
| Volumes / Parts / Books / Chapters / Sections | `10 / 20 / 51 / 72 / 72` | `10 / 20 / 51 / 72 / 72` | `0` |
| Total Articles | `467` | `467` | `0` |
| Internally Published | `267` | `276` | `+9` |
| Drafts (`M08.B02.C01.S01.A01`) | `1` | `1` | `0` |
| Planned (`M07–M10` ONLY) | `199` | `190` | `-9` |
| `sampleDrafts` | `268` | `277` | `+9` |
| Total Words (AR / EN, incl. headings) | `100,065 / 86,532` | `103,835 / 89,840` | `+3,770 / +3,308` |
| Volume VI (`M06`) | `25/34` | **`34/34`** | `+9` (internally closed) |
| References (`total` / `verified` / `partially_verified`) | `58 / 22 / 36` | `60 / 24 / 36` | `+2 / +2 / 0` |
| Cross-Links (`0` broken, `0` dup in `M06.B04`) | `178` | `196` | `+18` net new |
| Governance (`high` / `elevated` / `standard`) | `29 / 51 / 387` | `32 / 53 / 382` | `+3 / +2 / -5` |
| Human Specialist Reviews / Owner Passed / Endorsements | `0 / 0 / 0` | `0 / 0 / 0` | `0` |
| Export Snapshot | `v28` (`12,151,908` B) | `v29` (`12,338,182` B) | `+186,274` B (`20` prior preserved) |

## Locked & Non-Scope Guards
- `M04.B03`: `3,248 AR / 2,938 EN` (unchanged)
- `M06.B01`: `4,825 AR / 4,692 EN` (unchanged)
- `M06.B02`: `4,190 AR / 3,813 EN` (unchanged)
- `M06.B03`: `4,273 AR / 3,696 EN` (unchanged)
- `M08.B02.C01.S01.A01` (`draft`): `604 AR / 593 EN` (unchanged)
- `M07–M10`: `190 planned`, `1 draft`, `0 published`
- 7 UI-only languages (`fr, tr, de, nl, id, it, es`): `0` false translations
- External outreach / Al-Azhar contact / public launch: `none`

## Completed Read-Only Audits
1. **13 Legacy `extraCited` references (`8` articles):** Documented item-by-item in `ZAHED_PHASE29_REFERENCE_REPORT.md` & `ZAHED_PHASE29_OPEN_ISSUES.md`; zero blind deletions.
2. **`ArticleReader` sensitivity safety banner:** Inspected in `src/components/ArticleReader.tsx` — data layer (`ARTICLE_GOVERNANCE_BY_ID`) already exists, UI banner does not yet exist; implementation plan prepared without modifying UI in Phase 29.
3. **Permanent test framework (`vitest`):** Confirmed absent in `package.json`; recommended zero-dependency script via existing `tsx` + Node 22 built-in `node:test`.
