# ZAHED — Phase 27 Quality Audit

All automated verification checks executed against live TypeScript runtime modules prior to report generation.

## 1. Automated Integrity & Purity Results

| Check | Result | Target |
|---|---:|---:|
| Structural duplicate IDs (volumes, parts, books, chapters, sections, articles, references, scholars, scholarWorks, auditLog) | **0** | 0 |
| `INTERNAL_BOOKS_DB` duplicate `workId` (41 entries) | **0** | 0 |
| Broken cross-links (`160` total) | **0** | 0 |
| Broken `refIds` / `citationIds` / `linkedWorkIds` | **0 / 0 / 0** | 0 |
| `extraCited` (citation not in `refIds`) | **0** | 0 |
| `M06.B02` uncited extra refs (`b02ExtraRef`) | **0** | 0 |
| `M06.B02` umbrella `REF-T-006` citations | **0** | 0 |
| Arabic body Latin letters / acronyms (`latinArHits`) | **0** | 0 |
| English body Arabic characters (`arabicEnHits`) | **0** | 0 |
| Raw internal IDs in prose (`rawIdHits`) | **0** | 0 |
| Raw epistemic tags in prose (`rawTagHits`) | **0** | 0 |
| Duplicate 10-word Arabic sentences (within `M06.B02` & vs. prior `252` entries) | **0** | 0 |
| Live `ENCYCLOPEDIA_STATS` consistency | **`true`** | `true` |

## 2. Governance & Honesty Audit

- `governanceVersion`: **`27.0.0`**
- `humanSpecialistReviewsCompleted`: **`0`** / `258` internally published entries
- `institutionalEndorsements`: **`0`** (`'none'`)
- `ownerFinalDecisionsPassed`: **`0`** (`'not_started'`)
- `falseTranslations` (7 UI-only languages `fr, tr, de, nl, id, it, es`): **`0`**
- Sensitivity distribution (`467` total):
  - `high_sensitivity`: **`27`** (`26` int. pub)
  - `elevated`: **`47`** (`+3` in Phase 27: `M06.B02.A02`, `M06.B02.A04`, `M06.B02.A07`)
  - `standard`: **`393`**

## 3. Search Discovery Audit (`searchGlobalContent`)

| Query | Results | Top Hit(s) |
|---|---:|---|
| `Tawakkul` | 5 | `art:M02.B04.C01.S01.A09`, **`art:M06.B01.C01.S01.A02`** (Phase 26 open item resolved!) |
| `CBT` | 5 | **`art:M06.B02.C01.S01.A01`** |
| `العلاج المعرفي السلوكي` | 5 | **`art:M06.B02.C01.S01.A01`**, `ref:REF-P-024`, `wrk:WRK-030`, `ref:REF-P-003` |
| `العلاج الأسري` | 5 | **`art:M06.B02.C01.S01.A04`**, `ref:REF-P-020` |
| `العلاج الداعم` | 5 | **`art:M06.B02.C01.S01.A03`**, `ref:REF-P-019` |
| `Evidence Review` | 5 | **`art:M06.B02.C01.S01.A07`** |
| `ACT` | 5 | Substring noise (`action`/`active`) — logged transparently in `ZAHED_PHASE27_OPEN_ISSUES.md` |

## 4. Export & Backup Verification

- Pre-change backup: `.backups/phase27-v26.0.0-baseline.tar.gz` (`24 MB`)
- New export: `zahed-human-psychology-taxonomy-v27.json` (**`11,955,312` bytes**, `schemaVersion: '27.0.0'`, `+189,057` bytes vs. `v26`)
- Prior exports preserved: **`18 / 18`** (`v8`, `v10`–`v26`) — `missingPrior: []`.
